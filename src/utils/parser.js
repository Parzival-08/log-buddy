export function parseFltmc(content) {
  const lines = content.split(/\r?\n/);

  const results = [];

  for (let line of lines) {
    line = line.trim();

    if (
      !line ||
      line.startsWith("Filter Name") ||
      line.startsWith("---")
    ) {
      continue;
    }

    const parts = line.split(/\s+/);

    if (parts.length >= 4) {
      const frame = parts.pop();
      const altitude = parts.pop();
      const instances = parts.pop();
      const filterName = parts.join(" ");

      results.push({
        filterName,
        instances,
        altitude,
        frame
      });
    }
  }

  return results;
}