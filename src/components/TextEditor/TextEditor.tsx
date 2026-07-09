
import React, { useRef, useState } from 'react';
import './TextEditor.module.css';
import { Button } from '../Button/Button';
import { ColorPicker } from '../ColorPicker/ColorPicker';
import { Dropdown } from '../Dropdown/Dropdown';
import Icon from '../Icon/Icon';
import { Modal } from '../Modal/Modal';
import { Input } from '../Form/Input';

const FONT_SIZES = [12, 14, 16, 18, 20, 24, 28, 32, 36];
const FONTS = [
  'Arial', 'Georgia', 'Times New Roman', 'Courier New', 'Verdana', 'Tahoma', 'Trebuchet MS', 'Impact'
];

export const TextEditor: React.FC = () => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState<string>();
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [savedRange, setSavedRange] = useState<Range | null>(null);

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
    input.onchange = async (e: Event) => {
      const target = e.target as HTMLInputElement;
      const file = target.files && target.files[0];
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
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      setSavedRange(sel.getRangeAt(0));
    }
    setIsLinkModalOpen(true);
  };

  const submitLink = () => {
    if (savedRange) {
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(savedRange);
      }
    }
    if (linkUrl) exec('createLink', linkUrl);
    setIsLinkModalOpen(false);
    setLinkUrl('');
    setSavedRange(null);
  };

  // Color handler
  const handleColor = (color: string) => {
    setColor(color);
    exec('foreColor', color);
  };

  return (
    <div className="text-editor-root">
      <div className="text-editor-toolbar" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Button size="sm" variant="ghost" onClick={() => exec('bold')} title="Bold"><Icon name="format_bold" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('italic')} title="Italic"><Icon name="format_italic" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('underline')} title="Underline"><Icon name="format_underlined" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('justifyLeft')} title="Align left"><Icon name="format_align_left" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('justifyCenter')} title="Align center"><Icon name="format_align_center" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('justifyRight')} title="Align right"><Icon name="format_align_right" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('insertUnorderedList')} title="Bulleted list"><Icon name="format_list_bulleted" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('insertOrderedList')} title="Numbered list"><Icon name="format_list_numbered" /></Button>
        <Button size="sm" variant="ghost" onClick={handleLink} title="Insert URL"><Icon name="link" /></Button>
        <Button size="sm" variant="ghost" onClick={handleImage} title="Insert image"><Icon name="image" /></Button>
        <Dropdown
          trigger={<Button size="sm" variant="outline">Font family</Button>}
          items={FONTS.map(font => ({ id: font, label: font, onClick: () => exec('fontName', font) }))}
        />
        <Dropdown
          trigger={<Button size="sm" variant="outline">Font size</Button>}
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
      <Modal
        isOpen={isLinkModalOpen}
        onClose={() => {
          setIsLinkModalOpen(false);
          setLinkUrl('');
        }}
        title="Insert URL"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Input
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://..."
            autoFocus
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <Button variant="ghost" onClick={() => {
              setIsLinkModalOpen(false);
              setLinkUrl('');
            }}>Cancel</Button>
            <Button onClick={submitLink}>Insert</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
