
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
  const [savedSelection, setSavedSelection] = useState<Range | null>(null);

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
      setSavedSelection(sel.getRangeAt(0));
    }
    setLinkUrl('');
    setIsLinkModalOpen(true);
  };

  const confirmLink = () => {
    if (linkUrl) {
      if (savedSelection) {
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(savedSelection);
      }
      exec('createLink', linkUrl);
    }
    setIsLinkModalOpen(false);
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
        <Button size="sm" variant="ghost" onClick={() => exec('justifyLeft')} title="Align Left"><Icon name="format_align_left" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('justifyCenter')} title="Align Center"><Icon name="format_align_center" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('justifyRight')} title="Align Right"><Icon name="format_align_right" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('insertUnorderedList')} title="Bullet List"><Icon name="format_list_bulleted" /></Button>
        <Button size="sm" variant="ghost" onClick={() => exec('insertOrderedList')} title="Numbered List"><Icon name="format_list_numbered" /></Button>
        <Button size="sm" variant="ghost" onClick={handleLink} title="Add URL"><Icon name="link" /></Button>
        <Button size="sm" variant="ghost" onClick={handleImage} title="Add Image"><Icon name="image" /></Button>
        <Dropdown
          trigger={<Button size="sm" variant="outline">Font</Button>}
          items={FONTS.map(font => ({ id: font, label: font, onClick: () => exec('fontName', font) }))}
        />
        <Dropdown
          trigger={<Button size="sm" variant="outline">Font Size</Button>}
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
        onClose={() => setIsLinkModalOpen(false)}
        title="Add Link"
        size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsLinkModalOpen(false)}>
              Cancel
            </Button>
            <Button color="primary" onClick={confirmLink}>
              Confirm
            </Button>
          </>
        }
      >
        <div style={{ padding: '16px 0' }}>
          <Input
            autoFocus
            label="URL"
            placeholder="https://example.com"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                confirmLink();
              }
            }}
          />
        </div>
      </Modal>
    </div>
  );
};
