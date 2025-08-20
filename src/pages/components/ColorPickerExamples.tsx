import React, { useState } from 'react';
import { ColorPicker } from '../../components/ColorPicker/ColorPicker';

export function ColorPickerExamples() {
  const [color, setColor] = useState<string>();
  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 24 }}>
      <h2>ColorPicker Component Example</h2>
      <p>Chọn màu sắc cho nội dung hoặc giao diện.</p>
      <ColorPicker value={color} onChange={setColor} label="Chọn màu" />
      <div style={{ marginTop: 16, fontSize: 16 }}>
        <span>Màu đã chọn: </span>
        <span style={{ display: 'inline-block', width: 24, height: 24, background: color, border: '1px solid #e2e8f0', borderRadius: 4, verticalAlign: 'middle' }} />
        <span style={{ marginLeft: 8 }}>{color}</span>
      </div>
    </div>
  );
}
