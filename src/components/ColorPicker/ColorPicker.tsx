
import React, { useState, useRef, useEffect } from 'react';
import { Dropdown } from '../Dropdown/Dropdown';
import { Input } from '../Form/Input';
import { Button } from '../Button/Button';
import Icon from '../Icon/Icon';

export interface ColorPickerProps {
  value?: string;
  onChange?: (color: string) => void;
  label?: string;
  style?: React.CSSProperties;
  className?: string;
  disabled?: boolean;
  buttonStyle?: React.CSSProperties;
}

const DEFAULT_COLORS = [
  '#000000', '#FFFFFF', '#F87171', '#FBBF24', '#34D399', '#60A5FA', '#A78BFA', '#F472B6',
  '#64748B', '#F59E42', '#10B981', '#2563EB'
];

export const ColorPicker: React.FC<ColorPickerProps> = ({
  value = '',
  onChange,
  label,
  style,
  className = '',
  disabled = false,
  buttonStyle
}) => {
  const [customColor, setCustomColor] = useState('');
  const [isCustomColorValid, setIsCustomColorValid] = useState(true);

  // Validate color: #RRGGBB, #RGB, or CSS color name
  function isValidColor(str: string) {
    if (!str) return false;
    // Hex
    if (/^#([0-9a-fA-F]{3}){1,2}$/.test(str)) return true;
    // Try CSS color
    const s = document.createElement('span').style;
    s.color = '';
    s.color = str;
    return !!s.color;
  }
  // const [dropdownOpen, setDropdownOpen] = useState(false); // No longer needed
  const [spectrumColor, setSpectrumColor] = useState(value || '#FFFFFF');
  const [hue, setHue] = useState(220); // default blue
  const inputRef = useRef<HTMLInputElement>(null);
  const spectrumRef = useRef<HTMLCanvasElement>(null);
  const spectrumWidth = 180;
  const spectrumHeight = 120;

  // Convert HSV to HEX
  function hsvToHex(h: number, s: number, v: number) {
    const f = (n: number, k = (n + h / 60) % 6) => v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
    const r = Math.round(f(5) * 255);
    const g = Math.round(f(3) * 255);
    const b = Math.round(f(1) * 255);
    return (
      '#' +
      [r, g, b]
        .map(x => x.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase()
    );
  }

  const handleSelect = (color: string) => {
    onChange?.(color);
    setSpectrumColor(color);
    setCustomColor(color); // Update input value
    // setDropdownOpen(false); // removed, let Dropdown handle open state
  };

  const handleCustomInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomColor(val);
    setIsCustomColorValid(isValidColor(val));
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customColor && isValidColor(customColor)) {
      onChange?.(customColor);
      setSpectrumColor(customColor);
      setCustomColor(customColor); // Ensure input stays in sync
    } else {
      setIsCustomColorValid(false);
      console.log('Invalid color format. Please use #RRGGBB, #RGB, or a valid CSS color name.');
    }
  };

  // Draw color spectrum (2D gradient)
  useEffect(() => {
    const canvas = spectrumRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // Horizontal: Saturation (0-1), Vertical: Value (1-0)
    for (let y = 0; y < spectrumHeight; y++) {
      const v = 1 - y / spectrumHeight;
      for (let x = 0; x < spectrumWidth; x++) {
        const s = x / spectrumWidth;
        ctx.fillStyle = hsvToHex(hue, s, v);
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }, [hue, spectrumWidth, spectrumHeight]);

  // Handle spectrum click/drag
  const handleSpectrumPick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const s = Math.min(Math.max(x / spectrumWidth, 0), 1);
    const v = 1 - Math.min(Math.max(y / spectrumHeight, 0), 1);
    const hex = hsvToHex(hue, s, v);
    setSpectrumColor(hex);
    setCustomColor(hex); // Update input value
    onChange?.(hex);
  };

  // Handle hue slider
  const handleHueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHue(Number(e.target.value));
  };

  return (
    <div className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, ...style }}>
      {label && <span style={{ fontSize: 14, marginRight: 4 }}>{label}</span>}
      <Dropdown
        trigger={
          <Button
            type="button"
            variant="outline"
            size="sm"
            style={{
              minWidth: 32,
              minHeight: 32,
              border: '1px solid #e2e8f0',
              background: value || '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: disabled ? 'not-allowed' : 'pointer',
              outline: value === '#fff' ? '1px solid #e2e8f0' : 'none',
              boxShadow: value && value !== '#fff' ? '0 0 0 2px' : undefined,
              ...buttonStyle
            }}
            aria-label={label}
            disabled={disabled}
            // onClick removed, let Dropdown handle open state
          >
            <Icon name="palette" />
          </Button>
        }
        items={[]}
        width={220}
        placement="bottom-start"
        closeOnSelect={false}
        closeOnClickOutside={true}
        disabled={disabled}
        style={{ padding: 0 }}
      >
        <div style={{ padding: 12, minWidth: 180 }}>
          {/* Color spectrum picker */}
          <div style={{ marginBottom: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <canvas
              ref={spectrumRef}
              width={spectrumWidth}
              height={spectrumHeight}
              style={{
                width: spectrumWidth,
                height: spectrumHeight,
                borderRadius: 8,
                border: '1px solid #e2e8f0',
                cursor: 'crosshair',
                display: 'block',
                marginBottom: 8
              }}
              onClick={handleSpectrumPick}
              onMouseDown={e => {
                const move = (ev: MouseEvent) => {
                  const rect = (e.target as HTMLCanvasElement).getBoundingClientRect();
                  const x = ev.clientX - rect.left;
                  const y = ev.clientY - rect.top;
                  const s = Math.min(Math.max(x / spectrumWidth, 0), 1);
                  const v = 1 - Math.min(Math.max(y / spectrumHeight, 0), 1);
                  const hex = hsvToHex(hue, s, v);
                  setSpectrumColor(hex);
                  setCustomColor(hex); // Update input value
                  onChange?.(hex);
                };
                const up = () => {
                  window.removeEventListener('mousemove', move);
                  window.removeEventListener('mouseup', up);
                };
                window.addEventListener('mousemove', move);
                window.addEventListener('mouseup', up);
              }}
            />
            {/* Hue slider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '8px 0' }}>
              <input
                type="range"
                min={0}
                max={359}
                value={hue}
                onChange={handleHueChange}
                style={{ flex: 1, accentColor: spectrumColor, height: 4 }}
                aria-label="Hue"
              />
              <span style={{ width: 24, height: 24, borderRadius: '50%', border: '1px solid #e2e8f0', background: hsvToHex(hue, 1, 1), display: 'inline-block' }} />
            </div>
          </div>
          {/* Swatches */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            {DEFAULT_COLORS.map((color) => (
              <Button
                key={color}
                type="button"
                variant="ghost"
                size="sm"
                title={color}
                disabled={disabled}
                style={{
                  width: 24,
                  height: 24,
                  minWidth: 24,
                  minHeight: 24,
                  borderRadius: '50%',
                  background: color,
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  outline: 'none',
                  margin: 0,
                  padding: 0,
                  boxShadow: value === color ? '0 0 0 2px #FFFFFF33' : undefined
                }}
                onClick={() => handleSelect(color)}
                tabIndex={0}
              >
                {value === color && <Icon name="check" color="#FFFFFF" style={{ fontSize: 16 }} />}
              </Button>
            ))}
          </div>
          {/* Custom color input */}
          <form onSubmit={handleCustomSubmit} style={{ display: 'flex', gap: 6 }}>
            <Input
              ref={inputRef}
              type="text"
              value={customColor}
              onChange={handleCustomInput}
              style={{ flex: 1, fontSize: 14 }}
              error={!isCustomColorValid}
              disabled={disabled}
              placeholder="#FFFFFF"
            />
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              disabled={disabled || !customColor}
              style={{ minWidth: 32, minHeight: 32, padding: 0, borderRadius: '50%' }}
              tabIndex={0}
            >
              <Icon name="check" color={disabled || !customColor ? '#ccc' : isCustomColorValid ? '#2563eb' : '#ef4444'} />
            </Button>
          </form>
        </div>
      </Dropdown>
    </div>
  );
};

export default ColorPicker;
