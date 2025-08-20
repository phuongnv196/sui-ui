import React from 'react';
import { Dropdown } from '../../components/Dropdown/Dropdown';
import { Button } from '../../components/Button/Button';

export function DropdownExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Dropdowns</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Dropdown</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Dropdown
              trigger={<Button>Click me</Button>}
              items={[
                { id: 1, label: 'Profile' },
                { id: 2, label: 'Settings' },
                { id: 3, label: 'Help' },
                { id: 4, divider: true },
                { id: 5, label: 'Logout', danger: true }
              ]}
            />
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Dropdown with Icons</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Dropdown
              trigger={<Button color="primary">Menu</Button>}
              items={[
                { id: 1, label: 'Edit', icon: '✏️' },
                { id: 2, label: 'Duplicate', icon: '📋' },
                { id: 3, label: 'Archive', icon: '📦' },
                { id: 4, divider: true },
                { id: 5, label: 'Delete', icon: '🗑️', danger: true }
              ]}
            />
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Dropdown Placements</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Dropdown
              trigger={<Button variant="outline">Bottom Start</Button>}
              placement="bottom-start"
              items={[
                { id: 1, label: 'Option 1' },
                { id: 2, label: 'Option 2' },
                { id: 3, label: 'Option 3' }
              ]}
            />
            <Dropdown
              trigger={<Button variant="outline">Bottom End</Button>}
              placement="bottom-end"
              items={[
                { id: 1, label: 'Option 1' },
                { id: 2, label: 'Option 2' },
                { id: 3, label: 'Option 3' }
              ]}
            />
            <Dropdown
              trigger={<Button variant="outline">Top Start</Button>}
              placement="top-start"
              items={[
                { id: 1, label: 'Option 1' },
                { id: 2, label: 'Option 2' },
                { id: 3, label: 'Option 3' }
              ]}
            />
            <Dropdown
              trigger={<Button variant="outline">Top End</Button>}
              placement="top-end"
              items={[
                { id: 1, label: 'Option 1' },
                { id: 2, label: 'Option 2' },
                { id: 3, label: 'Option 3' }
              ]}
            />
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Dropdown States</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Dropdown
              trigger={<Button>With Disabled Items</Button>}
              items={[
                { id: 1, label: 'Active Option' },
                { id: 2, label: 'Disabled Option', disabled: true },
                { id: 3, label: 'Another Option' },
                { id: 4, divider: true },
                { id: 5, label: 'Disabled Danger', danger: true, disabled: true }
              ]}
            />
            <Dropdown
              trigger={<Button>Disabled Dropdown</Button>}
              disabled
              items={[
                { id: 1, label: 'Option 1' },
                { id: 2, label: 'Option 2' },
                { id: 3, label: 'Option 3' }
              ]}
            />
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Custom Width</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Dropdown
              trigger={<Button>Wide Menu</Button>}
              width={300}
              items={[
                { id: 1, label: 'This is a very long menu item that might wrap to multiple lines' },
                { id: 2, divider: true },
                { id: 3, label: 'Another long item with an icon', icon: '💡' }
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
