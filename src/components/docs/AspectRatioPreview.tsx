import * as React from 'react';
import { AspectRatio } from '../ui/AspectRatio';

const wide = (ratio: number) => (
  <div style={{ width: '100%', maxWidth: 400 }}>
    <AspectRatio ratio={ratio} />
  </div>
);
const tall = (ratio: number, width = 240) => (
  <div style={{ width: '100%', maxWidth: width }}>
    <AspectRatio ratio={ratio} />
  </div>
);

export const AspectRatioDefault = () => wide(16 / 9);
export const AspectRatio43 = () => wide(4 / 3);
export const AspectRatio32 = () => wide(3 / 2);
export const AspectRatioSquare = () => tall(1, 280);
export const AspectRatio34 = () => tall(3 / 4);
export const AspectRatio23 = () => tall(2 / 3);
export const AspectRatio916 = () => tall(9 / 16, 180);
export const AspectRatio219 = () => wide(21 / 9);
export const AspectRatio21 = () => wide(2);
