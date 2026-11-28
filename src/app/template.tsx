/**
 * Pass-through — page motion lives in root layout `PageEnter` so
 * AnimatePresence can exit the old route before entering the new one.
 * A remounting template would kill that exit/enter handshake.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return children;
}
