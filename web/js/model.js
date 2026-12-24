export function wholesaleEaten(intakeKg, costPerKg) {
  return Math.max(0, intakeKg) * Math.max(0.5, costPerKg);
}
export function breakEvenKg(ticket, costPerKg) {
  return Math.max(1, ticket) / Math.max(0.5, costPerKg);
}
export function houseMarginPct(ticket, intakeKg, costPerKg) {
  return ((ticket - wholesaleEaten(intakeKg, costPerKg)) / Math.max(1, ticket)) * 100;
}
