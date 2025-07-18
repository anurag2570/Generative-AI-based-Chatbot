import express from 'express';
import multer from 'multer';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';

// Fix for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});

const upload = multer({ storage });

// In-memory store for uploaded paper metadata
let papers = [];

// Endpoint to upload a paper
app.post('/upload', upload.single('paper'), (req, res) => {
    const { title } = req.body;
    const filePath = `/uploads/${req.file.filename}`;

    papers.push({ title, filePath });
    res.json({ success: true, message: 'Paper uploaded successfully!' });
});

// Endpoint to retrieve all papers
app.get('/papers', (req, res) => {
    res.json(papers);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
