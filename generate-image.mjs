import fs from 'node:fs';
import https from 'node:https';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import data from './src/data/informational-video.json' with { type: 'json' };

const __dirname = dirname(fileURLToPath(import.meta.url));

for (const props of data) {
  const maxresUrl = `https://img.youtube.com/vi_webp/${props.youtube_id}/maxresdefault.webp`;
  const mqdefaultUrl = `https://img.youtube.com/vi_webp/${props.youtube_id}/mqdefault.webp`;
  const filePath = join(__dirname, `/public/img/${props.youtube_id}.webp`);

  // Check if file already exists
  if (fs.existsSync(filePath)) {
    console.log(`Image already exists: ${filePath}`);
  } else {
    // Make a HEAD request to the maxresdefault URL
    const req = https.request(maxresUrl, { method: 'HEAD' }, (res) => {
      if (res.statusCode === 404) {
        console.log(`Using hqdefault for ${props.youtube_id}`);
        downloadImage(mqdefaultUrl, filePath);
      } else {
        console.log(`Using maxresdefault for ${props.youtube_id}`);
        downloadImage(maxresUrl, filePath);
      }
    });

    req.on('error', (err) => {
      console.error('Error checking image URL:', err);
    });

    req.end();
  }
}

function downloadImage(url, filePath) {
  https.get(url, (res) => {
    const file = fs.createWriteStream(filePath);
    res.pipe(file);

    file.on('finish', () => {
      file.close();
      console.log('Image downloaded and saved to', filePath);
    });
  }).on('error', (err) => {
    console.error('Error downloading image:', err);
  });
}
