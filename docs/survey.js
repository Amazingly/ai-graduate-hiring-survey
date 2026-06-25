(function () {
  "use strict";

  const config = window.SURVEY_CONFIG || {};
  const definition = window.SURVEY_DEFINITION;
  const app = document.getElementById("survey-app");
  const liveRegion = document.getElementById("live-region");
  const progressBar = document.getElementById("progress-bar");
  const progressLabel = document.getElementById("progress-label");
  const progressPercent = document.getElementById("progress-percent");
  const modeBadge = document.getElementById("mode-badge");

  if (!definition) {
    app.innerHTML = '<section class="card error-alert"><h2>Survey configuration error</h2><p>The questionnaire definition could not be loaded.</p></section>';
    return;
  }

  const STORAGE_KEY = "mdx-ai-graduate-hiring-survey-v2";
  const modulePermutations = [
    ["module1", "module2", "module3"],
    ["module1", "module3", "module2"],
    ["module2", "module1", "module3"],
    ["module2", "module3", "module1"],
    ["module3", "module1", "module2"],
    ["module3", "module2", "module1"]
  ];

  let state = loadState() || createState();
  let pages = buildPageSequence();
  let submitting = false;

  initialiseChrome();
  renderCurrentPage();

  function initialiseChrome() {
    if (config.mode !== "live") {
      modeBadge.hidden = false;
      modeBadge.textContent = "Preview mode";
    }
    const privacyLink = document.getElementById("footer-privacy-link");
    if (config.privacyNoticeUrl) {
      privacyLink.href = config.privacyNoticeUrl;
      privacyLink.target = "_blank";
      privacyLink.rel = "noopener";
    }
  }

  function createState() {
    const orderIndex = randomInt(modulePermutations.length);
    const s = {
      responseId: makeUuid(),
      participantCode: makeParticipantCode(),
      startedAt: new Date().toISOString(),
      startedEpochMs: Date.now(),
      pageIndex: 0,
      answers: {},
      moduleOrderIndex: orderIndex,
      moduleOrder: modulePermutations[orderIndex].slice(),
      treatments: {
        M1_DISCLOSE_SPECIFIC: randomInt(2),
        M1_HIGH_OWNERSHIP: randomInt(2),
        M2_VERIFICATION_LOG: randomInt(2),
        M2_LIVE_DEFENCE: randomInt(2),
        M3_AI_PERMITTED: randomInt(2),
        M3_DISCLOSED: randomInt(2)
      },
      optionOrders: {},
      questionOrders: {},
      recallModule: config.enableRecallCheck ? modulePermutations[orderIndex][randomInt(3)] : null,
      terminalState: null,
      completed: false
    };
    saveState(s);
    return s;
  }

  function loadState() {
    if (!config.autosaveToSession) return null;
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.completed || !parsed.responseId || !parsed.moduleOrder) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function saveState(nextState = state) {
    if (!config.autosaveToSession) return;
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextState)); } catch (_) { /* non-fatal */ }
  }

  function clearState() {
    try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) { /* non-fatal */ }
  }

  function buildPageSequence() {
    const lookup = Object.fromEntries(definition.pages.map((p) => [p.id, p]));
    return [
      lookup.consent,
      lookup.eligibility,
      ...state.moduleOrder.map((id) => ({ ...definition.modules[id], kind: "module" })),
      lookup.B4,
      lookup.norms_applications,
      lookup.norms_assessment,
      lookup.norms_workplace,
      lookup.professional,
      lookup.policy,
      lookup.characteristics,
      lookup.outputs,
      { id: "review", kind: "review", kicker: "Review", title: "Review and submit" }
    ];
  }

  function renderCurrentPage() {
    if (state.terminalState) {
      renderTerminal(state.terminalState);
      return;
    }
    if (state.completed) {
      renderCompletion(false);
      return;
    }

    const page = pages[state.pageIndex];
    updateProgress(page);
    app.replaceChildren();
    const card = el("section", "card");

    if (config.mode !== "live") {
      card.appendChild(buildAlert("preview-alert", "Preview mode", previewMessage()));
    }

    if (page.kind === "review") {
      card.appendChild(renderReviewPage(page));
    } else {
      card.appendChild(el("p", "page-kicker", page.kicker || "Survey"));
      card.appendChild(el("h2", "page-title", page.title));
      if (page.intro) card.appendChild(el("p", "page-intro", page.intro));
      if (page.kind === "consent") card.appendChild(renderParticipantInformation());
      if (page.kind === "module") {
        if (state.pageIndex === 2) card.appendChild(buildAlert("info-alert", "Hiring scenarios", definition.moduleIntro));
        card.appendChild(renderVignette(page.id));
      }

      const errorHost = el("div", "page-errors");
      errorHost.id = "page-errors";
      errorHost.setAttribute("tabindex", "-1");
      card.appendChild(errorHost);

      const questions = orderedQuestions(page);
      for (const question of questions) card.appendChild(renderQuestion(question));

      if (page.kind === "module" && state.recallModule === page.id) {
        card.appendChild(renderQuestion(getRecallQuestion(page.id)));
      }

      card.appendChild(renderNavigation(page));
    }

    app.appendChild(card);
    updateConditionalVisibility();
    updateCharacterCounts();
    app.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function previewMessage() {
    const problems = getConfigProblems();
    if (problems.length) {
      return "Responses are not transmitted. Complete the deployment settings before launch: " + problems.join("; ") + ".";
    }
    return "Responses are not transmitted. A validated submission downloads as a local JSON test file.";
  }

  function renderParticipantInformation() {
    const wrap = el("div", "prose");
    const paragraphs = [
      "Middlesex University Business School is developing practical guidance for students and employers on the responsible use of artificial intelligence in graduate recruitment.",
      "This survey asks how you would evaluate realistic examples of AI-assisted applications and work samples. It also asks about your organisation’s recruitment practices and your professional expectations of graduate applicants.",
      "Participation is voluntary. You may stop at any time before submitting the survey. You may skip optional questions. There are no right or wrong answers; we are interested in how you would judge candidates in practice.",
      `The survey is expected to take approximately ${config.pilotMedianMinutes || "[pilot median not yet configured]"} minutes.`,
      "Your survey responses will be analysed in aggregate. The main survey does not request your name or email address. An optional follow-up form is provided after the survey and is stored separately from your survey responses.",
      `The research team will store the data for ${config.retentionPeriod || "[retention period not yet configured]"}.`
    ];
    for (const text of paragraphs) wrap.appendChild(el("p", "", text));

    const dl = el("dl", "metadata-list");
    dl.appendChild(metadataRow("Research contact", [config.investigatorName, config.investigatorRole, config.investigatorEmail].filter(Boolean).join(" · ") || "[not yet configured]"));
    dl.appendChild(metadataRow("Independent contact", config.complaintsContact || "[not yet configured]"));
    dl.appendChild(metadataRow("Ethics approval reference", config.ethicsReference || "[not yet configured]"));
    wrap.appendChild(dl);

    const p = el("p");
    const link = el("a", "", "Read the privacy and data-handling information");
    link.href = config.privacyNoticeUrl || "privacy.html";
    if (config.privacyNoticeUrl) { link.target = "_blank"; link.rel = "noopener"; }
    p.appendChild(link);
    wrap.appendChild(p);
    return wrap;
  }

  function metadataRow(term, description) {
    const row = el("div");
    row.appendChild(el("dt", "", term));
    row.appendChild(el("dd", "", description));
    return row;
  }

  function renderVignette(moduleId) {
    const t = state.treatments;
    const box = el("section", "vignette");
    box.setAttribute("aria-label", "Candidate scenario");

    if (moduleId === "module1") {
      box.appendChild(el("h3", "", "Candidate X — graduate analyst application"));
      box.appendChild(paragraphWithLead("Role and candidate", "Candidate X applies for a graduate analyst role. The candidate meets all essential criteria, has one relevant placement, and submits a polished, factually accurate cover letter. The quality of the letter is held constant across all versions of this scenario."));
      box.appendChild(el("p", "", "For this scenario, assume the following description of the writing process is accurate."));
      const ownership = t.M1_HIGH_OWNERSHIP
        ? "A generative-AI tool produced a preliminary outline. The candidate wrote the final wording and supplied all personal examples."
        : "A generative-AI tool produced most of the final wording. The candidate made minor edits and supplied all personal examples.";
      box.appendChild(paragraphWithLead("How the letter was produced", ownership));
      let disclosure;
      if (!t.M1_DISCLOSE_SPECIFIC) disclosure = "“I used AI when preparing this application.”";
      else if (t.M1_HIGH_OWNERSHIP) disclosure = "“I used generative AI to produce a preliminary outline. I wrote the final wording and supplied all personal examples.”";
      else disclosure = "“I used generative AI to produce most of the final wording. I made minor edits and supplied all personal examples.”";
      box.appendChild(paragraphWithLead("Statement included with the application", disclosure));
      box.appendChild(el("p", "", "The candidate checked all names, dates, and factual claims before submission."));
    }

    if (moduleId === "module2") {
      box.appendChild(el("h3", "", "Candidate Y — take-home business analysis"));
      box.appendChild(paragraphWithLead("Role and candidate", "Candidate Y submits a take-home business analysis for a graduate role. The candidate meets all essential criteria. The analysis is polished and reaches a plausible recommendation. The candidate used generative AI to draft parts of the submission."));
      box.appendChild(el("p", "", "The candidate checked all factual claims and calculations before submission. The work’s quality is held constant across all versions of this scenario."));
      const evidence = t.M2_VERIFICATION_LOG
        ? "The candidate provides the same AI-use disclosure plus a one-page verification log. The log lists three AI-generated claims checked against source material, two corrections, and one recommendation revised after human review."
        : "The candidate provides a short AI-use disclosure. No additional record of the checking process is provided.";
      box.appendChild(paragraphWithLead("Evidence provided", evidence));
      const defence = t.M2_LIVE_DEFENCE
        ? "The assessor observes a 10-minute follow-up. Under a changed assumption, the candidate successfully revises one paragraph or calculation and explains the reasoning."
        : "No live follow-up is observed.";
      box.appendChild(paragraphWithLead("Follow-up evidence", defence));
    }

    if (moduleId === "module3") {
      box.appendChild(el("h3", "", "Candidate Z — take-home exercise"));
      box.appendChild(paragraphWithLead("Role and candidate", "Candidate Z completes a take-home exercise for a graduate role. The candidate meets all essential criteria."));
      box.appendChild(el("p", "", "The candidate uses generative AI only to brainstorm the structure and produce an initial outline. The candidate writes the final response, supplies all examples, and checks all factual claims. The final quality is held constant across all versions of this scenario."));
      const instructions = t.M3_AI_PERMITTED
        ? "“You may use generative AI. You remain responsible for the accuracy and quality of the final submission.” The instructions do not state whether disclosure is required."
        : "The instructions do not mention generative AI.";
      box.appendChild(paragraphWithLead("Employer instructions", instructions));
      const disclosure = t.M3_DISCLOSED
        ? "“I used generative AI to brainstorm the structure and produce an initial outline. I wrote the final response, supplied all examples, and checked all factual claims.”"
        : "No statement about AI use is included.";
      box.appendChild(paragraphWithLead("Candidate statement", disclosure));
    }
    return box;
  }

  function paragraphWithLead(lead, text) {
    const p = el("p");
    p.appendChild(el("strong", "", lead + ": "));
    p.appendChild(document.createTextNode(text));
    return p;
  }

  function getRecallQuestion(moduleId) {
    if (moduleId === "module1") {
      return {
        id: "QC_RECALL", code: "Quality check", required: true, type: "radio",
        title: "Which description of the writing process appeared in the scenario?",
        options: [
          { value: "outline_human_final", label: "AI produced a preliminary outline; the candidate wrote the final wording." },
          { value: "ai_final_minor_edits", label: "AI produced most final wording; the candidate made minor edits." },
          { value: "no_ai", label: "The candidate did not use AI." },
          { value: "not_sure", label: "Not sure" }
        ]
      };
    }
    if (moduleId === "module2") {
      return {
        id: "QC_RECALL", code: "Quality check", required: true, type: "radio",
        title: "Which live follow-up evidence appeared in the scenario?",
        options: [
          { value: "none", label: "No live follow-up was observed." },
          { value: "successful_10_min", label: "A successful 10-minute revision and explanation was observed." },
          { value: "full_interview", label: "A full supervised interview lasting one hour was observed." },
          { value: "not_sure", label: "Not sure" }
        ]
      };
    }
    return {
      id: "QC_RECALL", code: "Quality check", required: true, type: "radio",
      title: "What did the employer instructions say about generative AI?",
      options: [
        { value: "permitted", label: "AI was expressly permitted." },
        { value: "silent", label: "The instructions did not mention AI." },
        { value: "prohibited", label: "AI was expressly prohibited." },
        { value: "not_sure", label: "Not sure" }
      ]
    };
  }

  function orderedQuestions(page) {
    const original = page.questions || [];
    if (!page.randomizeQuestions) return original;
    if (!state.questionOrders[page.id]) {
      const fixedLast = page.keepLastFixed ? original[original.length - 1] : null;
      const pool = fixedLast ? original.slice(0, -1) : original.slice();
      const ids = shuffle(pool.map((q) => q.id));
      if (fixedLast) ids.push(fixedLast.id);
      state.questionOrders[page.id] = ids;
      saveState();
    }
    const map = Object.fromEntries(original.map((q) => [q.id, q]));
    return state.questionOrders[page.id].map((id) => map[id]).filter(Boolean);
  }

  function orderedOptions(question) {
    const options = question.options || [];
    if (!question.randomizeOptions) return options;
    if (!state.optionOrders[question.id]) {
      const otherLike = options.filter((o) => ["other", "none"].includes(o.value));
      const normal = options.filter((o) => !["other", "none"].includes(o.value));
      state.optionOrders[question.id] = shuffle(normal.map((o) => o.value)).concat(otherLike.map((o) => o.value));
      saveState();
    }
    const map = Object.fromEntries(options.map((o) => [o.value, o]));
    return state.optionOrders[question.id].map((v) => map[v]).filter(Boolean);
  }

  function renderQuestion(question) {
    const wrap = el("fieldset", "question");
    wrap.dataset.questionId = question.id;
    if (question.showIf) wrap.dataset.showIf = JSON.stringify(question.showIf);

    const legend = el("legend", "question-title");
    legend.appendChild(el("span", "question-code", question.code));
    legend.appendChild(document.createTextNode(question.title));
    if (question.required) {
      const mark = el("span", "required-mark", "*");
      mark.title = "Required";
      mark.setAttribute("aria-label", "Required");
      legend.appendChild(mark);
    } else {
      legend.appendChild(el("span", "optional-mark", "Optional"));
    }
    wrap.appendChild(legend);
    if (question.help) wrap.appendChild(el("p", "question-help", question.help));

    if (question.type === "radio" || question.type === "scale7") {
      wrap.appendChild(renderOptions(question, "radio"));
    } else if (question.type === "checkbox") {
      wrap.appendChild(renderOptions(question, "checkbox"));
      if (question.maxSelections) wrap.appendChild(el("p", "question-help", `Select up to ${question.maxSelections}.`));
    } else if (question.type === "text" || question.type === "textarea") {
      wrap.appendChild(renderText(question));
    } else if (question.type === "numeric_or_cannot") {
      wrap.appendChild(renderNumericOrCannot(question));
    }
    return wrap;
  }

  function renderOptions(question, inputType) {
    const optionsWrap = el("div", question.type === "scale7" ? "options scale-options" : "options");
    const current = state.answers[question.id];
    const options = orderedOptions(question);
    for (const option of options) {
      const label = el("label", question.type === "scale7" && option.value !== "cannot_judge" ? "option-row scale-option" : "option-row");
      const input = document.createElement("input");
      input.type = inputType;
      input.name = question.id;
      input.value = option.value;
      input.checked = inputType === "checkbox"
        ? Array.isArray(current) && current.includes(option.value)
        : current === option.value;
      input.addEventListener("change", () => handleOptionChange(question, input, option.value));
      label.appendChild(input);
      label.appendChild(el("span", "", option.label));
      optionsWrap.appendChild(label);
    }
    if (question.type === "scale7") {
      const outer = el("div");
      outer.appendChild(optionsWrap);
      const labels = el("div", "scale-labels");
      labels.appendChild(el("span", "", `1 · ${question.labels.low}`));
      labels.appendChild(el("span", "", `7 · ${question.labels.high}`));
      outer.appendChild(labels);
      return outer;
    }
    return optionsWrap;
  }

  function handleOptionChange(question, input, value) {
    if (question.type === "checkbox") {
      let values = Array.isArray(state.answers[question.id]) ? state.answers[question.id].slice() : [];
      if (input.checked && !values.includes(value)) values.push(value);
      if (!input.checked) values = values.filter((v) => v !== value);

      if (question.id === "G1") {
        if (value === "none" && input.checked) values = ["none"];
        if (value !== "none" && input.checked) values = values.filter((v) => v !== "none");
      }
      if (question.maxSelections && values.length > question.maxSelections) {
        input.checked = false;
        values = values.filter((v) => v !== value);
        announce(`Select no more than ${question.maxSelections} options.`);
      }
      state.answers[question.id] = values;
      syncCheckboxes(question.id, values);
    } else {
      state.answers[question.id] = value;
    }
    saveState();
    updateConditionalVisibility();
  }

  function syncCheckboxes(questionId, values) {
    document.querySelectorAll(`input[name="${cssEscape(questionId)}"]`).forEach((input) => {
      input.checked = values.includes(input.value);
    });
  }

  function renderText(question) {
    const input = document.createElement(question.type === "textarea" ? "textarea" : "input");
    if (question.type === "text") input.type = question.id.toLowerCase().includes("email") ? "email" : "text";
    input.id = `input-${question.id}`;
    input.name = question.id;
    input.value = state.answers[question.id] || "";
    if (question.maxLength) input.maxLength = question.maxLength;
    input.addEventListener("input", () => {
      state.answers[question.id] = input.value;
      saveState();
      updateCharacterCount(question.id, input.value.length, question.maxLength);
    });
    const frag = document.createDocumentFragment();
    frag.appendChild(input);
    if (question.maxLength) {
      const count = el("p", "char-count", `${input.value.length}/${question.maxLength}`);
      count.id = `count-${question.id}`;
      frag.appendChild(count);
    }
    return frag;
  }

  function renderNumericOrCannot(question) {
    const wrap = el("div");
    const numericRow = el("div", "numeric-wrap");
    const input = document.createElement("input");
    input.type = "number";
    input.name = question.id;
    input.id = `input-${question.id}`;
    input.min = "0";
    input.max = "100";
    input.step = "1";
    const current = state.answers[question.id];
    input.value = typeof current === "number" || (typeof current === "string" && /^\d+$/.test(current)) ? current : "";
    input.disabled = current === "cannot_judge";
    input.addEventListener("input", () => {
      state.answers[question.id] = input.value === "" ? "" : Number(input.value);
      saveState();
    });
    numericRow.appendChild(input);
    numericRow.appendChild(el("span", "numeric-suffix", "Probability from 0 to 100"));
    wrap.appendChild(numericRow);

    const label = el("label", "option-row cannot-judge-row");
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = current === "cannot_judge";
    check.addEventListener("change", () => {
      if (check.checked) {
        state.answers[question.id] = "cannot_judge";
        input.value = "";
        input.disabled = true;
      } else {
        state.answers[question.id] = "";
        input.disabled = false;
        input.focus();
      }
      saveState();
    });
    label.appendChild(check);
    label.appendChild(el("span", "", "Cannot judge from this information"));
    wrap.appendChild(label);
    return wrap;
  }

  function updateConditionalVisibility() {
    document.querySelectorAll("[data-show-if]").forEach((node) => {
      const condition = JSON.parse(node.dataset.showIf);
      const visible = conditionMet(condition);
      node.classList.toggle("hidden", !visible);
      node.disabled = !visible;
      if (!visible && Object.prototype.hasOwnProperty.call(state.answers, node.dataset.questionId)) {
        delete state.answers[node.dataset.questionId];
        saveState();
      }
    });
  }

  function conditionMet(condition) {
    if (Array.isArray(condition.all)) return condition.all.every(conditionMet);
    if (Array.isArray(condition.any)) return condition.any.some(conditionMet);
    const answer = state.answers[condition.id];
    if (Object.prototype.hasOwnProperty.call(condition, "equals")) return answer === condition.equals;
    if (Object.prototype.hasOwnProperty.call(condition, "notEquals")) return answer !== condition.notEquals;
    if (Array.isArray(condition.oneOf)) return condition.oneOf.includes(answer);
    if (Object.prototype.hasOwnProperty.call(condition, "contains")) return Array.isArray(answer) && answer.includes(condition.contains);
    return true;
  }

  function updateCharacterCounts() {
    document.querySelectorAll("textarea[maxlength], input[maxlength]").forEach((input) => {
      updateCharacterCount(input.name, input.value.length, Number(input.maxLength));
    });
  }

  function updateCharacterCount(id, length, max) {
    const count = document.getElementById(`count-${id}`);
    if (count && max) count.textContent = `${length}/${max}`;
  }

  function renderNavigation(page) {
    const nav = el("div", "nav-actions");
    if (state.pageIndex > 0) {
      const back = el("button", "btn btn-secondary", "Back");
      back.type = "button";
      back.addEventListener("click", () => {
        state.pageIndex -= 1;
        saveState();
        renderCurrentPage();
      });
      nav.appendChild(back);
    } else {
      nav.appendChild(document.createElement("span"));
    }

    const right = el("div", "nav-right");
    const next = el("button", "btn btn-primary", state.pageIndex === pages.length - 2 ? "Review responses" : "Continue");
    next.type = "button";
    next.addEventListener("click", () => goNext(page));
    right.appendChild(next);
    nav.appendChild(right);
    return nav;
  }

  function goNext(page) {
    const errors = validatePage(page);
    if (errors.length) {
      showErrors(errors);
      return;
    }

    if (page.id === "consent" && state.answers.P1 === "no_consent") {
      state.terminalState = "non_participation";
      saveState();
      renderCurrentPage();
      return;
    }
    if (page.id === "eligibility" && (state.answers.A1 === "no" || state.answers.A2 === "no")) {
      state.terminalState = "ineligible";
      saveState();
      renderCurrentPage();
      return;
    }

    state.pageIndex += 1;
    saveState();
    renderCurrentPage();
  }

  function validatePage(page) {
    const errors = [];
    const questions = orderedQuestions(page).slice();
    if (page.kind === "module" && state.recallModule === page.id) questions.push(getRecallQuestion(page.id));

    for (const question of questions) {
      if (question.showIf && !conditionMet(question.showIf)) continue;
      const answer = state.answers[question.id];
      const empty = answer === undefined || answer === null || answer === "" || (Array.isArray(answer) && answer.length === 0);
      if (question.required && empty) errors.push({ id: question.id, message: `${question.code}: please provide a response.` });
      if (question.type === "numeric_or_cannot" && !empty && answer !== "cannot_judge") {
        const n = Number(answer);
        if (!Number.isFinite(n) || n < 0 || n > 100) errors.push({ id: question.id, message: `${question.code}: enter a whole number from 0 to 100, or select “Cannot judge”.` });
      }
      if (question.maxSelections && Array.isArray(answer) && answer.length > question.maxSelections) {
        errors.push({ id: question.id, message: `${question.code}: select no more than ${question.maxSelections} options.` });
      }
      if (question.maxLength && typeof answer === "string" && answer.length > question.maxLength) {
        errors.push({ id: question.id, message: `${question.code}: shorten the response to ${question.maxLength} characters.` });
      }
    }
    return errors;
  }

  function showErrors(errors) {
    const host = document.getElementById("page-errors");
    if (!host) return;
    host.replaceChildren();
    const alert = buildAlert("error-alert", "Please complete this page", "Some required responses are missing or invalid.");
    const list = el("ul", "error-list");
    for (const error of errors) {
      const li = el("li");
      const link = el("a", "", error.message);
      link.href = `#question-${error.id}`;
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const target = document.querySelector(`[data-question-id="${cssEscape(error.id)}"]`);
        if (target) { target.scrollIntoView({ behavior: "smooth", block: "center" }); const input = target.querySelector("input, textarea"); if (input) input.focus(); }
      });
      li.appendChild(link);
      list.appendChild(li);
    }
    alert.appendChild(list);
    host.appendChild(alert);
    host.focus();
    announce(`${errors.length} errors on this page.`);
  }

  function renderReviewPage(page) {
    const frag = document.createDocumentFragment();
    frag.appendChild(el("p", "page-kicker", page.kicker));
    frag.appendChild(el("h2", "page-title", page.title));
    frag.appendChild(el("p", "page-intro", "Your answers are ready to submit. Use Back to make changes. The random matching code shown after submission is optional and does not identify you."));

    const issues = allValidationIssues();
    if (issues.length) {
      const alert = buildAlert("error-alert", "Responses still need attention", `${issues.length} page(s) contain missing or invalid required responses.`);
      const list = el("ul", "error-list");
      for (const issue of issues) {
        const li = el("li");
        const button = el("button", "btn btn-secondary", `Return to ${issue.title}`);
        button.type = "button";
        button.addEventListener("click", () => { state.pageIndex = issue.index; saveState(); renderCurrentPage(); });
        li.appendChild(button);
        list.appendChild(li);
      }
      alert.appendChild(list);
      frag.appendChild(alert);
    } else {
      frag.appendChild(buildAlert("success-alert", "Ready to submit", "All required questions are complete."));
    }

    const dl = el("dl", "review-grid");
    dl.appendChild(reviewItem("Main survey", "No name or email address is requested."));
    dl.appendChild(reviewItem("Organisation identifier", state.answers.F8_org_name ? "An optional organisation name will be stored in a separate identifier table." : "No organisation name will be submitted."));
    dl.appendChild(reviewItem("Follow-up", "Contact details are collected only through the separate follow-up form."));
    frag.appendChild(dl);

    const nav = el("div", "nav-actions");
    const back = el("button", "btn btn-secondary", "Back");
    back.type = "button";
    back.addEventListener("click", () => { state.pageIndex -= 1; saveState(); renderCurrentPage(); });
    nav.appendChild(back);
    const right = el("div", "nav-right");
    const submit = el("button", "btn btn-primary", config.mode === "live" ? "Submit survey" : "Test submission");
    submit.type = "button";
    submit.disabled = issues.length > 0 || submitting;
    submit.addEventListener("click", submitSurvey);
    right.appendChild(submit);
    nav.appendChild(right);
    frag.appendChild(nav);
    return frag;
  }

  function reviewItem(term, description) {
    const item = el("div", "review-item");
    item.appendChild(el("dt", "", term));
    item.appendChild(el("dd", "", description));
    return item;
  }

  function allValidationIssues() {
    const issues = [];
    pages.forEach((page, index) => {
      if (page.kind === "review") return;
      const errors = validatePage(page);
      if (errors.length) issues.push({ index, title: page.title, errors });
    });
    return issues;
  }

  async function submitSurvey() {
    if (submitting) return;
    const issues = allValidationIssues();
    if (issues.length) { renderCurrentPage(); return; }

    const problems = getConfigProblems();
    if (config.mode === "live" && problems.length) {
      showSubmissionError("The live survey is not fully configured: " + problems.join("; ") + ".");
      return;
    }

    submitting = true;
    renderCurrentPage();
    const payload = buildPayload();

    try {
      if (config.mode !== "live") {
        if (config.allowPreviewDownload) downloadJson(payload, `survey-preview-${state.responseId}.json`);
        state.completed = true;
        saveState();
        renderCompletion(true);
        return;
      }
      const result = await postViaIframe(payload);
      if (!result.ok) throw new Error(result.message || "The response store reported an error.");
      state.completed = true;
      saveState();
      renderCompletion(false);
    } catch (error) {
      submitting = false;
      renderCurrentPage();
      showSubmissionError(error && error.message ? error.message : "The response could not be submitted.", payload);
    }
  }

  function buildPayload() {
    const submittedAt = new Date().toISOString();
    const answers = { ...state.answers };
    const organisationName = answers.F8_org_name || "";
    delete answers.F8_org_name;

    const recall = scoreRecall();
    const data = {
      response_id: state.responseId,
      participant_code: state.participantCode,
      instrument_version: config.instrumentVersion,
      site_version: config.siteVersion,
      started_at_utc: state.startedAt,
      submitted_at_utc: submittedAt,
      duration_seconds: Math.max(0, Math.round((Date.now() - state.startedEpochMs) / 1000)),
      module_order_code: state.moduleOrderIndex + 1,
      module_order: state.moduleOrder.join(">"),
      M1_DISCLOSE_SPECIFIC: state.treatments.M1_DISCLOSE_SPECIFIC,
      M1_HIGH_OWNERSHIP: state.treatments.M1_HIGH_OWNERSHIP,
      M1_CELL: 1 + state.treatments.M1_DISCLOSE_SPECIFIC + 2 * state.treatments.M1_HIGH_OWNERSHIP,
      M2_VERIFICATION_LOG: state.treatments.M2_VERIFICATION_LOG,
      M2_LIVE_DEFENCE: state.treatments.M2_LIVE_DEFENCE,
      M2_CELL: 1 + state.treatments.M2_VERIFICATION_LOG + 2 * state.treatments.M2_LIVE_DEFENCE,
      M3_AI_PERMITTED: state.treatments.M3_AI_PERMITTED,
      M3_DISCLOSED: state.treatments.M3_DISCLOSED,
      M3_CELL: 1 + state.treatments.M3_AI_PERMITTED + 2 * state.treatments.M3_DISCLOSED,
      recall_module: state.recallModule || "",
      recall_correct: recall,
      ...answers
    };
    return {
      kind: "main",
      origin: window.location.origin,
      organisationName,
      data
    };
  }

  function scoreRecall() {
    if (!state.recallModule || !state.answers.QC_RECALL) return "";
    if (state.recallModule === "module1") {
      const correct = state.treatments.M1_HIGH_OWNERSHIP ? "outline_human_final" : "ai_final_minor_edits";
      return state.answers.QC_RECALL === correct ? 1 : 0;
    }
    if (state.recallModule === "module2") {
      const correct = state.treatments.M2_LIVE_DEFENCE ? "successful_10_min" : "none";
      return state.answers.QC_RECALL === correct ? 1 : 0;
    }
    const correct = state.treatments.M3_AI_PERMITTED ? "permitted" : "silent";
    return state.answers.QC_RECALL === correct ? 1 : 0;
  }

  function postViaIframe(payload) {
    return new Promise((resolve, reject) => {
      const submissionNonce = makeUuid();
      const envelope = { ...payload, submissionNonce };
      const frameName = `survey-submit-${Date.now()}-${randomInt(100000)}`;
      const iframe = document.createElement("iframe");
      iframe.name = frameName;
      iframe.title = "Survey submission response";
      iframe.className = "hidden";
      document.body.appendChild(iframe);

      const form = document.createElement("form");
      form.method = "POST";
      form.action = config.appsScriptUrl;
      form.target = frameName;
      form.className = "hidden";
      form.acceptCharset = "UTF-8";

      const payloadInput = document.createElement("input");
      payloadInput.type = "hidden";
      payloadInput.name = "payload";
      payloadInput.value = JSON.stringify(envelope);
      form.appendChild(payloadInput);

      const originInput = document.createElement("input");
      originInput.type = "hidden";
      originInput.name = "origin";
      originInput.value = window.location.origin;
      form.appendChild(originInput);

      const honeypot = document.createElement("input");
      honeypot.type = "hidden";
      honeypot.name = "website";
      honeypot.value = "";
      form.appendChild(honeypot);
      document.body.appendChild(form);

      let settled = false;
      let timer = null;
      const cleanup = () => {
        if (timer) clearTimeout(timer);
        window.removeEventListener("message", onMessage);
        form.remove();
        setTimeout(() => iframe.remove(), 250);
      };
      const onMessage = (event) => {
        const data = event.data;
        if (!data || data.source !== "mdx-ai-graduate-hiring-survey" || data.submissionNonce !== submissionNonce) return;
        settled = true;
        cleanup();
        resolve(data);
      };
      window.addEventListener("message", onMessage);
      timer = setTimeout(() => {
        if (settled) return;
        cleanup();
        reject(new Error("Submission timed out. Please check your connection and try again."));
      }, config.submissionTimeoutMs || 25000);

      form.submit();
    });
  }

  function showSubmissionError(message, payload) {
    const card = app.querySelector(".card");
    if (!card) return;
    const old = card.querySelector(".submission-error");
    if (old) old.remove();
    const alert = buildAlert("error-alert submission-error", "Submission was not completed", message);
    if (payload) {
      const download = el("button", "btn btn-secondary", "Download a backup response file");
      download.type = "button";
      download.addEventListener("click", () => downloadJson(payload, `survey-backup-${state.responseId}.json`));
      alert.appendChild(download);
    }
    card.prepend(alert);
    alert.setAttribute("tabindex", "-1");
    alert.focus();
  }

  function renderCompletion(preview) {
    updateProgress({ id: "complete", title: "Complete" }, true);
    app.replaceChildren();
    const card = el("section", "card prose");
    card.appendChild(el("p", "page-kicker", preview ? "Preview completed" : "Survey completed"));
    card.appendChild(el("h2", "page-title", preview ? "Test response prepared" : "Thank you for contributing"));
    card.appendChild(el("p", "", preview
      ? "The test response was not transmitted. A JSON file was downloaded so that the treatment assignments and variable names can be checked."
      : "Your response will help Middlesex University develop evidence-based guidance for students and employers on AI use, human ownership, verification, disclosure, and professional judgement in graduate recruitment."));
    card.appendChild(el("p", "", "The code below is random. It does not identify you unless you choose to enter it in the separate follow-up form."));
    const code = el("div", "code-box");
    code.appendChild(el("span", "", state.participantCode));
    const copy = el("button", "btn btn-secondary", "Copy code");
    copy.type = "button";
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(state.participantCode); copy.textContent = "Copied"; }
      catch (_) { announce("Copy was unavailable. Please select the code manually."); }
    });
    code.appendChild(copy);
    card.appendChild(code);

    const p = el("p");
    const follow = el("a", "btn btn-primary", "Open the optional follow-up form");
    const followBase = config.followUpUrl || "followup.html";
    follow.href = `${followBase}${followBase.includes("?") ? "&" : "?"}code=${encodeURIComponent(state.participantCode)}`;
    follow.addEventListener("click", () => clearState());
    p.appendChild(follow);
    card.appendChild(p);
    app.appendChild(card);
    state.completed = true;
    saveState();
    app.focus();
  }

  function renderTerminal(kind) {
    updateProgress({ id: "closed", title: "Closed" }, true);
    app.replaceChildren();
    const card = el("section", "card prose");
    if (kind === "non_participation") {
      card.appendChild(el("h2", "page-title", "Thank you for considering the study"));
      card.appendChild(el("p", "", "No survey responses have been recorded beyond your consent decision."));
    } else {
      card.appendChild(el("h2", "page-title", "Thank you for your interest"));
      card.appendChild(el("p", "", "This study is currently limited to people involved in UK graduate, placement, internship, apprenticeship, or entry-level recruitment during the past 24 months."));
    }
    app.appendChild(card);
    clearState();
    app.focus();
  }

  function updateProgress(page, complete = false) {
    const pct = complete ? 100 : Math.round((state.pageIndex / Math.max(1, pages.length - 1)) * 100);
    progressBar.style.width = `${pct}%`;
    progressPercent.textContent = `${pct}%`;
    progressLabel.textContent = complete ? "Complete" : `${page.title} · Step ${state.pageIndex + 1} of ${pages.length}`;
  }

  function getConfigProblems() {
    const issues = [];
    if (!config.appsScriptUrl) issues.push("response-store URL");
    if (!config.pilotMedianMinutes) issues.push("pilot-based completion time");
    if (!config.retentionPeriod) issues.push("retention period");
    if (!config.privacyNoticeUrl) issues.push("privacy-notice link");
    if (!config.investigatorName || !config.investigatorEmail) issues.push("research contact");
    if (!config.complaintsContact) issues.push("independent contact");
    if (!config.ethicsReference) issues.push("ethics reference");
    return issues;
  }

  function buildAlert(className, title, message) {
    const box = el("div", className);
    box.appendChild(el("strong", "", title));
    box.appendChild(el("p", "", message));
    return box;
  }

  function downloadJson(payload, filename) {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function el(tag, className = "", text = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== "") node.textContent = text;
    return node;
  }

  function announce(text) { liveRegion.textContent = ""; setTimeout(() => { liveRegion.textContent = text; }, 10); }
  function randomInt(max) {
    if (!Number.isInteger(max) || max <= 0) throw new RangeError("max must be a positive integer");
    const range = 0x100000000;
    const limit = Math.floor(range / max) * max;
    const a = new Uint32Array(1);
    do { crypto.getRandomValues(a); } while (a[0] >= limit);
    return a[0] % max;
  }
  function shuffle(array) { const out = array.slice(); for (let i = out.length - 1; i > 0; i -= 1) { const j = randomInt(i + 1); [out[i], out[j]] = [out[j], out[i]]; } return out; }
  function makeUuid() { return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`; }
  function makeParticipantCode() { const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let code = ""; for (let i = 0; i < 8; i += 1) code += alphabet[randomInt(alphabet.length)]; return code; }
  function cssEscape(value) { return window.CSS && CSS.escape ? CSS.escape(value) : String(value).replace(/[^a-zA-Z0-9_-]/g, "\\$&"); }
})();
