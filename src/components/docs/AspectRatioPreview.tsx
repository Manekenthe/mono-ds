import * as React from 'react';
import { AspectRatio } from '../ui/AspectRatio';

const label: React.CSSProperties = { fontSize: 14, lineHeight: '20px', color: '#A0A0A0', textAlign: 'center' };

const wide = (ratio: number, text: string) => (
  <div style={{ width: '100%', maxWidth: 400 }}>
    <AspectRatio ratio={ratio}>
      <span className="font-mono" style={label}>{text}</span>
    </AspectRatio>
  </div>
);
const tall = (ratio: number, text: string, width = 240) => (
  <div style={{ width: '100%', maxWidth: width }}>
    <AspectRatio ratio={ratio}>
      <span className="font-mono" style={label}>{text}</span>
    </AspectRatio>
  </div>
);

export const AspectRatioDefault = () => wide(16 / 9, "16:9 (Landscape)");
export const AspectRatio43 = () => wide(4 / 3, "4:3 (Landscape)");
export const AspectRatio32 = () => wide(3 / 2, "3:2 (Landscape)");
export const AspectRatioSquare = () => tall(1, "1:1 (Square)", 280);
export const AspectRatio34 = () => tall(3 / 4, "3:4 (Portrait)");
export const AspectRatio23 = () => tall(2 / 3, "2:3 (Portrait)");
export const AspectRatio916 = () => tall(9 / 16, "9:16 (Portrait)", 180);
export const AspectRatio219 = () => wide(21 / 9, "21:9 (Ultrawide)");
export const AspectRatio21 = () => wide(2, "2:1 (Banner)");
