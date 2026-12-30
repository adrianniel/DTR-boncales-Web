import { useState, type FormEvent } from 'react';
import { useAction } from '../../lib/useAction';
import { useLoad } from '../../lib/useLoad';
import type { Site } from '../../types/owner';
import { Field } from '../../ui/Field';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { PageHead } from './PageHead';
import { SiteRow } from './SiteRow';

export function SitesPage() {
  const { data, error, reload } = useLoad<Site[]>('/sites');
  const adding = useAction();
  const [open, setOpen] = useState(false);

  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get('name');
    if ((await adding.send('POST', '/sites', { name })).ok) {
      setOpen(false);
      void reload();
    }
  }

  return (
    <main className="owner-page">
      <PageHead
        title="Businesses"
        sub="To set the WiFi, go to the business, connect to its WiFi, then press Set WiFi."
      >
        {!open && (
          <button type="button" className="button plain" onClick={() => setOpen(true)}>
            <Icon name="plus" size={22} />
            Add a business
          </button>
        )}
      </PageHead>
      {open && (
        <form className="change-form" style={{ marginBottom: 20 }} onSubmit={add}>
          <Field label="Name of the business" name="name" maxLength={100} autoFocus required />
          <button type="submit" className="button" disabled={adding.busy}>
            Add
          </button>
          <button type="button" className="button plain" onClick={() => setOpen(false)}>
            Cancel
          </button>
          <ErrorMessage text={adding.error} />
        </form>
      )}
      <ErrorMessage text={error} />
      {data?.length === 0 && !open && <p>No businesses yet. Press Add a business.</p>}
      {data?.map((site) => (
        <SiteRow key={site.id} site={site} onChanged={() => void reload()} />
      ))}
    </main>
  );
}
