interface Props {
  value: number | null;
  onChange?: (value: number) => void;
}

export default function StarRating({ value, onChange }: Props) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div>
      {stars.map((s) => (
        <button
          key={s}
          aria-label={`Rate ${s}`}
          onClick={() => onChange && onChange(s)}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: onChange ? 'pointer' : 'default',
            fontSize: 18,
            color: (value ?? 0) >= s ? '#10b981' : '#6b7280',
          }}
        >
          ★
        </button>
      ))}
    </div>
  );
}


