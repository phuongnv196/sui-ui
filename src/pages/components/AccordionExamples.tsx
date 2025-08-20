import React from 'react';
import { Accordion } from '../../components/Accordion/Accordion';

export function AccordionExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Accordion</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Accordion</h3>
          <Accordion
            items={[
              {
                id: 1,
                title: 'What is Siu UI?',
                content: (
                  <p>
                    Siu UI is a modern React component library built with TypeScript
                    and CSS Modules. It provides a set of accessible, reusable, and
                    customizable components for building user interfaces.
                  </p>
                )
              },
              {
                id: 2,
                title: 'How to install?',
                content: (
                  <p>
                    You can install Siu UI using npm or yarn:
                    <br />
                    <code>npm install siu-ui</code>
                    <br />
                    <code>yarn add siu-ui</code>
                  </p>
                )
              },
              {
                id: 3,
                title: 'Is it free to use?',
                content: (
                  <p>
                    Yes, Siu UI is completely free and open source. You can use it
                    in your personal or commercial projects without any limitations.
                  </p>
                )
              }
            ]}
          />
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Multiple Expansion</h3>
          <Accordion
            allowMultiple
            items={[
              {
                id: 'item1',
                title: 'Can I open multiple items?',
                content: 'Yes, when allowMultiple prop is set to true.'
              },
              {
                id: 'item2',
                title: 'How does it work?',
                content: 'Click on multiple headers to expand them simultaneously.'
              },
              {
                id: 'item3',
                title: 'Can I close them all?',
                content: 'Yes, click on an expanded item to collapse it.'
              }
            ]}
          />
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Variants</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Accordion
              variant="outline"
              items={[
                {
                  id: 1,
                  title: 'Outline Variant',
                  content: 'This is the default variant with borders.'
                },
                {
                  id: 2,
                  title: 'Another Item',
                  content: 'More content here.'
                }
              ]}
            />
            <Accordion
              variant="filled"
              items={[
                {
                  id: 1,
                  title: 'Filled Variant',
                  content: 'This variant has a subtle background.'
                },
                {
                  id: 2,
                  title: 'Another Item',
                  content: 'More content here.'
                }
              ]}
            />
            <Accordion
              variant="ghost"
              items={[
                {
                  id: 1,
                  title: 'Ghost Variant',
                  content: 'This variant has no background or borders.'
                },
                {
                  id: 2,
                  title: 'Another Item',
                  content: 'More content here.'
                }
              ]}
            />
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Sizes</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Accordion
              size="sm"
              items={[
                {
                  id: 1,
                  title: 'Small Size',
                  content: 'This accordion uses the small size variant.'
                },
                {
                  id: 2,
                  title: 'Another Item',
                  content: 'More content here.'
                }
              ]}
            />
            <Accordion
              size="md"
              items={[
                {
                  id: 1,
                  title: 'Medium Size',
                  content: 'This accordion uses the medium size variant (default).'
                },
                {
                  id: 2,
                  title: 'Another Item',
                  content: 'More content here.'
                }
              ]}
            />
            <Accordion
              size="lg"
              items={[
                {
                  id: 1,
                  title: 'Large Size',
                  content: 'This accordion uses the large size variant.'
                },
                {
                  id: 2,
                  title: 'Another Item',
                  content: 'More content here.'
                }
              ]}
            />
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Custom Icons</h3>
          <Accordion
            items={[
              {
                id: 1,
                title: 'Custom Icon',
                icon: '🔍',
                content: 'This item has a custom icon.'
              },
              {
                id: 2,
                title: 'Another Custom Icon',
                icon: '⭐',
                content: 'This item has a different custom icon.'
              },
              {
                id: 3,
                title: 'Default Icon',
                content: 'This item uses the default chevron icon.'
              }
            ]}
          />
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Icon Position</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Accordion
              iconPosition="left"
              items={[
                {
                  id: 1,
                  title: 'Left Icon',
                  icon: '📌',
                  content: 'The icon is positioned on the left.'
                },
                {
                  id: 2,
                  title: 'Another Item',
                  icon: '📎',
                  content: 'More content here.'
                }
              ]}
            />
            <Accordion
              iconPosition="right"
              items={[
                {
                  id: 1,
                  title: 'Right Icon',
                  icon: '📌',
                  content: 'The icon is positioned on the right (default).'
                },
                {
                  id: 2,
                  title: 'Another Item',
                  icon: '📎',
                  content: 'More content here.'
                }
              ]}
            />
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Disabled Items</h3>
          <Accordion
            items={[
              {
                id: 1,
                title: 'Enabled Item',
                content: 'This item can be expanded/collapsed.'
              },
              {
                id: 2,
                title: 'Disabled Item',
                content: 'This item cannot be interacted with.',
                disabled: true
              },
              {
                id: 3,
                title: 'Another Enabled Item',
                content: 'This item can also be expanded/collapsed.'
              }
            ]}
          />
        </div>
      </div>
    </section>
  );
}
