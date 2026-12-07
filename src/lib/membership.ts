export const membershipOptions = [
  { id: "quarterly", name: "Quarterly", months: 3, pricePence: 1799, price: "£17.99", renewal: "every 3 months" },
  { id: "annual", name: "Annual", months: 12, pricePence: 4999, price: "£49.99", renewal: "every 12 months" },
] as const;
export const trialDays = 3;
export const trialDurationMs = 72 * 60 * 60 * 1000;
export function trialIsActive(expiresAt: string | null, now = Date.now()) {
  return expiresAt !== null && Date.parse(expiresAt) > now;
}
export function featureRequiresMembership(feature: 'programme' | 'recorded-audio' | 'breathing' | 'exercises' | 'ambient' | 'check-ins' | 'assessments' | 'history' | 'account') {
  return feature === 'programme' || feature === 'recorded-audio';
}
