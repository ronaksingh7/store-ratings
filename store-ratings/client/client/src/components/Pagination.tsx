
import React, { useCallback } from 'react';

interface Props {
  page: number;
  limit: number;
  total: number;
  onChange: (page: number) => void;
}

const Pagination: React.FC<Props> = React.memo(({ page, limit, total, onChange }) => {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const handlePrev = useCallback(() => onChange(page - 1), [onChange, page]);
  const handleNext = useCallback(() => onChange(page + 1), [onChange, page]);
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <button disabled={page <= 1} onClick={handlePrev}>Prev</button>
      <span>Page {page} / {totalPages}</span>
      <button disabled={page >= totalPages} onClick={handleNext}>Next</button>
    </div>
  );
});

export default Pagination;


