"""
app.py — Server Flask untuk situs HUT RI ke-81 SMK Negeri 1 Adiwerna.

Fungsi:
1. Menyajikan seluruh berkas statis (index.html, css/, js/) seperti web
   server biasa, sehingga situs juga bisa dijalankan lewat Python tanpa
   server statis lain.
2. Menyediakan API sederhana untuk PAPAN SKOR (leaderboard) Kuis Merdeka:
   - GET  /api/leaderboard        -> 10 skor tertinggi
   - POST /api/leaderboard        -> kirim {"name": "...", "score": 8, "total": 10}

Catatan penting untuk GitHub Pages:
GitHub Pages hanya menyajikan berkas statis (HTML/CSS/JS) dan TIDAK dapat
menjalankan Python. Jika repo ini di-deploy ke GitHub Pages, situs akan
tetap tampil dan berfungsi penuh (countdown, galeri, budaya, kuis) karena
semua fitur itu berjalan di JavaScript sisi klien — hanya fitur papan
skor bersama (leaderboard server) di app.py ini yang tidak aktif di sana.
Skor tetap tersimpan otomatis di localStorage browser masing-masing siswa.

Untuk menjalankan server ini secara lokal atau di layanan yang mendukung
Python (Render, Railway, PythonAnywhere, dst.):

    pip install -r requirements.txt
    python app.py

Lalu buka http://127.0.0.1:5000
"""

import json
import os
from datetime import datetime, timezone

from flask import Flask, jsonify, request, send_from_directory

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
LEADERBOARD_FILE = os.path.join(DATA_DIR, "leaderboard.json")
MAX_NAME_LENGTH = 40
MAX_LEADERBOARD_ENTRIES = 10

app = Flask(__name__, static_folder=None)


def _ensure_data_file():
    """Pastikan folder & file data leaderboard tersedia sebelum dibaca/ditulis."""
    os.makedirs(DATA_DIR, exist_ok=True)
    if not os.path.exists(LEADERBOARD_FILE):
        with open(LEADERBOARD_FILE, "w", encoding="utf-8") as f:
            json.dump([], f)


def _load_leaderboard():
    _ensure_data_file()
    try:
        with open(LEADERBOARD_FILE, "r", encoding="utf-8") as f:
            content = json.load(f)
            return content if isinstance(content, list) else []
    except (json.JSONDecodeError, OSError):
        return []


def _save_leaderboard(entries):
    _ensure_data_file()
    with open(LEADERBOARD_FILE, "w", encoding="utf-8") as f:
        json.dump(entries, f, ensure_ascii=False, indent=2)


@app.route("/")
def index():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/<path:path>")
def static_files(path):
    """Sajikan semua berkas statis lain (css, js, gambar lokal, dll.)."""
    full_path = os.path.join(BASE_DIR, path)
    if os.path.isfile(full_path):
        return send_from_directory(BASE_DIR, path)
    return jsonify({"error": "Berkas tidak ditemukan."}), 404


@app.route("/api/leaderboard", methods=["GET"])
def get_leaderboard():
    entries = _load_leaderboard()
    entries_sorted = sorted(entries, key=lambda e: e.get("score", 0), reverse=True)
    return jsonify(entries_sorted[:MAX_LEADERBOARD_ENTRIES])


@app.route("/api/leaderboard", methods=["POST"])
def post_leaderboard():
    payload = request.get_json(silent=True) or {}
    name = str(payload.get("name", "")).strip()[:MAX_NAME_LENGTH]
    score = payload.get("score")
    total = payload.get("total")

    if not name:
        return jsonify({"error": "Nama tidak boleh kosong."}), 400
    if not isinstance(score, int) or not isinstance(total, int) or total <= 0 or score < 0 or score > total:
        return jsonify({"error": "Skor tidak valid."}), 400

    entries = _load_leaderboard()
    entries.append({
        "name": name,
        "score": score,
        "total": total,
        "timestamp": datetime.now(timezone.utc).isoformat()
    })
    _save_leaderboard(entries)

    entries_sorted = sorted(entries, key=lambda e: e.get("score", 0), reverse=True)
    return jsonify(entries_sorted[:MAX_LEADERBOARD_ENTRIES]), 201


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
