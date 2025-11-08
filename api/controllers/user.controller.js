import User from '../models/user.model.js';
import bcryptjs from 'bcryptjs';
import mongoose from 'mongoose'; // ← ADD THIS LINE
import { errorHandler } from '../utils/error.js';
// controllers/user.controller.js



// controllers/user.controller.js

export const updateProfile = async (req, res, next) => {
  try {
    const updates = {
      username: req.body.username,
      email: req.body.email,
    };

    if (req.file && req.file.path) {
      // Cloudinary gives a secure URL in req.file.path
      updates.profilePicture = req.file.path;
    }

    if (req.body.password) {
      updates.password = req.body.password;
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true }
    );

    res.status(200).json(updatedUser);
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (req, res, next) => {
  if ( req.user.id !== req.params.id) {
    return next ( errorHandler(401, 'You can delete only your account'));
  }

  try {
    await User.findByIdAndDelete(req.params.id);
res.status(200).json('User has been deleted');
  } catch (error) {
   next(error) 
  }
}