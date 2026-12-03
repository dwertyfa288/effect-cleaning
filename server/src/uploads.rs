use std::fs;
use std::path::Path;
use axum::extract::Multipart;
use axum::http::StatusCode;
use uuid::Uuid;

const ALLOWED_EXTENSIONS: &[&str] = &["jpg", "jpeg", "png", "webp", "svg", "gif"];
const MAX_UPLOAD_BYTES: usize = 15 * 1024 * 1024;

pub async fn save_uploaded_image(
    mut multipart: Multipart,
    uploads_dir: &Path,
) -> Result<String, (StatusCode, String)> {
    fs::create_dir_all(uploads_dir).map_err(|err| {
        (
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to prepare uploads directory: {err}"),
        )
    })?;

    while let Some(field) = multipart
        .next_field()
        .await
        .map_err(|err| (StatusCode::BAD_REQUEST, format!("Invalid multipart payload: {err}")))?
    {
        let original_name = field.file_name().unwrap_or("image.png").to_string();
        let extension = Path::new(&original_name)
            .extension()
            .and_then(|ext| ext.to_str())
            .map(|ext| ext.to_lowercase())
            .unwrap_or_else(|| "png".to_string());

        if !ALLOWED_EXTENSIONS.contains(&extension.as_str()) {
            return Err((
                StatusCode::BAD_REQUEST,
                format!("Unsupported file type: .{extension}"),
            ));
        }

        let bytes = field
            .bytes()
            .await
            .map_err(|err| (StatusCode::BAD_REQUEST, format!("Failed to read file bytes: {err}")))?;

        if bytes.is_empty() {
            return Err((StatusCode::BAD_REQUEST, "Uploaded file is empty".to_string()));
        }

        if bytes.len() > MAX_UPLOAD_BYTES {
            return Err((
                StatusCode::PAYLOAD_TOO_LARGE,
                "Uploaded file exceeds 15 MB limit".to_string(),
            ));
        }

        let filename = format!("{}.{}", Uuid::new_v4(), extension);
        let destination = uploads_dir.join(&filename);
        fs::write(&destination, &bytes).map_err(|err| {
            (
                StatusCode::INTERNAL_SERVER_ERROR,
                format!("Failed to write uploaded file: {err}"),
            )
        })?;

        return Ok(format!("/uploads/{filename}"));
    }

    Err((StatusCode::BAD_REQUEST, "No file field provided".to_string()))
}
