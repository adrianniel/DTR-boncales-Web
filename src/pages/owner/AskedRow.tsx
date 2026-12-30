import { useState, type FormEvent } from 'react';
import { longDay, manilaNow } from '../../lib/day';
import { clockTime, fromTimeField, toTimeField } from '../../lib/time';
import { useAction } from '../../lib/useAction';
import type { AskedRequest, Site } from '../../types/owner';
import { Field } from '../../ui/Field';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';

const dayText = (day: string) => (day === manilaNow().day ? 'today' : longDay(day));

function recorded(request: AskedRequest): string {
  if (!request.duty) return 'Recorded: nothing on this day';
  const { inMinute, outMinute } = request.duty;
  return `Recorded: ${clockTime(inMinute)} to ${
    outMinute === null ? 'no time out' : clockTime(outMinute)
  }`;
}

const asking = (request: AskedRequest) =>
  `Asking: ${[
    request.inMinute !== null && `time in ${clockTime(request.inMinute)}`,
    request.outMinute !== null && `time out ${clockTime(request.outMinute)}`,
  ]
    .filter(Boolean)
    .join(', ')}`;

/** One request of an employee: accept it, change the times first, or reject it. */
export function AskedRow({
  request,
  sites,
  onDone,
}: {
  request: AskedRequest;
  sites: Site[];
  onDone: () => void;
}) {
  const { busy, error, setError, send } = useAction();
  const [changing, setChanging] = useState(false);
  const inMinute = request.inMinute ?? request.duty?.inMinute ?? null;
  const outMinute = request.outMinute ?? request.duty?.outMinute ?? null;
  const site = sites.find(({ id }) => id === request.siteId);

  async function accept(times: {
    inMinute: number;
    outMinute: number | null;
    siteId?: number | null;
  }) {
    if ((await send('POST', `/requests/${request.id}/accept`, times)).ok) onDone();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const start = fromTimeField(String(form.get('in')));
    if (start === null) {
      setError('Type the time in.');
      return;
    }
    void accept({
      inMinute: start,
      outMinute: fromTimeField(String(form.get('out'))),
      siteId: Number(form.get('siteId')) || request.siteId,
    });
  }

  return (
    <div className="row">
      <div className="row-name" style={{ flex: '1 1 210px' }}>
        <strong>{request.name}</strong>
        <span className="muted">
          {[site?.name, dayText(request.workDate)].filter(Boolean).join(', ')}
        </span>
      </div>
      <div className="row-name" style={{ flex: '1.3 1 270px' }}>
        <span className="muted">{recorded(request)}</span>
        <strong>{asking(request)}</strong>
      </div>
      <p style={{ flex: '1.2 1 200px' }}>
        {[request.reason, request.details].filter(Boolean).join(': ')}
      </p>
      {!changing && (
        <div className="row-actions">
          <button
            type="button"
            className="button"
            disabled={busy}
            onClick={() =>
              // Not enough to make a record yet: the owner fills in the rest.
              inMinute === null || (!request.duty && !site)
                ? setChanging(true)
                : void accept({ inMinute, outMinute, siteId: request.siteId })
            }
          >
            <Icon name="check" size={22} />
            Accept
          </button>
          <button type="button" className="button plain" onClick={() => setChanging(true)}>
            Change
          </button>
          <button
            type="button"
            className="button plain danger"
            disabled={busy}
            onClick={async () => {
              if ((await send('POST', `/requests/${request.id}/reject`)).ok) onDone();
            }}
          >
            Reject
          </button>
        </div>
      )}
      {changing && (
        <form className="change-form" onSubmit={submit}>
          <Field label="Time in" name="in" type="time" defaultValue={toTimeField(inMinute)} />
          <Field label="Time out" name="out" type="time" defaultValue={toTimeField(outMinute)} />
          {!request.duty && (
            <div className="field">
              <label htmlFor={`site-${request.id}`}>Business</label>
              <select
                id={`site-${request.id}`}
                className="input"
                name="siteId"
                required
                defaultValue={site?.id ?? ''}
              >
                <option value="" disabled>
                  Choose
                </option>
                {sites.map(({ id, name }) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <button type="submit" className="button" disabled={busy}>
            Accept these times
          </button>
          <button type="button" className="button plain" onClick={() => setChanging(false)}>
            Cancel
          </button>
        </form>
      )}
      <ErrorMessage text={error} />
    </div>
  );
}
