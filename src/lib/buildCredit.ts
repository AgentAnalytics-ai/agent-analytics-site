/** One-time welcome credit — separate from the lead form. */

export const BUILD_CREDIT_STORAGE_KEY = 'aa-build-credit-v2';
export const BUILD_CREDIT_OPEN_EVENT = 'aa:open-build-credit';

export type BuildCreditStatus = 'open' | 'claimed' | 'dismissed';

export function getBuildCreditStatus(): BuildCreditStatus | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(BUILD_CREDIT_STORAGE_KEY);
    if (raw === 'claimed' || raw === 'dismissed' || raw === 'open') return raw;
  } catch {
    /* private mode */
  }
  return null;
}

export function setBuildCreditStatus(status: BuildCreditStatus) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BUILD_CREDIT_STORAGE_KEY, status);
  } catch {
    /* private mode */
  }
}

export function hasCompletedBuildCreditOffer(): boolean {
  const s = getBuildCreditStatus();
  return s === 'claimed' || s === 'dismissed';
}

export function openBuildCreditModal() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(BUILD_CREDIT_OPEN_EVENT));
}
