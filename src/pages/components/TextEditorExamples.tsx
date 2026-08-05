import React from 'react';
import { TextEditor } from '../../components/TextEditor/TextEditor';

export function TextEditorExamples() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
      <h1>Text Editor Component Example</h1>
      <p>
        TextEditor supports: <b>bold</b>, <i>italic</i>, <u>underline</u>, text alignment, change font, change font size, change text color, add URL, add image (resizable), lists, etc.
      </p>
      <TextEditor />
      <div style={{ fontSize: 13, color: '#64748b', marginTop: 16 }}>
        * You can try the features on the toolbar above the editor.
      </div>
    </div>
  );
}
