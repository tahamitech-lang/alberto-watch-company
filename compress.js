const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// images Folder ka rasta
const inputDir = path.join(__dirname, 'images');

async function run() {
  // images Folder me jo jo Files hain, un ki List banao
  const files = fs.readdirSync(inputDir);

  for (const file of files) {
    const lower = file.toLowerCase();

    // Sirf in wali Images ko pakro - .jpg, .jpeg, .png, .jfif
    if (
      lower.endsWith('.jpg') ||
      lower.endsWith('.jpeg') ||
      lower.endsWith('.png') ||
      lower.endsWith('.jfif')
    ) {
      const inputPath = path.join(inputDir, file);
      const name = path.parse(file).name;
      const outputPath = path.join(inputDir, name + '.webp');

      // WebP banao, Quality 75 rakhi hai - Size chhota, Quality achi
      await sharp(inputPath).webp({ quality: 75 }).toFile(outputPath);

      console.log('Ho gaya: ' + file + ' -> ' + name + '.webp');
    }
  }

  console.log('Sab khatam - Saari images WebP ban gayi!');
}

run();