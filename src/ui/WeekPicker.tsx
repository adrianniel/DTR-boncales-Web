import { useState } from 'react';
import { manilaNow, weekOf } from '../lib/day';

export type Range = { from: string; to: string };

const same = (a: Range, b: Range) => a.from === b.from && a.to === b.to;

/** This week, last week, or any dates. */
export function WeekPicker({
  value,
  onChange,
}: {
  value: Range;
  onChange: (range: Range) => void;
}) {
  const today = manilaNow().day;
  const weeks: [string, Range][] = [
    ['This week', weekOf(today)],
    ['Last week', weekOf(today, -1)],
  ];
  const [choosing, setChoosing] = useState(!weeks.some(([, week]) => same(week, value)));

  return (
    <div className="week-picker">
      <div className="tabs" role="group" aria-label="Which days">
        {weeks.map(([label, week]) => (
          <button
            key={label}
            type="button"
            aria-pressed={!choosing && same(week, value)}
            onClick={() => {
              setChoosing(false);
              onChange(week);
            }}
          >
            {label}
          </button>
        ))}
        <button type="button" aria-pressed={choosing} onClick={() => setChoosing(true)}>
          Dates
        </button>
      </div>
      {choosing && (
        <div className="field-pair">
          <input
            className="input"
            type="date"
            aria-label="First day"
            value={value.from}
            max={value.to}
            onChange={(event) =>
              event.target.value && onChange({ ...value, from: event.target.value })
            }
          />
          <input
            className="input"
            type="date"
            aria-label="Last day"
            value={value.to}
            min={value.from}
            onChange={(event) =>
              event.target.value && onChange({ ...value, to: event.target.value })
            }
          />
        </div>
      )}
    </div>
  );
}
