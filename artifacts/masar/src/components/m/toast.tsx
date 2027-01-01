import { useEffect, useState } from 'react';

let push: (m: string) => void = () => {};
/** Short message after an action, such as "Saved". */
export const toast = (message: string) => push(message);
export function Toaster() {
  const [msg, setMsg] = useState('');
  useEffect(() => { push = setMsg; }, []);
  useEffect(() => { if (!msg) return; const id = setTimeout(() => setMsg(''), 3600); return () => clearTimeout(id); }, [msg]);
  return <div role="status" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 lg:bottom-8">{msg && <span className="rounded-xl bg-ink px-[18px] py-3 text-white shadow-top">{msg}</span>}</div>;
}
