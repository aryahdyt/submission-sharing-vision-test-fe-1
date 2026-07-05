# Sharing Vision Test — Frontend

Frontend buat test Sharing Vision 2023 — dashboard sederhana buat kelola artikel: All Posts, Add New, Edit, sama Preview blog publik.

HTML/CSS/JS biasa, tanpa build step, tanpa framework. Tampilannya bergaya "indeks koran": serif, garis tipis, small caps.

Backend-nya ada di repo sendiri: [submission-sharing-vision-test-be-1](https://github.com/aryahdyt/submission-sharing-vision-test-be-1).

## Tampilannya

**All Posts** — daftar artikel per status, ada aksi edit dan pindah ke trash.

![All Posts - Published](docs/screenshots/all-posts-published.png)

Tab Drafts dan Trashed sama persis, isinya saja yang beda:

| Drafts | Trashed |
|---|---|
| ![Drafts](docs/screenshots/all-posts-drafts.png) | ![Trashed](docs/screenshots/all-posts-trashed.png) |

**Add New** — form bikin artikel baru, bisa langsung publish atau simpan sebagai draft.

![Add New](docs/screenshots/add-new.png)

**Edit** — form yang sama, tapi terisi data artikel yang mau diubah.

![Edit](docs/screenshots/edit.png)

**Preview** — halaman blog publik, cuma nampilin artikel yang statusnya publish, lengkap dengan pagination.

![Preview](docs/screenshots/preview.png)

## Struktur

```
index.html    # All Posts (tabs Published/Draft/Trashed)
add.html      # Form artikel baru
edit.html     # Form edit artikel (?id=...)
preview.html  # Blog publik, cuma yang publish, dengan pagination
app.js        # helper fetch ke API + config API_BASE
style.css     # tema "indeks koran"
```

## Cara jalanin

Butuh backend-nya nyala dulu — jalanin [repo backend](https://github.com/aryahdyt/submission-sharing-vision-test-be-1) via `docker compose up --build`, defaultnya kebuka di `http://localhost:8080`.

Lalu serve folder ini sebagai static file:
```bash
python3 -m http.server 5500
```
Buka `http://localhost:5500`. `app.js` udah otomatis nembak ke `http://localhost:8080` kalau diakses dari localhost, jadi gak perlu ubah apa-apa buat run lokal.

## Nunjuk ke backend yang beda

Kalau backend-nya udah di-deploy (bukan localhost), edit baris ini di `app.js`:

```js
const API_BASE = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
  ? "http://localhost:8080"
  : "https://REPLACE-WITH-YOUR-BACKEND-URL";
```

Ganti `REPLACE-WITH-YOUR-BACKEND-URL` dengan URL backend yang sudah live.

## Deploy gratis ke GitHub Pages

1. Repo Settings → Pages → source: branch `main`, folder root (`/`).
2. Pastikan `API_BASE` di `app.js` udah nunjuk ke backend yang live (lihat bagian di atas).
3. Selesai — GitHub bakal kasih URL publiknya otomatis.
