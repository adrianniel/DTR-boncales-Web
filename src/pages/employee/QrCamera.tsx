import QrScanner from 'qr-scanner';
import { useEffect, useRef, useState } from 'react';
import { Ticks } from '../../ui/Clock';

type Problem = 'BLOCKED' | 'NO_CAMERA';

const HELP: Record<Problem, string> = {
  BLOCKED:
    'The camera is blocked. Open the settings of your browser, allow the camera for this website, then press Try again.',
  NO_CAMERA: 'The camera did not open. Close other apps that use the camera, then press Try again.',
};

/** The camera inside the clock face. Calls `onScan` with every QR code it reads. */
export function QrCamera({ onScan, minor }: { onScan: (text: string) => void; minor: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const report = useRef(onScan);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    report.current = onScan;
  }, [onScan]);

  useEffect(() => {
    if (!video.current) return;
    let open = true;
    const scanner = new QrScanner(video.current, (result) => report.current(result.data), {
      preferredCamera: 'environment',
      maxScansPerSecond: 8,
      returnDetailedScanResult: true,
      onDecodeError: () => undefined,
    });
    scanner.start().catch(async () => {
      // The library hides why it failed; the browser knows whether the camera is blocked.
      const blocked = await navigator.permissions
        ?.query({ name: 'camera' as PermissionName })
        .then((permission) => permission.state === 'denied')
        .catch(() => false);
      if (open) setProblem(blocked ? 'BLOCKED' : 'NO_CAMERA');
    });
    return () => {
      open = false;
      scanner.destroy();
    };
  }, [attempt]);

  return (
    <>
      <div className="camera">
        <svg aria-hidden="true" viewBox="0 0 400 400">
          <Ticks radius={197} minor={minor} />
        </svg>
        <div className="camera-window">
          <video ref={video} muted playsInline aria-label="Camera" />
        </div>
      </div>
      {problem ? (
        <div className="stack" role="alert">
          <p>{HELP[problem]}</p>
          <button
            type="button"
            className="button plain wide"
            onClick={() => {
              setProblem(null);
              setAttempt(attempt + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : (
        <p className="camera-help">
          It scans by itself. If your phone asks to use the camera, press Allow.
        </p>
      )}
    </>
  );
}
