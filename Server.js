const express = require('express');
const cors = require('cors');
const ytdl = require('ytdl-core');
const app = express();

// CORS allow karta hai ki aapki website is server se baat kar sake
app.use(cors());

// Route 1: Video ki details nikalne ke liye
app.get('/info', async (req, res) => {
    try {
        const videoUrl = req.query.url;
        if (!videoUrl) {
            return res.status(400).json({ error: 'URL is required' });
        }
        
        const info = await ytdl.getInfo(videoUrl);
        res.json({
            title: info.videoDetails.title,
            thumbnail: info.videoDetails.thumbnails[0].url,
            duration: info.videoDetails.lengthSeconds
        });
    } catch (err) {
        console.error("Info Error:", err);
        res.status(500).json({ error: 'Failed to fetch video details' });
    }
});

// Route 2: Video download karne ke liye
app.get('/download', (req, res) => {
    const videoUrl = req.query.url;
    if (!videoUrl) {
        return res.status(400).send('URL is required');
    }
    
    // Yeh browser ko batata hai ki file download karni hai
    res.header('Content-Disposition', 'attachment; filename="video.mp4"');
    
    // Video ko MP4 format mein download karwana
    ytdl(videoUrl, { format: 'mp4' }).pipe(res);
});

// Server ko start karna
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is successfully running on port ${PORT}`);
});

