# Deployment Checklist

## Governance

- [ ] Ethics approval obtained.
- [ ] Participant-information wording approved.
- [ ] Project privacy notice published.
- [ ] Retention period approved.
- [ ] Research and independent contacts verified.
- [ ] Google Workspace account and Sheet approved for research data.
- [ ] Access to the Sheet limited to named research-team members.
- [ ] Data-export, backup, deletion, and incident procedures documented.

## Pilot

- [ ] Eight to twelve cognitive interviews completed.
- [ ] Thirty to fifty eligible respondents included in the soft launch.
- [ ] Displayed duration replaced with observed pilot median.
- [ ] Items flagged as unclear by more than 10% reviewed.
- [ ] Mobile and keyboard use tested.
- [ ] “Cannot judge” logic tested.
- [ ] Selection limits tested.
- [ ] All open-text character limits tested.

## Experimental implementation

- [ ] All four Module 1 cells displayed correctly.
- [ ] All four Module 2 cells displayed correctly.
- [ ] All four Module 3 cells displayed correctly.
- [ ] All six module orders can occur.
- [ ] Treatment metadata appear in exported records.
- [ ] Randomization is stable within a session and resets in a fresh session.
- [ ] Optional recall item setting matches the frozen protocol.

## GitHub Pages

- [ ] Repository contains `docs/index.html`.
- [ ] Pages publishes from `main` and `/docs`.
- [ ] Public URL uses HTTPS.
- [ ] `docs/config.js` contains no secret or credential.
- [ ] Site remains in preview mode until all launch checks pass.

## Response store

- [ ] Spreadsheet ID entered in `backend/Code.gs`.
- [ ] Apps Script deployed as a web app.
- [ ] `/exec` URL entered in `docs/config.js`.
- [ ] `ALLOWED_ORIGINS` restricted to the final GitHub Pages origin.
- [ ] Main survey submission reaches `MainResponses`.
- [ ] Organisation name reaches only `OrganisationIdentifiers`.
- [ ] Follow-up details reach only `FollowUp`.
- [ ] Duplicate main submission does not create a second analytical row.
- [ ] Formula-like text is stored as text, not executed as a formula.
- [ ] Error and timeout recovery tested.

## Final launch

- [ ] Test records deleted.
- [ ] Questionnaire, codebook, and analysis plan frozen.
- [ ] `mode` changed from `preview` to `live`.
- [ ] Final end-to-end test completed in a private browser window.
- [ ] Public invitation link checked.
- [ ] Monitoring responsibility and closing date assigned.
