import React, { useState } from 'react';
import { Pagination } from '../../components/Pagination/Pagination';

export function PaginationExamples() {
  const [currentPage, setCurrentPage] = useState(1);
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Pagination</h2>
      <Pagination
        total={10}zz
        page={currentPage}
        onChange={setCurrentPage}
      />
    </section>
  );
}