import React, { useState } from 'react';
import { Drawer } from '../../components/Drawer/Drawer';
import { Button } from '../../components/Button/Button';

export function DrawerExamples() {
  const [isBasicDrawerOpen, setIsBasicDrawerOpen] = useState(false);
  const [isPlacementDrawerOpen, setIsPlacementDrawerOpen] = useState(false);
  const [isSizesDrawerOpen, setIsSizesDrawerOpen] = useState(false);
  const [isCustomDrawerOpen, setIsCustomDrawerOpen] = useState(false);
  const [drawerPlacement, setDrawerPlacement] = useState<'left' | 'right' | 'top' | 'bottom'>('right');
  const [drawerSize, setDrawerSize] = useState<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'>('md');
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Drawers</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Drawer</h3>
          <Button onClick={() => setIsBasicDrawerOpen(true)}>
            Open Basic Drawer
          </Button>
          <Drawer
            isOpen={isBasicDrawerOpen}
            onClose={() => setIsBasicDrawerOpen(false)}
            header={<h3>Basic Drawer</h3>}
          >
            <p>This is a basic drawer with a header and close button.</p>
            <p>Click the overlay or press ESC to close.</p>
          </Drawer>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Drawer Placements</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {(['left', 'right', 'top', 'bottom'] as const).map((placement) => (
              <Button
                key={placement}
                onClick={() => {
                  setDrawerPlacement(placement);
                  setIsPlacementDrawerOpen(true);
                }}
              >
                Open {placement} Drawer
              </Button>
            ))}
          </div>
          <Drawer
            isOpen={isPlacementDrawerOpen}
            onClose={() => setIsPlacementDrawerOpen(false)}
            placement={drawerPlacement}
            header={<h3>{drawerPlacement} Drawer</h3>}
          >
            <p>This drawer opens from the {drawerPlacement}.</p>
            <p>Try different placements to see how they work.</p>
          </Drawer>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Drawer Sizes</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {(['xs', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((size) => (
              <Button
                key={size}
                onClick={() => {
                  setDrawerSize(size);
                  setIsSizesDrawerOpen(true);
                }}
              >
                {size.toUpperCase()} Size
              </Button>
            ))}
          </div>
          <Drawer
            isOpen={isSizesDrawerOpen}
            onClose={() => setIsSizesDrawerOpen(false)}
            size={drawerSize}
            header={<h3>{drawerSize.toUpperCase()} Size Drawer</h3>}
          >
            <p>This drawer uses the {drawerSize} size variant.</p>
            <p>Try different sizes to see how they affect the drawer dimensions.</p>
          </Drawer>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Custom Drawer</h3>
          <Button 
            color="primary"
            onClick={() => setIsCustomDrawerOpen(true)}
          >
            Open Custom Drawer
          </Button>
          <Drawer
            isOpen={isCustomDrawerOpen}
            onClose={() => setIsCustomDrawerOpen(false)}
            placement="right"
            size="md"
            header={
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5em' }}>🛒</span>
                <h3 style={{ margin: 0 }}>Shopping Cart</h3>
              </div>
            }
            footer={
              <div style={{ 
                display: 'flex', 
                justifyContent: 'flex-end',
                gap: '0.5rem'
              }}>
                <Button 
                  variant="outline"
                  onClick={() => setIsCustomDrawerOpen(false)}
                >
                  Continue Shopping
                </Button>
                <Button color="primary">
                  Checkout
                </Button>
              </div>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem',
                borderRadius: '0.5rem',
                backgroundColor: '#f8fafc'
              }}>
                <div style={{ 
                  width: '4rem',
                  height: '4rem',
                  backgroundColor: '#e2e8f0',
                  borderRadius: '0.25rem'
                }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 0.25rem' }}>Product Name</h4>
                  <p style={{ margin: 0, color: '#64748b' }}>Quantity: 1</p>
                </div>
                <div style={{ fontWeight: 'bold' }}>$99.99</div>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                padding: '1rem 0',
                borderTop: '1px solid #e2e8f0'
              }}>
                <span>Subtotal</span>
                <span style={{ fontWeight: 'bold' }}>$99.99</span>
              </div>
            </div>
          </Drawer>
        </div>
      </div>
    </section>
  );
}
