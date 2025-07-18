const express = require('express');
const multer = require('multer');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.static('uploads'));
app.use(express.json());

const papers = []; // Ideally use a database here

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Upload endpoint for admin
app.post('/upload', upload.single('paper'), (req, res) => {
  const title = req.body.title;
  const file_path = '/'+req.file.filename;

  papers.push({ title, file_path });
  res.json({ title, file_path });
});

// Endpoint to get all papers
app.get('/papers', (req, res) => {
  res.json(papers);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
