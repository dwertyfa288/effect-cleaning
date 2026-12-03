use std::path::PathBuf;
use std::sync::Arc;
use axum::extract::{Multipart, Path, State};
use axum::http::{HeaderMap, StatusCode};
use axum::routing::{delete, get, post, put};
use axum::{Json, Router};
use chrono::Utc;
use uuid::Uuid;

use crate::auth::AuthManager;
use crate::models::{
    BusinessSolution, Inquiry, LoginRequest, LoginResponse, Manager, NewInquiryRequest, Product,
    SiteContent, UploadResponse,
};
use crate::storage::ContentStore;
use crate::uploads::save_uploaded_image;

pub struct AppState {
    pub store: ContentStore,
    pub auth: AuthManager,
    pub uploads_dir: PathBuf,
}

pub fn build_api_router(state: Arc<AppState>) -> Router {
    Router::new()
        .route("/api/content", get(get_content).put(replace_content))
        .route("/api/products", post(create_product))
        .route("/api/products/{id}", put(update_product).delete(delete_product))
        .route("/api/managers", post(create_manager))
        .route("/api/managers/{id}", put(update_manager).delete(delete_manager))
        .route("/api/solutions/{id}", put(update_solution))
        .route("/api/inquiries", get(list_inquiries).post(submit_inquiry))
        .route("/api/inquiries/{id}", delete(delete_inquiry))
        .route("/api/upload", post(upload_image))
        .route("/api/auth/login", post(login))
        .route("/api/auth/check", get(check_auth))
        .with_state(state)
}

async fn require_admin(state: &AppState, headers: &HeaderMap) -> Result<(), (StatusCode, String)> {
    if state.auth.verify_headers(headers).await {
        Ok(())
    } else {
        Err((StatusCode::UNAUTHORIZED, "Unauthorized".to_string()))
    }
}

async fn login(
    State(state): State<Arc<AppState>>,
    Json(payload): Json<LoginRequest>,
) -> Result<Json<LoginResponse>, (StatusCode, String)> {
    let Some(token) = state
        .auth
        .authenticate(&payload.username, &payload.password)
        .await
    else {
        return Err((
            StatusCode::UNAUTHORIZED,
            "Неверный логин или пароль".to_string(),
        ));
    };

    Ok(Json(LoginResponse {
        token,
        username: payload.username,
    }))
}

async fn check_auth(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
) -> Result<StatusCode, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    Ok(StatusCode::OK)
}

async fn get_content(State(state): State<Arc<AppState>>) -> Json<SiteContent> {
    Json(state.store.get_content().await)
}

async fn replace_content(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    Json(payload): Json<SiteContent>,
) -> Result<Json<SiteContent>, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    state
        .store
        .replace_content(payload)
        .await
        .map(Json)
        .map_err(|err| (StatusCode::INTERNAL_SERVER_ERROR, err))
}

async fn create_product(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    Json(mut payload): Json<Product>,
) -> Result<Json<Product>, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    if payload.id.trim().is_empty() {
        payload.id = Uuid::new_v4().to_string();
    }
    let created = payload.clone();
    state
        .store
        .update_content(move |content| {
            content.catalog.products.insert(0, payload);
            Ok(created)
        })
        .await
        .map(Json)
        .map_err(|err| (StatusCode::INTERNAL_SERVER_ERROR, err))
}

async fn update_product(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    Path(id): Path<String>,
    Json(mut payload): Json<Product>,
) -> Result<Json<Product>, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    payload.id = id.clone();
    let updated_copy = payload.clone();
    state
        .store
        .update_content(move |content| {
            let Some(slot) = content.catalog.products.iter_mut().find(|item| item.id == id) else {
                return Err("Product not found".to_string());
            };
            *slot = payload;
            Ok(updated_copy)
        })
        .await
        .map(Json)
        .map_err(|err| (StatusCode::NOT_FOUND, err))
}

async fn delete_product(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> Result<StatusCode, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    state
        .store
        .update_content(move |content| {
            let before = content.catalog.products.len();
            content.catalog.products.retain(|item| item.id != id);
            if content.catalog.products.len() == before {
                return Err("Product not found".to_string());
            }
            Ok(())
        })
        .await
        .map(|_| StatusCode::NO_CONTENT)
        .map_err(|err| (StatusCode::NOT_FOUND, err))
}

async fn create_manager(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    Json(mut payload): Json<Manager>,
) -> Result<Json<Manager>, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    if payload.id.trim().is_empty() {
        payload.id = Uuid::new_v4().to_string();
    }
    let created = payload.clone();
    state
        .store
        .update_content(move |content| {
            content.managers.items.push(payload);
            Ok(created)
        })
        .await
        .map(Json)
        .map_err(|err| (StatusCode::INTERNAL_SERVER_ERROR, err))
}

async fn update_manager(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    Path(id): Path<String>,
    Json(mut payload): Json<Manager>,
) -> Result<Json<Manager>, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    payload.id = id.clone();
    let updated_copy = payload.clone();
    state
        .store
        .update_content(move |content| {
            let Some(slot) = content.managers.items.iter_mut().find(|item| item.id == id) else {
                return Err("Manager not found".to_string());
            };
            *slot = payload;
            Ok(updated_copy)
        })
        .await
        .map(Json)
        .map_err(|err| (StatusCode::NOT_FOUND, err))
}

async fn delete_manager(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> Result<StatusCode, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    state
        .store
        .update_content(move |content| {
            let before = content.managers.items.len();
            content.managers.items.retain(|item| item.id != id);
            if content.managers.items.len() == before {
                return Err("Manager not found".to_string());
            }
            Ok(())
        })
        .await
        .map(|_| StatusCode::NO_CONTENT)
        .map_err(|err| (StatusCode::NOT_FOUND, err))
}

async fn update_solution(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    Path(id): Path<String>,
    Json(mut payload): Json<BusinessSolution>,
) -> Result<Json<BusinessSolution>, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    payload.id = id.clone();
    let updated_copy = payload.clone();
    state
        .store
        .update_content(move |content| {
            let Some(slot) = content.solutions.items.iter_mut().find(|item| item.id == id) else {
                return Err("Solution not found".to_string());
            };
            *slot = payload;
            Ok(updated_copy)
        })
        .await
        .map(Json)
        .map_err(|err| (StatusCode::NOT_FOUND, err))
}

async fn submit_inquiry(
    State(state): State<Arc<AppState>>,
    Json(payload): Json<NewInquiryRequest>,
) -> Result<Json<Inquiry>, (StatusCode, String)> {
    if payload.name.trim().is_empty() || payload.phone.trim().is_empty() {
        return Err((
            StatusCode::BAD_REQUEST,
            "Укажите имя и контактный телефон".to_string(),
        ));
    }

    let inquiry = Inquiry {
        id: Uuid::new_v4().to_string(),
        name: payload.name.trim().to_string(),
        email: payload.email.trim().to_string(),
        phone: payload.phone.trim().to_string(),
        company: payload.company.trim().to_string(),
        message: payload.message.trim().to_string(),
        source: if payload.source.trim().is_empty() {
            "Сайт Effect".to_string()
        } else {
            payload.source.trim().to_string()
        },
        created_at: Utc::now().to_rfc3339(),
    };

    state
        .store
        .add_inquiry(inquiry)
        .await
        .map(Json)
        .map_err(|err| (StatusCode::INTERNAL_SERVER_ERROR, err))
}

async fn list_inquiries(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
) -> Result<Json<Vec<Inquiry>>, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    Ok(Json(state.store.list_inquiries().await))
}

async fn delete_inquiry(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> Result<StatusCode, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    let removed = state
        .store
        .delete_inquiry(&id)
        .await
        .map_err(|err| (StatusCode::INTERNAL_SERVER_ERROR, err))?;
    if removed {
        Ok(StatusCode::NO_CONTENT)
    } else {
        Err((StatusCode::NOT_FOUND, "Inquiry not found".to_string()))
    }
}

async fn upload_image(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    multipart: Multipart,
) -> Result<Json<UploadResponse>, (StatusCode, String)> {
    require_admin(&state, &headers).await?;
    let url = save_uploaded_image(multipart, &state.uploads_dir).await?;
    Ok(Json(UploadResponse { url }))
}
