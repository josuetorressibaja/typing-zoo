/**
 * Touch screens the size of a phone, held either way. Tablets and touch laptops are bigger.
 * index.html sends these to /mobile/ with the same query.
 */
export const PHONE_QUERY =
  '(pointer: coarse) and (max-width: 640px), (pointer: coarse) and (max-height: 480px)';

export const isPhone = (): boolean => window.matchMedia(PHONE_QUERY).matches;
