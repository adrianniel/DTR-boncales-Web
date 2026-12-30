import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { longDay, manilaNow, rangeText, weekOf } from '../../lib/day';
import { clockTime, hoursText } from '../../lib/time';
import { useLoad } from '../../lib/useLoad';
import type { Duty, DutyChange, Employee, Site } from '../../types/owner';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { WeekPicker } from '../../ui/WeekPicker';
import { ChangeList } from './ChangeList';
import { DutyForm } from './DutyForm';
import { needsOwner } from './needsOwner';
import { PageHead } from './PageHead';
import { Panel } from './Panel';

const stateText = (duty: Duty) =>
  [
    duty.sharedState === 'PENDING' && `Same phone as ${duty.sharedWith}`,
    duty.sharedState === 'REJECTED' && 'Shared phone, not counted',
    duty.overtimeState === 'PENDING' && `${hoursText(duty.extraMinutes)} overtime to check`,
    duty.overtimeMinutes > 0 && `${hoursText(duty.overtimeMinutes)} overtime`,
    duty.lateMinutes > 0 && `Late ${duty.lateMinutes} min`,
    duty.note && `Note: ${duty.note}`,
  ]
    .filter(Boolean)
    .join(', ');

/** One employee's records, with a form to fix a day or add a missing one. */
export function RecordPage() {
  const { accountId = '' } = useParams();
  const today = manilaNow().day;
  const [query, setQuery] = useSearchParams();
  const week = weekOf(today);
  const range = { from: query.get('from') ?? week.from, to: query.get('to') ?? week.to };
  const search = `from=${range.from}&to=${range.to}`;
  const own = `${search}&accountId=${accountId}`;
  const duties = useLoad<Duty[]>(`/duties?${own}`);
  const changes = useLoad<DutyChange[]>(`/duties/changes?${own}`);
  const employees = useLoad<Employee[]>('/employees');
  const sites = useLoad<Site[]>('/sites');
  const [editing, setEditing] = useState<number | 'new' | null>(null);

  const person = employees.data?.find(({ id }) => id === Number(accountId));
  const list = duties.data ?? [];
  const chosen = list.find((duty) => duty.id === editing) ?? null;
  const total = list.reduce((sum, duty) => sum + duty.workedMinutes, 0);

  return (
    <main className="owner-page">
      <PageHead
        title={person?.name ?? 'Records'}
        sub={`${hoursText(total)}, ${rangeText(range.from, range.to)}`}
      >
        <WeekPicker value={range} onChange={(next) => setQuery(next, { replace: true })} />
        <Link className="button plain" to={`/owner/hours?${search}`}>
          <Icon name="back" size={22} />
          Back to hours
        </Link>
        <button type="button" className="button" onClick={() => setEditing('new')}>
          <Icon name="plus" size={22} />
          Add a missing day
        </button>
      </PageHead>
      <ErrorMessage text={duties.error || employees.error || sites.error} />
      <div className="with-panel">
        <div>
          <div className="table-scroll">
            <table className="table" style={{ minWidth: 620 }}>
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Time in</th>
                  <th>Time out</th>
                  <th className="right">Hours</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {list.map((duty) => (
                  <tr key={duty.id} className={needsOwner(duty, today) ? 'needs-fix' : ''}>
                    <td>
                      <strong>{longDay(duty.workDate)}</strong>
                      <span className="sub">
                        {[duty.site, stateText(duty)].filter(Boolean).join('. ')}
                      </span>
                    </td>
                    <td>{clockTime(duty.inMinute)}</td>
                    <td>
                      {duty.outMinute !== null ? (
                        clockTime(duty.outMinute)
                      ) : duty.workDate === today ? (
                        'On duty'
                      ) : (
                        <span className="alert-text">Missing</span>
                      )}
                    </td>
                    <td className="right">
                      <strong>{hoursText(duty.workedMinutes)}</strong>
                    </td>
                    <td className="right">
                      <button
                        type="button"
                        className="button plain"
                        onClick={() => setEditing(duty.id)}
                      >
                        Fix
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {duties.data && list.length === 0 && <p>No records on these days.</p>}
          {duties.data && <ChangeList changes={changes.data ?? []} duties={list} />}
        </div>
        {(chosen || editing === 'new') && (
          <Panel key={chosen?.id ?? 'new'} show>
            <DutyForm
              accountId={Number(accountId)}
              duty={chosen}
              sites={(sites.data ?? []).filter((site) => site.isActive)}
              onSaved={() => {
                setEditing(null);
                void duties.reload();
                void changes.reload();
              }}
            />
          </Panel>
        )}
      </div>
    </main>
  );
}
