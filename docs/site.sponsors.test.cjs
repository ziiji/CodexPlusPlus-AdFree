const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");

for (const file of ["./site.js", "./index.html", "../site/js/site.js", "../site/index.html", "../site/en.html"]) {
  test(`${file} has no remote ad sources or sponsored placements`, () => {
    const source = fs.readFileSync(require.resolve(file), "utf8");
    const match = source.match(/ads\.codexpp\.cc|Ad-List|data-sponsor-|sponsorGrid|sponsor@/);
    assert.equal(match?.[0], undefined);
  });
}
