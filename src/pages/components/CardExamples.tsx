import React from 'react';
import { Card } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { Grid } from '../../components/Layout/Grid';

export function CardExamples() {
  return (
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
  );
}
