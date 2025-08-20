import React, { useState } from 'react';
import { Modal } from '../../components/Modal/Modal';
import { Button } from '../../components/Button/Button';

export function ModalExamples() {
  const [isBasicModalOpen, setIsBasicModalOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [isScrollModalOpen, setIsScrollModalOpen] = useState(false);
  const [isSizesModalOpen, setIsSizesModalOpen] = useState(false);
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Modals</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Modal</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Button onClick={() => setIsBasicModalOpen(true)}>
              Open Basic Modal
            </Button>
            <Modal
              isOpen={isBasicModalOpen}
              onClose={() => setIsBasicModalOpen(false)}
              title="Basic Modal"
            >
              <p>This is a basic modal with a title and close button.</p>
              <p>Click outside or press ESC to close.</p>
            </Modal>
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Custom Modal</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Button 
              color="primary"
              onClick={() => setIsCustomModalOpen(true)}
            >
              Open Custom Modal
            </Button>
            <Modal
              isOpen={isCustomModalOpen}
              onClose={() => setIsCustomModalOpen(false)}
              title="Custom Modal"
              size="lg"
              footer={
                <>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsCustomModalOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    color="primary"
                    onClick={() => setIsCustomModalOpen(false)}
                  >
                    Confirm
                  </Button>
                </>
              }
            >
              <div>
                <h4 style={{ marginBottom: '1rem' }}>Custom Content</h4>
                <p>This modal has:</p>
                <ul style={{ listStyle: 'inside', marginTop: '0.5rem' }}>
                  <li>Custom size (large)</li>
                  <li>Custom footer with actions</li>
                  <li>Rich content</li>
                </ul>
              </div>
            </Modal>
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Scrolling Content</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Button 
              color="secondary"
              onClick={() => setIsScrollModalOpen(true)}
            >
              Open Scrolling Modal
            </Button>
            <Modal
              isOpen={isScrollModalOpen}
              onClose={() => setIsScrollModalOpen(false)}
              title="Scrolling Content"
              scrollBehavior="inside"
            >
              {Array.from({ length: 20 }).map((_, index) => (
                <p key={index} style={{ marginBottom: '1rem' }}>
                  This is paragraph {index + 1} with some content to demonstrate scrolling behavior.
                  The content will scroll inside the modal while the header and footer remain fixed.
                </p>
              ))}
            </Modal>
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Modal Sizes</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {(['sm', 'md', 'lg', 'xl', 'full'] as const).map((size) => (
              <Button
                key={size}
                variant="outline"
                onClick={() => setIsSizesModalOpen(true)}
              >
                {size.toUpperCase()} Modal
              </Button>
            ))}
            <Modal
              isOpen={isSizesModalOpen}
              onClose={() => setIsSizesModalOpen(false)}
              title="Different Sizes"
              size="xl"
            >
              <div style={{ textAlign: 'center' }}>
                <p>Modals come in different sizes:</p>
                <ul style={{ 
                  listStyle: 'none', 
                  display: 'flex', 
                  justifyContent: 'center',
                  gap: '1rem',
                  marginTop: '1rem'
                }}>
                  <li>SM (24rem)</li>
                  <li>MD (32rem)</li>
                  <li>LG (48rem)</li>
                  <li>XL (64rem)</li>
                  <li>Full (viewport)</li>
                </ul>
              </div>
            </Modal>
          </div>
        </div>
      </div>
    </section>
  );
}
