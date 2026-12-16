import { useEffect, useRef } from 'react';

export default function GoogleSignInButton({ clientId, onCredential }) {
  const boxRef = useRef(null);

  useEffect(() => {
    if (!clientId) return undefined;
    let cancelled = false;

    const init = () => {
      if (cancelled || !window.google?.accounts?.id || !boxRef.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (res) => onCredential(res.credential),
        ux_mode: 'popup'
      });
      window.google.accounts.id.renderButton(boxRef.current, {
        theme: 'outline',
        size: 'large',
        width: 340,
        text: 'continue_with',
        shape: 'rectangular'
      });
    };

    if (window.google?.accounts?.id) {
      init();
    } else {
      let script = document.getElementById('gsi-script');
      if (!script) {
        script = document.createElement('script');
        script.id = 'gsi-script';
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener('load', init);
    }

    return () => {
      cancelled = true;
      window.google?.accounts?.id?.cancel?.();
    };
  }, [clientId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!clientId) return null;

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'center', minHeight: 44 }}>
        <div ref={boxRef} />
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          color: 'var(--muted)',
          fontSize: 12.5,
          marginTop: 14
        }}
      >
        <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        <span>or use email</span>
        <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
      </div>
    </div>
  );
}
