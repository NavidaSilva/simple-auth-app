import express from 'express';
import { updateProfile, deleteUser } from '../controllers/user.controller.js';
import multer from 'multer';
import fs from 'fs';
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');
import {verifyToken} from '../utils/verifyUser.js'
const router = express.Router();
import { upload } from "../config/cloudinary.js"; // <-- new import




/* ---------- UPDATE PROFILE (text + image) ---------- */
router.put('/update/:id', verifyToken ,  upload.single('profilePicture') , updateProfile, );

router.delete('/delete/:id', verifyToken ,  deleteUser ); 



export default router;