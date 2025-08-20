import React, { useState } from 'react';
import { Tag } from '../../components/Tag/Tag';

export function TagExamples() {
  const [tags, setTags] = useState(['React', 'TypeScript', 'CSS Modules']);
  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Tags</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Tags</h3>
          <div style={{ 
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap'
          }}>
            {tags.map(tag => (
              <Tag 
                key={tag}
                closable 
                onClose={() => handleRemoveTag(tag)}
              >
                {tag}
              </Tag>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Tag Variants</h3>
          <div style={{ 
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap'
          }}>
            <Tag variant="solid">Solid</Tag>
            <Tag variant="outline">Outline</Tag>
            <Tag variant="subtle">Subtle</Tag>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Tag Colors</h3>
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap'
          }}>
            <Tag color="primary">Primary</Tag>
            <Tag color="secondary">Secondary</Tag>
            <Tag color="success">Success</Tag>
            <Tag color="info">Info</Tag>
            <Tag color="warning">Warning</Tag>
            <Tag color="danger">Danger</Tag>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Tag Sizes</h3>
          <div style={{ 
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Tag size="xs">Extra Small</Tag>
            <Tag size="sm">Small</Tag>
            <Tag size="md">Medium</Tag>
            <Tag size="lg">Large</Tag>
            <Tag size="xl">Extra Large</Tag>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Tags with Icons</h3>
          <div style={{ 
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Tag icon="🔥">Trending</Tag>
            <Tag icon="⭐" color="warning">Featured</Tag>
            <Tag icon="✅" color="success" variant="subtle">Completed</Tag>
            <Tag icon="⚠️" color="danger" variant="outline">Important</Tag>
          </div>
        </div>
      </div>
    </section>
  );
}
