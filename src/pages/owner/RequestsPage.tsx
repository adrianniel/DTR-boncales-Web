import { useLoad } from '../../lib/useLoad';
import type { Requests, Site } from '../../types/owner';
import { ErrorMessage } from '../../ui/Message';
import { AskedRow } from './AskedRow';
import { FoundRow } from './FoundRow';
import { PageHead } from './PageHead';

export function RequestsPage() {
  const { data, error, reload } = useLoad<Requests>('/requests');
  const sites = useLoad<Site[]>('/sites');
  const done = () => void reload();

  // One record can need two answers: for its overtime and for its shared phone.
  const found = (data?.found ?? []).flatMap((duty) => [
    ...(duty.sharedState === 'PENDING' ? [{ duty, what: 'shared-phone' as const }] : []),
    ...(duty.overtimeState === 'PENDING' ? [{ duty, what: 'overtime' as const }] : []),
  ]);
  const total = (data?.asked.length ?? 0) + found.length;

  return (
    <main className="owner-page">
      <PageHead
        title={
          !data
            ? 'Requests'
            : total === 0
              ? 'Nothing to check'
              : `${total} record${total === 1 ? '' : 's'} to check`
        }
        sub="A change counts only after you accept it."
      />
      <ErrorMessage text={error || sites.error} />
      {data && sites.data && data.asked.length > 0 && (
        <section>
          <h2 className="section-title">Asked by employees</h2>
          {data.asked.map((request) => (
            <AskedRow key={request.id} request={request} sites={sites.data ?? []} onDone={done} />
          ))}
        </section>
      )}
      {found.length > 0 && (
        <section>
          <h2 className="section-title">Found by the system</h2>
          {found.map(({ duty, what }) => (
            <FoundRow key={`${duty.id}-${what}`} duty={duty} what={what} onDone={done} />
          ))}
        </section>
      )}
    </main>
  );
}
