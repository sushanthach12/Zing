import { readdirSync } from "node:fs";

const MISPLACED =
  /(\.(test|spec|e2e)\.|(^|[\\/])(__tests__|__mocks__|fakes)([\\/]|$))/;

const offenders = readdirSync("src", { recursive: true }).filter((path) =>
  MISPLACED.test(String(path)),
);

if (offenders.length > 0) {
  process.stderr.write(`Move these to test/:\n${offenders.join("\n")}\n`);
  process.exit(1);
}
