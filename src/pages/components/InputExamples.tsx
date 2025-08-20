import React from 'react';
import { Input } from '../../components/Form/Input';

export function InputExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Form Inputs</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Inputs</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '1.5rem' 
          }}>
            <Input
              label="Username"
              placeholder="Enter your username"
              helperText="Username must be at least 3 characters"
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              helperText="We'll never share your email with anyone else."
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              error
              errorMessage="Password must be at least 8 characters"
            />
            <Input
              label="Disabled Input"
              placeholder="This input is disabled"
              disabled
              value="Disabled value"
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Input with Icons</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '1.5rem' 
          }}>
            <Input
              label="Search"
              placeholder="Search anything..."
              leftIcon={<span>🔍</span>}
            />
            <Input
              label="Price"
              type="number"
              placeholder="0.00"
              leftIcon={<span>$</span>}
              rightIcon={<span>USD</span>}
            />
            <Input
              label="Website"
              placeholder="Enter your website URL"
              leftIcon={<span>🌐</span>}
              helperText="Include https:// in your URL"
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 000-0000"
              leftIcon={<span>📞</span>}
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Input Sizes</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1.5rem' 
          }}>
            <Input
              size="xs"
              label="Extra Small"
              placeholder="Extra Small Input"
            />
            <Input
              size="sm"
              label="Small"
              placeholder="Small Input"
            />
            <Input
              size="md"
              label="Medium (Default)"
              placeholder="Medium Input"
            />
            <Input
              size="lg"
              label="Large"
              placeholder="Large Input"
            />
            <Input
              size="xl"
              label="Extra Large"
              placeholder="Extra Large Input"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
