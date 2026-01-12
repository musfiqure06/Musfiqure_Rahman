import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/siteConfig';

interface MatrixColumn {
  id: number;
  left: number;
  duration: number;
  delay: number;
  opacity: number;
  characters: string;
}

const MatrixRain = () => {
  const [columns, setColumns] = useState<MatrixColumn[]>([]);
  const { matrixRain } = siteConfig.animations;

  useEffect(() => {
    if (!matrixRain.enabled) return;

    // Generate random characters for matrix effect
    const generateChars = () => {
      const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
      let result = '';
      for (let i = 0; i < 30; i++) {
        result += chars[Math.floor(Math.random() * chars.length)] + ' ';
      }
      return result;
    };

    // Create columns with random properties
    const newColumns: MatrixColumn[] = [];
    for (let i = 0; i < matrixRain.columns; i++) {
      newColumns.push({
        id: i,
        left: (i / matrixRain.columns) * 100 + Math.random() * 2,
        duration: matrixRain.speed.min + Math.random() * (matrixRain.speed.max - matrixRain.speed.min),
        delay: Math.random() * 5,
        opacity: matrixRain.opacity.min + Math.random() * (matrixRain.opacity.max - matrixRain.opacity.min),
        characters: generateChars(),
      });
    }
    setColumns(newColumns);
  }, [matrixRain]);

  if (!matrixRain.enabled) return null;

  return (
    <div className="matrix-rain">
      {columns.map((column) => (
        <div
          key={column.id}
          className="matrix-column"
          style={{
            left: `${column.left}%`,
            animationDuration: `${column.duration}s`,
            animationDelay: `${column.delay}s`,
            opacity: column.opacity,
          }}
        >
          {column.characters}
        </div>
      ))}
    </div>
  );
};

export default MatrixRain;
