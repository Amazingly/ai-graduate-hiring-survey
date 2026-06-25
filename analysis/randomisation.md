# Randomisation and Export Notes

## Module order

`module_order_code` is assigned uniformly from 1 to 6.

| Code | Order |
|---:|---|
| 1 | module1 → module2 → module3 |
| 2 | module1 → module3 → module2 |
| 3 | module2 → module1 → module3 |
| 4 | module2 → module3 → module1 |
| 5 | module3 → module1 → module2 |
| 6 | module3 → module2 → module1 |

## Treatment variables

Module 1:

- `M1_DISCLOSE_SPECIFIC`: 0 vague; 1 specific.
- `M1_HIGH_OWNERSHIP`: 0 minor editing; 1 substantial human authorship.
- `M1_CELL = 1 + M1_DISCLOSE_SPECIFIC + 2 × M1_HIGH_OWNERSHIP`.

Module 2:

- `M2_VERIFICATION_LOG`: 0 no log; 1 concise log.
- `M2_LIVE_DEFENCE`: 0 static only; 1 successful live defence.
- `M2_CELL = 1 + M2_VERIFICATION_LOG + 2 × M2_LIVE_DEFENCE`.

Module 3:

- `M3_AI_PERMITTED`: 0 instructions silent; 1 expressly permitted.
- `M3_DISCLOSED`: 0 no disclosure; 1 specific disclosure.
- `M3_CELL = 1 + M3_AI_PERMITTED + 2 × M3_DISCLOSED`.

Each binary attribute is assigned independently with probability 0.5.

## Primary outcomes

- `B1_2`, `B2_2`, and `B3_2`: advancement probability, 0–100.
- `cannot_judge` remains a string and should be recoded to missing for numerical models while being reported as a substantive response.

## Repeated observations

Each eligible respondent contributes one profile evaluation in each module. For pooled models across modules, cluster standard errors by `response_id`. Module-specific treatment models contain one observation per respondent.

## Sensitive separation

- `F8_org_name` is removed from the main analytical payload.
- It is stored in `OrganisationIdentifiers` with `response_id` and `participant_code`.
- H1–H5 follow-up variables are stored only in `FollowUp`.
