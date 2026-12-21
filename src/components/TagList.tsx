interface TagListProps {
  values: string[];
  label: string;
}

export function TagList({ values, label }: TagListProps) {
  const nonEmptyValues = values.filter((value) => value.trim().length > 0);

  if (nonEmptyValues.length === 0) {
    return null;
  }

  return (
    <ul aria-label={label} className="mt-5 flex flex-wrap gap-2">
      {nonEmptyValues.map((value, index) => (
        <li
          key={`${value}-${index}`}
          className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--muted)]"
        >
          {value}
        </li>
      ))}
    </ul>
  );
}
