import mongoose from 'mongoose';
const videoSchema = new mongoose.Schema({
    title: String,
    description: String,
    filename: String,
    likes: { type:Number, default:0 },
    comments: [{ user: String, comment: String }]
}, { timestamps:true });
export default mongoose.model('Video', videoSchema);
