/** What the printed QR code holds. A phone's own camera app opens the website with it. */
export const storeLink = (qrCode: string, origin = window.location.origin) =>
  `${origin}/s/${qrCode}`;

/** The store's code from a scanned QR code, or null when it is some other QR code. */
export const codeFromScan = (text: string): string | null =>
  /\/s\/([\w-]{8,32})$/.exec(text.trim())?.[1] ?? null;
