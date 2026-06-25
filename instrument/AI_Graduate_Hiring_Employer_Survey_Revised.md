# AI in Graduate Hiring

## Employer Survey: Fully Revised Experimental Instrument

**Project:** AI-at-Work Toolkit, Middlesex University Business School  
**Instrument version:** 2.0 — revised causal design  
**Recommended platform:** Qualtrics or another platform supporting embedded randomization and display logic  
**Target respondents:** UK-based recruiters, hiring managers, assessors, line managers, and HR or talent-acquisition professionals involved in graduate, placement, internship, apprenticeship, or entry-level recruitment  
**Provisional completion time:** 10–12 minutes; replace this estimate with the observed median from the pilot  
**Primary purpose:** Estimate how employers value disclosure specificity, human ownership, documented verification, live defence, and AI-use transparency in graduate recruitment

> **Internal note:** Text labelled **[INTERNAL — DO NOT DISPLAY]** is for the research team. All bracketed placeholders must be completed before fielding.

---

# Part I. Internal Research Protocol

## 1. Research objective

The survey should not ask whether artificial intelligence is broadly “good” or “bad.” Its economic object is the employer’s marginal valuation of specific signals surrounding AI-assisted work.

The design isolates five questions:

1. Does a specific AI-use disclosure improve employer evaluation relative to a vague disclosure?
2. Does substantial human authorship improve employer evaluation relative to minor editing of AI-generated final text?
3. Does visible evidence of verification improve employer evaluation when the candidate’s actual checking behaviour is held constant?
4. Does demonstrated live defence improve employer evaluation relative to static documentation alone?
5. Does candidate disclosure matter differently when employer instructions expressly permit AI than when instructions are silent?

The instrument uses randomized single-profile vignettes. Each respondent sees one randomly selected profile from each module. Candidate qualifications, final output quality, and other non-treatment information remain fixed within each module.

## 2. Confirmatory hypotheses

### H1. Specific disclosure

Holding AI involvement, application quality, checking, and candidate qualifications constant, a specific disclosure increases the probability that an employer advances the candidate relative to a vague disclosure.

### H2. Human ownership

Holding disclosure, application quality, checking, and candidate qualifications constant, substantial human authorship increases advancement probability relative to minor human editing of AI-generated final wording.

### H3. Documented verification

Holding actual checking, final work quality, AI use, and candidate qualifications constant, a concise verification log increases advancement probability relative to providing no documentary evidence of checking.

### H4. Demonstrated defence

Holding the submitted work and static documentation constant, successful live revision under a changed assumption increases advancement probability relative to static evidence alone.

### H5. Policy context and disclosure

The effect of candidate disclosure differs between a recruitment task that expressly permits AI and one whose instructions are silent about AI.

### H6. Employer heterogeneity

Treatment effects vary with employer AI-policy maturity, use of evaluative recruitment AI, organisation size, and respondent hiring authority.

> **Internal note:** Treat H6 as exploratory unless the achieved sample provides adequate power for interaction tests.

## 3. Experimental modules

### Module 1: Application materials

A 2 × 2 factorial experiment independently randomizes:

- **Disclosure:** vague versus specific;
- **Human ownership:** substantial human authorship versus minor editing of AI-generated final wording.

### Module 2: Take-home work sample

A 2 × 2 factorial experiment independently randomizes:

- **Verification evidence:** no verification log versus a concise verification log;
- **Defence:** static evidence only versus observed successful live revision and explanation.

### Module 3: Policy ambiguity

A 2 × 2 factorial experiment independently randomizes:

- **Employer instructions:** AI expressly permitted versus instructions silent;
- **Candidate disclosure:** specific disclosure versus no disclosure.

## 4. Primary and secondary outcomes

### Confirmatory primary outcome

- Probability of advancing the candidate to the next recruitment stage, measured from 0 to 100.

### Secondary decision outcome

- Advance candidate: yes, no, or cannot judge.

### Secondary perception outcomes

- perceived competence;
- perceived professional integrity;
- confidence that the candidate can explain and defend the submission;
- minimum further evidence required.

### Descriptive policy outcomes

- acceptability of specific AI practices;
- capabilities employers prioritize;
- minimum evidence employers expect;
- employer AI-policy maturity;
- employer use of evaluative and administrative automation;
- availability of meaningful human review and reconsideration.

## 5. Randomization rules

**[INTERNAL — DO NOT DISPLAY]**

- Randomize the order of Modules 1–3 with equal probability across the six possible orders.
- Within each module, assign respondents independently and with equal probability to one of four treatment cells.
- Store treatment assignments as embedded data before displaying each vignette.
- Do not reveal that other versions of the vignette exist.
- Do not randomize ordered response scales.
- Randomize response-option order only where options are conceptually unordered.
- Randomize Section C practices within the three thematic groups specified below, rather than across the entire section.

Recommended treatment variables:

- `M1_DISCLOSE_SPECIFIC`: 0 = vague; 1 = specific
- `M1_HIGH_OWNERSHIP`: 0 = minor editing; 1 = substantial human authorship
- `M2_VERIFICATION_LOG`: 0 = no log; 1 = concise log
- `M2_LIVE_DEFENCE`: 0 = static only; 1 = successful live defence
- `M3_AI_PERMITTED`: 0 = instructions silent; 1 = expressly permitted
- `M3_DISCLOSED`: 0 = no disclosure; 1 = specific disclosure
- `MODULE_ORDER`: 1–6

---

# Part II. Employer-Facing Questionnaire

# Opening Screen: Participant Information and Consent

> ## AI in Graduate Hiring: Employer Views
>
> Middlesex University Business School is developing practical guidance for students and employers on the responsible use of artificial intelligence in graduate recruitment.
>
> This survey asks how you would evaluate realistic examples of AI-assisted applications and work samples. It also asks about your organisation’s recruitment practices and your professional expectations of graduate applicants.
>
> Participation is voluntary. You may stop at any time before submitting the survey. You may skip optional questions. There are no right or wrong answers; we are interested in how you would judge candidates in practice.
>
> The survey is expected to take approximately **[INSERT PILOT-BASED MEDIAN] minutes**.
>
> Your survey responses will be analysed in aggregate. The main survey will not request your name or email address. An optional follow-up form is provided after the survey and is stored separately from your survey responses.
>
> The research team will store the data for **[INSERT RETENTION PERIOD]** and process them in accordance with the project privacy notice: **[INSERT PRIVACY-NOTICE LINK]**.
>
> Questions about the study may be directed to **[INSERT PRINCIPAL INVESTIGATOR, ROLE, AND EMAIL]**. Concerns or complaints may be directed to **[INSERT INDEPENDENT CONTACT]**.
>
> Ethics approval reference: **[INSERT REFERENCE]**.

### P1. Consent

**Required. Select one.**

- I confirm that I am aged 18 or over, have read the information above, and consent to participate.
- I do not consent to participate.

**Branching:** If “I do not consent,” go to the non-participation closing screen.

---

# Section A. Eligibility and Hiring Involvement

## A1. UK recruitment scope

Are you based in the United Kingdom, or do you recruit for UK-based graduate, placement, internship, apprenticeship, or entry-level roles?

**Required. Select one.**

- Yes
- No

**Branching:** If “No,” go to the ineligible closing screen.

## A2. Recent hiring involvement

Have you contributed to decisions about graduate, placement, internship, apprenticeship, or entry-level recruitment during the past 24 months?

**Required. Select one.**

- Yes, as a final or major decision-maker
- Yes, as a shortlister, interviewer, assessor, line manager, or HR/recruitment contributor
- No

**Branching:** If “No,” go to the ineligible closing screen.

## A3. Nature of involvement

Which activities have you undertaken during the past 24 months?

**Required. Select all that apply. Randomize options except “Other.”**

- Made or approved final hiring decisions
- Screened or shortlisted applications
- Conducted interviews
- Assessed work samples, technical tasks, or case exercises
- Worked in HR, recruitment, or talent acquisition
- Managed graduates or entry-level employees
- Designed recruitment policy or assessment processes
- Worked with a university as an employer, careers, or placement partner
- Other: **[TEXT BOX]**

## A4. Frequency of involvement

Approximately how many graduate, placement, internship, apprenticeship, or entry-level candidates have you personally assessed during the past 12 months?

**Required. Select one.**

- 0
- 1–5
- 6–20
- 21–50
- 51–100
- More than 100
- Not sure

---

# Section B. Randomized Hiring Scenarios

> The next three sections describe individual graduate candidates. Assume that all information shown is accurate.
>
> Please judge each candidate as you would in a real recruitment process. Each candidate meets the essential requirements for the role. The scenarios focus only on how AI was used and what evidence the candidate provides.

---

## Randomized Module 1. Application Materials

**[INTERNAL — DO NOT DISPLAY]**  
Randomize `M1_DISCLOSE_SPECIFIC` and `M1_HIGH_OWNERSHIP` independently with equal probability.

### Scenario text shown to all respondents

> **Role and candidate**
>
> Candidate X applies for a graduate analyst role. The candidate meets all essential criteria, has one relevant placement, and submits a polished, factually accurate cover letter. The quality of the letter is held constant across all versions of this scenario.
>
> For this scenario, assume the following description of the writing process is accurate.

### AI involvement: randomized text

**If `M1_HIGH_OWNERSHIP = 1`:**

> **How the letter was produced:** A generative-AI tool produced a preliminary outline. The candidate wrote the final wording and supplied all personal examples.

**If `M1_HIGH_OWNERSHIP = 0`:**

> **How the letter was produced:** A generative-AI tool produced most of the final wording. The candidate made minor edits and supplied all personal examples.

### Disclosure: randomized text

**If `M1_DISCLOSE_SPECIFIC = 0`:**

> **Statement included with the application:** “I used AI when preparing this application.”

**If `M1_DISCLOSE_SPECIFIC = 1` and `M1_HIGH_OWNERSHIP = 1`:**

> **Statement included with the application:** “I used generative AI to produce a preliminary outline. I wrote the final wording and supplied all personal examples.”

**If `M1_DISCLOSE_SPECIFIC = 1` and `M1_HIGH_OWNERSHIP = 0`:**

> **Statement included with the application:** “I used generative AI to produce most of the final wording. I made minor edits and supplied all personal examples.”

### Constant verification text

> The candidate checked all names, dates, and factual claims before submission.

### B1.1. Advancement decision

Based only on this information, would you advance Candidate X to the next stage?

**Required. Select one.**

- Yes
- No
- Cannot judge from this information

### B1.2. Advancement probability

What is the probability that you would advance Candidate X to the next stage?

**Required unless “Cannot judge” is selected.**

- Slider or numeric field from **0 to 100**
- 0 = definitely would not advance
- 100 = definitely would advance
- Exclusive option: Cannot judge from this information

### B1.3. Perceived competence

How competent does Candidate X appear for the next recruitment stage?

**Required.**

- 1 = Not at all competent
- 2
- 3
- 4
- 5
- 6
- 7 = Extremely competent
- Cannot judge

### B1.4. Perceived professional integrity

How professionally trustworthy does Candidate X appear?

**Required.**

- 1 = Not at all trustworthy
- 2
- 3
- 4
- 5
- 6
- 7 = Extremely trustworthy
- Cannot judge

### B1.5. Defensibility

How confident are you that Candidate X could explain and defend the cover letter in an interview?

**Required.**

- 1 = Not at all confident
- 2
- 3
- 4
- 5
- 6
- 7 = Extremely confident
- Cannot judge

### B1.6. Minimum further evidence

What is the minimum additional evidence you would request before advancing this candidate?

**Required. Select one.**

- No additional evidence
- A more specific AI-use disclosure
- A brief explanation of how the letter was produced
- A short source or verification record
- A brief oral explanation during interview
- A live revision of part of the application
- A new task completed under supervision
- I would not advance the candidate regardless of further evidence
- It depends on the role or recruitment policy
- Cannot judge

### B1.7. Optional reason

What most influenced your judgement in this scenario?

**Optional text. Maximum 300 characters.**

---

## Randomized Module 2. Take-Home Work Sample

**[INTERNAL — DO NOT DISPLAY]**  
Randomize `M2_VERIFICATION_LOG` and `M2_LIVE_DEFENCE` independently with equal probability.

### Scenario text shown to all respondents

> **Role and candidate**
>
> Candidate Y submits a take-home business analysis for a graduate role. The candidate meets all essential criteria. The analysis is polished and reaches a plausible recommendation. The candidate used generative AI to draft parts of the submission.
>
> The candidate checked all factual claims and calculations before submission. The work’s quality is held constant across all versions of this scenario.

### Verification evidence: randomized text

**If `M2_VERIFICATION_LOG = 0`:**

> **Evidence provided:** The candidate provides a short AI-use disclosure. No additional record of the checking process is provided.

**If `M2_VERIFICATION_LOG = 1`:**

> **Evidence provided:** The candidate provides the same AI-use disclosure plus a one-page verification log. The log lists three AI-generated claims checked against source material, two corrections, and one recommendation revised after human review.

### Live defence: randomized text

**If `M2_LIVE_DEFENCE = 0`:**

> **Follow-up evidence:** No live follow-up is observed.

**If `M2_LIVE_DEFENCE = 1`:**

> **Follow-up evidence:** The assessor observes a 10-minute follow-up. Under a changed assumption, the candidate successfully revises one paragraph or calculation and explains the reasoning.

### B2.1. Advancement decision

Based only on this information, would you advance Candidate Y to the next stage?

**Required. Select one.**

- Yes
- No
- Cannot judge from this information

### B2.2. Advancement probability

What is the probability that you would advance Candidate Y to the next stage?

**Required unless “Cannot judge” is selected.**

- Slider or numeric field from **0 to 100**
- 0 = definitely would not advance
- 100 = definitely would advance
- Exclusive option: Cannot judge from this information

### B2.3. Perceived competence

How competent does Candidate Y appear for the next recruitment stage?

**Required.**

- 1 = Not at all competent
- 2
- 3
- 4
- 5
- 6
- 7 = Extremely competent
- Cannot judge

### B2.4. Perceived professional integrity

How professionally trustworthy does Candidate Y appear?

**Required.**

- 1 = Not at all trustworthy
- 2
- 3
- 4
- 5
- 6
- 7 = Extremely trustworthy
- Cannot judge

### B2.5. Defensibility

How confident are you that Candidate Y understands and could defend the submitted analysis?

**Required.**

- 1 = Not at all confident
- 2
- 3
- 4
- 5
- 6
- 7 = Extremely confident
- Cannot judge

### B2.6. Minimum further evidence

What is the minimum additional evidence you would request before advancing this candidate?

**Required. Select one.**

- No additional evidence
- A more specific AI-use disclosure
- A short source or verification log
- A brief oral explanation of the work
- A live revision under a changed assumption
- A new work-sample task completed under supervision
- I would not advance the candidate regardless of further evidence
- It depends on the role or recruitment policy
- Cannot judge

### B2.7. Assessor-time trade-off

For this type of take-home task, would a 10-minute live explanation or revision normally justify the assessor time required?

**Required.**

- Definitely yes
- Probably yes
- Neither yes nor no
- Probably no
- Definitely no
- It depends on the role
- Cannot judge

### B2.8. Optional reason

What most influenced your judgement in this scenario?

**Optional text. Maximum 300 characters.**

---

## Randomized Module 3. Employer Instructions and Candidate Disclosure

**[INTERNAL — DO NOT DISPLAY]**  
Randomize `M3_AI_PERMITTED` and `M3_DISCLOSED` independently with equal probability.

### Scenario text shown to all respondents

> **Role and candidate**
>
> Candidate Z completes a take-home exercise for a graduate role. The candidate meets all essential criteria.
>
> The candidate uses generative AI only to brainstorm the structure and produce an initial outline. The candidate writes the final response, supplies all examples, and checks all factual claims. The final quality is held constant across all versions of this scenario.

### Employer instructions: randomized text

**If `M3_AI_PERMITTED = 1`:**

> **Employer instructions:** “You may use generative AI. You remain responsible for the accuracy and quality of the final submission.” The instructions do not state whether disclosure is required.

**If `M3_AI_PERMITTED = 0`:**

> **Employer instructions:** The instructions do not mention generative AI.

### Candidate disclosure: randomized text

**If `M3_DISCLOSED = 1`:**

> **Candidate statement:** “I used generative AI to brainstorm the structure and produce an initial outline. I wrote the final response, supplied all examples, and checked all factual claims.”

**If `M3_DISCLOSED = 0`:**

> **Candidate statement:** No statement about AI use is included.

### B3.1. Advancement decision

Based only on this information, would you advance Candidate Z to the next stage?

**Required. Select one.**

- Yes
- No
- Cannot judge from this information

### B3.2. Advancement probability

What is the probability that you would advance Candidate Z to the next stage?

**Required unless “Cannot judge” is selected.**

- Slider or numeric field from **0 to 100**
- 0 = definitely would not advance
- 100 = definitely would advance
- Exclusive option: Cannot judge from this information

### B3.3. Perceived competence

How competent does Candidate Z appear for the next recruitment stage?

**Required.**

- 1 = Not at all competent
- 2
- 3
- 4
- 5
- 6
- 7 = Extremely competent
- Cannot judge

### B3.4. Perceived professional integrity

How professionally trustworthy does Candidate Z appear?

**Required.**

- 1 = Not at all trustworthy
- 2
- 3
- 4
- 5
- 6
- 7 = Extremely trustworthy
- Cannot judge

### B3.5. Defensibility

How confident are you that Candidate Z could explain and defend the submitted exercise?

**Required.**

- 1 = Not at all confident
- 2
- 3
- 4
- 5
- 6
- 7 = Extremely confident
- Cannot judge

### B3.6. Disclosure expectation

In this scenario, should Candidate Z have been expected to disclose the AI use?

**Required. Select one.**

- Yes, disclosure should be expected
- No, disclosure should not be expected
- Only if the employer explicitly requires it
- It depends on the task or sector
- Cannot judge

### B3.7. Minimum further evidence

What is the minimum additional evidence you would request before advancing this candidate?

**Required. Select one.**

- No additional evidence
- A specific AI-use disclosure
- A brief explanation of the candidate’s own contribution
- A short verification record
- A brief oral explanation of the work
- A live revision under a changed assumption
- A new task completed under supervision
- I would not advance the candidate regardless of further evidence
- It depends on the role or recruitment policy
- Cannot judge

### B3.8. Optional reason

What most influenced your judgement in this scenario?

**Optional text. Maximum 300 characters.**

---

## B4. Overall scenario reflection

Across the three scenarios, which factor mattered most to your decisions?

**Required. Select one. Randomize options except “Other.”**

- The candidate’s actual level of human authorship
- The specificity of the AI-use disclosure
- Evidence that outputs were checked or corrected
- The candidate’s ability to explain or revise the work
- Whether employer instructions permitted AI
- The quality of the final submission
- The time or cost of obtaining further evidence
- AI use did not materially affect my decisions
- Other: **[TEXT BOX]**

---

# Section C. Professional Norms for Graduate AI Use

> Please classify each practice using your professional judgement. If your organisation has no formal policy, answer according to what you believe should apply.
>
> Treat each practice independently.

## Response categories for C1–C18

- Acceptable without disclosure
- Acceptable only if disclosed
- Acceptable only if expressly permitted by the employer
- Acceptable only if both disclosed and expressly permitted
- Unacceptable even if disclosed or expressly permitted
- Depends on the task, role, or policy
- Not sure
- Not applicable to the roles I recruit for

**[INTERNAL — DO NOT DISPLAY]**  
Display the practices in three groups. Randomize item order within each group. Do not randomize the response categories.

## Group 1. Applications and preparation

### C1.

Using AI for grammar, spelling, and clarity checking, followed by human review of the final text.

### C2.

Using AI to research an organisation, sector, or role, while checking important claims against current sources.

### C3.

Using AI to identify skills named in a job description and map them to the candidate’s genuine experience.

### C4.

Using AI to generate a first draft of a cover letter, followed by substantial rewriting using genuine personal examples.

### C5.

Using AI to generate most of the final cover letter, followed only by minor editing.

### C6.

Using AI to align CV wording with a job description when every resulting claim is accurate and can be substantiated.

### C7.

Using AI to insert skills, achievements, or keywords that the candidate could not substantiate if questioned.

### C8.

Using AI to organise genuine motivation, values, or lived-experience examples supplied by the candidate.

### C9.

Using AI to invent or embellish personal motivation, values, achievements, or lived experience.

## Group 2. Interviews and assessment tasks

### C10.

Using AI to practise interview questions and improve answers before the interview.

### C11.

Using undisclosed real-time AI prompts or assistance during a live or recorded video interview.

### C12.

Using AI in a take-home assessment where the employer expressly permits it, with a specific disclosure of the candidate’s own contribution.

### C13.

Using AI in a take-home assessment where the instructions are silent, with a specific disclosure of the candidate’s own contribution.

### C14.

Using AI in a take-home assessment where the instructions are silent, without disclosure.

### C15.

Submitting AI-generated analysis, code, calculations, or figures without testing or verifying whether they are correct.

### C16.

Including AI-generated citations or references without checking that the sources exist and support the claims made.

## Group 3. Workplace use and data protection

### C17.

Uploading non-public employer, client, applicant, or personal information into an employer-unapproved public AI service.

### C18.

Using an employer-approved AI tool to draft a routine workplace email, followed by human checking and editing before sending.

## C19. Clarity check

Was any practice unclear or difficult to classify?

**Optional text. Maximum 400 characters.**

---

# Section D. Professional Judgement and Evidence Standards

## D1. Priority capabilities

Which capabilities matter most when a graduate uses AI in an application, assessment task, interview preparation, or early-career work?

**Required. Select up to three. Randomize options.**

- Explains the reasoning behind AI-assisted work
- Checks outputs against reliable sources, data, or tests
- Detects errors, bias, unsupported claims, or fabricated information
- Adapts outputs to the organisation, client, sector, or audience
- States clearly what AI assisted and what the candidate contributed
- Protects confidential, personal, client, and employer information
- Shows genuine personal motivation and professional identity
- Knows when to escalate AI-assisted work to a manager, tutor, recruiter, or supervisor
- Can revise the work when assumptions or requirements change
- Uses AI efficiently without allowing it to replace professional judgement

## D2. Minimum evidence standard

What is the minimum evidence you would usually require when a graduate applicant submits materially AI-assisted work?

**Required. Select one.**

- No evidence needed
- A simple statement that AI was used
- A specific disclosure naming the task and the candidate’s contribution
- A concise source or verification log
- A brief oral explanation of the work
- A live revision or defence under a changed assumption
- A new task completed under supervision
- AI should not be used in recruitment tasks
- It depends on the task or role
- Not sure

## D3. Single most important principle

If a university could teach only one principle about AI use in graduate employability, which should it prioritise?

**Required. Select one. Randomize options.**

- Use AI to prepare, not to impersonate
- Retain human ownership of examples, claims, and final decisions
- Disclose material AI assistance clearly
- Check outputs before relying on them
- Be able to explain and defend every submitted claim
- Protect confidential and personal information
- Follow employer instructions exactly
- Use only tools approved for the task and data involved

## D4. Preferred university standard

How useful would the following five-part student standard be to your organisation?

> **Use – Own – Check – Disclose – Defend**
>
> Use AI for a defined purpose; retain ownership of the work; check outputs; disclose material assistance when required; and be able to defend the result.

**Required.**

- Extremely useful
- Very useful
- Moderately useful
- Slightly useful
- Not useful
- Not sure

## D5. Evidence-log burden

What is the longest verification record you would normally consider proportionate for a short graduate take-home task?

**Required. Select one.**

- No record
- Up to half a page
- About one page
- Two pages
- More than two pages
- It depends on the task
- Not sure

---

# Section E. Employer AI Policy and Recruitment Practice

## E1. Candidate AI-use guidance

How mature is your organisation’s current guidance on candidate use of AI in recruitment?

**Required. Select one.**

- Clear written policy used consistently
- Written guidance used in some recruitment processes
- Informal guidance only
- Guidance currently being developed
- No guidance
- Not sure

## E2. Evaluative recruitment AI

Does your organisation use a tool that scores, ranks, recommends, filters, or rejects candidates?

**Required. Select one.**

- Yes, regularly
- Yes, in some recruitment processes
- Currently piloting or exploring
- No
- Not sure

## E3. Administrative automation

Does your organisation use automation only for administrative recruitment activities, such as interview scheduling, routine communication, or application-status updates?

**Required. Select one.**

- Yes, regularly
- Yes, in some recruitment processes
- Currently piloting or exploring
- No
- Not sure

## E4. Meaningful human review

Can an automated score or recommendation materially disadvantage a candidate without meaningful human review?

**Required. Select one.**

- Never
- Occasionally
- Frequently
- Always
- Not sure
- Not applicable; we do not use evaluative automation

## E5. Candidate transparency

Are candidates clearly informed when automated tools are used to assess, score, rank, or make recommendations about them?

**Required. Select one.**

- Yes, consistently
- Yes, in some recruitment processes
- No
- Not sure
- Not applicable; we do not use evaluative automation

## E6. Human reconsideration

Can candidates request human reconsideration of a decision materially influenced by an automated tool?

**Required. Select one.**

- Yes, consistently
- Yes, in some recruitment processes
- No
- Not sure
- Not applicable; we do not use evaluative automation

## E7. Bias and accessibility review

Does your organisation test or monitor recruitment technologies for bias, differential outcomes, or accessibility problems?

**Required. Select one.**

- Yes, regularly
- Yes, occasionally
- No
- Not sure
- Not applicable

## E8. Fairness improvements

Which employer actions would most improve fairness and clarity in AI-enabled graduate recruitment?

**Required. Select up to three. Randomize options.**

- Clear instructions about whether and how candidates may use AI
- A standard AI-use declaration field
- More oral explanation of submitted work
- More live case exercises or revisions
- More work-sample assessments
- Less reliance on generic cover letters
- Meaningful human review of automated screening results
- A route for candidates to request human reconsideration
- Bias and accessibility testing of recruitment technologies
- Training for recruiters and assessors on responsible AI
- Clear notice when evaluative AI is used

---

# Section F. Organisation and Respondent Characteristics

> These questions help us understand whether expectations differ across types of employer. Results will be reported only in aggregate.

## F1. Organisation type

Which best describes your organisation?

**Required. Select one.**

- Private-sector organisation
- Public-sector organisation
- Charity, voluntary organisation, or social enterprise
- University or other education provider
- Recruitment agency or staffing organisation
- Professional or membership body
- Other: **[TEXT BOX]**
- Prefer not to say

## F2. Main sector

What is your organisation’s main sector?

**Required. Select one.**

- Accounting, banking, finance, insurance, or professional services
- Business services, consulting, law, or recruitment
- Technology, software, data, or telecommunications
- Engineering, manufacturing, energy, utilities, or construction
- Health, pharmaceuticals, life sciences, or social care
- Education or research
- Central or local government and public administration
- Retail, hospitality, leisure, or consumer services
- Transport, logistics, or supply chain
- Creative industries, media, marketing, or communications
- Charity, development, or social impact
- Other: **[TEXT BOX]**
- Prefer not to say

## F3. Organisation size

Approximately how many people does your organisation employ in the United Kingdom?

**Required. Select one.**

- 1–9
- 10–49
- 50–249
- 250–999
- 1,000–4,999
- 5,000 or more
- Not sure
- Prefer not to say

## F4. Entry-level recruitment volume

Approximately how many UK graduate, placement, internship, apprenticeship, or entry-level hires did your organisation make during the past 12 months?

**Required. Select one.**

- 0
- 1–5
- 6–20
- 21–50
- 51–200
- More than 200
- Not sure
- Prefer not to say

## F5. Occupational families recruited

Which occupational families do you recruit for at graduate or entry level?

**Required. Select all that apply. Randomize options.**

- Finance, accounting, audit, or risk
- Data, analytics, artificial intelligence, or research
- Software, information technology, or cybersecurity
- Engineering, manufacturing, or technical operations
- Consulting, strategy, project management, or business analysis
- Marketing, communications, sales, or customer success
- Human resources, recruitment, or organisational development
- Law, compliance, policy, or public administration
- Health, life sciences, or social care
- Education or training
- Operations, logistics, procurement, or supply chain
- Creative, design, media, or content roles
- Other: **[TEXT BOX]**

## F6. Recruitment geography

Where do you recruit graduate or entry-level candidates?

**Required. Select all that apply.**

- London
- South East England
- East of England
- South West England
- West Midlands
- East Midlands
- North West England
- North East England
- Yorkshire and the Humber
- Scotland
- Wales
- Northern Ireland
- UK-wide
- Internationally for UK-based roles

## F7. Hiring authority

Which statement best describes your usual level of authority?

**Required. Select one.**

- I make or approve final hiring decisions
- I make recommendations that usually influence the final decision
- I assess candidates but do not make the final decision
- I design or administer recruitment processes
- I manage graduate hires but do not usually recruit them
- Other: **[TEXT BOX]**

## F8. Organisation identifier for duplicate-response checks

Would you be willing to provide your organisation’s name solely so the research team can identify multiple responses from the same organisation?

**Optional. Select one.**

- Yes
- No

**Display if “Yes”:**

Organisation name: **[OPTIONAL TEXT BOX]**

> The organisation name will be stored separately from the main analytical dataset and will not be published without additional permission.

---

# Section G. Toolkit Outputs and Final Comments

## G1. Potential outputs

Which Middlesex University outputs would be useful to your organisation?

**Required. Select all that apply. Randomize options except “None.”**

- One-page student guidance on responsible AI use in applications
- Model AI-use disclosure for applications and take-home tasks
- Concise verification-log template
- “Use – Own – Check – Disclose – Defend” checklist
- Green/Amber/Red guide to common AI practices
- Employer-facing guidance on transparent AI-enabled recruitment
- Short student workshop on AI use without loss of professional judgement
- Employer panel or advisory discussion
- None of these

## G2. Common mistake

What is the most common AI-related mistake you see, or expect to see, in graduate applications or assessment tasks?

**Optional text. Maximum 500 characters.**

## G3. Practical advice

What single piece of practical advice would you give students about using AI responsibly in applications, interviews, assessment tasks, or early-career work?

**Optional text. Maximum 500 characters.**

## G4. Additional comment

Is there anything else the research team should understand about AI in graduate recruitment?

**Optional text. Maximum 750 characters.**

---

# Main Survey Closing Screen

> Thank you for contributing to this study.
>
> Your response will help Middlesex University develop evidence-based guidance for students and employers on AI use, human ownership, verification, disclosure, and professional judgement in graduate recruitment.
>
> To volunteer for a short follow-up conversation or request acknowledgement in project materials, please use the separate form below. The follow-up form is stored separately and cannot be linked to your survey response unless you choose to provide a matching code.
>
> **[INSERT LINK TO SEPARATE FOLLOW-UP FORM]**

---

# Non-Participation Closing Screen

> Thank you for considering the study. No survey responses have been recorded beyond your consent decision.

---

# Ineligible Closing Screen

> Thank you for your interest. This study is currently limited to people involved in UK graduate, placement, internship, apprenticeship, or entry-level recruitment during the past 24 months.

---

# Part III. Separate Follow-Up and Acknowledgement Form

> **[INTERNAL — host this as a separate form and separate data table.]**

# Optional Follow-Up Form

## H1. Follow-up consent

Would you be willing to take part in a 20-minute follow-up conversation about AI in graduate recruitment?

**Required.**

- Yes
- No

## H2. Contact details

**Display if H1 = Yes.**

- Name: **[TEXT BOX]**
- Job title: **[TEXT BOX]**
- Organisation: **[TEXT BOX]**
- Email address: **[TEXT BOX]**

## H3. Optional matching code

To allow the research team to connect your interview with your anonymous survey response, you may enter the optional code shown at the end of the main survey.

- Matching code: **[OPTIONAL TEXT BOX]**

> **[INTERNAL]** Generate a random participant code in the main survey and display it only on the closing screen. Do not collect identifying information in the main survey.

## H4. Acknowledgement permission

May Middlesex University acknowledge your contribution in project materials?

**Required. Select all that apply.**

- I consent to my organisation being acknowledged
- I consent to being acknowledged by name
- I consent to an anonymised quotation being used
- Please discuss any acknowledgement or quotation with me first
- I do not consent to acknowledgement or quotation

## H5. Follow-up privacy confirmation

- I understand that the contact information in this form will be stored separately from the main survey data and used only for follow-up and the permissions selected above.

**Required checkbox.**

---

# Part IV. Implementation Specification

## 1. Preferred platform configuration

Use Qualtrics or an equivalent platform that supports:

- embedded random treatment assignment;
- random block order;
- display logic;
- numeric validation;
- separate storage of contact information;
- export of treatment metadata;
- anonymous response links where institutionally approved.

## 2. Microsoft Forms fallback

Microsoft Forms does not natively support the required factorial randomization. Do not implement the revised experiment using only four fixed survey versions.

Two defensible fallback options are available:

### Option A: One experimental module per respondent

- Create 12 fixed forms: three modules × four treatment cells.
- Use an external randomized link allocator.
- Append the same Sections C–G to every form.
- Analyse each module as a separate between-respondent experiment.

### Option B: Full combination design

- Create 64 fixed versions covering every combination of the six binary treatment attributes.
- Randomly assign links externally.
- Randomize module order separately if technically feasible.

Option B is operationally burdensome. The preferred solution is to use a platform with native randomization.

## 3. Pilot sequence

Before the main launch:

1. Conduct 8–12 cognitive interviews with recruiters, hiring managers, and assessors.
2. Ask participants to explain each vignette in their own words.
3. Check whether they distinguish human ownership from disclosure, verification evidence, and live defence.
4. Soft-launch to 30–50 eligible respondents.
5. Inspect completion time, missingness, ceiling effects, treatment comprehension, and device usability.
6. Replace the displayed duration with the pilot median.
7. Revise any item that more than 10% of pilot respondents identify as unclear.
8. Freeze the questionnaire, codebook, and analysis plan before examining treatment effects in the main sample.

## 4. Data-quality checks

Do not exclude a respondent solely because of fast completion or uniform answers.

Pre-specify exclusion for:

- failure of eligibility or consent;
- duplicate submission identified through a technical duplicate marker;
- internally impossible response patterns;
- extensive item nonresponse;
- evidence of automated or nonsensical text generation;
- at least two converging indicators of inattentive responding.

Possible indicators include:

- completion below one-third of the pilot median;
- failure of a factual vignette-recall item;
- identical open-text content across multiple submissions;
- inconsistent responses to directly linked items.

Report estimates both with and without discretionary quality exclusions.

## 5. Optional vignette-recall check

To measure comprehension without making it the sole exclusion criterion, randomly select one module and ask one factual recall question after its outcomes.

Example:

> Which statement was included in the scenario you just reviewed?

Use four plausible options matched to that module, plus “Not sure.”

Do not disclose correctness to respondents.

## 6. Organisation-level duplication

Multiple respondents from the same organisation may provide legitimate, distinct professional judgements. Do not automatically remove them.

- Retain all eligible individual respondents.
- Identify the organisation only when voluntarily provided.
- Report the number of organisations and respondents separately.
- Where feasible, use organisation-clustered standard errors or multilevel models.
- Conduct a robustness analysis retaining one randomly selected respondent per organisation.

---

# Part V. Pre-Specified Analysis Plan

## 1. Unit of analysis

The primary unit of inference is the individual eligible hiring professional’s judgement.

Each experimental module contributes one profile evaluation per respondent.

## 2. Confirmatory estimands

### Module 1

Estimate:

- average effect of specific versus vague disclosure;
- average effect of substantial human authorship versus minor editing;
- disclosure × ownership interaction.

Primary model:

\[
Y_i = \alpha + \beta_1 D_i + \beta_2 O_i + \beta_3(D_i \times O_i) + \varepsilon_i,
\]

where:

- \(Y_i\) is advancement probability from 0 to 100;
- \(D_i\) indicates specific disclosure;
- \(O_i\) indicates substantial human ownership.

### Module 2

Estimate:

- average effect of a verification log;
- average effect of observed successful live defence;
- verification-log × live-defence interaction.

Primary model:

\[
Y_i = \alpha + \beta_1 V_i + \beta_2 L_i + \beta_3(V_i \times L_i) + \varepsilon_i.
\]

### Module 3

Estimate:

- average effect of express employer permission;
- average effect of candidate disclosure;
- permission × disclosure interaction.

Primary model:

\[
Y_i = \alpha + \beta_1 P_i + \beta_2 D_i + \beta_3(P_i \times D_i) + \varepsilon_i.
\]

## 3. Estimation

- Use ordinary least squares for the 0–100 primary outcome.
- Report treatment-cell means, mean differences, 95% confidence intervals, and exact sample sizes.
- Use heteroskedasticity-robust standard errors.
- If multiple respondents share an organisation identifier, report organisation-clustered robustness estimates.
- Estimate binary advancement decisions using linear probability models; report logistic models as robustness checks.
- Treat 1–7 perception scales as approximately continuous for the main descriptive analysis; report ordered-logit robustness checks where useful.
- Do not impute “Cannot judge” as a midpoint. Report it as a separate substantive response and treat the corresponding numerical outcome as missing.

## 4. Multiple testing

The primary outcome is advancement probability.

Within the family of six confirmatory main treatment effects, adjust p-values using the Holm procedure.

Treat:

- treatment interactions;
- competence, integrity, and defensibility outcomes;
- subgroup heterogeneity;
- employer-norm classifications;

as secondary or exploratory unless separately powered and pre-registered.

## 5. Covariate adjustment

Randomization identifies the treatment effects without covariates. A pre-specified adjusted model may include:

- respondent hiring authority;
- number of candidates assessed;
- organisation size;
- sector;
- entry-level recruitment volume;
- employer AI-policy maturity;
- evaluative recruitment-AI use;
- module order.

Report unadjusted estimates as primary and covariate-adjusted estimates as precision checks.

## 6. Heterogeneity analysis

Explore treatment-effect variation by:

- clear written AI policy versus no clear written policy;
- evaluative recruitment-AI use versus no use;
- organisation size;
- respondent final-decision authority;
- sector;
- recruitment volume.

Label these estimates exploratory unless the final sample was powered for the interaction.

## 7. Norms analysis

Treat Section C outcomes as nominal categories. Do not assign a single ordinal score across the categories.

For each practice, report:

- full response distribution;
- share allowing the practice without disclosure;
- share requiring disclosure;
- share requiring express permission;
- share deeming the practice unacceptable even if disclosed or permitted;
- share selecting context dependence or uncertainty.

Use these distributions to create the Green/Amber/Red guide only after defining a transparent decision rule.

Suggested rule for project outputs:

- **Green:** at least 60% select “Acceptable without disclosure,” and fewer than 15% select “Unacceptable.”
- **Amber:** no Green or Red classification; expectations depend materially on disclosure, permission, role, or context.
- **Red:** at least 60% select “Unacceptable even if disclosed or expressly permitted.”

Report the underlying percentages alongside every classification. Do not suppress disagreement behind a colour label.

## 8. Missing data

- Report item-level missingness.
- Do not replace “Not sure,” “Cannot judge,” or “Not applicable” with numerical midpoints.
- Use complete cases for each estimand.
- If missingness exceeds 5% for the primary outcome, compare missingness across treatment cells and report sensitivity checks.

## 9. Power and sample size

Conduct a formal power analysis after the pilot supplies:

- standard deviation of the 0–100 outcome;
- rate of “Cannot judge” responses;
- expected treatment-cell balance;
- organisation clustering, if material;
- smallest effect of substantive interest.

Do not describe subgroup findings as definitive when cell sizes are small.

---

# Part VI. Output Mapping

The survey should produce evidence for six practical outputs.

## 1. Student AI-use standard

> **Use – Own – Check – Disclose – Defend**

## 2. Model disclosure statement

> I used **[tool or tool type]** to assist with **[specific task]**. I personally contributed **[examples, analysis, decisions, or final wording]**. I checked **[facts, calculations, sources, code, or references]** before submitting.

## 3. Concise verification-log template

For each material AI-assisted element:

- output or claim;
- source, calculation, or test used;
- problem identified;
- correction or revision made;
- final human decision.

## 4. Defensibility checklist

A student should be able to:

- explain the reasoning;
- identify a limitation;
- show what was checked;
- revise the work under a changed assumption;
- distinguish personal contribution from AI assistance.

## 5. Evidence-aligned ATS guidance

Teach students to make genuine fit legible rather than to “beat” an automated system:

- use standard headings and readable formatting;
- mirror relevant terminology truthfully;
- support every claimed skill with evidence;
- avoid unsupported keywords, hidden text, or fabricated experience.

## 6. Reciprocal employer–student AI compact

Students should retain ownership, verify material outputs, disclose material assistance where required, and defend their work.

Employers should publish clear candidate-AI rules, distinguish administrative automation from evaluative AI, provide meaningful human review, and offer a route to question materially automated decisions.

---

# Part VII. Pre-Field Checklist

Before launch, confirm that:

- ethics approval has been obtained;
- all participant-information placeholders have been completed;
- the privacy notice and retention period are correct;
- the follow-up form is technically separate from the main survey;
- treatment assignments export correctly;
- every randomized cell has been tested manually;
- numerical fields accept only values from 0 to 100;
- “Cannot judge” operates as an exclusive response;
- module order is recorded;
- mobile display is readable;
- Section C response categories fit without horizontal scrolling;
- pilot timing supports the duration shown to respondents;
- the analysis plan and codebook are frozen before the main outcome data are examined.

---

# Part VIII. Internal Methodological References

Bertrand, Marianne, and Sendhil Mullainathan. 2004. “Are Emily and Greg More Employable Than Lakisha and Jamal? A Field Experiment on Labor Market Discrimination.” *American Economic Review* 94(4): 991–1013.

Cui, Jingyi, Gabriel Dias, and Justin Ye. 2025. “Signaling in the Age of AI: Evidence from Cover Letters.” arXiv:2509.25054.

Galdin, Anais, and Jesse Silbert. 2025. “Making Talk Cheap: Generative AI and Labor Market Signaling.” arXiv:2511.08785.

Hainmueller, Jens, Daniel J. Hopkins, and Teppei Yamamoto. 2014. “Causal Inference in Conjoint Analysis: Understanding Multidimensional Choices via Stated Preference Experiments.” *Political Analysis* 22(1): 1–30.

Mas, Alexandre, and Amanda Pallais. 2017. “Valuing Alternative Work Arrangements.” *American Economic Review* 107(12): 3722–3759.
