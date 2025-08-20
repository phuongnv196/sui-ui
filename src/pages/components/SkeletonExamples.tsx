import React from 'react';
import { Skeleton, SkeletonText, SkeletonCard, SkeletonList } from '../../components/Skeleton/Skeleton';

export function SkeletonExamples() {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Skeletons</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Basic Skeleton</h3>
          <Skeleton width={200} height={32} />
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Skeleton Text</h3>
          <SkeletonText width="60%" />
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Skeleton Card</h3>
          <SkeletonCard />
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Skeleton List</h3>
          <SkeletonList items={3} />
        </div>
      </div>
    </section>
  );
}
