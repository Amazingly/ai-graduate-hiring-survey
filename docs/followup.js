(function () {
  "use strict";
  const config = window.SURVEY_CONFIG || {};
  const app = document.getElementById("followup-app");
  const liveRegion = document.getElementById("live-region");
  const badge = document.getElementById("mode-badge");
  const params = new URLSearchParams(window.location.search);
  const state = {
    kind: "followup",
    submittedAt: null,
    H1: "",
    H2_name: "",
    H2_job_title: "",
    H2_organisation: "",
    H2_email: "",
    H3_matching_code: (params.get("code") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12),
    H4: [],
    H5: false
  };
  let submitting = false;

  if (config.mode !== "live") {
    badge.hidden = false;
    badge.textContent = "Preview mode";
  }
  render();

  function render() {
    app.replaceChildren();
    const card = el("section", "card");
    if (config.mode !== "live") {
      card.appendChild(alertBox("preview-alert", "Preview mode", "This form will download a local JSON test file. It will not transmit contact details."));
    }
    card.appendChild(el("p", "page-kicker", "Separate contact form"));
    card.appendChild(el("h2", "page-title", "Optional follow-up and acknowledgement"));
    card.appendChild(el("p", "page-intro", "This form is stored separately from the main survey. The research team cannot connect it to your main response unless you enter the optional matching code."));

    const errors = el("div", "page-errors");
    errors.id = "followup-errors";
    errors.tabIndex = -1;
    card.appendChild(errors);

    card.appendChild(radioQuestion("H1", "H1", "Would you be willing to take part in a 20-minute follow-up conversation about AI in graduate recruitment?", [
      ["yes", "Yes"], ["no", "No"]
    ], true));

    const contact = el("section", "question");
    contact.id = "contact-section";
    const legend = el("h3", "question-title", "H2. Contact details");
    contact.appendChild(legend);
    contact.appendChild(el("p", "question-help", "Contact details are required only where necessary for the permissions you select below."));
    contact.appendChild(textField("H2_name", "Name", "text"));
    contact.appendChild(textField("H2_job_title", "Job title", "text"));
    contact.appendChild(textField("H2_organisation", "Organisation", "text"));
    contact.appendChild(textField("H2_email", "Email address", "email"));
    card.appendChild(contact);

    card.appendChild(textQuestion("H3_matching_code", "H3", "Optional matching code", "Enter the random code shown after the main survey only if you want the research team to connect this form to that response.", 12));

    card.appendChild(checkboxQuestion("H4", "H4", "May Middlesex University acknowledge your contribution in project materials?", [
      ["organisation", "I consent to my organisation being acknowledged"],
      ["name", "I consent to being acknowledged by name"],
      ["anonymous_quote", "I consent to an anonymised quotation being used"],
      ["discuss_first", "Please discuss any acknowledgement or quotation with me first"],
      ["no_consent", "I do not consent to acknowledgement or quotation"]
    ], true));

    const h5 = checkboxQuestion("H5", "H5", "Follow-up privacy confirmation", [
      ["confirmed", "I understand that the contact information in this form will be stored separately from the main survey data and used only for follow-up and the permissions selected above."]
    ], true);
    card.appendChild(h5);

    const nav = el("div", "nav-actions");
    const home = el("a", "btn btn-secondary", "Return to survey");
    home.href = "index.html";
    nav.appendChild(home);
    const right = el("div", "nav-right");
    const submit = el("button", "btn btn-primary", config.mode === "live" ? "Submit follow-up form" : "Test submission");
    submit.type = "button";
    submit.disabled = submitting;
    submit.addEventListener("click", submitForm);
    right.appendChild(submit);
    nav.appendChild(right);
    card.appendChild(nav);
    app.appendChild(card);
    updateContactVisibility();
    app.focus({ preventScroll: true });
  }

  function radioQuestion(id, code, title, options, required) {
    const fieldset = el("fieldset", "question");
    fieldset.dataset.questionId = id;
    const legend = el("legend", "question-title");
    legend.appendChild(el("span", "question-code", code));
    legend.appendChild(document.createTextNode(title));
    if (required) legend.appendChild(el("span", "required-mark", "*"));
    fieldset.appendChild(legend);
    const wrap = el("div", "options");
    options.forEach(([value, labelText]) => {
      const label = el("label", "option-row");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = id;
      input.value = value;
      input.checked = state[id] === value;
      input.addEventListener("change", () => { state[id] = value; updateContactVisibility(); });
      label.append(input, el("span", "", labelText));
      wrap.appendChild(label);
    });
    fieldset.appendChild(wrap);
    return fieldset;
  }

  function checkboxQuestion(id, code, title, options, required) {
    const fieldset = el("fieldset", "question");
    fieldset.dataset.questionId = id;
    const legend = el("legend", "question-title");
    legend.appendChild(el("span", "question-code", code));
    legend.appendChild(document.createTextNode(title));
    if (required) legend.appendChild(el("span", "required-mark", "*"));
    fieldset.appendChild(legend);
    const wrap = el("div", "options");
    options.forEach(([value, labelText]) => {
      const label = el("label", "option-row");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = id;
      input.value = value;
      const current = id === "H5" ? (state.H5 ? ["confirmed"] : []) : state[id];
      input.checked = current.includes(value);
      input.addEventListener("change", () => {
        if (id === "H5") {
          state.H5 = input.checked;
        } else {
          let values = state[id].slice();
          if (input.checked && !values.includes(value)) values.push(value);
          if (!input.checked) values = values.filter((v) => v !== value);
          if (value === "no_consent" && input.checked) values = ["no_consent"];
          if (value !== "no_consent" && input.checked) values = values.filter((v) => v !== "no_consent");
          state[id] = values;
          document.querySelectorAll(`input[name="${id}"]`).forEach((box) => { box.checked = values.includes(box.value); });
          updateContactVisibility();
        }
      });
      label.append(input, el("span", "", labelText));
      wrap.appendChild(label);
    });
    fieldset.appendChild(wrap);
    return fieldset;
  }

  function textQuestion(id, code, title, help, maxLength) {
    const fieldset = el("fieldset", "question");
    fieldset.dataset.questionId = id;
    const legend = el("legend", "question-title");
    legend.append(el("span", "question-code", code), document.createTextNode(title), el("span", "optional-mark", "Optional"));
    fieldset.appendChild(legend);
    fieldset.appendChild(el("p", "question-help", help));
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = maxLength;
    input.value = state[id];
    input.addEventListener("input", () => { state[id] = input.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, maxLength); input.value = state[id]; });
    fieldset.appendChild(input);
    return fieldset;
  }

  function textField(id, labelText, type) {
    const wrap = el("div", "contact-field");
    const label = el("label", "question-title", labelText);
    label.htmlFor = id;
    const input = document.createElement("input");
    input.id = id;
    input.type = type;
    input.value = state[id];
    input.maxLength = 250;
    input.addEventListener("input", () => { state[id] = input.value; });
    wrap.append(label, input);
    return wrap;
  }

  function updateContactVisibility() {
    const section = document.getElementById("contact-section");
    if (!section) return;
    const needsIdentity = state.H1 === "yes" || state.H4.some((v) => ["organisation", "name", "discuss_first"].includes(v));
    section.classList.toggle("hidden", !needsIdentity);
  }

  function validate() {
    const errors = [];
    if (!state.H1) errors.push("H1: select Yes or No.");
    if (!state.H4.length) errors.push("H4: select at least one acknowledgement preference.");
    if (!state.H5) errors.push("H5: confirm the privacy statement.");
    if (state.H1 === "yes" && !state.H2_email.trim()) errors.push("H2: provide an email address for follow-up.");
    if (state.H2_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.H2_email.trim())) errors.push("H2: enter a valid email address.");
    if (state.H4.includes("name") && !state.H2_name.trim()) errors.push("H2: provide your name if you consent to being acknowledged by name.");
    if (state.H4.includes("organisation") && !state.H2_organisation.trim()) errors.push("H2: provide the organisation name if you consent to organisational acknowledgement.");
    return errors;
  }

  async function submitForm() {
    const errors = validate();
    const host = document.getElementById("followup-errors");
    host.replaceChildren();
    if (errors.length) {
      const box = alertBox("error-alert", "Please complete the form", "Some required information is missing or invalid.");
      const ul = el("ul", "error-list");
      errors.forEach((message) => ul.appendChild(el("li", "", message)));
      box.appendChild(ul);
      host.appendChild(box);
      host.focus();
      return;
    }

    if (config.mode === "live" && !config.appsScriptUrl) {
      host.appendChild(alertBox("error-alert", "Submission unavailable", "The response-store URL has not been configured."));
      host.focus();
      return;
    }

    submitting = true;
    render();
    const payload = {
      kind: "followup",
      origin: window.location.origin,
      data: {
        submitted_at_utc: new Date().toISOString(),
        instrument_version: config.instrumentVersion,
        H1_followup: state.H1,
        H2_name: state.H2_name.trim(),
        H2_job_title: state.H2_job_title.trim(),
        H2_organisation: state.H2_organisation.trim(),
        H2_email: state.H2_email.trim(),
        H3_matching_code: state.H3_matching_code,
        H4_acknowledgement: state.H4,
        H5_privacy_confirmed: state.H5 ? 1 : 0
      }
    };

    try {
      if (config.mode !== "live") {
        downloadJson(payload, `followup-preview-${Date.now()}.json`);
      } else {
        const result = await postViaIframe(payload);
        if (!result.ok) throw new Error(result.message || "The response store reported an error.");
      }
      renderSuccess(config.mode !== "live");
    } catch (error) {
      submitting = false;
      render();
      const errorHost = document.getElementById("followup-errors");
      const box = alertBox("error-alert", "Submission was not completed", error.message || "Please try again.");
      const download = el("button", "btn btn-secondary", "Download a backup response file");
      download.type = "button";
      download.addEventListener("click", () => downloadJson(payload, `followup-backup-${Date.now()}.json`));
      box.appendChild(download);
      errorHost.appendChild(box);
      errorHost.focus();
    }
  }

  function postViaIframe(payload) {
    return new Promise((resolve, reject) => {
      const submissionNonce = makeUuid();
      const envelope = { ...payload, submissionNonce };
      const frameName = `followup-submit-${Date.now()}`;
      const iframe = document.createElement("iframe");
      iframe.name = frameName;
      iframe.className = "hidden";
      iframe.title = "Follow-up submission response";
      document.body.appendChild(iframe);
      const form = document.createElement("form");
      form.method = "POST";
      form.action = config.appsScriptUrl;
      form.target = frameName;
      form.className = "hidden";
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = "payload";
      input.value = JSON.stringify(envelope);
      form.appendChild(input);
      const origin = document.createElement("input");
      origin.type = "hidden";
      origin.name = "origin";
      origin.value = window.location.origin;
      form.appendChild(origin);
      const honeypot = document.createElement("input");
      honeypot.type = "hidden";
      honeypot.name = "website";
      honeypot.value = "";
      form.appendChild(honeypot);
      document.body.appendChild(form);
      let timer;
      const cleanup = () => { clearTimeout(timer); window.removeEventListener("message", onMessage); form.remove(); setTimeout(() => iframe.remove(), 250); };
      const onMessage = (event) => {
        if (!event.data || event.data.source !== "mdx-ai-graduate-hiring-survey" || event.data.submissionNonce !== submissionNonce) return;
        cleanup();
        resolve(event.data);
      };
      window.addEventListener("message", onMessage);
      timer = setTimeout(() => { cleanup(); reject(new Error("Submission timed out. Please check your connection and try again.")); }, config.submissionTimeoutMs || 25000);
      form.submit();
    });
  }

  function renderSuccess(preview) {
    app.replaceChildren();
    const card = el("section", "card prose");
    card.appendChild(el("h2", "page-title", preview ? "Test form prepared" : "Thank you"));
    card.appendChild(el("p", "", preview ? "The test data were downloaded and were not transmitted." : "Your follow-up preferences have been submitted separately from the main survey."));
    const home = el("a", "btn btn-secondary", "Return to the survey site");
    home.href = "index.html";
    card.appendChild(home);
    app.appendChild(card);
    app.focus();
  }

  function alertBox(className, title, message) {
    const box = el("div", className);
    box.append(el("strong", "", title), el("p", "", message));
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

  function makeUuid() {
    return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function el(tag, className = "", text = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== "") node.textContent = text;
    return node;
  }
})();
