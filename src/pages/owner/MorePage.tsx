import { Link } from 'react-router-dom';
import { Icon } from '../../ui/Icon';
import { PageHead } from './PageHead';

/** Phones only: the pages that do not fit in the bottom bar. */
export function MorePage() {
  return (
    <main className="owner-page">
      <PageHead title="More" />
      <div className="stack">
        <Link className="button plain wide" to="/owner/employees">
          <Icon name="people" />
          Employees
        </Link>
        <Link className="button plain wide" to="/owner/businesses">
          <Icon name="store" />
          Businesses
        </Link>
      </div>
    </main>
  );
}
