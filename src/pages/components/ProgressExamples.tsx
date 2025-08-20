import React from 'react';
import { Progress } from '../../components/Progress/Progress';

export function ProgressExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Progress</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Progress</h3>
          <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <Progress value={30} label="Basic Progress" />
            <Progress value={50} showValue />
            <Progress value={75} label="With Label and Value" showValue />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Progress Colors</h3>
          <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <Progress value={40} color="primary" label="Primary" />
            <Progress value={45} color="secondary" label="Secondary" />
            <Progress value={50} color="success" label="Success" />
            <Progress value={55} color="info" label="Info" />
            <Progress value={60} color="warning" label="Warning" />
            <Progress value={65} color="danger" label="Danger" />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Progress Sizes</h3>
          <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <Progress value={60} size="xs" label="Extra Small" />
            <Progress value={65} size="sm" label="Small" />
            <Progress value={70} size="md" label="Medium" />
            <Progress value={75} size="lg" label="Large" />
            <Progress value={80} size="xl" label="Extra Large" />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Progress Variants</h3>
          <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <Progress value={65} striped label="Striped Progress" />
            <Progress value={75} striped animated label="Animated Striped Progress" />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Circular Progress</h3>
          <div style={{ 
            display: 'flex',
            gap: '2rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Progress 
              variant="circle" 
              value={75} 
              showValue 
              label="Loading"
            />
            <Progress 
              variant="circle" 
              value={50} 
              size="lg"
              color="success" 
              showValue
            />
            <Progress 
              variant="circle" 
              value={25} 
              size="xl"
              color="warning" 
              showValue
              label="Processing"
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Custom Progress</h3>
          <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <Progress 
              value={80} 
              max={200} 
              showValue 
              label="Custom Max (200)" 
            />
            <Progress 
              value={3.5} 
              max={5} 
              showValue 
              label="Rating Progress" 
              color="warning"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
