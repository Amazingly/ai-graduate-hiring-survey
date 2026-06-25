/* Optional browser-logic smoke tests. Run: cd tests && npm install && npm test */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const ROOT = path.resolve(__dirname, '..', 'docs');

function evalFiles(dom, files) {
  for (const file of files) dom.window.eval(fs.readFileSync(path.join(ROOT, file), 'utf8'));
}

function prepareWindow(window) {
  window.scrollTo = () => {};
  window.CSS = window.CSS || {};
  window.CSS.escape = window.CSS.escape || ((s) => String(s).replace(/[^a-zA-Z0-9_-]/g, '\\$&'));
  window.URL.createObjectURL = window.URL.createObjectURL || (() => 'blob:test');
  window.URL.revokeObjectURL = window.URL.revokeObjectURL || (() => {});
  window.HTMLAnchorElement.prototype.click = function () {};
}

function event(node, type) {
  node.dispatchEvent(new node.ownerDocument.defaultView.Event(type, { bubbles: true }));
}

function makeSurveyDom() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const dom = new JSDOM(html, {
    url: 'https://example.github.io/survey/index.html',
    runScripts: 'outside-only',
    pretendToBeVisual: true
  });
  prepareWindow(dom.window);
  evalFiles(dom, ['config.js', 'survey-data.js', 'survey.js']);
  return dom;
}

function setRadio(document, name, value) {
  const input = document.querySelector(`input[type=radio][name="${name}"][value="${value}"]`);
  if (!input) throw new Error(`Missing radio ${name}=${value}`);
  input.checked = true;
  event(input, 'change');
}

function continuePage(document) {
  const button = [...document.querySelectorAll('button')]
    .find((item) => /Continue|Review responses/.test(item.textContent));
  if (!button) throw new Error('Continue button not found');
  button.click();
}

function fillVisibleRequired(document) {
  for (let pass = 0; pass < 4; pass += 1) {
    const questions = [...document.querySelectorAll('.question')]
      .filter((node) => !node.classList.contains('hidden'));
    for (const question of questions) {
      const id = question.dataset.questionId;
      if (!id || question.querySelector('input:checked')) continue;
      const number = question.querySelector('input[type=number]:not([disabled])');
      if (number) {
        number.value = '50';
        event(number, 'input');
        continue;
      }
      const radios = [...question.querySelectorAll('input[type=radio]')];
      if (radios.length) {
        let selected = radios[0];
        if (id === 'P1') selected = radios.find((item) => item.value === 'consent');
        if (id === 'A1') selected = radios.find((item) => item.value === 'yes');
        if (id === 'A2') selected = radios.find((item) => item.value === 'major_decision_maker');
        selected.checked = true;
        event(selected, 'change');
        continue;
      }
      const checks = [...question.querySelectorAll('input[type=checkbox]')];
      if (checks.length) {
        checks[0].checked = true;
        event(checks[0], 'change');
      }
    }
  }
}

function testIneligibleBranch() {
  const dom = makeSurveyDom();
  const document = dom.window.document;
  setRadio(document, 'P1', 'consent');
  continuePage(document);
  setRadio(document, 'A1', 'no');
  continuePage(document);
  if (!document.body.textContent.includes('currently limited')) throw new Error('Ineligible branch failed');
  dom.window.close();
}

function testFullSurvey() {
  const dom = makeSurveyDom();
  const document = dom.window.document;
  let pages = 0;
  while (!document.body.textContent.includes('Review and submit')) {
    pages += 1;
    if (pages > 30) throw new Error('Navigation loop exceeded');
    fillVisibleRequired(document);
    continuePage(document);
    const error = document.querySelector('.error-alert');
    if (error && error.textContent.includes('Please complete this page')) {
      throw new Error(`Validation failed on ${document.querySelector('.page-title')?.textContent}: ${error.textContent}`);
    }
  }
  const submit = [...document.querySelectorAll('button')].find((item) => item.textContent.includes('Test submission'));
  if (!submit || submit.disabled) throw new Error('Preview submit unavailable');
  submit.click();
  if (!document.body.textContent.includes('Test response prepared')) throw new Error('Preview completion failed');
  dom.window.close();
}

function testFollowUp() {
  const html = fs.readFileSync(path.join(ROOT, 'followup.html'), 'utf8');
  const dom = new JSDOM(html, {
    url: 'https://example.github.io/survey/followup.html?code=ABC234XY',
    runScripts: 'outside-only',
    pretendToBeVisual: true
  });
  prepareWindow(dom.window);
  evalFiles(dom, ['config.js', 'followup.js']);
  const document = dom.window.document;
  setRadio(document, 'H1', 'yes');
  const fields = {
    H2_name: 'Test Person',
    H2_job_title: 'Recruiter',
    H2_organisation: 'Test Organisation',
    H2_email: 'test@example.com'
  };
  for (const [id, value] of Object.entries(fields)) {
    const input = document.getElementById(id);
    input.value = value;
    event(input, 'input');
  }
  const h4 = document.querySelector('input[name=H4][value=name]');
  h4.checked = true;
  event(h4, 'change');
  const h5 = document.querySelector('input[name=H5][value=confirmed]');
  h5.checked = true;
  event(h5, 'change');
  const submit = [...document.querySelectorAll('button')].find((item) => item.textContent.includes('Test submission'));
  submit.click();
  if (!document.body.textContent.includes('Test form prepared')) throw new Error('Follow-up completion failed');
  dom.window.close();
}

testIneligibleBranch();
testFullSurvey();
testFollowUp();
console.log('All JSDOM smoke tests passed');
