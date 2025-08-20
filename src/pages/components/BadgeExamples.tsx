import { Badge } from '../../components/Badge/Badge';

export const BadgeExamples = () => {
  return (
    <div>
      <h1>Badge Component</h1>
      <p>Badge components are used to highlight important information or status.</p>
      
      <section>
        <h2>Basic Usage</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <Badge>Default</Badge>
          <Badge color="primary">Primary</Badge>
          <Badge color="secondary">Secondary</Badge>
          <Badge color="success">Success</Badge>
          <Badge color="info">Info</Badge>
          <Badge color="warning">Warning</Badge>
          <Badge color="danger">Danger</Badge>
        </div>
      </section>

      <section>
        <h2>Variants</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <Badge variant="solid" color="primary">Solid</Badge>
          <Badge variant="outline" color="primary">Outline</Badge>
        </div>
      </section>

      <section>
        <h2>Shapes</h2>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <Badge rounded>Rounded</Badge>
          <Badge rounded={false}>Square</Badge>
          <Badge pill>Pill Badge</Badge>
        </div>
      </section>

      <section>
        <h2>Code Example</h2>
        <pre style={{ background: '#f5f5f5', padding: '1rem', borderRadius: '0.5rem', overflow: 'auto' }}>
{`import { Badge } from '@your-username/siu-ui';

function App() {
  return (
    <div>
      <Badge color="primary">Primary Badge</Badge>
      <Badge variant="outline" color="success">Success</Badge>
      <Badge pill color="warning">Pill Badge</Badge>
    </div>
  );
}`}
        </pre>
      </section>
    </div>
  );
};
