import React from 'react';
import { Avatar } from '../../components/Avatar/Avatar';
import { AvatarGroup } from '../../components/Avatar/AvatarGroup';

export function AvatarExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Avatars</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Avatar Types</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Avatar src="https://i.pravatar.cc/300?img=1" alt="User avatar" />
            <Avatar name="John Doe" />
            <Avatar name="Jane Smith" />
            <Avatar />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Avatar Sizes</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Avatar size="xs" name="XS" />
            <Avatar size="sm" name="SM" />
            <Avatar size="md" name="MD" />
            <Avatar size="lg" name="LG" />
            <Avatar size="xl" name="XL" />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Avatar Shapes</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Avatar shape="circle" src="https://i.pravatar.cc/300?img=2" alt="Circle avatar" />
            <Avatar shape="square" src="https://i.pravatar.cc/300?img=3" alt="Square avatar" />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Avatar with Status</h3>
          <div style={{ 
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Avatar src="https://i.pravatar.cc/300?img=4" status="online" alt="Online user" />
            <Avatar src="https://i.pravatar.cc/300?img=5" status="offline" alt="Offline user" />
            <Avatar src="https://i.pravatar.cc/300?img=6" status="busy" alt="Busy user" />
            <Avatar src="https://i.pravatar.cc/300?img=7" status="away" alt="Away user" />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Avatar Groups</h3>
          <div style={{ 
            display: 'flex',
            gap: '2rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <AvatarGroup max={3}>
              <Avatar src="https://i.pravatar.cc/300?img=8" />
              <Avatar src="https://i.pravatar.cc/300?img=9" />
              <Avatar src="https://i.pravatar.cc/300?img=10" />
              <Avatar src="https://i.pravatar.cc/300?img=11" />
              <Avatar src="https://i.pravatar.cc/300?img=12" />
            </AvatarGroup>

            <AvatarGroup size="lg" max={4}>
              <Avatar name="John Doe" />
              <Avatar name="Jane Smith" />
              <Avatar name="Bob Johnson" />
              <Avatar name="Alice Brown" />
              <Avatar name="Charlie Wilson" />
              <Avatar name="Diana Miller" />
            </AvatarGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
