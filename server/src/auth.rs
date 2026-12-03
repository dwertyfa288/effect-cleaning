use std::collections::HashSet;
use std::env;
use axum::http::HeaderMap;
use tokio::sync::RwLock;
use uuid::Uuid;

pub struct AuthManager {
    username: String,
    password: String,
    tokens: RwLock<HashSet<String>>,
}

impl AuthManager {
    pub fn from_env() -> Self {
        let username = env::var("ADMIN_USER").unwrap_or_else(|_| "admin".to_string());
        let password = env::var("ADMIN_PASS").unwrap_or_else(|_| "effect2026".to_string());
        Self {
            username,
            password,
            tokens: RwLock::new(HashSet::new()),
        }
    }

    pub async fn authenticate(&self, username: &str, password: &str) -> Option<String> {
        if username == self.username && password == self.password {
            let token = Uuid::new_v4().to_string();
            self.tokens.write().await.insert(token.clone());
            Some(token)
        } else {
            None
        }
    }

    pub async fn verify_headers(&self, headers: &HeaderMap) -> bool {
        let Some(raw) = headers.get("authorization").and_then(|v| v.to_str().ok()) else {
            return false;
        };
        let Some(token) = raw.strip_prefix("Bearer ") else {
            return false;
        };
        self.tokens.read().await.contains(token.trim())
    }
}
