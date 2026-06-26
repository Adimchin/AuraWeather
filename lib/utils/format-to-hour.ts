export function timestampToHour(timestamp: number) {
  return new Date(timestamp * 1000).toLocaleTimeString([], {
    hour: "numeric",
    hour12: true,
  });
}