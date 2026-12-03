mod auth;
mod models;
mod routes;
mod storage;
mod uploads;

use std::env;
use std::net::SocketAddr;
use std::path::PathBuf;
use std::sync::Arc;
use axum::Router;
use tower_http::cors::{Any, CorsLayer};
use tower_http::services::{ServeDir, ServeFile};

use crate::auth::AuthManager;
use crate::routes::{build_api_router, AppState};
use crate::storage::ContentStore;

#[tokio::main]
async fn main() {
    let root_dir = env::var("PROJECT_ROOT")
        .map(PathBuf::from)
        .unwrap_or_else(|_| PathBuf::from("."));

    let data_dir = root_dir.join("data");
    let assets_dir = root_dir.join("assets");
    let uploads_dir = root_dir.join("uploads");
    let client_dist_dir = root_dir.join("client").join("dist");

    let store = ContentStore::load(&data_dir).expect("Failed to initialize content store");
    let auth = AuthManager::from_env();

    let state = Arc::new(AppState {
        store,
        auth,
        uploads_dir: uploads_dir.clone(),
    });

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let spa_service = ServeDir::new(&client_dist_dir)
        .fallback(ServeFile::new(client_dist_dir.join("index.html")));

    let app = Router::new()
        .merge(build_api_router(state))
        .nest_service("/assets", ServeDir::new(&assets_dir))
        .nest_service("/uploads", ServeDir::new(&uploads_dir))
        .fallback_service(spa_service)
        .layer(cors);

    let port: u16 = env::var("PORT")
        .ok()
        .and_then(|val| val.parse().ok())
        .unwrap_or(3080);

    let address = SocketAddr::from(([127, 0, 0, 1], port));
    let listener = tokio::net::TcpListener::bind(address)
        .await
        .expect("Failed to bind server port");

    println!("Effect server listening on http://{address}");
    axum::serve(listener, app).await.expect("Server error");
}
