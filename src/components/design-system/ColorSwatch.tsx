import React from 'react';
import { Typography } from './Typography';
import '../../styles/designSystem.css';

interface ColorSwatchProps {
  color: string;
  name: string;
  hexCode: string;
  className?: string;
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  color,
  name,
  hexCode,
  className = ''
}) => {
  return (
    <div className={className}>
      <div 
        className="h-[150px] rounded-md mb-2" 
        style={{ backgroundColor: color }}
      ></div>
      <Typography variant="body1" weight="medium" color="gray-700">{name}</Typography>
      <Typography variant="body2" color="gray-500">{hexCode}</Typography>
    </div>
  );
};

// Color showcase component showing all PowerDoc colors
export const ColorShowcase: React.FC = () => {
  const colors = [
    { color: '#322266', name: 'Primary Color', hexCode: '# 322266' },
    { color: '#5289BC', name: 'Secondary Color', hexCode: '# 5289BC' },
    { color: '#5289BC', name: 'Supporting Color', hexCode: '# 5289BC' },
    { color: '#E83A6F', name: 'Supporting Color', hexCode: '# E83A6F' },
  ];

  const supportingColors = [
    { color: '#5289BC', name: 'Supporting Color', hexCode: '# 5289BC' },
    { color: '#5289BC', name: 'Supporting Color', hexCode: '# 5289BC' },
    { color: '#E83A6F', name: 'Supporting Color', hexCode: '# E83A6F' },
  ];

  return (
    <div>
      <div className="grid grid-cols-4 gap-4 mb-4">
        {colors.map((colorData, index) => (
          <ColorSwatch
            key={index}
            color={colorData.color}
            name={colorData.name}
            hexCode={colorData.hexCode}
          />
        ))}
      </div>

      {/* Second row of colors */}
      <div className="grid grid-cols-4 gap-4">
        <div className="col-start-2">
          <ColorSwatch
            color={supportingColors[0].color}
            name={supportingColors[0].name}
            hexCode={supportingColors[0].hexCode}
          />
        </div>
        
        <ColorSwatch
          color={supportingColors[1].color}
          name={supportingColors[1].name}
          hexCode={supportingColors[1].hexCode}
        />
        
        <ColorSwatch
          color={supportingColors[2].color}
          name={supportingColors[2].name}
          hexCode={supportingColors[2].hexCode}
        />
      </div>
    </div>
  );
}; 