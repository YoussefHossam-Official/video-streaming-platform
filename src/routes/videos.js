import { Router } from 'express';
import Video from '../models/Video.js';
import multer from 'multer';
import fs from 'fs';
const router = Router();
const upload = multer({ dest:'uploads/' });

router.post('/upload', upload.single('video'), async (req,res)=>{
    const { title, description } = req.body;
    const video = await Video.create({ title, description, filename:req.file.filename });
    res.status(201).json(video);
});

router.get('/', async (req,res)=>{
    const videos = await Video.find();
    res.json(videos);
});

router.get('/stream/:filename', (req,res)=>{
    const path = `uploads/${req.params.filename}`;
    if(!fs.existsSync(path)) return res.status(404).send('Not found');
    res.sendFile(path, { root:'./' });
});

router.post('/like/:id', async (req,res)=>{
    const video = await Video.findById(req.params.id);
    if(!video) return res.status(404).send('Video not found');
    video.likes+=1; await video.save();
    res.json(video);
});

router.post('/comment/:id', async (req,res)=>{
    const { user, comment } = req.body;
    const video = await Video.findById(req.params.id);
    if(!video) return res.status(404).send('Video not found');
    video.comments.push({ user, comment }); await video.save();
    res.json(video);
});

export default router;
