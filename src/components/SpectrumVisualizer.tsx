import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { Loader, Eye } from 'lucide-react';
import { ColorData } from '../types';
import { drawCircle, drawRectangle, drawSpiral, drawArc, drawBanana, drawDuck, drawUnicorn, drawPotato } from '../utils/shapeDrawers';

interface SpectrumVisualizerProps {
  colorData: ColorData[];
  shape: string;
  physicsGoneWrong: boolean;
  isAnalyzing: boolean;
}

const SpectrumVisualizer = forwardRef<HTMLCanvasElement, SpectrumVisualizerProps>(
  ({ colorData, shape, physicsGoneWrong, isAnalyzing }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useImperativeHandle(ref, () => canvasRef.current!, []);

    useEffect(() => {
      if (!canvasRef.current || colorData.length === 0) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set canvas size
      canvas.width = 800;
      canvas.height = 600;

      // Clear canvas
      ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Sort colors by wavelength
      const sortedColors = [...colorData].sort((a, b) => 
        physicsGoneWrong ? a.wavelength - b.wavelength : b.wavelength - a.wavelength
      );

      // Draw shape
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const maxRadius = Math.min(canvas.width, canvas.height) * 0.4;

      switch (shape) {
        case 'circle':
          drawCircle(ctx, sortedColors, centerX, centerY, maxRadius);
          break;
        case 'rectangle':
          drawRectangle(ctx, sortedColors, canvas.width, canvas.height);
          break;
        case 'spiral':
          drawSpiral(ctx, sortedColors, centerX, centerY, maxRadius);
          break;
        case 'arc':
          drawArc(ctx, sortedColors, centerX, centerY, maxRadius);
          break;
        case 'banana':
          drawBanana(ctx, sortedColors, centerX, centerY, maxRadius);
          break;
        case 'duck':
          drawDuck(ctx, sortedColors, centerX, centerY, maxRadius);
          break;
        case 'unicorn':
          drawUnicorn(ctx, sortedColors, centerX, centerY, maxRadius);
          break;
        case 'potato':
          drawPotato(ctx, sortedColors, centerX, centerY, maxRadius);
          break;
        default:
          drawCircle(ctx, sortedColors, centerX, centerY, maxRadius);
      }

    }, [colorData, shape, physicsGoneWrong]);

    if (isAnalyzing) {
      return (
        <div className="text-center py-12">
          <Loader className="w-8 h-8 animate-spin mx-auto mb-4 text-purple-400" />
          <p className="text-lg">Analyzing your image's spectral fingerprint...</p>
        </div>
      );
    }

    if (colorData.length === 0) {
      return (
        <div className="text-center py-12 text-purple-300">
          <Eye className="w-12 h-12 mx-auto mb-4" />
          <p className="text-lg">Upload an image to see its spectrum visualization</p>
        </div>
      );
    }

    return (
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-4">
          Spectrum Visualization: {shape.charAt(0).toUpperCase() + shape.slice(1)} Mode
          {physicsGoneWrong && <span className="text-red-400 ml-2">(Physics Broken!)</span>}
        </h3>
        <div className="bg-slate-900 rounded-lg p-4 inline-block">
          <canvas
            ref={canvasRef}
            className="max-w-full h-auto rounded-lg shadow-2xl"
          />
        </div>
        <p className="text-sm text-purple-300 mt-4">
          Colors ordered by wavelength: {physicsGoneWrong ? 'Violet → Red (Chaos Mode!)' : 'Red → Violet (Physics Mode)'}
        </p>
      </div>
    );
  }
);

SpectrumVisualizer.displayName = 'SpectrumVisualizer';

export default SpectrumVisualizer;