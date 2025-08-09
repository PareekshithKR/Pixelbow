import { ColorData } from '../types';

// RGB to wavelength approximation (not scientifically perfect, but fun!)
function rgbToWavelength(r: number, g: number, b: number): number {
  // Normalize RGB values
  const nr = r / 255;
  const ng = g / 255;
  const nb = b / 255;

  // Simple hue-based wavelength approximation
  const max = Math.max(nr, ng, nb);
  const min = Math.min(nr, ng, nb);
  const diff = max - min;

  if (diff === 0) {
    // Grayscale - map to middle of spectrum
    const intensity = (nr + ng + nb) / 3;
    return 380 + intensity * 370; // 380-750 nm range
  }

  let hue = 0;
  if (max === nr) {
    hue = ((ng - nb) / diff) % 6;
  } else if (max === ng) {
    hue = (nb - nr) / diff + 2;
  } else {
    hue = (nr - ng) / diff + 4;
  }

  hue *= 60;
  if (hue < 0) hue += 360;

  // Map hue to wavelength (approximate)
  // Red: 0° → 700-635nm
  // Orange: 30° → 635-590nm  
  // Yellow: 60° → 590-560nm
  // Green: 120° → 560-490nm
  // Blue: 240° → 490-450nm
  // Violet: 300° → 450-380nm

  if (hue >= 0 && hue < 30) {
    return 700 - (hue / 30) * 65; // Red to Orange
  } else if (hue >= 30 && hue < 60) {
    return 635 - ((hue - 30) / 30) * 45; // Orange to Yellow
  } else if (hue >= 60 && hue < 120) {
    return 590 - ((hue - 60) / 60) * 30; // Yellow to Green
  } else if (hue >= 120 && hue < 240) {
    return 560 - ((hue - 120) / 120) * 70; // Green to Blue
  } else if (hue >= 240 && hue < 300) {
    return 490 - ((hue - 240) / 60) * 40; // Blue to Violet
  } else {
    return 450 - ((hue - 300) / 60) * 70; // Violet to Red
  }
}

function getColorName(r: number, g: number, b: number): string {
  // Simple color naming based on dominant channel
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  
  if (max - min < 30) {
    // Grayscale
    if (max < 85) return 'Dark Gray';
    if (max < 170) return 'Gray';
    return 'Light Gray';
  }

  if (r > g && r > b) {
    if (g > 100 && b < 100) return 'Orange';
    if (g > 150 && b > 150) return 'Light Pink';
    if (b > 100) return 'Magenta';
    return 'Red';
  }

  if (g > r && g > b) {
    if (r > 100 && b < 100) return 'Yellow-Green';
    if (r > 150 && b < 100) return 'Yellow';
    if (b > 100) return 'Cyan';
    return 'Green';
  }

  if (b > r && b > g) {
    if (r > 100 && g < 100) return 'Purple';
    if (r > 100 && g > 100) return 'Light Blue';
    if (g > 100) return 'Cyan';
    return 'Blue';
  }

  return 'Mixed';
}

export async function analyzeImageColors(imageUrl: string): Promise<ColorData[]> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        const colorMap = new Map<string, number>();

        // Sample every nth pixel for performance (adjust based on image size)
        const sampleRate = Math.max(1, Math.floor((img.width * img.height) / 10000));
        
        for (let i = 0; i < pixels.length; i += 4 * sampleRate) {
          const r = pixels[i];
          const g = pixels[i + 1];
          const b = pixels[i + 2];
          const a = pixels[i + 3];

          // Skip transparent pixels
          if (a < 128) continue;

          const colorKey = `${r}-${g}-${b}`;
          colorMap.set(colorKey, (colorMap.get(colorKey) || 0) + 1);
        }

        // Convert to ColorData array
        const totalPixels = Array.from(colorMap.values()).reduce((sum, count) => sum + count, 0);
        const colorData: ColorData[] = [];

        colorMap.forEach((count, colorKey) => {
          const [r, g, b] = colorKey.split('-').map(Number);
          const wavelength = rgbToWavelength(r, g, b);
          const hexColor = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
          const colorName = getColorName(r, g, b);
          const percentage = (count / totalPixels) * 100;

          colorData.push({
            rgb: [r, g, b],
            hexColor,
            pixelCount: count,
            percentage,
            wavelength,
            colorName
          });
        });

        // Sort by pixel count and take top colors if too many
        colorData.sort((a, b) => b.pixelCount - a.pixelCount);
        
        // Limit to top 50 colors for performance
        const limitedColorData = colorData.slice(0, 50);
        
        resolve(limitedColorData);
      } catch (error) {
        reject(error);
      }
    };

    img.onerror = () => {
      reject(new Error('Could not load image'));
    };

    img.src = imageUrl;
  });
}