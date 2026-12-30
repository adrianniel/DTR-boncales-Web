import QrScanner from 'qr-scanner';
import { useEffect, useRef, useState } from 'react';
import { Ticks } from '../../ui/Clock';

type Problem = 'BLOCKED' | 'NO_CAMERA';

const HELP: Record<Problem, string> = {
  BLOCKED:
    'The camera is blocked. Open the settings of your browser, allow the camera for this website, then press Try again.',
  NO_CAMERA: 'The camera did not open. Close other apps that use the camera, then press Try again.',
};

/** Read everything the round window shows, so a QR code held close still works. */
function visibleSquare(video: HTMLVideoElement) {
  const size = Math.min(video.videoWidth, video.videoHeight);
  return {
    x: Math.round((video.videoWidth - size) / 2),
    y: Math.round((video.videoHeight - size) / 2),
    width: size,
    height: size,
    downScaledWidth: 600,
    downScaledHeight: 600,
  };
}

/** The camera inside the clock face. Calls `onScan` with every QR code it reads. */
export function QrCamera({ onScan, minor }: { onScan: (text: string) => void; minor: string }) {
  const screen = useRef<HTMLDivElement>(null);
  const report = useRef(onScan);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    report.current = onScan;
  }, [onScan]);

  useEffect(() => {
    if (!screen.current) return;
    let open = true;
    // A new video each time: a closed scanner still clears its own video a moment later,
    // and that would turn off the camera opened by Try again.
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('aria-label', 'Camera');
    screen.current.append(video);
    const scanner = new QrScanner(video, (result) => report.current(result.data), {
      preferredCamera: 'environment',
      maxScansPerSecond: 8,
      calculateScanRegion: visibleSquare,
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
      video.remove();
    };
  }, [attempt]);

  return (
    <>
      <div className="camera">
        <svg aria-hidden="true" viewBox="0 0 400 400">
          <Ticks radius={197} minor={minor} />
        </svg>
        <div className="camera-window" ref={screen} />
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
