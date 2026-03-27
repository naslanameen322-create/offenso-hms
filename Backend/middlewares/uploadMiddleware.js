import multer from 'multer';
import path from 'path';

// Storage config
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/reports/');
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

// File filter (optional for now)
const fileFilter = (req, file, cb) => {
  cb(null, true); // allow all (for pentesting later)
};

const upload = multer({ storage, fileFilter });

export default upload;