use std::fs;
use std::path::{Path, PathBuf};
use tokio::sync::RwLock;

use crate::models::{Inquiry, SiteContent};

pub struct ContentStore {
    content_path: PathBuf,
    inquiries_path: PathBuf,
    content: RwLock<SiteContent>,
    inquiries: RwLock<Vec<Inquiry>>,
}

impl ContentStore {
    pub fn load(data_dir: &Path) -> Result<Self, String> {
        fs::create_dir_all(data_dir).map_err(|err| format!("Failed to create data dir: {err}"))?;
        let content_path = data_dir.join("content.json");
        let inquiries_path = data_dir.join("inquiries.json");

        let raw_content = fs::read_to_string(&content_path)
            .map_err(|err| format!("Failed to read {}: {err}", content_path.display()))?;
        let parsed_content: SiteContent = serde_json::from_str(&raw_content)
            .map_err(|err| format!("Failed to parse content.json: {err}"))?;

        let parsed_inquiries: Vec<Inquiry> = if inquiries_path.exists() {
            let raw = fs::read_to_string(&inquiries_path).unwrap_or_else(|_| "[]".to_string());
            serde_json::from_str(&raw).unwrap_or_default()
        } else {
            Vec::new()
        };

        Ok(Self {
            content_path,
            inquiries_path,
            content: RwLock::new(parsed_content),
            inquiries: RwLock::new(parsed_inquiries),
        })
    }

    pub async fn get_content(&self) -> SiteContent {
        self.content.read().await.clone()
    }

    pub async fn replace_content(&self, updated: SiteContent) -> Result<SiteContent, String> {
        self.persist_json(&self.content_path, &updated)?;
        let mut guard = self.content.write().await;
        *guard = updated.clone();
        Ok(updated)
    }

    pub async fn update_content<F, R>(&self, mutator: F) -> Result<R, String>
    where
        F: FnOnce(&mut SiteContent) -> Result<R, String>,
    {
        let mut guard = self.content.write().await;
        let mut draft = guard.clone();
        let result = mutator(&mut draft)?;
        self.persist_json(&self.content_path, &draft)?;
        *guard = draft;
        Ok(result)
    }

    pub async fn list_inquiries(&self) -> Vec<Inquiry> {
        self.inquiries.read().await.clone()
    }

    pub async fn add_inquiry(&self, inquiry: Inquiry) -> Result<Inquiry, String> {
        let mut guard = self.inquiries.write().await;
        let mut draft = guard.clone();
        draft.insert(0, inquiry.clone());
        self.persist_json(&self.inquiries_path, &draft)?;
        *guard = draft;
        Ok(inquiry)
    }

    pub async fn delete_inquiry(&self, id: &str) -> Result<bool, String> {
        let mut guard = self.inquiries.write().await;
        let mut draft = guard.clone();
        let before = draft.len();
        draft.retain(|item| item.id != id);
        let removed = draft.len() != before;
        if removed {
            self.persist_json(&self.inquiries_path, &draft)?;
            *guard = draft;
        }
        Ok(removed)
    }

    fn persist_json<T: serde::Serialize>(&self, path: &Path, value: &T) -> Result<(), String> {
        let serialized = serde_json::to_string_pretty(value)
            .map_err(|err| format!("Serialization error: {err}"))?;
        fs::write(path, serialized).map_err(|err| format!("Write error {}: {err}", path.display()))
    }
}
