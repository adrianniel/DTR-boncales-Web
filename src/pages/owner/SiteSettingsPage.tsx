import { Link, useNavigate, useParams } from 'react-router-dom';
import { useLoad } from '../../lib/useLoad';
import type { Site } from '../../types/owner';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { PageHead } from './PageHead';
import { SiteSettingsForm } from './SiteSettingsForm';

export function SiteSettingsPage() {
  const { siteId = '' } = useParams();
  const navigate = useNavigate();
  const { data, error } = useLoad<Site>(`/sites/${siteId}`);
  return (
    <main className="owner-page">
      <PageHead
        title={data ? `${data.name} settings` : 'Settings'}
        sub="Each business has its own. Changes start on the day you save."
      >
        <Link className="button plain" to="/owner/businesses">
          <Icon name="back" size={22} />
          Back to businesses
        </Link>
      </PageHead>
      <ErrorMessage text={error} />
      {data && (
        <SiteSettingsForm key={data.id} site={data} onSaved={() => navigate('/owner/businesses')} />
      )}
    </main>
  );
}
