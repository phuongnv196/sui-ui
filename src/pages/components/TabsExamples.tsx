import React from 'react';
import { Tabs } from '../../components/Tabs/Tabs';

export function TabsExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Tabs</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Tabs</h3>
          <Tabs
            items={[
              {
                id: 'tab1',
                label: 'Account',
                content: (
                  <div>
                    <h4>Account Settings</h4>
                    <p>Manage your account preferences here.</p>
                  </div>
                )
              },
              {
                id: 'tab2',
                label: 'Profile',
                content: (
                  <div>
                    <h4>Profile Information</h4>
                    <p>Update your profile information here.</p>
                  </div>
                )
              },
              {
                id: 'tab3',
                label: 'Settings',
                content: (
                  <div>
                    <h4>General Settings</h4>
                    <p>Configure your application settings here.</p>
                  </div>
                )
              }
            ]}
          />
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Tabs with Icons</h3>
          <Tabs
            items={[
              {
                id: 'home',
                label: 'Home',
                icon: '🏠',
                content: <p>Welcome to the home tab!</p>
              },
              {
                id: 'favorites',
                label: 'Favorites',
                icon: '⭐',
                content: <p>Your favorite items will appear here.</p>
              },
              {
                id: 'settings',
                label: 'Settings',
                icon: '⚙️',
                content: <p>Adjust your preferences here.</p>
              }
            ]}
            variant="enclosed"
          />
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Tab Variants</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Tabs
              variant="line"
              items={[
                { id: 1, label: 'Line Tab 1', content: <p>Line variant content 1</p> },
                { id: 2, label: 'Line Tab 2', content: <p>Line variant content 2</p> }
              ]}
            />
            <Tabs
              variant="enclosed"
              items={[
                { id: 1, label: 'Enclosed Tab 1', content: <p>Enclosed variant content 1</p> },
                { id: 2, label: 'Enclosed Tab 2', content: <p>Enclosed variant content 2</p> }
              ]}
            />
            <Tabs
              variant="soft-rounded"
              items={[
                { id: 1, label: 'Soft Tab 1', content: <p>Soft rounded variant content 1</p> },
                { id: 2, label: 'Soft Tab 2', content: <p>Soft rounded variant content 2</p> }
              ]}
            />
            <Tabs
              variant="solid-rounded"
              items={[
                { id: 1, label: 'Solid Tab 1', content: <p>Solid rounded variant content 1</p> },
                { id: 2, label: 'Solid Tab 2', content: <p>Solid rounded variant content 2</p> }
              ]}
            />
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Tab Sizes</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Tabs
              size="sm"
              items={[
                { id: 1, label: 'Small Tab 1', content: <p>Small size content 1</p> },
                { id: 2, label: 'Small Tab 2', content: <p>Small size content 2</p> }
              ]}
            />
            <Tabs
              size="md"
              items={[
                { id: 1, label: 'Medium Tab 1', content: <p>Medium size content 1</p> },
                { id: 2, label: 'Medium Tab 2', content: <p>Medium size content 2</p> }
              ]}
            />
            <Tabs
              size="lg"
              items={[
                { id: 1, label: 'Large Tab 1', content: <p>Large size content 1</p> },
                { id: 2, label: 'Large Tab 2', content: <p>Large size content 2</p> }
              ]}
            />
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Tab Alignment</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Tabs
              align="start"
              items={[
                { id: 1, label: 'Start Tab 1', content: <p>Start aligned content 1</p> },
                { id: 2, label: 'Start Tab 2', content: <p>Start aligned content 2</p> }
              ]}
            />
            <Tabs
              align="center"
              items={[
                { id: 1, label: 'Center Tab 1', content: <p>Center aligned content 1</p> },
                { id: 2, label: 'Center Tab 2', content: <p>Center aligned content 2</p> }
              ]}
            />
            <Tabs
              align="end"
              items={[
                { id: 1, label: 'End Tab 1', content: <p>End aligned content 1</p> },
                { id: 2, label: 'End Tab 2', content: <p>End aligned content 2</p> }
              ]}
            />
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Fitted Tabs</h3>
          <Tabs
            fitted
            items={[
              { id: 1, label: 'Tab 1', content: <p>Fitted tab content 1</p> },
              { id: 2, label: 'Tab 2', content: <p>Fitted tab content 2</p> },
              { id: 3, label: 'Tab 3', content: <p>Fitted tab content 3</p> }
            ]}
          />
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Disabled Tabs</h3>
          <Tabs
            items={[
              { id: 1, label: 'Active Tab', content: <p>This tab is active</p> },
              { id: 2, label: 'Disabled Tab', content: <p>This tab is disabled</p>, disabled: true },
              { id: 3, label: 'Another Tab', content: <p>This tab is also active</p> }
            ]}
          />
        </div>
      </div>
    </section>
  );
}
