const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputDir = path.join(__dirname, 'images');

async function run() {
  const files = fs.readdirSync(inputDir);

  for (const file of files) {
    const lower = file.toLowerCase();

    // CHANGE: -temp wali adhoori Files ko chhoro, un ko mat pakro
    if (lower.includes('-temp')) continue;

    if (
      lower.endsWith('.jpg') ||
      lower.endsWith('.jpeg') ||
      lower.endsWith('.png') ||
      lower.endsWith('.jfif') ||
      lower.endsWith('.webp')
    ) {
      const inputPath = path.join(inputDir, file);
      const name = path.parse(file).name;
      const outputPath = path.join(inputDir, name + '.webp');
      const tempPath = path.join(inputDir, name + '-temp.webp');

      // File ko pehle Memory me parho, taake wo Lock na ho
      const buffer = fs.readFileSync(inputPath);
      await sharp(buffer).resize(800).webp({ quality: 70 }).toFile(tempPath);

      // CHANGE: Delete nahi, Copy karo - EBUSY nahi aayega
      fs.copyFileSync(tempPath, outputPath);
      fs.unlinkSync(tempPath);

      console.log('Ho gaya: ' + file + ' -> ' + name + '.webp - Halki ho gayi');
    }
  }

  console.log('Sab khatam - Saari images Chhoti aur Halki WebP ban gayi!');
}

run();