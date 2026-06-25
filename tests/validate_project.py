#!/usr/bin/env python3
"""Static checks for the GitHub Pages survey package."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"


def load_definition() -> dict:
    text = (DOCS / "survey-data.js").read_text(encoding="utf-8")
    prefix = "window.SURVEY_DEFINITION = Object.freeze("
    if not text.startswith(prefix) or not text.rstrip().endswith(");"):
        raise AssertionError("survey-data.js does not use the expected wrapper")
    return json.loads(text[len(prefix) : text.rfind(");")])


def load_config_text() -> str:
    return (DOCS / "config.js").read_text(encoding="utf-8")


def assert_file(path: Path) -> None:
    if not path.is_file() or path.stat().st_size == 0:
        raise AssertionError(f"Missing or empty file: {path.relative_to(ROOT)}")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--live", action="store_true", help="require all launch fields to be completed")
    args = parser.parse_args()

    errors: list[str] = []
    warnings: list[str] = []

    required_files = [
        DOCS / "index.html",
        DOCS / "followup.html",
        DOCS / "privacy.html",
        DOCS / "styles.css",
        DOCS / "config.js",
        DOCS / "survey-data.js",
        DOCS / "survey.js",
        DOCS / "followup.js",
        ROOT / "backend" / "Code.gs",
        ROOT / "analysis" / "codebook.csv",
        ROOT / "instrument" / "AI_Graduate_Hiring_Employer_Survey_Revised.md",
    ]
    for path in required_files:
        try:
            assert_file(path)
        except AssertionError as exc:
            errors.append(str(exc))

    try:
        definition = load_definition()
    except Exception as exc:  # noqa: BLE001
        errors.append(f"Could not parse survey definition: {exc}")
        definition = {}

    if definition:
        modules = definition.get("modules", {})
        if set(modules) != {"module1", "module2", "module3"}:
            errors.append("Expected exactly module1, module2, and module3")
        for module_id, module in modules.items():
            if len(module.get("questions", [])) not in {7, 8}:
                warnings.append(f"{module_id} has {len(module.get('questions', []))} questions")

        pages = definition.get("pages", [])
        page_ids = [p.get("id") for p in pages]
        expected_pages = {
            "consent",
            "eligibility",
            "B4",
            "norms_applications",
            "norms_assessment",
            "norms_workplace",
            "professional",
            "policy",
            "characteristics",
            "outputs",
        }
        if set(page_ids) != expected_pages:
            errors.append(f"Unexpected page IDs: {page_ids}")

        ids: list[str] = []
        for module in modules.values():
            ids.extend(q["id"] for q in module.get("questions", []))
        for page in pages:
            ids.extend(q["id"] for q in page.get("questions", []))
        duplicates = sorted({item for item in ids if ids.count(item) > 1})
        if duplicates:
            errors.append(f"Duplicate question IDs: {duplicates}")

        c_ids = {q["id"] for p in pages for q in p.get("questions", []) if re.fullmatch(r"C\d+", q["id"])}
        if c_ids != {f"C{i}" for i in range(1, 20)}:
            errors.append("Section C must contain C1 through C19")

        numeric_ids = {
            q["id"]
            for module in modules.values()
            for q in module.get("questions", [])
            if q.get("type") == "numeric_or_cannot"
        }
        if numeric_ids != {"B1_2", "B2_2", "B3_2"}:
            errors.append(f"Unexpected primary numeric outcomes: {sorted(numeric_ids)}")

    config_text = load_config_text()
    secret_patterns = [
        r"ghp_[A-Za-z0-9]{20,}",
        r"github_pat_[A-Za-z0-9_]{20,}",
        r"AIza[0-9A-Za-z_-]{20,}",
        r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----",
    ]
    for pattern in secret_patterns:
        if re.search(pattern, config_text):
            errors.append(f"Possible secret found in config.js matching {pattern}")

    is_live = bool(re.search(r'mode:\s*["\']live["\']', config_text))
    placeholders = [
        "appsScriptUrl: \"\"",
        "pilotMedianMinutes: \"\"",
        "retentionPeriod: \"\"",
        "privacyNoticeUrl: \"\"",
        "investigatorName: \"\"",
        "investigatorEmail: \"\"",
        "complaintsContact: \"\"",
        "ethicsReference: \"\"",
    ]
    missing = [item.split(":", 1)[0] for item in placeholders if item in config_text]
    if (args.live or is_live) and missing:
        errors.append("Live configuration has incomplete fields: " + ", ".join(missing))
    elif missing:
        warnings.append("Preview configuration still has launch placeholders: " + ", ".join(missing))

    backend = (ROOT / "backend" / "Code.gs").read_text(encoding="utf-8")
    if args.live and "REPLACE_WITH_GOOGLE_SHEET_ID" in backend:
        errors.append("SPREADSHEET_ID is not configured in backend/Code.gs")
    elif "REPLACE_WITH_GOOGLE_SHEET_ID" in backend:
        warnings.append("Google Sheet ID is still a setup placeholder")

    for html_name, scripts in {
        "index.html": ["config.js", "survey-data.js", "survey.js"],
        "followup.html": ["config.js", "followup.js"],
        "privacy.html": ["config.js", "privacy.js"],
    }.items():
        text = (DOCS / html_name).read_text(encoding="utf-8")
        for script in scripts:
            if f'src="{script}"' not in text:
                errors.append(f"{html_name} does not reference {script}")

    print("AI in Graduate Hiring survey validation")
    for message in warnings:
        print(f"WARNING: {message}")
    for message in errors:
        print(f"ERROR: {message}")

    if errors:
        print(f"FAILED with {len(errors)} error(s) and {len(warnings)} warning(s).")
        return 1
    print(f"PASSED with {len(warnings)} warning(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
