(function initNormalize(globalScope) {
  "use strict";

  var DEFAULT_PULLS_QUERY = "is:pr is:open";

  function isRepoPullsPath(pathname) {
    if (typeof pathname !== "string") {
      return false;
    }

    var parts = pathname.split("/").filter(Boolean);
    return parts.length === 3 && parts[2] === "pulls";
  }

  function hasDraftQualifier(queryText, value) {
    var pattern = new RegExp("(^|\\s)draft\\s*:\\s*" + value + "(?=\\s|$)", "i");
    return pattern.test(queryText);
  }

  function normalizeGitHubPullsUrl(urlLike) {
    var url = new URL(urlLike.toString());

    if (url.hostname !== "github.com" || !isRepoPullsPath(url.pathname)) {
      return null;
    }

    var currentQuery = url.searchParams.get("q");
    var normalizedQuery = currentQuery == null ? DEFAULT_PULLS_QUERY : currentQuery.trim();

    if (!normalizedQuery) {
      normalizedQuery = DEFAULT_PULLS_QUERY;
    }

    if (hasDraftQualifier(normalizedQuery, "true")) {
      return null;
    }

    if (hasDraftQualifier(normalizedQuery, "false")) {
      return null;
    }

    url.searchParams.set("q", normalizedQuery + " draft:false");
    return url.toString();
  }

  var api = {
    isRepoPullsPath: isRepoPullsPath,
    normalizeGitHubPullsUrl: normalizeGitHubPullsUrl
  };

  globalScope.GitHubDraftFilter = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
