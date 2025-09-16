// utils/momentFormat.ts
import moment, { Moment } from "moment";
import "moment/locale/bn"; // Add more locales if needed
import { useLocale } from "next-intl";

/**
 * React hook that returns a moment-like function
 * with the current locale already applied.
 */
export function useMomentFormat() {
  const locale = useLocale();
  const lang = locale.split("-")[0]; // 'bn-BD' → 'bn'

  return (input?: any): Moment => {
    moment.locale(lang);
    return moment(input);
  };
}
