export   const toISODate = (date: string) => {
    if (!/^\d{2}\.\d{2}\.\d{4}$/.test(date)) {
      return "";
    }

    const [day, month, year] = date.split(".");
    const parsed = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    );

     if (
      parsed.getDate() !== Number(day) ||
      parsed.getMonth() !== Number(month) - 1 ||
      parsed.getFullYear() !== Number(year)
    ) {
      return "";
    }

    return `${year}-${month}-${day}`;
  };


  export const fromISODate = (iso: string): string => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
};