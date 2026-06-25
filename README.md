# AI in Graduate Hiring — GitHub Pages Survey

This repository contains a deployable online version of the **Employer Survey: Fully Revised Experimental Instrument (version 2.0)** for the AI-at-Work Toolkit at Middlesex University Business School.

The front end is a static, dependency-free survey hosted on **GitHub Pages**. A small **Google Apps Script** web app stores responses in a Google Sheet because GitHub Pages cannot securely receive private survey submissions by itself.

## What is implemented

- consent and eligibility branching;
- three independently randomized 2 × 2 vignette experiments;
- uniform advancement, competence, integrity, and defensibility outcomes;
- randomized module order across all six permutations;
- item-order randomization where specified by the instrument;
- required-response, numeric-range, character-limit, and maximum-selection validation;
- mobile-responsive and keyboard-accessible presentation;
- anonymous random response identifier and optional matching code;
- main responses, organisation identifiers, and follow-up contact details stored in separate sheets;
- preview mode that downloads test JSON without transmitting data;
- protection against spreadsheet-formula injection;
- a codebook and deployment-validation script.

## Repository structure

```text
docs/                 GitHub Pages website
  index.html           Main survey
  followup.html        Separate optional contact/acknowledgement form
  config.js            Public deployment settings
  survey-data.js       Questionnaire definitions
  survey.js            Randomization, branching, validation, submission
backend/
  Code.gs              Google Apps Script response store
  appsscript.json      Apps Script manifest
instrument/            Source questionnaire in Markdown
analysis/
  codebook.csv         Export-variable codebook
  randomisation.md     Treatment and data notes
tests/
  validate_project.py  Static project checks
DEPLOYMENT_CHECKLIST.md
```

## Important launch blockers

Do **not** switch the site to live mode until the following have been approved and entered in `docs/config.js`:

- pilot-based median completion time;
- data-retention period;
- project privacy-notice URL;
- principal investigator details;
- independent complaints contact;
- ethics approval reference;
- deployed Apps Script `/exec` URL.

The repository intentionally starts in `preview` mode.

## 1. Publish the survey through GitHub Pages

1. Create a new GitHub repository, for example `ai-graduate-hiring-survey`.
2. Upload the contents of this package to the repository root, preserving the folders.
3. Commit to the default branch, normally `main`.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and the `/docs` folder, then save.
7. GitHub will display the published URL after the deployment completes.

The front page must remain at `docs/index.html` because GitHub Pages expects an entry file at the top of the selected publishing folder.

## 2. Create the private response store

### Create the Sheet

1. Create a Google Sheet in an institutionally approved Google Workspace account.
2. Copy the spreadsheet ID from its URL. It is the text between `/d/` and `/edit`.
3. Open **Extensions → Apps Script**.
4. Replace the default script with `backend/Code.gs`.
5. In `Code.gs`, replace:

```javascript
const SPREADSHEET_ID = 'REPLACE_WITH_GOOGLE_SHEET_ID';
```

with the actual spreadsheet ID.

### Deploy the Apps Script web app

1. In Apps Script, select **Deploy → New deployment**.
2. Choose **Web app**.
3. Execute the app as the research-team account that owns the Sheet.
4. Choose the access setting that permits the intended employer sample to submit.
5. Deploy and copy the URL ending in `/exec`.
6. Test the `/exec` URL in a browser. It should report that the endpoint is running.

After the GitHub Pages URL is known, restrict `ALLOWED_ORIGINS` in `Code.gs` to its origin, for example:

```javascript
const ALLOWED_ORIGINS = ['https://your-account.github.io'];
```

Redeploy the Apps Script after changing its code.

## 3. Complete `docs/config.js`

Paste the Apps Script `/exec` URL and complete every participant-information field. Example:

```javascript
window.SURVEY_CONFIG = Object.freeze({
  mode: "preview",
  instrumentVersion: "2.0",
  siteVersion: "1.0.0",
  appsScriptUrl: "https://script.google.com/macros/s/DEPLOYMENT_ID/exec",
  pilotMedianMinutes: "11",
  retentionPeriod: "[approved period]",
  privacyNoticeUrl: "https://[approved project privacy notice]",
  investigatorName: "[name]",
  investigatorRole: "[role]",
  investigatorEmail: "[institutional email]",
  complaintsContact: "[independent contact]",
  ethicsReference: "[reference]",
  followUpUrl: "followup.html",
  enableRecallCheck: false,
  allowPreviewDownload: true,
  submissionTimeoutMs: 25000,
  autosaveToSession: true,
  maxOpenTextLength: 750
});
```

Never place a GitHub password, personal access token, Google password, private key, or API secret in this public file.

## 4. Test before launch

Keep `mode: "preview"` while testing.

1. Open the GitHub Pages URL on desktop and mobile.
2. Complete all twelve treatment cells across repeated fresh sessions.
3. Confirm that a preview submission downloads a JSON file.
4. Check that the file records treatment variables and module order.
5. Run the project validator:

```bash
python tests/validate_project.py
```

6. Optionally run the browser-logic smoke tests:

```bash
cd tests
npm install
npm test
```

7. Temporarily use `mode: "live"` in a private test branch and submit test records.
8. Confirm that the Google Sheet creates:
   - `MainResponses`;
   - `OrganisationIdentifiers`;
   - `FollowUp`.
9. Verify that the main analytical row contains no name, email, or organisation name.
10. Delete test records before fieldwork.

## 5. Launch

Once ethics, privacy, pilot timing, storage, and every treatment cell have been approved:

```javascript
mode: "live"
```

Commit the change. Visit the public URL in a private/incognito window and complete one final end-to-end test.

## Response data

### MainResponses

One row per completed main survey. It contains:

- random response and participant codes;
- timestamps and completion duration;
- module-order assignment;
- six randomized treatment indicators and three cell identifiers;
- all questionnaire responses except the optional organisation name.

### OrganisationIdentifiers

Contains the response identifier, participant code, and optional organisation name. Restrict access more tightly than the analytical sheet where possible.

### FollowUp

Contains only the separate follow-up form. A matching code appears only when the respondent voluntarily enters it.

## Research-design safeguards

- Treatment assignment occurs before each vignette is displayed and is retained throughout the session.
- The six module orders receive equal probability.
- The two attributes inside each module are randomized independently with equal probability.
- “Cannot judge” is never converted to a numerical midpoint.
- Optional organisation identity is removed from the analytical payload before storage.
- Contact fields are accepted only through the separate follow-up route.
- No third-party analytics, advertising scripts, external fonts, or tracking cookies are included.

## Operational caveats

This is a low-volume research deployment, not a substitute for an institutionally managed survey platform. Google Apps Script and Sheets have service quotas. Review expected response volume, access controls, institutional data-processing requirements, and backup procedures with the project data controller and IT team.

The source instrument remains authoritative. Any wording or design change should be recorded in the instrument version, site version, codebook, and analysis plan before new responses are collected.
