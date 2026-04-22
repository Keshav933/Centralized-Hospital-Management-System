const multer = require("multer");


const storage = multer.memoryStorage();


const fileFilter = (req, file, cb) => {

  if (
    file.mimetype === "image/jpeg" ||
    file.mimetype === "image/png" ||
    file.mimetype === "application/pdf"
  ) {
    cb(null, true); 

  } else {
    cb(new Error("Only JPG, PNG and PDF files are allowed"), false); 
  }

};


const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, 
  },
});

module.exports = upload;