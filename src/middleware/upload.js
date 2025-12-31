import multer from "multer";
import { UPLOADS_DIR } from "../utils/data.js";

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const ts = Date.now();
    const safe = file.originalname.replace(/[^a-z0-9.\-]/gi, "_");
    cb(null, `${ts}-${safe}`);
  },
});

export const upload = multer({ storage });
