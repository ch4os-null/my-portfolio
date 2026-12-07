export type ContactPrefillDetail = {
  topic: string;
  message: string;
};

export const CONTACT_PREFILL_EVENT = "portfolio:prefill-contact";

export function triggerContactPrefill(detail: ContactPrefillDetail, delayMs = 0) {
  if (typeof window === "undefined") return;

  const dispatchAndScroll = () => {
    window.dispatchEvent(new CustomEvent<ContactPrefillDetail>(CONTACT_PREFILL_EVENT, { detail }));
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
      contactEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  };

  if (delayMs > 0) {
    window.setTimeout(dispatchAndScroll, delayMs);
  } else {
    dispatchAndScroll();
  }
}
