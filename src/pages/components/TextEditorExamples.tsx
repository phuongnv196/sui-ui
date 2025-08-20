import React from 'react';
import { TextEditor } from '../../components/TextEditor/TextEditor';

export function TextEditorExamples() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
      <h1>Text Editor Component Example</h1>
      <p>
        TextEditor hỗ trợ: <b>in đậm</b>, <i>in nghiêng</i>, <u>gạch dưới</u>, căn lề, đổi font chữ, đổi cỡ chữ, đổi màu chữ, thêm URL, thêm hình ảnh (có thể resize), danh sách, v.v...
      </p>
      <TextEditor />
      <div style={{ fontSize: 13, color: '#64748b', marginTop: 16 }}>
        * Bạn có thể thử các chức năng trên thanh công cụ phía trên khung soạn thảo.
      </div>
    </div>
  );
}
