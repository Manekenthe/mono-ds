import * as React from 'react';
import { Slider } from '../ui/Slider';

const box: React.CSSProperties = { width: '100%', maxWidth: 260 };

export function SliderDefault() {
  return (
    <div style={box}>
      <Slider defaultValue={[54]} aria-label="Slider" />
    </div>
  );
}

export function SliderWithLabel() {
  return (
    <div style={box}>
      <Slider label="Volume" defaultValue={[54]} />
    </div>
  );
}

export function SliderWithLabelAndValue() {
  return (
    <div style={box}>
      <Slider label="Opacity" showValue formatValue={(v) => `${v}%`} defaultValue={[54]} />
    </div>
  );
}

export function SliderStep() {
  return (
    <div style={box}>
      <Slider
        aria-label="Speed"
        min={0}
        max={2}
        step={1}
        defaultValue={[1]}
        marks={[
          { value: 0, label: '1x' },
          { value: 1, label: '2x' },
          { value: 2, label: '4x' },
        ]}
      />
    </div>
  );
}

export function SliderRange() {
  return (
    <div style={box}>
      <Slider aria-label="Price" min={0} max={600} step={10} defaultValue={[120, 480]} handleLabels formatValue={(v) => `$${v}`} />
    </div>
  );
}

export function SliderMultiple() {
  return (
    <div style={box}>
      <Slider aria-label="Threshold" defaultValue={[25, 50, 85]} handleLabels formatValue={(v) => `${v}%`} />
    </div>
  );
}

export function SliderVertical() {
  return (
    <div style={{ height: 180 }}>
      <Slider orientation="vertical" inverted defaultValue={[80]} aria-label="Level" />
    </div>
  );
}

export function SliderDisabled() {
  return (
    <div style={box}>
      <Slider disabled defaultValue={[54]} aria-label="Slider disabled" />
    </div>
  );
}
