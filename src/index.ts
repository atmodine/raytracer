import { PNG } from 'pngjs';
import * as fs from 'fs';

const width = 100;
const height = 100;

const png = new PNG({
    width: width,
    height: height,
});

for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
        const idx = (width * y + x) << 2;

        // Gradient calculation: Black top-left to White bottom-right
        const intensity = Math.round(((x / (width - 1)) + (y / (height - 1))) / 2 * 255);

        png.data[idx] = intensity;     // Red
        png.data[idx + 1] = intensity; // Green
        png.data[idx + 2] = intensity; // Blue
        png.data[idx + 3] = 255;       // Alpha
    }
}

png.pack().pipe(fs.createWriteStream('gradient.png'));
console.log('gradient.png created');
