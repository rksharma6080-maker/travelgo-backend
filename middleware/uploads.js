

const path = require("path");
const multer = require("multer");


// ======================
// 🟢 CAB UPLOAD
// ======================
const cabStorage = multer.diskStorage({
  destination: "uploads/cabs",
  filename: (req, file, cb) => {
    cb(
      null,
      file.fieldname + "_" + Date.now() + path.extname(file.originalname)
    );
  }
});

const cabuploads = multer({
  storage: cabStorage
});


// ======================
// 🟢 USER UPLOAD
// ======================
const userStorage = multer.diskStorage({
  destination: "uploads/users",
  filename: (req, file, cb) => {
    cb(
      null,
      file.fieldname + "_" + Date.now() + path.extname(file.originalname)
    );
  }
});

const useruploads = multer({
  storage: userStorage
});


// ======================
// 🟢 BUS / GENERAL UPLOAD
// ======================
const busStorage = multer.diskStorage({
  destination: "uploads/bus",
  filename: (req, file, cb) => {
    cb(
      null,
      file.fieldname + "_" + Date.now() + path.extname(file.originalname)
    );
  }
});

const fileupload = multer({
  storage: busStorage
});


// ======================
// 🟢 DESTINATION UPLOAD (SLIDER IMAGES)
// ======================
const destinationStorage = multer.diskStorage({
  destination: "uploads/destinations",
  filename: (req, file, cb) => {
    cb(
      null,
      file.fieldname + "_" + Date.now() + path.extname(file.originalname)
    );
  }
});

const destinationUpload = multer({
  storage: destinationStorage
});


// ======================
// ✅ SINGLE EXPORT (IMPORTANT)
// ======================
module.exports = {
  cabuploads,
  useruploads,
  fileupload,
  destinationUpload
};