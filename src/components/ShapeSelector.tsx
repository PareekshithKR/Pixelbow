import React from 'react';
import { Circle, Square, Zap, Archive as Arc, Banana, Bird, Sparkles, Mountain, Shuffle } from 'lucide-react';

interface ShapeSelectorProps {
  selectedShape: string;
  onShapeSelect: (shape: string) => void;
}

const shapes = [
  { id: 'circle', name: 'Circle', icon: Circle, description: 'Concentric rings of color' },
  { id: 'rectangle', name: 'Rectangle', icon: Square, description: 'Horizontal color bands' },
  { id: 'spiral', name: 'Spiral', icon: Zap, description: 'Hypnotic spiral pattern' },
  { id: 'arc', name: 'Rainbow Arc', icon: Arc, description: 'Classic rainbow arc' },
  { id: 'banana', name: 'Banana Mode', icon: Banana, description: 'Banana-shaped spectrum' },
  { id: 'duck', name: 'Dancing Duck', icon: Bird, description: 'Duck silhouette filled with colors' },
  { id: 'unicorn', name: 'Unicorn Mode', icon: Sparkles, description: 'Magical unicorn shape' },
  { id: 'potato', name: 'Potato Mode', icon: Mountain, description: 'The humble potato, colorized' },
  { id: 'surprise', name: 'Surprise Me!', icon: Shuffle, description: 'Random chaos awaits...' }
];

const ShapeSelector: React.FC<ShapeSelectorProps> = ({ selectedShape, onShapeSelect }) => {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Choose Your Visualization Shape</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {shapes.map((shape) => {
          const IconComponent = shape.icon;
          const isSelected = selectedShape === shape.id;
          
          return (
            <button
              key={shape.id}
              onClick={() => onShapeSelect(shape.id)}
              className={`p-4 rounded-lg text-left transition-all ${
                isSelected
                  ? 'bg-purple-500 text-white ring-2 ring-purple-300'
                  : 'bg-white/20 hover:bg-white/30 text-purple-100'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <IconComponent className="w-5 h-5" />
                <span className="font-medium">{shape.name}</span>
              </div>
              <p className="text-sm opacity-80">{shape.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ShapeSelector;