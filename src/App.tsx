import React, { useState, useRef, useCallback } from 'react';
import { Upload, Download, Shuffle, Zap, Camera, Palette } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import ShapeSelector from './components/ShapeSelector';
import SpectrumVisualizer from './components/SpectrumVisualizer';
import ColorAnalysisTable from './components/ColorAnalysisTable';
import SassyCommentary from './components/SassyCommentary';
import { analyzeImageColors } from './utils/colorAnalysis';
import { ColorData } from './types';

function App() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [colorData, setColorData] = useState<ColorData[]>([]);
  const [selectedShape, setSelectedShape] = useState<string>('circle');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [physicsGoneWrong, setPhysicsGoneWrong] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = useCallback(async (imageUrl: string) => {
    setUploadedImage(imageUrl);
    setIsAnalyzing(true);
    
    try {
      const colors = await analyzeImageColors(imageUrl);
      setColorData(colors);
    } catch (error) {
      console.error('Error analyzing image:', error);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const handleShapeSelect = useCallback((shape: string) => {
    if (shape === 'surprise') {
      const shapes = ['circle', 'rectangle', 'spiral', 'arc', 'banana', 'duck', 'unicorn', 'potato'];
      const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
      setSelectedShape(randomShape);
    } else {
      setSelectedShape(shape);
    }
  }, []);

  const downloadVisualization = useCallback(() => {
    if (canvasRef.current) {
      const link = document.createElement('a');
      link.download = `spectrum-${selectedShape}-${Date.now()}.png`;
      link.href = canvasRef.current.toDataURL();
      link.click();
    }
  }, [selectedShape]);

  const togglePhysicsMode = useCallback(() => {
    setPhysicsGoneWrong(!physicsGoneWrong);
  }, [physicsGoneWrong]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Header */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Palette className="w-8 h-8 text-purple-400" />
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Spectrum Analyzer
            </h1>
            <Zap className="w-8 h-8 text-cyan-400" />
          </div>
          <p className="text-lg md:text-xl text-purple-200 max-w-3xl mx-auto">
            Turn your images into wavelength-ordered spectral visualizations with sassy AI commentary. 
            Because physics should be fun and slightly ridiculous.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Image Upload */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
              <ImageUploader onImageUpload={handleImageUpload} />
            </div>

            {/* Shape Selector */}
            {uploadedImage && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                <ShapeSelector 
                  selectedShape={selectedShape} 
                  onShapeSelect={handleShapeSelect} 
                />
              </div>
            )}

            {/* Controls */}
            {colorData.length > 0 && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={togglePhysicsMode}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                      physicsGoneWrong
                        ? 'bg-red-500 hover:bg-red-600 text-white'
                        : 'bg-purple-500 hover:bg-purple-600 text-white'
                    }`}
                  >
                    <Zap className="w-4 h-4" />
                    {physicsGoneWrong ? 'Fix Physics' : 'Break Physics'}
                  </button>
                  
                  <button
                    onClick={downloadVisualization}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-medium transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                  
                  <button
                    onClick={() => handleShapeSelect('surprise')}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-lg font-medium transition-all"
                  >
                    <Shuffle className="w-4 h-4" />
                    Surprise Me!
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Original Image Preview */}
            {uploadedImage && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  Original Image
                </h3>
                <img
                  src={uploadedImage}
                  alt="Uploaded"
                  className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                />
              </div>
            )}

            {/* Sassy Commentary */}
            {colorData.length > 0 && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                <SassyCommentary 
                  colorData={colorData} 
                  selectedShape={selectedShape}
                  physicsGoneWrong={physicsGoneWrong}
                />
              </div>
            )}
          </div>
        </div>

        {/* Spectrum Visualization */}
        {colorData.length > 0 && (
          <div className="mt-8 bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <SpectrumVisualizer
              ref={canvasRef}
              colorData={colorData}
              shape={selectedShape}
              physicsGoneWrong={physicsGoneWrong}
              isAnalyzing={isAnalyzing}
            />
          </div>
        )}

        {/* Color Analysis Table */}
        {colorData.length > 0 && (
          <div className="mt-8 bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <ColorAnalysisTable 
              colorData={colorData} 
              physicsGoneWrong={physicsGoneWrong}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;