import type { BusinessKey } from "@/config/site";

export const ENQUIRY_EVENT = "enquiry:select";

/** Scroll to the contact form and preselect an enquiry type. */
export function selectEnquiry(kind: BusinessKey, product?: string) {
  window.dispatchEvent(new CustomEvent(ENQUIRY_EVENT, { detail: { kind, product } }));
}
