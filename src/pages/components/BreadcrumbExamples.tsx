import React from 'react';
import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb';

export function BreadcrumbExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Breadcrumbs</h2>
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Library', href: '/library' },
          { label: 'Data', href: '/library/data', active: true }
        ]}
      />
    </section>
  );
}
