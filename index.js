const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

const ResumeSchema = new mongoose.Schema({
  candidateName: String,
  atsScore: Number,
  feedback: Object,
  createdAt: { type: Date, default: Date.now }
});

const Resume = mongoose.model('Resume', ResumeSchema);

app.get('/', (req, res) => {
  res.send('Resume Checker Backend is running!');
});

app.post('/api/resumes', async (req, res) => {
  try {
    const saved = await Resume.create(req.body);
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/resumes', async (req, res) => {
  try {
    const list = await Resume.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
