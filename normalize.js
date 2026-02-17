
export function normalizeData(data) {
  return data.map(entry => ({
    year: entry.Year,
    value: entry.Value
  }));
}
