import React from 'react';
import { Tooltip } from '../../components/Tooltip/Tooltip';
import { Button } from '../../components/Button/Button';

export function TooltipExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Tooltips</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Tooltips</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Tooltip content="This is a basic tooltip">
              <Button>Hover me</Button>
            </Tooltip>
            <Tooltip content="Click to see this tooltip" trigger="click">
              <Button variant="outline">Click me</Button>
            </Tooltip>
            <Tooltip content="This tooltip appears after a delay" delay={500}>
              <Button variant="ghost">Delayed tooltip</Button>
            </Tooltip>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Tooltip Positions</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Tooltip content="Top tooltip" position="top">
              <Button>Top</Button>
            </Tooltip>
            <Tooltip content="Right tooltip" position="right">
              <Button>Right</Button>
            </Tooltip>
            <Tooltip content="Bottom tooltip" position="bottom">
              <Button>Bottom</Button>
            </Tooltip>
            <Tooltip content="Left tooltip" position="left">
              <Button>Left</Button>
            </Tooltip>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Tooltip Colors</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Tooltip content="Primary tooltip" color="primary">
              <Button color="primary">Primary</Button>
            </Tooltip>
            <Tooltip content="Success tooltip" color="success">
              <Button color="success">Success</Button>
            </Tooltip>
            <Tooltip content="Warning tooltip" color="warning">
              <Button color="warning">Warning</Button>
            </Tooltip>
            <Tooltip content="Danger tooltip" color="danger">
              <Button color="danger">Danger</Button>
            </Tooltip>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Custom Tooltips</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Tooltip 
              content={
                <div>
                  <strong>Rich content tooltip</strong>
                  <p style={{ margin: '0.5rem 0 0' }}>
                    This tooltip contains formatted text and multiple lines.
                  </p>
                </div>
              }
              maxWidth={300}
            >
              <Button>Rich content</Button>
            </Tooltip>
            <Tooltip content="Tooltip without arrow" arrow={false}>
              <Button variant="outline">No arrow</Button>
            </Tooltip>
            <Tooltip 
              content={
                <div style={{ textAlign: 'center' }}>
                  <span style={{ fontSize: '1.5em' }}>🎉</span>
                  <p style={{ margin: '0.5rem 0 0' }}>
                    Tooltip with emoji!
                  </p>
                </div>
              }
            >
              <Button variant="ghost">Fun tooltip</Button>
            </Tooltip>
          </div>
        </div>
      </div>
    </section>
  );
}
