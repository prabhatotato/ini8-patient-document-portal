# 🏥 Patient Document Portal

A simple full-stack web app that allows users to upload, view, download, and delete PDF medical documents.

---

## 🚀 Features

- Upload **PDF files** (with validation)
- List all uploaded documents
- Download or delete any document
- Local file storage (`uploads/`) and SQLite database for metadata
- Clean React frontend built with **Vite**

---

## 🧠 Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | React (Vite) |
| Backend | Express.js (Node.js) |
| Database | SQLite |
| File Upload | Multer |
| HTTP Client | Axios |

---

## ⚙️ Project Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/prabhatotato/ini8-patient-document-portal.git
cd ini8-patient-document-portal
```

---

### 2️⃣ Setup and run backend
```bash
cd backend
npm install
npm run dev
```

Backend runs at: **http://localhost:5000**

---

### 3️⃣ Setup and run frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🧩 Folder Structure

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

## 🧪 API Reference

### **POST /documents/upload**
Uploads a new PDF file.

**Request (Form Data)**
```
file: <PDF file>
```

**Response**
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

### **GET /documents**
Returns all uploaded documents.

**Response**
```json
[
  {
    "id": 1,
    "filename": "example.pdf",
    "filepath": "uploads/example.pdf",
    "filesize": 20480,
    "created_at": "2025-12-13T10:30:00.000Z"
  }
]
```

---

### **GET /documents/:id**
Downloads the file by ID.

---

### **DELETE /documents/:id**
Deletes the file and its metadata.

**Response**
```json
{ "message": "Document deleted successfully", "id": 1 }
```

---

## 🧰 Example Curl Commands

**Upload**
```bash
curl -X POST -F "file=@sample.pdf" http://localhost:5000/documents/upload
```

**List**
```bash
curl http://localhost:5000/documents
```

**Download**
```bash
curl -O http://localhost:5000/documents/1
```

**Delete**
```bash
curl -X DELETE http://localhost:5000/documents/1
```

---

## 🧾 Notes

- Files are stored locally inside `/backend/uploads/`
- The SQLite DB file is created automatically (`/backend/src/database.sqlite`)
- To start fresh, delete the DB file and uploads folder
- Make sure both backend (5000) and frontend (5173) are running simultaneously

---

✅ **Deliverables Checklist**
- [x] Frontend (Vite + React)
- [x] Backend (Express + SQLite)
- [x] File upload + list + download + delete
- [x] design.md
- [x] README.md

---

👨‍💻 **Author:** *Prabhat Pundeer*  
📅 *December 2025*
