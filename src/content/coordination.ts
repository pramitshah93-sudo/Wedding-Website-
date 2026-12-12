/**
 * RSVP & WEDDING COORDINATION — handled by Tulip Touch Events (no RSVP form on the website).
 * Add verified contacts below; buttons appear automatically. Phone numbers in
 * international format, e.g. "+91 98000 00000". Leave empty until confirmed.
 */
export const coordination = {
  title: "We Look Forward to Celebrating With You",
  copy: [
    "The celebrations would not be complete without the people we love.",
    "Our wedding coordination team, Tulip Touch Events, will be reaching out to guests regarding RSVP, accommodation and other arrangements.",
    "We look forward to welcoming you to Vadodara and celebrating these beautiful moments together.",
  ],
  agency: "Tulip Touch Events",
  role: "Wedding Coordination & RSVP",
  pendingMessage: "Contact details will be updated once confirmed.",
  contacts: [] as { label: string; name?: string; phone: string; whatsapp?: boolean }[],
};
