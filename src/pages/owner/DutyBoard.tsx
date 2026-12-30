import { Link } from 'react-router-dom';
import { clockTime } from '../../lib/time';
import type { Board, OnDuty } from '../../types/owner';

const HOUR = 60;

/** Each person as a bar from the time in to now. On a phone the bars become a list. */
export function DutyBoard({ board }: { board: Board }) {
  const earliest = Math.min(...board.sites.flatMap((site) => site.people.map((p) => p.inMinute)));
  const from = Math.min(6 * HOUR, Math.floor(earliest / (3 * HOUR)) * 3 * HOUR);
  const to = Math.max(18 * HOUR, Math.ceil(board.minute / (3 * HOUR)) * 3 * HOUR);
  const place = (minute: number) => ((minute - from) / (to - from)) * 100;
  const marks = [];
  for (let minute = from; minute <= to; minute += 3 * HOUR) marks.push(minute);

  const detail = (person: OnDuty) =>
    [
      person.sharedPhone && 'Shared phone',
      person.lateMinutes > 0 && `Late ${person.lateMinutes} min`,
      clockTime(person.inMinute),
    ]
      .filter(Boolean)
      .join(', ');

  return (
    <section className="board" aria-label="Who is on duty">
      <div className="board-row board-hours" aria-hidden="true">
        <span style={{ position: 'static' }} />
        <div>
          {marks.map((minute) => (
            <span key={minute} style={{ left: `${place(minute)}%` }}>
              {clockTime(minute).replace(':00', '').replace(', next day', '')}
            </span>
          ))}
        </div>
      </div>
      {board.sites.map((site) => (
        <div key={site.id} className="board-row">
          <p className="board-site">{site.name}</p>
          <div className="board-people">
            {site.people.length === 0 && (
              <p className="muted">{site.wifiSet ? 'Nobody on duty' : 'Store WiFi not set yet'}</p>
            )}
            {site.people.map((person) => (
              <Link
                key={person.dutyId}
                to={`/owner/hours/${person.accountId}`}
                className={`board-bar ${person.sharedPhone ? 'warn' : ''}`}
                style={{
                  marginLeft: `min(${place(person.inMinute)}%, 100% - 260px)`,
                  width: `${place(board.minute) - place(person.inMinute)}%`,
                }}
              >
                {person.name}
                <span>{detail(person)}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
