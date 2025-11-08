import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express'
import mongoose  from 'mongoose'
import dotenv from 'dotenv'
import userRoutes from './routes/user.route.js'
import authRoutes from './routes/auth.route.js'
import cookieParser from 'cookie-parser'; 

dotenv.config();

mongoose.connect(process.env.MONGO).then(() => {
    console.log('connected to mongodb');
}).catch ((err) => {
    console.log(err);
})

const __dirname = path.resolve();

const app = express();

app.use(cookieParser());

app.use(express.json())

app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});


// Serve React build folder in production
if (process.env.NODE_ENV === "production") { //ensures you only serve the built React app when deployed.During local development, you’ll still run your frontend with npm run dev
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  // Serve static files from client/build
  app.use(express.static(path.join(__dirname, "../client/dist"))); // or "../client/build" if using CRA

  // Catch-all route to serve index.html
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/dist/index.html"));
  });
}

//middleware
app.use((err, req, res, next) => {
    const statusCode  = err.statusCode || 500;
    const message = err.message || "internal server error";

    return res.status(statusCode).json({
        success: false ,
        message, 
        statusCode,
    })
})


//4.16 
