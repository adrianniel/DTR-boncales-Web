import { Link, useParams } from 'react-router-dom';
import { storeLink } from '../../lib/storeCode';
import { useAction } from '../../lib/useAction';
import { useLoad } from '../../lib/useLoad';
import type { Site } from '../../types/owner';
import { Clock } from '../../ui/Clock';
import { ConfirmButton } from '../../ui/ConfirmButton';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { QrImage } from '../../ui/QrImage';
import { PageHead } from './PageHead';

/** The paper for the wall. Printing shows only the poster, on one page. */
export function PosterPage() {
  const { siteId = '' } = useParams();
  const { data, error, reload } = useLoad<Site>(`/sites/${siteId}`);
  const replacing = useAction();
  return (
    <main className="owner-page">
      <PageHead title="Print QR" sub="Put it on the wall where employees come in.">
        <Link className="button plain" to="/owner/businesses">
          <Icon name="back" size={22} />
          Back to businesses
        </Link>
        <button type="button" className="button" onClick={() => window.print()}>
          <Icon name="print" size={22} />
          Print
        </button>
        <ConfirmButton
          label="Make a new QR code"
          question="The printed one will stop working. Make a new one?"
          yes="Yes, make a new one"
          disabled={replacing.busy}
          onConfirm={async () => {
            if ((await replacing.send('POST', `/sites/${siteId}/qr`)).ok) void reload();
          }}
        />
      </PageHead>
      <ErrorMessage text={error || replacing.error} />
      {data && (
        <article className="poster">
          <Clock minute={608} face="#0f5f67" className="poster-clock" />
          <h2>{data.name}</h2>
          <p className="poster-lead">Scan to time in or time out</p>
          <div className="poster-qr">
            <QrImage text={storeLink(data.qrCode)} size={312} label={`QR code of ${data.name}`} />
          </div>
          <ol>
            <li>Connect your phone to the store WiFi.</li>
            <li>Open {window.location.host}, then press Time in or Time out.</li>
            <li>Scan this code and type your ID number.</li>
          </ol>
        </article>
      )}
    </main>
  );
}
