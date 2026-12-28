/**
 * Publication safety helpers (APVR Decision D5 / CR-04).
 *
 * - In local preview (`PUBLISH_ONLY_VERIFIED` unset or `'false'`), items marked
 *   `needsConsent: true` or `isDraft: true` remain visible so UI/UX can be inspected.
 * - For production (`PUBLISH_ONLY_VERIFIED=true`), all unverified/draft entries are
 *   stripped automatically and empty conditional sections collapse completely.
 */
export function isPublishOnlyVerified(): boolean {
  const raw =
    (typeof import.meta !== 'undefined' && import.meta.env?.PUBLISH_ONLY_VERIFIED) ||
    (typeof process !== 'undefined' ? process.env.PUBLISH_ONLY_VERIFIED : undefined);
  return String(raw).toLowerCase() === 'true';
}

export function filterVerified<T extends { needsConsent?: boolean }>(
  items: readonly T[],
  onlyVerified = isPublishOnlyVerified()
): T[] {
  if (!onlyVerified) return [...items];
  return items.filter((item) => !item.needsConsent);
}

export function filterPublished<T extends { isDraft?: boolean }>(
  items: readonly T[],
  onlyVerified = isPublishOnlyVerified()
): T[] {
  if (!onlyVerified) return [...items];
  return items.filter((item) => !item.isDraft);
}
