
import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb';

export function BreadcrumbExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Breadcrumbs</h2>
      <Breadcrumb
        items={[
          { id: 'home', label: 'Home', href: '/' },
          { id: 'library', label: 'Library', href: '/library' },
          { id: 'data', label: 'Data', href: '/library/data', isCurrent: true }
        ]}
      />
    </section>
  );
}
