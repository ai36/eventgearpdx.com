export const formatDate = (date: string | null) => {
  if (!date) return null;

  const d = new Date(date);
  const options: Intl.DateTimeFormatOptions = {
    // Show the front matter date as written, regardless of the viewer's time zone
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  };

  return d.toLocaleDateString("en-US", options);
}