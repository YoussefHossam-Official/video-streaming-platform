import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import userRoutes from './routes/users.js';
import videoRoutes from './routes/videos.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(()=>console.log('DB connected'));

app.use('/api/users', userRoutes);
app.use('/api/videos', videoRoutes);

app.listen(process.env.PORT||5050, ()=>console.log('Video Streaming API running'));
