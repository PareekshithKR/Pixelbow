import React, { useMemo } from 'react';
import { BarChart3 } from 'lucide-react';
import { ColorData } from '../types';

interface ColorAnalysisTableProps {
  colorData: ColorData[];
  physicsGoneWrong: boolean;
}

const ColorAnalysisTable: React.FC<ColorAnalysisTableProps> = ({ colorData, physicsGoneWrong }) => {
  const sortedColors = useMemo(() => {
    return [...colorData].sort((a, b) => 
      physicsGoneWrong ? a.wavelength - b.wavelength : b.wavelength - a.wavelength
    );
  }, [colorData, physicsGoneWrong]);

  const totalPixels = useMemo(() => {
    return colorData.reduce((sum, color) => sum + color.pixelCount, 0);
  }, [colorData]);

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <BarChart3 className="w-5 h-5" />
        Color Analysis Data
        {physicsGoneWrong && <span className="text-red-400">(Reversed!)</span>}
      </h3>
      
      <div className="bg-white/20 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/30">
              <tr>
                <th className="px-4 py-3 text-left">Color</th>
                <th className="px-4 py-3 text-left">RGB Values</th>
                <th className="px-4 py-3 text-left">Hex Code</th>
                <th className="px-4 py-3 text-left">Wavelength (nm)</th>
                <th className="px-4 py-3 text-left">Pixel Count</th>
                <th className="px-4 py-3 text-left">Percentage</th>
                <th className="px-4 py-3 text-left">Color Name</th>
              </tr>
            </thead>
            <tbody>
              {sortedColors.map((color, index) => (
                <tr 
                  key={`${color.rgb.join('-')}`}
                  className="hover:bg-white/10 transition-colors border-b border-white/10"
                >
                  <td className="px-4 py-3">
                    <div 
                      className="w-8 h-8 rounded-lg shadow-md border border-white/30"
                      style={{ backgroundColor: color.hexColor }}
                    />
                  </td>
                  <td className="px-4 py-3 font-mono text-sm">
                    ({color.rgb[0]}, {color.rgb[1]}, {color.rgb[2]})
                  </td>
                  <td className="px-4 py-3 font-mono text-sm">
                    {color.hexColor}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-purple-500/30 rounded text-sm">
                      {color.wavelength.toFixed(1)} nm
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {color.pixelCount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-white/20 rounded-full h-2">
                        <div
                          className="h-full bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full"
                          style={{ width: `${color.percentage}%` }}
                        />
                      </div>
                      <span className="text-sm">{color.percentage.toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium">
                    {color.colorName}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mt-4 text-sm text-purple-300">
        <p>Total pixels analyzed: {totalPixels.toLocaleString()}</p>
        <p>Unique colors found: {colorData.length}</p>
        <p className="mt-2">
          {physicsGoneWrong 
            ? "⚡ Physics Gone Wrong Mode: Colors sorted violet → red (because chaos is fun!)"
            : "🌈 Normal Physics Mode: Colors sorted red → violet (wavelength descending)"
          }
        </p>
      </div>
    </div>
  );
};

export default ColorAnalysisTable;