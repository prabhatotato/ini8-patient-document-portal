const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const db = require('./db');


const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    // e.g., 1700000000000-originalname.pdf
    const timestamp = Date.now();
    const safeName = file.originalname.replace(/\s+/g, '_');
    cb(null, `${timestamp}-${safeName}`);
  }
});

// Only allow PDFs
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed'), false);
  }
};

// 10 MB size limit (optional but sensible)
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }
});


// Simple health check route
app.get('/', (req, res) => {
  res.json({ message: 'Backend is running ✅' });
});

app.get('/documents', (req, res) => {
  db.all('SELECT * FROM documents ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      console.error('Error fetching documents:', err.message);
      return res.status(500).json({ error: 'Failed to fetch documents' });
    }
    res.json(rows);
  });
});

// Upload a PDF
app.post('/documents/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded or invalid file type' });
    }

    const { filename, path: filepath, size } = req.file;
    const createdAt = new Date().toISOString();

    const relativePath = path.relative(path.join(__dirname, '..'), filepath); 
    // e.g., "uploads/1700-abc.pdf"

    const sql = `
      INSERT INTO documents (filename, filepath, filesize, created_at)
      VALUES (?, ?, ?, ?)
    `;

    db.run(sql, [filename, relativePath, size, createdAt], function (err) {
      if (err) {
        console.error('Error inserting document:', err.message);
        return res.status(500).json({ error: 'Failed to save document metadata' });
      }

      // this.lastID is the inserted row's ID
      return res.status(201).json({
        id: this.lastID,
        filename,
        filepath: relativePath,
        filesize: size,
        created_at: createdAt
      });
    });
  } catch (err) {
    console.error('Upload error:', err.message);
    res.status(500).json({ error: 'Unexpected server error during upload' });
  }
});

// Download a file by ID
app.get('/documents/:id', (req, res) => {
  const { id } = req.params;

  db.get('SELECT * FROM documents WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error('DB error:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) {
      return res.status(404).json({ error: 'File not found' });
    }

    const absolutePath = path.join(__dirname, '..', row.filepath);
    if (!fs.existsSync(absolutePath)) {
      return res.status(404).json({ error: 'File missing on disk' });
    }

    res.download(absolutePath, row.filename, (downloadErr) => {
      if (downloadErr) {
        console.error('Download error:', downloadErr.message);
        res.status(500).json({ error: 'Failed to download file' });
      }
    });
  });
});

// Delete a file by ID
app.delete('/documents/:id', (req, res) => {
  const { id } = req.params;

  db.get('SELECT * FROM documents WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error('DB error:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) {
      return res.status(404).json({ error: 'File not found' });
    }

    const absolutePath = path.join(__dirname, '..', row.filepath);

    // Delete file from disk
    fs.unlink(absolutePath, (fsErr) => {
      if (fsErr && fsErr.code !== 'ENOENT') {
        console.error('Error deleting file:', fsErr.message);
        return res.status(500).json({ error: 'Failed to delete file' });
      }

      // Remove DB entry
      db.run('DELETE FROM documents WHERE id = ?', [id], function (delErr) {
        if (delErr) {
          console.error('Error deleting DB record:', delErr.message);
          return res.status(500).json({ error: 'Failed to delete DB record' });
        }

        res.json({ message: 'Document deleted successfully', id });
      });
    });
  });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
