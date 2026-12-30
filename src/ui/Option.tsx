/** One of two rules, explained with an example. */
export function Option({
  name,
  value,
  title,
  example,
  checked,
  onChoose,
}: {
  name: string;
  value: string;
  title: string;
  example: string;
  checked: boolean;
  onChoose: () => void;
}) {
  return (
    <label className="option">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChoose} />
      <span>
        <strong>{title}</strong>
        {example}
      </span>
    </label>
  );
}
