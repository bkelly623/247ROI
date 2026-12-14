import { CALENDAR_PATH } from "@/app/components/cta";

/** Legacy homepage anchor id. Conversion path is `/contact`. */
export const BOOKING_HASH = "contact";

export { CALENDAR_PATH } from "@/app/components/cta";

/** Navigate to the primary contact flow. */
export function requestOpenBooking() {
  if (typeof window === "undefined") return;
  window.location.assign(CALENDAR_PATH);
}
