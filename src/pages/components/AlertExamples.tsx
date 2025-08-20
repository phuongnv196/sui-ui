import React, { useState } from 'react';
import { Alert } from '../../components/Alert/Alert';

export function AlertExamples() {
  const [showAlert, setShowAlert] = useState(true);
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Alerts</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Alerts</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr',
            gap: '1rem' 
          }}>
            {showAlert && (
              <Alert 
                color="info" 
                title="Welcome!"
                closable 
                onClose={() => setShowAlert(false)}
              >
                This is a closable info alert with a title. Click the close button to dismiss it.
              </Alert>
            )}
            <Alert color="success">
              This is a simple success alert without title.
            </Alert>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Alert Variants</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr',
            gap: '1rem' 
          }}>
            <Alert color="primary" variant="solid" title="Solid Variant">
              This is a primary alert with solid variant and title.
            </Alert>
            <Alert color="warning" variant="outline" title="Outline Variant">
              This is a warning alert with outline variant and title.
            </Alert>
            <Alert color="danger" variant="subtle" title="Subtle Variant">
              This is a danger alert with subtle variant and title.
            </Alert>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Alert Colors</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr',
            gap: '1rem' 
          }}>
            <Alert color="primary" title="Primary Alert">
              This is a primary colored alert.
            </Alert>
            <Alert color="secondary" title="Secondary Alert">
              This is a secondary colored alert.
            </Alert>
            <Alert color="success" title="Success Alert">
              This is a success colored alert.
            </Alert>
            <Alert color="info" title="Info Alert">
              This is an info colored alert.
            </Alert>
            <Alert color="warning" title="Warning Alert">
              This is a warning colored alert.
            </Alert>
            <Alert color="danger" title="Danger Alert">
              This is a danger colored alert.
            </Alert>
          </div>
        </div>
      </div>
    </section>
  );
}
