const test = require("node:test");
const assert = require("node:assert/strict");

const {
  isRepoPullsPath,
  normalizeGitHubPullsUrl
} = require("../src/normalize.js");

test("matches repository pull request paths only", () => {
  assert.equal(isRepoPullsPath("/openai/openai/pulls"), true);
  assert.equal(isRepoPullsPath("/openai/pulls"), false);
  assert.equal(isRepoPullsPath("/pulls"), false);
  assert.equal(isRepoPullsPath("/openai/openai/issues"), false);
});

test("adds draft:false to a bare pulls URL", () => {
  assert.equal(
    normalizeGitHubPullsUrl("https://github.com/openai/openai/pulls"),
    "https://github.com/openai/openai/pulls?q=is%3Apr+is%3Aopen+draft%3Afalse"
  );
});

test("appends draft:false to an existing q filter", () => {
  assert.equal(
    normalizeGitHubPullsUrl("https://github.com/openai/openai/pulls?q=is%3Apr+is%3Aopen"),
    "https://github.com/openai/openai/pulls?q=is%3Apr+is%3Aopen+draft%3Afalse"
  );
});

test("does not rewrite when draft:false is already present", () => {
  assert.equal(
    normalizeGitHubPullsUrl("https://github.com/openai/openai/pulls?q=is%3Apr+draft%3Afalse"),
    null
  );
});

test("does not rewrite when draft:true is explicitly requested", () => {
  assert.equal(
    normalizeGitHubPullsUrl("https://github.com/openai/openai/pulls?q=is%3Apr+draft%3Atrue"),
    null
  );
});

test("ignores non-pulls pages and non-github hosts", () => {
  assert.equal(
    normalizeGitHubPullsUrl("https://github.com/openai/openai/issues?q=is%3Aissue"),
    null
  );
  assert.equal(
    normalizeGitHubPullsUrl("https://example.com/openai/openai/pulls"),
    null
  );
});

test("handles whitespace-only q values", () => {
  assert.equal(
    normalizeGitHubPullsUrl("https://github.com/openai/openai/pulls?q=%20%20"),
    "https://github.com/openai/openai/pulls?q=is%3Apr+is%3Aopen+draft%3Afalse"
  );
});

test("accepts draft qualifier with internal whitespace", () => {
  assert.equal(
    normalizeGitHubPullsUrl("https://github.com/openai/openai/pulls?q=is%3Apr+draft%3A%20true"),
    null
  );
});
