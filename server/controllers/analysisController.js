const Analysis = require('../models/Analysis');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure upload directory exists before setting up multer
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error("Error: Images Only!"));
  }
}).single('image');

const uploadImage = (req, res) => {
  upload(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Please upload a file' });
    }
    
    const imagePath = `/uploads/${req.file.filename}`;
    res.status(200).json({ message: 'Image uploaded successfully', imagePath });
  });
};

const analyzeHandwriting = async (req, res) => {
  const { imagePath } = req.body;
  const userId = req.user.id;

  if (!imagePath) {
    return res.status(400).json({ error: 'Image path is required' });
  }

  try {
    // Simulate AI Analysis with specific Dysgraphia types
    const results = [
      'Dyslexic Dysgraphia', 
      'Motor Dysgraphia', 
      'Spatial Dysgraphia', 
      'Phonological Dysgraphia', 
      'Lexical Dysgraphia', 
      'Mixed Dysgraphia',
      'No signs of Dysgraphia'
    ];
    const randomResult = results[Math.floor(Math.random() * results.length)];

    const analysis = await Analysis.create({
      userId,
      imagePath,
      result: randomResult
    });

    res.status(200).json({ 
      message: 'Analysis complete', 
      result: analysis.result,
      analysisId: analysis._id
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error during analysis' });
  }
};

const getHistory = async (req, res) => {
  const userId = req.user.id;

  try {
    const history = await Analysis.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(history);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching history' });
  }
};

module.exports = { uploadImage, analyzeHandwriting, getHistory };
