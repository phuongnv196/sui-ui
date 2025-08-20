import React, { useState } from 'react';
import { Container } from './components/Layout/Container';
import { Grid } from './components/Layout/Grid';
import { Button } from './components/Button/Button';
import { Alert } from './components/Alert/Alert';
import { Badge } from './components/Badge/Badge';
import Card from './components/Card/Card';
import { Input } from './components/Form/Input';
import { Tag } from './components/Tag/Tag';
import { Avatar } from './components/Avatar/Avatar';
import { AvatarGroup } from './components/Avatar/AvatarGroup';
import { Progress } from './components/Progress/Progress';
import { Tooltip } from './components/Tooltip/Tooltip';
import { Modal } from './components/Modal/Modal';
import { Dropdown } from './components/Dropdown/Dropdown';
import { Tabs } from './components/Tabs/Tabs';
import { Accordion } from './components/Accordion/Accordion';
import { Breadcrumb } from './components/Breadcrumb/Breadcrumb';
import { Pagination } from './components/Pagination/Pagination';
import {
  Skeleton,
  SkeletonText,
  SkeletonCircular,
  SkeletonRectangular,
  SkeletonRounded,
  SkeletonCard,
  SkeletonList
} from './components/Skeleton/Skeleton';
import { Drawer } from './components/Drawer/Drawer';
import './App.css';

function App2() {
  const [showAlert, setShowAlert] = React.useState(true);
  const [tags, setTags] = React.useState(['React', 'TypeScript', 'CSS Modules']);
  const [isBasicModalOpen, setIsBasicModalOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [isScrollModalOpen, setIsScrollModalOpen] = useState(false);
  const [isSizesModalOpen, setIsSizesModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isBasicDrawerOpen, setIsBasicDrawerOpen] = useState(false);
  const [isPlacementDrawerOpen, setIsPlacementDrawerOpen] = useState(false);
  const [isSizesDrawerOpen, setIsSizesDrawerOpen] = useState(false);
  const [isCustomDrawerOpen, setIsCustomDrawerOpen] = useState(false);
  const [drawerPlacement, setDrawerPlacement] = useState<'left' | 'right' | 'top' | 'bottom'>('right');
  const [drawerSize, setDrawerSize] = useState<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'>('md');

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <Container maxWidth="xl">
      <h1>Siu UI Components</h1>
      
      <section>
        <h2>Grid System</h2>
        <Grid cols={{ sm: 2, md: 3, lg: 4 }} gap={4}>
          <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.375rem' }}>Column 1</div>
          <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.375rem' }}>Column 2</div>
          <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.375rem' }}>Column 3</div>
          <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.375rem' }}>Column 4</div>
        </Grid>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Buttons</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Colors</h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
              gap: '1rem' 
            }}>
              <Button color="primary">Primary</Button>
              <Button color="secondary">Secondary</Button>
              <Button color="success">Success</Button>
              <Button color="info">Info</Button>
              <Button color="warning">Warning</Button>
              <Button color="danger">Danger</Button>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Variants</h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
              gap: '1rem' 
            }}>
              <Button variant="solid">Solid</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Sizes</h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
              gap: '1rem',
              alignItems: 'center' 
            }}>
              <Button size="xs">Extra Small</Button>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button size="xl">Extra Large</Button>
            </div>
          </div>
        </div>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Badges</h2>
        <Grid gap={4}>
          <div>
            <h3>Colors</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Badge color="primary">Primary</Badge>
              <Badge color="secondary">Secondary</Badge>
              <Badge color="success">Success</Badge>
              <Badge color="info">Info</Badge>
              <Badge color="warning">Warning</Badge>
              <Badge color="danger">Danger</Badge>
            </div>
          </div>

          <div>
            <h3>Variants</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Badge variant="solid">Solid</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </div>

          <div>
            <h3>Shapes</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Badge rounded>Rounded</Badge>
              <Badge pill>Pill</Badge>
            </div>
          </div>
        </Grid>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Cards</h2>
        <Grid cols={{ sm: 1, md: 2, lg: 3 }} gap={4}>
          <Card shadow="md">
            <Card.Header>
              <h3 style={{ margin: 0 }}>Card Title</h3>
            </Card.Header>
            <Card.Body>
              <p>This is a basic card with header and body sections. Cards can be used to group related content and actions.</p>
            </Card.Body>
            <Card.Footer>
              <Button size="sm">Action</Button>
            </Card.Footer>
          </Card>

          <Card hoverable shadow="sm">
            <Card.Body>
              <h3>Hoverable Card</h3>
              <p>This card has a hover effect and a subtle shadow. Try hovering over it!</p>
            </Card.Body>
          </Card>

          <Card bordered={false} shadow="lg">
            <Card.Body>
              <h3>Borderless Card</h3>
              <p>This card has no border but a larger shadow for emphasis.</p>
            </Card.Body>
          </Card>
        </Grid>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Form Inputs</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Basic Inputs</h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
              gap: '1.5rem' 
            }}>
              <Input
                label="Username"
                placeholder="Enter your username"
                helperText="Username must be at least 3 characters"
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                helperText="We'll never share your email with anyone else."
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                error
                errorMessage="Password must be at least 8 characters"
              />
              <Input
                label="Disabled Input"
                placeholder="This input is disabled"
                disabled
                value="Disabled value"
              />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Input with Icons</h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
              gap: '1.5rem' 
            }}>
              <Input
                label="Search"
                placeholder="Search anything..."
                leftIcon={<span>🔍</span>}
              />
              <Input
                label="Price"
                type="number"
                placeholder="0.00"
                leftIcon={<span>$</span>}
                rightIcon={<span>USD</span>}
              />
              <Input
                label="Website"
                placeholder="Enter your website URL"
                leftIcon={<span>🌐</span>}
                helperText="Include https:// in your URL"
              />
              <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 000-0000"
                leftIcon={<span>📞</span>}
              />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Input Sizes</h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '1.5rem' 
            }}>
              <Input
                size="xs"
                label="Extra Small"
                placeholder="Extra Small Input"
              />
              <Input
                size="sm"
                label="Small"
                placeholder="Small Input"
              />
              <Input
                size="md"
                label="Medium (Default)"
                placeholder="Medium Input"
              />
              <Input
                size="lg"
                label="Large"
                placeholder="Large Input"
              />
              <Input
                size="xl"
                label="Extra Large"
                placeholder="Extra Large Input"
              />
            </div>
          </div>
        </div>
      </section>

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
              <Avatar 
                src="https://i.pravatar.cc/300?img=1" 
                alt="User avatar"
              />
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
              <Avatar 
                shape="circle" 
                src="https://i.pravatar.cc/300?img=2" 
                alt="Circle avatar"
              />
              <Avatar 
                shape="square" 
                src="https://i.pravatar.cc/300?img=3" 
                alt="Square avatar"
              />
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
              <Avatar 
                src="https://i.pravatar.cc/300?img=4" 
                status="online"
                alt="Online user"
              />
              <Avatar 
                src="https://i.pravatar.cc/300?img=5" 
                status="offline"
                alt="Offline user"
              />
              <Avatar 
                src="https://i.pravatar.cc/300?img=6" 
                status="busy"
                alt="Busy user"
              />
              <Avatar 
                src="https://i.pravatar.cc/300?img=7" 
                status="away"
                alt="Away user"
              />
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

              <Tooltip 
                content="Click to see this tooltip" 
                trigger="click"
              >
                <Button variant="outline">Click me</Button>
              </Tooltip>

              <Tooltip 
                content="This tooltip appears after a delay" 
                delay={500}
              >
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

              <Tooltip 
                content="Tooltip without arrow"
                arrow={false}
              >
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
                  { 
                    id: 1, 
                    label: 'Edit',
                    icon: '✏️'
                  },
                  { 
                    id: 2, 
                    label: 'Duplicate',
                    icon: '📋'
                  },
                  { 
                    id: 3, 
                    label: 'Archive',
                    icon: '📦'
                  },
                  { id: 4, divider: true },
                  { 
                    id: 5, 
                    label: 'Delete',
                    icon: '🗑️',
                    danger: true
                  }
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
                  { 
                    id: 1, 
                    label: 'This is a very long menu item that might wrap to multiple lines'
                  },
                  { id: 2, divider: true },
                  { 
                    id: 3, 
                    label: 'Another long item with an icon',
                    icon: '💡'
                  }
                ]}
              />
            </div>
          </div>
        </div>
      </section>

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
                { 
                  id: 2, 
                  label: 'Disabled Tab', 
                  content: <p>This tab is disabled</p>,
                  disabled: true 
                },
                { id: 3, label: 'Another Tab', content: <p>This tab is also active</p> }
              ]}
            />
          </div>
        </div>
      </section>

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

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Default Expanded Items</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Accordion
                defaultExpandedIds={[1]}
                items={[
                  {
                    id: 1,
                    title: 'Default Expanded Item',
                    content: 'This item is expanded by default when the accordion loads.'
                  },
                  {
                    id: 2,
                    title: 'Collapsed Item',
                    content: 'This item starts collapsed.'
                  }
                ]}
              />

              <Accordion
                allowMultiple
                defaultExpandedIds={[1, 3]}
                items={[
                  {
                    id: 1,
                    title: 'First Expanded Item',
                    content: 'This item is expanded by default.'
                  },
                  {
                    id: 2,
                    title: 'Collapsed Item',
                    content: 'This item starts collapsed.'
                  },
                  {
                    id: 3,
                    title: 'Second Expanded Item',
                    content: 'This item is also expanded by default.'
                  }
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Breadcrumbs</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Basic Breadcrumb</h3>
            <Breadcrumb
              items={[
                { id: 1, label: 'Home', href: '/' },
                { id: 2, label: 'Products', href: '/products' },
                { id: 3, label: 'Category', href: '/products/category' },
                { id: 4, label: 'Current Page', isCurrent: true }
              ]}
            />
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>With Icons</h3>
            <Breadcrumb
              items={[
                { id: 1, label: 'Home', href: '/', icon: '🏠' },
                { id: 2, label: 'Documents', href: '/docs', icon: '📁' },
                { id: 3, label: 'Settings', href: '/docs/settings', icon: '⚙️' },
                { id: 4, label: 'Profile', isCurrent: true, icon: '👤' }
              ]}
            />
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Custom Separator</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Breadcrumb
                separator=">"
                items={[
                  { id: 1, label: 'Home', href: '/' },
                  { id: 2, label: 'Library', href: '/library' },
                  { id: 3, label: 'Data', isCurrent: true }
                ]}
              />

              <Breadcrumb
                separator="•"
                items={[
                  { id: 1, label: 'Home', href: '/' },
                  { id: 2, label: 'Library', href: '/library' },
                  { id: 3, label: 'Data', isCurrent: true }
                ]}
              />

              <Breadcrumb
                separator={<span style={{ color: '#4f46e5' }}>→</span>}
                items={[
                  { id: 1, label: 'Home', href: '/' },
                  { id: 2, label: 'Library', href: '/library' },
                  { id: 3, label: 'Data', isCurrent: true }
                ]}
              />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Truncated Breadcrumb</h3>
            <Breadcrumb
              maxItems={4}
              items={[
                { id: 1, label: 'Home', href: '/' },
                { id: 2, label: 'Category', href: '/category' },
                { id: 3, label: 'Subcategory', href: '/category/sub' },
                { id: 4, label: 'Products', href: '/category/sub/products' },
                { id: 5, label: 'Electronics', href: '/category/sub/products/electronics' },
                { id: 6, label: 'Computers', isCurrent: true }
              ]}
            />
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Sizes</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Breadcrumb
                size="sm"
                items={[
                  { id: 1, label: 'Home', href: '/' },
                  { id: 2, label: 'Products', href: '/products' },
                  { id: 3, label: 'Small Size', isCurrent: true }
                ]}
              />

              <Breadcrumb
                size="md"
                items={[
                  { id: 1, label: 'Home', href: '/' },
                  { id: 2, label: 'Products', href: '/products' },
                  { id: 3, label: 'Medium Size', isCurrent: true }
                ]}
              />

              <Breadcrumb
                size="lg"
                items={[
                  { id: 1, label: 'Home', href: '/' },
                  { id: 2, label: 'Products', href: '/products' },
                  { id: 3, label: 'Large Size', isCurrent: true }
                ]}
              />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Variants</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Breadcrumb
                variant="default"
                items={[
                  { id: 1, label: 'Home', href: '/' },
                  { id: 2, label: 'Products', href: '/products' },
                  { id: 3, label: 'Default Variant', isCurrent: true }
                ]}
              />

              <Breadcrumb
                variant="ghost"
                items={[
                  { id: 1, label: 'Home', href: '/' },
                  { id: 2, label: 'Products', href: '/products' },
                  { id: 3, label: 'Ghost Variant', isCurrent: true }
                ]}
              />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>With Click Handler</h3>
            <Breadcrumb
              items={[
                { id: 1, label: 'Home', href: '/' },
                { id: 2, label: 'Products', href: '/products' },
                { id: 3, label: 'Clickable', isCurrent: true }
              ]}
              onClick={(item) => alert(`Clicked: ${item.label}`)}
            />
          </div>
        </div>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Pagination</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Basic Pagination</h3>
            <Pagination
              currentPage={currentPage}
              totalPages={10}
              onChange={setCurrentPage}
            />
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Sizes</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Pagination
                currentPage={1}
                totalPages={5}
                size="sm"
              />
              <Pagination
                currentPage={1}
                totalPages={5}
                size="md"
              />
              <Pagination
                currentPage={1}
                totalPages={5}
                size="lg"
              />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Variants</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Pagination
                currentPage={1}
                totalPages={5}
                variant="outline"
              />
              <Pagination
                currentPage={1}
                totalPages={5}
                variant="filled"
              />
              <Pagination
                currentPage={1}
                totalPages={5}
                variant="ghost"
              />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Shapes</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Pagination
                currentPage={1}
                totalPages={5}
                shape="square"
              />
              <Pagination
                currentPage={1}
                totalPages={5}
                shape="rounded"
              />
              <Pagination
                currentPage={1}
                totalPages={5}
                shape="circle"
              />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Navigation Options</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Pagination
                currentPage={1}
                totalPages={10}
                showFirstLast={false}
                showPrevNext={true}
              />
              <Pagination
                currentPage={1}
                totalPages={10}
                showFirstLast={true}
                showPrevNext={false}
              />
              <Pagination
                currentPage={1}
                totalPages={10}
                showFirstLast={false}
                showPrevNext={false}
              />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Boundary and Sibling Count</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Pagination
                currentPage={5}
                totalPages={20}
                boundaryCount={2}
                siblingCount={2}
              />
              <Pagination
                currentPage={5}
                totalPages={20}
                boundaryCount={1}
                siblingCount={1}
              />
              <Pagination
                currentPage={5}
                totalPages={20}
                boundaryCount={0}
                siblingCount={0}
              />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Disabled State</h3>
            <Pagination
              currentPage={1}
              totalPages={5}
              disabled
            />
          </div>
        </div>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Skeletons</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Basic Variants</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <SkeletonText width="70%" />
              <SkeletonCircular />
              <SkeletonRectangular />
              <SkeletonRounded />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Text with Different Widths</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Skeleton variant="text" width="100%" />
              <Skeleton variant="text" width="80%" />
              <Skeleton variant="text" width="60%" />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Animations</h3>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Skeleton variant="rounded" width={100} height={100} animation="pulse" />
              <Skeleton variant="rounded" width={100} height={100} animation="wave" />
              <Skeleton variant="rounded" width={100} height={100} animation="none" />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Repeated Text</h3>
            <Skeleton variant="text" repeat={4} />
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Custom Dimensions</h3>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <SkeletonCircular width={32} height={32} />
              <SkeletonCircular width={40} height={40} />
              <SkeletonCircular width={48} height={48} />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Predefined Card Layout</h3>
            <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Predefined List Layout</h3>
            <SkeletonList items={5} />
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Complex Example</h3>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 280px' }}>
                <div style={{ marginBottom: '1rem' }}>
                  <SkeletonText width="40%" />
                </div>
                <SkeletonRectangular height={200} />
                <div style={{ marginTop: '1rem' }}>
                  <SkeletonText repeat={3} />
                </div>
              </div>
              <div style={{ flex: '1 1 280px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <SkeletonCircular width={48} height={48} />
                  <div style={{ flex: 1 }}>
                    <SkeletonText width="60%" />
                    <div style={{ height: '0.5rem' }} />
                    <SkeletonText width="40%" />
                  </div>
                </div>
                <SkeletonList items={3} />
              </div>
            </div>
          </div>
        </div>
      </section>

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
    </Container>
  );
}

export default App2;
