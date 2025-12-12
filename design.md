# 🏥 Patient Document Portal — Design Document

This document explains the architecture, stack choices, API design, and data flow for the Patient Document Portal full-stack application.

---

## 1. Tech Stack Choices

**Q1. Frontend Framework:**  
**React (with Vite).**  
- Lightweight, component-based, and perfect for single-page apps.  
- Easy integration with REST APIs using Axios.  
- Fast local dev using Vite’s hot-reload.

**Q2. Backend Framework:**  
**Express.js (Node.js).**  
- Minimal, fast, and easy to set up REST APIs.  
- Great middleware ecosystem (Multer, CORS).  
- Perfect fit for simple CRUD + file upload backend.

**Q3. Database:**  
**SQLite.**  
- Lightweight, serverless, and stores data in a local file (`database.sqlite`).  
- Ideal for local assignments or prototypes without complex scaling needs.

**Q4. Scaling for 1,000 users:**  
- Replace SQLite with **PostgreSQL** or **MongoDB** for concurrency and remote access.  
- Store files in **cloud storage** (e.g., AWS S3, GCP Storage).  
- Add authentication, pagination, and background job queue (e.g., BullMQ) for file cleanup.

---

## 2. Architecture Overview

**Flow Summary:**

```
[Frontend (React)]
       ↓ Axios API Calls
[Backend (Express + Multer)]
       ↓
[Local Uploads Folder]  ← stores PDF files
[SQLite Database]       ← stores metadata (id, filename, size, path, created_at)
```

**Flow Description:**
1. User uploads a PDF → Axios → Express API.  
2. Backend saves file → `/uploads/`.  
3. Metadata (filename, size, timestamp) saved to SQLite.  
4. Frontend fetches `/documents` to show all uploads.  
5. Users can download or delete files via corresponding endpoints.

---

## 3. API Specification

| Endpoint | Method | Description |
|-----------|---------|-------------|
| `/documents/upload` | `POST` | Upload a PDF file |
| `/documents` | `GET` | List all uploaded documents |
| `/documents/:id` | `GET` | Download a document by ID |
| `/documents/:id` | `DELETE` | Delete a document by ID |

### Sample Request/Response

#### **POST /documents/upload**

**Request (Form Data)**  
```
file: <PDF file>
```

**Response (JSON)**  
```json
{
  "id": 1,
  "filename": "1700000000000-report.pdf",
  "filepath": "uploads/1700000000000-report.pdf",
  "filesize": 12345,
  "created_at": "2025-12-13T14:05:00.000Z"
}
```

---

#### **GET /documents**

**Response**  
```json
[
  {
    "id": 1,
    "filename": "1700000000000-report.pdf",
    "filepath": "uploads/1700000000000-report.pdf",
    "filesize": 12345,
    "created_at": "2025-12-13T14:05:00.000Z"
  }
]
```

---

#### **GET /documents/:id**
Downloads the file directly (Content-Disposition: attachment).

---

#### **DELETE /documents/:id**

**Response**  
```json
{ "message": "Document deleted successfully", "id": 1 }
```

---

## 4. Data Flow Description

**Q5. Upload Flow:**
1. User selects a PDF → frontend sends via `FormData` to `POST /documents/upload`.  
2. Multer middleware validates & saves file to `/uploads/`.  
3. Express inserts metadata into SQLite.  
4. Backend responds with file info → frontend refreshes list.

**Download Flow:**
1. User clicks “Download”.  
2. Frontend opens `GET /documents/:id`.  
3. Backend fetches filepath from SQLite → sends file using `res.download()`.

---

## 5. Assumptions

**Q6.**
- Single user (no authentication).  
- PDF-only uploads.  
- Max file size: 10 MB.  
- Local storage used (`uploads/` folder).  
- No concurrent upload handling needed.  
- Runs entirely on localhost (frontend: 5173, backend: 5000).

---

## 6. Folder Structure

```
project/
├── backend/
│   ├── src/
│   │   ├── index.js
│   │   ├── db.js
│   │   └── database.sqlite
│   ├── uploads/
│   ├── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── main.jsx
│   ├── vite.config.js
│   ├── package.json
│
├── design.md
└── README.md
```

---

✅ **End of design document.**
