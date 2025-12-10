export function getTodayDayOfWeek(): number {
  const today = new Date();
  const jsDay = today.getDay(); 
  return jsDay === 0 ? 7 : jsDay;
}
