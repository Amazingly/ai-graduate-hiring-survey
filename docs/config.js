/*
 * Complete every field marked REQUIRED BEFORE LAUNCH, then set mode to "live".
 * This file is public on GitHub Pages. Never place passwords, API secrets,
 * personal access tokens, or private keys here.
 */
window.SURVEY_CONFIG = Object.freeze({
  mode: "preview", // "preview" or "live"
  instrumentVersion: "2.0",
  siteVersion: "1.0.0",

  // REQUIRED BEFORE LAUNCH: deployed Google Apps Script /exec URL.
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbxroSQDFHWBXpV7qUGu1K6ndeqG_2nsokED7lWKqe6icmY09q5m69dZqhNJp5KsDV3mmQ/exec",

  // REQUIRED BEFORE LAUNCH: participant-information fields.
  pilotMedianMinutes: "",
  retentionPeriod: "",
  privacyNoticeUrl: "",
  investigatorName: "",
  investigatorRole: "",
  investigatorEmail: "",
  complaintsContact: "",
  ethicsReference: "",

  // The separate follow-up page is included in this repository.
  followUpUrl: "followup.html",

  // Optional design setting. The recall item is supported but disabled by default.
  enableRecallCheck: false,

  // In preview mode, validated responses download as JSON and are not transmitted.
  allowPreviewDownload: true,

  // Technical limits.
  submissionTimeoutMs: 25000,
  autosaveToSession: true,
  maxOpenTextLength: 750
});
