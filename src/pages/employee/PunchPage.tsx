import { useCallback, useRef, useState } from 'react';
import { codeFromScan } from '../../lib/storeCode';
import { ApiClientError, apiRequest } from '../../services/apiClient';
import type { Action, PunchResult } from '../../types/attendance';
import { errorText } from '../../lib/errorText';
import { IdNumberStep } from './IdNumberStep';
import { ScanStep } from './ScanStep';
import { TimedInResult } from './TimedInResult';
import { TimedOutResult } from './TimedOutResult';
import { WifiStep } from './WifiStep';
import { WrongButtonResult } from './WrongButtonResult';

type Step =
  | { name: 'scan' }
  | { name: 'wifi'; site: string; notSet: boolean }
  | { name: 'id'; site: string }
  | { name: 'result'; result: PunchResult };

/** The server's reason, for example NOT_ON_STORE_WIFI. */
const refusal = (reason: unknown) =>
  reason instanceof ApiClientError
    ? ((reason.payload?.details ?? {}) as { code?: string; site?: string })
    : {};

/** Time in or time out: scan, ID number, result. */
export function PunchPage({ action }: { action: Action }) {
  const [step, setStep] = useState<Step>({ name: 'scan' });
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);
  const [idNumber, setIdNumber] = useState('');
  const qrCode = useRef('');
  // The camera reports the same code many times a second.
  const checking = useRef(false);

  const refused = useCallback((reason: unknown) => {
    const { code, site } = refusal(reason);
    if (code === 'NOT_ON_STORE_WIFI' || code === 'WIFI_NOT_SET') {
      setStep({ name: 'wifi', site: site ?? '', notSet: code === 'WIFI_NOT_SET' });
      return;
    }
    if (code === 'WRONG_QR') setStep({ name: 'scan' });
    setProblem(errorText(reason));
  }, []);

  const checkStore = useCallback(async () => {
    if (checking.current) return;
    checking.current = true;
    setBusy(true);
    setProblem('');
    try {
      const { site } = await apiRequest<{ site: string }>('/attendance/store', {
        method: 'POST',
        body: JSON.stringify({ qrCode: qrCode.current }),
      });
      setStep({ name: 'id', site });
    } catch (reason) {
      refused(reason);
      // Leaves time to read the message before the camera tries the same code again.
      await new Promise((resolve) => window.setTimeout(resolve, 1500));
    } finally {
      checking.current = false;
      setBusy(false);
    }
  }, [refused]);

  const scanned = useCallback(
    (text: string) => {
      const code = codeFromScan(text);
      if (!code) {
        setProblem('This QR code is not from one of our businesses.');
        return;
      }
      qrCode.current = code;
      void checkStore();
    },
    [checkStore],
  );

  const record = useCallback(
    async (typed: string, what: Action = action) => {
      setIdNumber(typed);
      setBusy(true);
      setProblem('');
      try {
        const result = await apiRequest<PunchResult>('/attendance/punch', {
          method: 'POST',
          body: JSON.stringify({ qrCode: qrCode.current, idNumber: typed, action: what }),
        });
        setStep({ name: 'result', result });
      } catch (reason) {
        refused(reason);
      } finally {
        setBusy(false);
      }
    },
    [action, refused],
  );

  if (step.name === 'scan') {
    return <ScanStep action={action} problem={problem} onScan={scanned} />;
  }
  if (step.name === 'wifi') {
    return (
      <WifiStep
        site={step.site}
        notSet={step.notSet}
        busy={busy}
        onRetry={() => void checkStore()}
      />
    );
  }
  if (step.name === 'id') {
    return (
      <IdNumberStep
        action={action}
        site={step.site}
        busy={busy}
        problem={problem}
        onBack={() => {
          setProblem('');
          setStep({ name: 'scan' });
        }}
        onComplete={(typed) => void record(typed)}
      />
    );
  }

  const { result } = step;
  if (result.kind === 'TIMED_IN' || result.kind === 'TIMED_OUT') {
    const onUndone = () => setStep({ name: 'id', site: result.site });
    return result.kind === 'TIMED_IN' ? (
      <TimedInResult result={result} idNumber={idNumber} onUndone={onUndone} />
    ) : (
      <TimedOutResult result={result} onUndone={onUndone} />
    );
  }
  return (
    <>
      <WrongButtonResult
        result={result}
        idNumber={idNumber}
        busy={busy}
        onOther={() => void record(idNumber, result.kind === 'ALREADY_IN' ? 'OUT' : 'IN')}
      />
      {problem && (
        <p className="error" role="alert">
          {problem}
        </p>
      )}
    </>
  );
}
