const express = require('express');
const multer = require('multer');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

cors = require('cors');

const corsOptions = {
  origin: '*', // Adjust this to your frontend URL
  optionsSuccessStatus: 200,
};
const app = express();
const upload = multer({ dest: 'uploads/' });
app.use(cors(corsOptions));

app.post('/upload', upload.single('video'), (req, res) => {
  console.log('Received file:', req.file);
  const videoId = Date.now().toString();
  const inputPath = req.file.path;
  const outputDir = path.join(__dirname, 'hls', videoId);
  const outputPath = path.join(outputDir, 'output.m3u8');

  fs.mkdirSync(outputDir, { recursive: true });

  const command = `ffmpeg -i ${inputPath} -profile:v baseline -level 3.0 \
    -start_number 0 -hls_time 10 -hls_list_size 0 -f hls ${outputPath}`;

  exec(command, (err) => {
    if (err) {
      console.error('FFmpeg error:', err);
      return res.status(500).json({ error: 'Transcoding failed' });
    }
    res.json({ playlist: `/videos/${videoId}/output.m3u8` });
  });
});

app.get('/health', (req, res) => {
  res.send('Server is healthy');
})

app.use('/videos', express.static(path.join(__dirname, 'hls')));

app.listen(5000, () => console.log('Backend running at http://localhost:5000'));
