
import React, { useCallback } from 'react';

interface Props {
  value: number | null;
  onChange?: (value: number) => void;
}

const StarRating: React.FC<Props> = React.memo(({ value, onChange }) => {
  const stars = [1, 2, 3, 4, 5];
  const handleClick = useCallback((s: number) => {
    if (onChange) onChange(s);
  }, [onChange]);
  return (
    <div>
      {stars.map((s) => (
        <button
          key={s}
          aria-label={`Rate ${s}`}
          onClick={() => handleClick(s)}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: onChange ? 'pointer' : 'default',
            fontSize: 18,
            color: (value ?? 0) >= s ? '#10b981' : '#6b7280',
          }}
          >
          {'★'}
        </button>
      ))}
    </div>
  );
});

export default StarRating;


