export const parseTimestamp = (input: string | Date | null): Date | null =>  {
  if (!input) {
    return null;
  }
  if (input instanceof Date) {
    return input;
  }
  const date = new Date(input);
  return isNaN(date.getTime()) ? null : date;
}
