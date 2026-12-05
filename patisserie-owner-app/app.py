"""Flask backend for Crumb & Cream — Patisserie Owner Studio."""

from __future__ import annotations

from datetime import timedelta
from pathlib import Path
from typing import Any

from flask import Flask, jsonify, render_template, request, send_from_directory

from config import load_config
from db import (
    DatabaseConfigError,
    NotFoundError,
    ValidationError,
    compute_dashboard_payload,
    create_database_adapter,
    now_local,
)

config = load_config()
db = create_database_adapter(config)

app = Flask(__name__, static_folder="static", template_folder="templates")
app.config["MAX_CONTENT_LENGTH"] = 6 * 1024 * 1024  # 6 MB upload cap

ALLOWED_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}


def _ensure_ready() -> None:
    db.ensure_initialized_and_seeded()


@app.errorhandler(ValidationError)
def handle_validation_error(err: ValidationError):
    return jsonify({"error": str(err), "code": "VALIDATION_ERROR"}), 400


@app.errorhandler(NotFoundError)
def handle_not_found_error(err: NotFoundError):
    return jsonify({"error": str(err), "code": "NOT_FOUND"}), 404


@app.errorhandler(DatabaseConfigError)
def handle_db_config_error(err: DatabaseConfigError):
    return (
        jsonify(
            {
                "error": str(err),
                "code": "DB_UNAVAILABLE",
                "provider": config.db_provider,
            }
        ),
        503,
    )


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/storage/cakes/<path:filename>")
def serve_uploaded_cake_image(filename: str):
    config.local_storage_dir.mkdir(parents=True, exist_ok=True)
    return send_from_directory(str(config.local_storage_dir), filename)


@app.route("/api/health", methods=["GET"])
def api_health():
    info = db.check_health()
    return jsonify(info)


@app.route("/api/bootstrap", methods=["GET"])
def api_bootstrap():
    period = request.args.get("period", "daily").strip().lower()
    _ensure_ready()
    health = db.check_health()
    cakes = db.list_cakes()
    settings = db.get_settings()
    since_iso = (now_local() - timedelta(days=35)).isoformat()
    sales = db.list_sales(since_iso=since_iso)
    dashboard = compute_dashboard_payload(cakes, sales, settings, period=period)
    return jsonify(
        {
            "health": health,
            "cakes": cakes,
            "settings": settings,
            "dashboard": dashboard,
        }
    )


@app.route("/api/cakes", methods=["GET"])
def api_list_cakes():
    _ensure_ready()
    return jsonify({"cakes": db.list_cakes()})


@app.route("/api/cakes", methods=["POST"])
def api_create_cake():
    _ensure_ready()
    payload = request.get_json(silent=True) or {}
    cake = db.create_cake(payload)
    return jsonify({"cake": cake}), 201


@app.route("/api/cakes/<cake_id>", methods=["PATCH", "PUT"])
def api_update_cake(cake_id: str):
    _ensure_ready()
    payload = request.get_json(silent=True) or {}
    cake = db.update_cake(cake_id, payload)
    return jsonify({"cake": cake})


@app.route("/api/cakes/<cake_id>", methods=["DELETE"])
def api_delete_cake(cake_id: str):
    _ensure_ready()
    db.delete_cake(cake_id)
    return jsonify({"deleted": True, "id": cake_id})


@app.route("/api/upload-image", methods=["POST"])
def api_upload_image():
    _ensure_ready()
    if "file" not in request.files:
        raise ValidationError("Please choose an image file to upload.")
    file = request.files["file"]
    if not file.filename:
        raise ValidationError("Selected file has no filename.")
    ext = Path(file.filename).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise ValidationError("Supported image formats: PNG, JPG, WEBP, GIF, SVG.")
    content = file.read()
    if not content:
        raise ValidationError("Uploaded file is empty.")
    if len(content) > 5 * 1024 * 1024:
        raise ValidationError("Image must be smaller than 5 MB.")
    image_url = db.save_image(file.filename, content, file.mimetype or "image/png")
    return jsonify({"image_url": image_url})


@app.route("/api/sales", methods=["GET"])
def api_list_sales():
    _ensure_ready()
    since_iso = request.args.get("since")
    return jsonify({"sales": db.list_sales(since_iso=since_iso)})


@app.route("/api/sales", methods=["POST"])
def api_create_sale():
    _ensure_ready()
    payload: dict[str, Any] = request.get_json(silent=True) or {}
    cake_id = str(payload.get("cake_id", "")).strip()
    if not cake_id:
        raise ValidationError("Please select a cake or bakery item.")
    try:
        quantity = int(payload.get("quantity", 1))
    except (TypeError, ValueError) as exc:
        raise ValidationError("Quantity must be a whole number.") from exc

    unit_price_raw = payload.get("unit_price")
    unit_price = None
    if unit_price_raw not in (None, ""):
        try:
            unit_price = float(unit_price_raw)
        except (TypeError, ValueError) as exc:
            raise ValidationError("Custom unit price must be a valid number.") from exc

    sold_at = payload.get("sold_at")
    sale = db.create_sale(
        cake_id=cake_id,
        quantity=quantity,
        unit_price=unit_price,
        sold_at=str(sold_at) if sold_at else None,
    )
    return jsonify({"sale": sale}), 201


@app.route("/api/sales/<sale_id>", methods=["DELETE"])
def api_delete_sale(sale_id: str):
    _ensure_ready()
    removed = db.delete_sale(sale_id)
    return jsonify({"deleted": True, **removed})


@app.route("/api/dashboard", methods=["GET"])
def api_dashboard():
    _ensure_ready()
    period = request.args.get("period", "daily").strip().lower()
    cakes = db.list_cakes()
    settings = db.get_settings()
    since_iso = (now_local() - timedelta(days=35)).isoformat()
    sales = db.list_sales(since_iso=since_iso)
    return jsonify(compute_dashboard_payload(cakes, sales, settings, period=period))


@app.route("/api/settings", methods=["GET"])
def api_get_settings():
    _ensure_ready()
    return jsonify({"settings": db.get_settings()})


@app.route("/api/settings", methods=["PATCH"])
def api_update_settings():
    _ensure_ready()
    payload = request.get_json(silent=True) or {}
    settings = db.update_settings(payload)
    return jsonify({"settings": settings})


@app.route("/api/seed/reset", methods=["POST"])
def api_reset_demo():
    _ensure_ready()
    db.reset_demo_data()
    return jsonify({"reset": True})


if __name__ == "__main__":
    try:
        db.ensure_initialized_and_seeded()
    except DatabaseConfigError as exc:
        print(f"[startup warning] {exc}")
    app.run(host=config.host, port=config.port, debug=False)
