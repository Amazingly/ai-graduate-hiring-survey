(function () {
  "use strict";
  const c = window.SURVEY_CONFIG || {};
  const investigator = [c.investigatorName, c.investigatorRole, c.investigatorEmail]
    .filter(Boolean).join(" · ");
  document.getElementById("privacy-investigator").textContent = investigator || "Not yet configured";
  document.getElementById("privacy-complaints").textContent = c.complaintsContact || "Not yet configured";
  document.getElementById("privacy-ethics").textContent = c.ethicsReference || "Not yet configured";
  document.getElementById("privacy-retention").textContent = c.retentionPeriod || "Not yet configured";
  if (c.privacyNoticeUrl) {
    const wrap = document.getElementById("official-privacy-wrap");
    const link = document.getElementById("official-privacy-link");
    link.href = c.privacyNoticeUrl;
    wrap.hidden = false;
  }
})();
