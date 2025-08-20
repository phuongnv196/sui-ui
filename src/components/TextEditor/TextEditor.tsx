
import React, { useRef, useState } from 'react';
import './TextEditor.module.css';
import { Button } from '../Button/Button';
import { ColorPicker } from '../ColorPicker/ColorPicker';
import { Dropdown } from '../Dropdown/Dropdown';
import Icon from '../Icon/Icon';

const FONT_SIZES = [12, 14, 16, 18, 20, 24, 28, 32, 36];
const FONTS = [
  'Arial', 'Georgia', 'Times New Roman', 'Courier New', 'Verdana', 'Tahoma', 'Trebuchet MS', 'Impact'
];

export const TextEditor: React.FC = () => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState<string>();

  // Command handler
  const exec = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  // Image insert handler (upload from computer)
  const handleImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async (e: any) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        // Create a wrapper div for resizable image
        const wrapper = document.createElement('div');
        wrapper.contentEditable = 'false';
        wrapper.style.display = 'inline-block';
        wrapper.style.resize = 'both';
        wrapper.style.overflow = 'auto';
        wrapper.style.maxWidth = '100%';
        wrapper.style.border = '1px solid #e2e8f0';
        wrapper.style.borderRadius = '4px';
        wrapper.style.margin = '4px 0';

        const img = document.createElement('img');
        img.src = ev.target?.result as string;
        img.style.maxWidth = '100%';
        img.style.height = 'auto';
        img.style.display = 'block';
        wrapper.appendChild(img);

        // Insert wrapper at caret
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0) {
          sel.getRangeAt(0).insertNode(wrapper);
        } else if (editorRef.current) {
          editorRef.current.appendChild(wrapper);
        }
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  // URL insert handler
  const handleLink = () => {
    const url = prompt('Nhập URL:');
    if (url) exec('createLink', url);
  };

  // Font size handler
  const handleFontSize = (e: React.ChangeEvent<HTMLSelectElement>) => {
    exec('fontSize', e.target.value);
  };

  // Font family handler
  const handleFont = (e: React.ChangeEvent<HTMLSelectElement>) => {
    exec('fontName', e.target.value);
  };

  // Color handler
  const handleColor = (color: string) => {
    setColor(color);
    exec('foreColor', color);
  };

  return (
    <div className="text-editor-root">
      <div className="text-editor-toolbar" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Button size="sm" variant="ghost" onClick={() => exec('bold')} title="In đậm"><Icon name="format_bold" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('italic')} title="In nghiêng"><Icon name="format_italic" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('underline')} title="Gạch dưới"><Icon name="format_underlined" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('justifyLeft')} title="Căn trái"><Icon name="format_align_left" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('justifyCenter')} title="Căn giữa"><Icon name="format_align_center" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('justifyRight')} title="Căn phải"><Icon name="format_align_right" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('insertUnorderedList')} title="Danh sách chấm"><Icon name="format_list_bulleted" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('insertOrderedList')} title="Danh sách số"><Icon name="format_list_numbered" /></Button>
        <Button size="sm" variant="ghost" onClick={handleLink} title="Thêm URL"><Icon name="link" /></Button>
        <Button size="sm" variant="ghost" onClick={handleImage} title="Thêm hình ảnh"><Icon name="image" /></Button>
        <Dropdown
          trigger={<Button size="sm" variant="outline">Font chữ</Button>}
          items={FONTS.map(font => ({ id: font, label: font, onClick: () => exec('fontName', font) }))}
        />
        <Dropdown
          trigger={<Button size="sm" variant="outline">Cỡ chữ</Button>}
          items={FONT_SIZES.map(size => ({ id: size, label: `${size}px`, onClick: () => exec('fontSize', String(size)) }))}
        />
        <ColorPicker
          label={undefined}
          onChange={handleColor}
          buttonStyle={{ width: 32, height: 32, minWidth: 32, minHeight: 32, padding: 0 }}
          value={color}
        />
      </div>
      <div
        className="text-editor-content"
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        spellCheck={false}
        style={{ minHeight: 200, border: '1px solid #e2e8f0', borderRadius: 6, padding: 12, marginTop: 8 }}
      />
    </div>
  );
};
