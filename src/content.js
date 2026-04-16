(function initContentScript(globalScope) {
  "use strict";

  var shared = globalScope.GitHubDraftFilter;

  if (!shared || typeof shared.normalizeGitHubPullsUrl !== "function") {
    return;
  }

  var normalizeGitHubPullsUrl = shared.normalizeGitHubPullsUrl;
  var lastCheckedHref = null;
  var scheduled = false;

  function enforceFilter() {
    scheduled = false;

    var currentHref = globalScope.location.href;
    if (currentHref === lastCheckedHref) {
      return;
    }

    lastCheckedHref = currentHref;

    var normalizedHref = normalizeGitHubPullsUrl(currentHref);
    if (normalizedHref && normalizedHref !== currentHref) {
      globalScope.location.replace(normalizedHref);
    }
  }

  function scheduleEnforcement() {
    if (scheduled) {
      return;
    }

    scheduled = true;
    globalScope.setTimeout(enforceFilter, 0);
  }

  function wrapHistoryMethod(methodName) {
    var original = globalScope.history[methodName];
    if (typeof original !== "function") {
      return;
    }

    globalScope.history[methodName] = function wrappedHistoryMethod() {
      var result = original.apply(this, arguments);
      scheduleEnforcement();
      return result;
    };
  }

  wrapHistoryMethod("pushState");
  wrapHistoryMethod("replaceState");

  globalScope.addEventListener("popstate", scheduleEnforcement, true);
  globalScope.addEventListener("pageshow", scheduleEnforcement, true);
  globalScope.addEventListener("DOMContentLoaded", scheduleEnforcement, true);

  scheduleEnforcement();
})(typeof globalThis !== "undefined" ? globalThis : this);
