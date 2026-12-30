import { useState } from 'react';

/** VertX app mark, shared with the desktop installer and browser favicon. */
export function LogoMark({ size = 20, className }: { size?: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span aria-hidden="true" className={className} style={{ display: 'inline-flex', width: size, height: size }}>
      {!failed && <img src="/favicon.svg" alt="" width={size} height={size} onError={() => setFailed(true)} />}
    </span>
  );
}
