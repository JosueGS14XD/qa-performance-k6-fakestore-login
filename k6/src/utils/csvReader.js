import { SharedArray } from "k6/data";

export function loadUsersFromCsv(path) {
  return new SharedArray("users-data", function () {
    const text = open(path).trim();
    const lines = text.split("\n").map(l => l.trim()).filter(Boolean);

    // header: user,passwd
    const dataLines = lines.slice(1);

    return dataLines.map((line) => {
      // split only on first comma (password may contain symbols)
      const idx = line.indexOf(",");
      const user = line.slice(0, idx).trim();
      const passwd = line.slice(idx + 1).trim();
      return { user, passwd };
    });
  });
}
