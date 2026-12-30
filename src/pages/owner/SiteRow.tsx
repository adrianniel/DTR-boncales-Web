import { Link } from 'react-router-dom';
import { storeLink } from '../../lib/storeCode';
import { clockTime } from '../../lib/time';
import { useAction } from '../../lib/useAction';
import type { Site } from '../../types/owner';
import { ConfirmButton } from '../../ui/ConfirmButton';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { QrImage } from '../../ui/QrImage';

/** One business with its hours, WiFi, settings and printed QR code. */
export function SiteRow({ site, onChanged }: { site: Site; onChanged: () => void }) {
  const { busy, error, send } = useAction();
  return (
    <div className="row">
      <QrImage text={storeLink(site.qrCode)} size={58} />
      <div className="row-name" style={{ flex: '1 1 220px' }}>
        <strong>{site.name}</strong>
        <span className="muted">
          {site.isActive
            ? `${clockTime(site.startMinute)} to ${clockTime(site.endMinute)}`
            : 'Closed, no one can time in here'}
        </span>
        <span className={`wifi-line ${site.wifiSet ? 'muted' : 'alert-text'}`}>
          <Icon name="wifi" size={20} weight={2.4} />
          {site.wifiSet ? 'Store WiFi set' : 'Store WiFi not set, no one can time in here yet'}
        </span>
      </div>
      <div className="row-actions">
        <Link className="button plain" to={`/owner/businesses/${site.id}`}>
          <Icon name="settings" size={22} />
          Settings
        </Link>
        <Link className="button" to={`/owner/businesses/${site.id}/qr`}>
          <Icon name="print" size={22} />
          Print QR
        </Link>
        <ConfirmButton
          label="Set WiFi"
          icon="wifi"
          className={`button ${site.wifiSet ? 'plain' : 'alert'}`}
          question={`Are you inside ${site.name} and connected to its WiFi now?`}
          yes="Yes, set it"
          disabled={busy}
          onConfirm={async () => {
            if ((await send('POST', `/sites/${site.id}/wifi`)).ok) onChanged();
          }}
        />
      </div>
      <ErrorMessage text={error} />
    </div>
  );
}
