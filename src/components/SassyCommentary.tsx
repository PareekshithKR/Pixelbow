import React, { useMemo } from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { ColorData } from '../types';

interface SassyCommentaryProps {
  colorData: ColorData[];
  selectedShape: string;
  physicsGoneWrong: boolean;
}

const SassyCommentary: React.FC<SassyCommentaryProps> = ({ 
  colorData, 
  selectedShape, 
  physicsGoneWrong 
}) => {
  const commentary = useMemo(() => {
    if (colorData.length === 0) return "Waiting for your masterpiece...";

    const totalPixels = colorData.reduce((sum, color) => sum + color.pixelCount, 0);
    const dominantColor = colorData.reduce((max, color) => 
      color.pixelCount > max.pixelCount ? color : max
    );
    const dominantPercentage = dominantColor.percentage;

    // Easter eggs
    if (dominantPercentage > 50) {
      return `🎨 This image is monochrome chic! ${dominantColor.colorName} has conquered ${dominantPercentage.toFixed(1)}% of your pixels. Such dominance!`;
    }

    if (colorData.length > 50 && Math.max(...colorData.map(c => c.percentage)) < 10) {
      return "🌈 You have discovered the mythical rainbow potato! Your image has achieved perfect color chaos with no single color dominating. Nature is impressed.";
    }

    const blackishColors = colorData.filter(c => 
      c.rgb[0] < 50 && c.rgb[1] < 50 && c.rgb[2] < 50
    );
    const whiteishColors = colorData.filter(c => 
      c.rgb[0] > 200 && c.rgb[1] > 200 && c.rgb[2] > 200
    );
    
    if (blackishColors.length + whiteishColors.length > colorData.length * 0.7) {
      return "🌑 You have entered the void... bring snacks. Your image is mostly living in the black and white dimension.";
    }

    // Shape-specific commentary
    const shapeComments = {
      circle: `Behold, the majestic colors of your image... now in perfectly circular formation! ${dominantColor.colorName} is leading this cosmic dance.`,
      rectangle: `Your colors have been organized into neat rectangular bands because apparently we needed more order in this chaos. ${dominantColor.colorName} is the boss here.`,
      spiral: `This is your brain on physics... spinning into a beautiful spiral of ${colorData.length} colors. Don't stare too long!`,
      arc: `Classic rainbow arc mode activated! Mother Nature called and said your ${dominantColor.colorName} is showing off.`,
      banana: `🍌 Banana mode engaged! Your ${colorData.length} colors now live in the most aerodynamic fruit shape known to science.`,
      duck: `🦆 Quack! Your colors have been duck-ified. This majestic waterfowl is now ${dominantPercentage.toFixed(1)}% ${dominantColor.colorName}.`,
      unicorn: `🦄 Unicorn mode: Because regular horses can't handle this level of color magic. ${dominantColor.colorName} is the most mythical shade here.`,
      potato: `🥔 Potato mode activated! The humble potato has been blessed with ${colorData.length} colors. ${dominantColor.colorName} makes it extra fancy.`
    };

    let baseComment = shapeComments[selectedShape as keyof typeof shapeComments] || 
      `Your image has been transformed into ${selectedShape} shape with ${colorData.length} unique colors!`;

    // Physics mode additions
    if (physicsGoneWrong) {
      baseComment += " ⚡ Physics Gone Wrong mode means we're doing everything backwards because chaos is more fun!";
    }

    // Add some color personality
    const colorPersonalities = {
      red: "violent crimson", scarlet: "scandalous scarlet", orange: "outrageous orange",
      yellow: "yelling yellow", green: "gorgeous green", blue: "bold blue",
      purple: "pompous purple", violet: "violent violet", pink: "pretty in pink",
      brown: "beautiful brown", black: "bold black", white: "wild white",
      gray: "gorgeous gray", grey: "gorgeous grey"
    };

    const personalityColor = Object.keys(colorPersonalities).find(color => 
      dominantColor.colorName.toLowerCase().includes(color)
    );

    if (personalityColor) {
      baseComment += ` Featuring ${dominantPercentage.toFixed(1)}% ${colorPersonalities[personalityColor as keyof typeof colorPersonalities]}!`;
    }

    return baseComment;
  }, [colorData, selectedShape, physicsGoneWrong]);

  return (
    <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-6 border border-purple-300/30">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircle className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold">Sassy AI Commentary</h3>
        <Sparkles className="w-4 h-4 text-pink-400" />
      </div>
      
      <div className="bg-white/10 rounded-lg p-4">
        <p className="text-lg leading-relaxed text-purple-100">
          {commentary}
        </p>
      </div>
      
      {colorData.length > 0 && (
        <div className="mt-4 text-sm text-purple-300">
          <p>
            💡 Pro tip: Try different shapes to see how your colors behave in various forms. 
            The "Surprise Me" button is for the truly adventurous!
          </p>
        </div>
      )}
    </div>
  );
};

export default SassyCommentary;