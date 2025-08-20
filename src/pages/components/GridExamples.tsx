import React from 'react';
import { Grid } from '../../components/Layout/Grid';
import { Container } from '../../components/Layout/Container';

export function GridExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Grid System</h2>
      <Container maxWidth="xl">
        <Grid cols={{ sm: 2, md: 3, lg: 4 }} gap={4}>
          <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.375rem' }}>Column 1</div>
          <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.375rem' }}>Column 2</div>
          <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.375rem' }}>Column 3</div>
          <div style={{ padding: '1rem', background: '#f1f5f9', borderRadius: '0.375rem' }}>Column 4</div>
        </Grid>
      </Container>
    </section>
  );
}
