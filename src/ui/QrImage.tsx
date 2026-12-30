import qrcode from 'qrcode-generator';
import { useMemo } from 'react';

/** A QR code as one sharp shape, so it prints well at any size. */
export function QrImage({ text, size, label }: { text: string; size: number; label?: string }) {
  const { count, path } = useMemo(() => {
    // M still reads when a printed copy is a little dirty.
    const code = qrcode(0, 'M');
    code.addData(text);
    code.make();
    const modules = code.getModuleCount();
    let shape = '';
    for (let y = 0; y < modules; y += 1) {
      for (let x = 0; x < modules; x += 1) {
        if (code.isDark(y, x)) shape += `M${x} ${y}h1v1h-1z`;
      }
    }
    return { count: modules, path: shape };
  }, [text]);

  return (
    <svg
      className="qr"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      viewBox={`0 0 ${count} ${count}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
    >
      <path d={path} fill="#0b1d20" />
    </svg>
  );
}
