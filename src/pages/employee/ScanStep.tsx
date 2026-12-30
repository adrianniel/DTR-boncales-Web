import { Link } from 'react-router-dom';
import type { Action } from '../../types/attendance';
import { Icon } from '../../ui/Icon';
import { QrCamera } from './QrCamera';
import { StepAction } from './StepAction';

export function ScanStep({
  action,
  problem,
  onScan,
}: {
  action: Action;
  problem: string;
  onScan: (text: string) => void;
}) {
  const out = action === 'OUT';
  return (
    <main className={`step ${out ? 'orange' : 'teal'}`}>
      <div className="step-inner">
        <Link className="back" to="/">
          <Icon name="back" size={22} />
          Back
        </Link>
        <StepAction action={action} />
        <h1 style={{ marginTop: 10, fontSize: 34 }}>Point your camera at the QR code</h1>
        {problem && (
          <p className="error" role="alert" style={{ marginTop: 12 }}>
            {problem}
          </p>
        )}
        <QrCamera onScan={onScan} minor={out ? '#e7a98b' : '#6fa3a7'} />
      </div>
    </main>
  );
}
