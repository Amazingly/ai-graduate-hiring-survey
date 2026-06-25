window.SURVEY_DEFINITION = Object.freeze({
  "title": "AI in Graduate Hiring: Employer Views",
  "moduleIntro": "The next three sections describe individual graduate candidates. Assume that all information shown is accurate. Please judge each candidate as you would in a real recruitment process. Each candidate meets the essential requirements for the role. The scenarios focus only on how AI was used and what evidence the candidate provides.",
  "modules": {
    "module1": {
      "id": "module1",
      "kicker": "Section B · Randomized scenario",
      "title": "Application materials",
      "candidate": "Candidate X",
      "questions": [
        {
          "id": "B1_1",
          "code": "B1.1",
          "title": "Based only on this information, would you advance Candidate X to the next stage?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "yes",
              "label": "Yes"
            },
            {
              "value": "no",
              "label": "No"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge from this information"
            }
          ]
        },
        {
          "id": "B1_2",
          "code": "B1.2",
          "title": "What is the probability that you would advance Candidate X to the next stage?",
          "type": "numeric_or_cannot",
          "required": true,
          "help": "Enter a number from 0 to 100, where 0 means definitely would not advance and 100 means definitely would advance."
        },
        {
          "id": "B1_3",
          "code": "B1.3",
          "title": "How competent does Candidate X appear for the next recruitment stage?",
          "type": "scale7",
          "required": true,
          "options": [
            {
              "value": "1",
              "label": "1"
            },
            {
              "value": "2",
              "label": "2"
            },
            {
              "value": "3",
              "label": "3"
            },
            {
              "value": "4",
              "label": "4"
            },
            {
              "value": "5",
              "label": "5"
            },
            {
              "value": "6",
              "label": "6"
            },
            {
              "value": "7",
              "label": "7"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ],
          "labels": {
            "low": "Not at all competent",
            "high": "Extremely competent"
          }
        },
        {
          "id": "B1_4",
          "code": "B1.4",
          "title": "How professionally trustworthy does Candidate X appear?",
          "type": "scale7",
          "required": true,
          "options": [
            {
              "value": "1",
              "label": "1"
            },
            {
              "value": "2",
              "label": "2"
            },
            {
              "value": "3",
              "label": "3"
            },
            {
              "value": "4",
              "label": "4"
            },
            {
              "value": "5",
              "label": "5"
            },
            {
              "value": "6",
              "label": "6"
            },
            {
              "value": "7",
              "label": "7"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ],
          "labels": {
            "low": "Not at all trustworthy",
            "high": "Extremely trustworthy"
          }
        },
        {
          "id": "B1_5",
          "code": "B1.5",
          "title": "How confident are you that Candidate X could explain and defend the cover letter in an interview?",
          "type": "scale7",
          "required": true,
          "options": [
            {
              "value": "1",
              "label": "1"
            },
            {
              "value": "2",
              "label": "2"
            },
            {
              "value": "3",
              "label": "3"
            },
            {
              "value": "4",
              "label": "4"
            },
            {
              "value": "5",
              "label": "5"
            },
            {
              "value": "6",
              "label": "6"
            },
            {
              "value": "7",
              "label": "7"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ],
          "labels": {
            "low": "Not at all confident",
            "high": "Extremely confident"
          }
        },
        {
          "id": "B1_6",
          "code": "B1.6",
          "title": "What is the minimum additional evidence you would request before advancing this candidate?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "none",
              "label": "No additional evidence"
            },
            {
              "value": "specific_disclosure",
              "label": "A more specific AI-use disclosure"
            },
            {
              "value": "process_explanation",
              "label": "A brief explanation of how the letter was produced"
            },
            {
              "value": "verification_record",
              "label": "A short source or verification record"
            },
            {
              "value": "oral_explanation",
              "label": "A brief oral explanation during interview"
            },
            {
              "value": "live_revision",
              "label": "A live revision of part of the application"
            },
            {
              "value": "supervised_task",
              "label": "A new task completed under supervision"
            },
            {
              "value": "never_advance",
              "label": "I would not advance the candidate regardless of further evidence"
            },
            {
              "value": "depends",
              "label": "It depends on the role or recruitment policy"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ]
        },
        {
          "id": "B1_7",
          "code": "B1.7",
          "title": "What most influenced your judgement in this scenario?",
          "type": "textarea",
          "required": false,
          "maxLength": 300
        }
      ]
    },
    "module2": {
      "id": "module2",
      "kicker": "Section B · Randomized scenario",
      "title": "Take-home work sample",
      "candidate": "Candidate Y",
      "questions": [
        {
          "id": "B2_1",
          "code": "B2.1",
          "title": "Based only on this information, would you advance Candidate Y to the next stage?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "yes",
              "label": "Yes"
            },
            {
              "value": "no",
              "label": "No"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge from this information"
            }
          ]
        },
        {
          "id": "B2_2",
          "code": "B2.2",
          "title": "What is the probability that you would advance Candidate Y to the next stage?",
          "type": "numeric_or_cannot",
          "required": true,
          "help": "Enter a number from 0 to 100, where 0 means definitely would not advance and 100 means definitely would advance."
        },
        {
          "id": "B2_3",
          "code": "B2.3",
          "title": "How competent does Candidate Y appear for the next recruitment stage?",
          "type": "scale7",
          "required": true,
          "options": [
            {
              "value": "1",
              "label": "1"
            },
            {
              "value": "2",
              "label": "2"
            },
            {
              "value": "3",
              "label": "3"
            },
            {
              "value": "4",
              "label": "4"
            },
            {
              "value": "5",
              "label": "5"
            },
            {
              "value": "6",
              "label": "6"
            },
            {
              "value": "7",
              "label": "7"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ],
          "labels": {
            "low": "Not at all competent",
            "high": "Extremely competent"
          }
        },
        {
          "id": "B2_4",
          "code": "B2.4",
          "title": "How professionally trustworthy does Candidate Y appear?",
          "type": "scale7",
          "required": true,
          "options": [
            {
              "value": "1",
              "label": "1"
            },
            {
              "value": "2",
              "label": "2"
            },
            {
              "value": "3",
              "label": "3"
            },
            {
              "value": "4",
              "label": "4"
            },
            {
              "value": "5",
              "label": "5"
            },
            {
              "value": "6",
              "label": "6"
            },
            {
              "value": "7",
              "label": "7"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ],
          "labels": {
            "low": "Not at all trustworthy",
            "high": "Extremely trustworthy"
          }
        },
        {
          "id": "B2_5",
          "code": "B2.5",
          "title": "How confident are you that Candidate Y understands and could defend the submitted analysis?",
          "type": "scale7",
          "required": true,
          "options": [
            {
              "value": "1",
              "label": "1"
            },
            {
              "value": "2",
              "label": "2"
            },
            {
              "value": "3",
              "label": "3"
            },
            {
              "value": "4",
              "label": "4"
            },
            {
              "value": "5",
              "label": "5"
            },
            {
              "value": "6",
              "label": "6"
            },
            {
              "value": "7",
              "label": "7"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ],
          "labels": {
            "low": "Not at all confident",
            "high": "Extremely confident"
          }
        },
        {
          "id": "B2_6",
          "code": "B2.6",
          "title": "What is the minimum additional evidence you would request before advancing this candidate?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "none",
              "label": "No additional evidence"
            },
            {
              "value": "specific_disclosure",
              "label": "A more specific AI-use disclosure"
            },
            {
              "value": "verification_log",
              "label": "A short source or verification log"
            },
            {
              "value": "oral_explanation",
              "label": "A brief oral explanation of the work"
            },
            {
              "value": "live_revision",
              "label": "A live revision under a changed assumption"
            },
            {
              "value": "supervised_task",
              "label": "A new work-sample task completed under supervision"
            },
            {
              "value": "never_advance",
              "label": "I would not advance the candidate regardless of further evidence"
            },
            {
              "value": "depends",
              "label": "It depends on the role or recruitment policy"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ]
        },
        {
          "id": "B2_7",
          "code": "B2.7",
          "title": "For this type of take-home task, would a 10-minute live explanation or revision normally justify the assessor time required?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "definitely_yes",
              "label": "Definitely yes"
            },
            {
              "value": "probably_yes",
              "label": "Probably yes"
            },
            {
              "value": "neither",
              "label": "Neither yes nor no"
            },
            {
              "value": "probably_no",
              "label": "Probably no"
            },
            {
              "value": "definitely_no",
              "label": "Definitely no"
            },
            {
              "value": "depends",
              "label": "It depends on the role"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ]
        },
        {
          "id": "B2_8",
          "code": "B2.8",
          "title": "What most influenced your judgement in this scenario?",
          "type": "textarea",
          "required": false,
          "maxLength": 300
        }
      ]
    },
    "module3": {
      "id": "module3",
      "kicker": "Section B · Randomized scenario",
      "title": "Employer instructions and candidate disclosure",
      "candidate": "Candidate Z",
      "questions": [
        {
          "id": "B3_1",
          "code": "B3.1",
          "title": "Based only on this information, would you advance Candidate Z to the next stage?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "yes",
              "label": "Yes"
            },
            {
              "value": "no",
              "label": "No"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge from this information"
            }
          ]
        },
        {
          "id": "B3_2",
          "code": "B3.2",
          "title": "What is the probability that you would advance Candidate Z to the next stage?",
          "type": "numeric_or_cannot",
          "required": true,
          "help": "Enter a number from 0 to 100, where 0 means definitely would not advance and 100 means definitely would advance."
        },
        {
          "id": "B3_3",
          "code": "B3.3",
          "title": "How competent does Candidate Z appear for the next recruitment stage?",
          "type": "scale7",
          "required": true,
          "options": [
            {
              "value": "1",
              "label": "1"
            },
            {
              "value": "2",
              "label": "2"
            },
            {
              "value": "3",
              "label": "3"
            },
            {
              "value": "4",
              "label": "4"
            },
            {
              "value": "5",
              "label": "5"
            },
            {
              "value": "6",
              "label": "6"
            },
            {
              "value": "7",
              "label": "7"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ],
          "labels": {
            "low": "Not at all competent",
            "high": "Extremely competent"
          }
        },
        {
          "id": "B3_4",
          "code": "B3.4",
          "title": "How professionally trustworthy does Candidate Z appear?",
          "type": "scale7",
          "required": true,
          "options": [
            {
              "value": "1",
              "label": "1"
            },
            {
              "value": "2",
              "label": "2"
            },
            {
              "value": "3",
              "label": "3"
            },
            {
              "value": "4",
              "label": "4"
            },
            {
              "value": "5",
              "label": "5"
            },
            {
              "value": "6",
              "label": "6"
            },
            {
              "value": "7",
              "label": "7"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ],
          "labels": {
            "low": "Not at all trustworthy",
            "high": "Extremely trustworthy"
          }
        },
        {
          "id": "B3_5",
          "code": "B3.5",
          "title": "How confident are you that Candidate Z could explain and defend the submitted exercise?",
          "type": "scale7",
          "required": true,
          "options": [
            {
              "value": "1",
              "label": "1"
            },
            {
              "value": "2",
              "label": "2"
            },
            {
              "value": "3",
              "label": "3"
            },
            {
              "value": "4",
              "label": "4"
            },
            {
              "value": "5",
              "label": "5"
            },
            {
              "value": "6",
              "label": "6"
            },
            {
              "value": "7",
              "label": "7"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ],
          "labels": {
            "low": "Not at all confident",
            "high": "Extremely confident"
          }
        },
        {
          "id": "B3_6",
          "code": "B3.6",
          "title": "In this scenario, should Candidate Z have been expected to disclose the AI use?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "yes",
              "label": "Yes, disclosure should be expected"
            },
            {
              "value": "no",
              "label": "No, disclosure should not be expected"
            },
            {
              "value": "only_if_required",
              "label": "Only if the employer explicitly requires it"
            },
            {
              "value": "depends",
              "label": "It depends on the task or sector"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ]
        },
        {
          "id": "B3_7",
          "code": "B3.7",
          "title": "What is the minimum additional evidence you would request before advancing this candidate?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "none",
              "label": "No additional evidence"
            },
            {
              "value": "specific_disclosure",
              "label": "A specific AI-use disclosure"
            },
            {
              "value": "contribution_explanation",
              "label": "A brief explanation of the candidate’s own contribution"
            },
            {
              "value": "verification_record",
              "label": "A short verification record"
            },
            {
              "value": "oral_explanation",
              "label": "A brief oral explanation of the work"
            },
            {
              "value": "live_revision",
              "label": "A live revision under a changed assumption"
            },
            {
              "value": "supervised_task",
              "label": "A new task completed under supervision"
            },
            {
              "value": "never_advance",
              "label": "I would not advance the candidate regardless of further evidence"
            },
            {
              "value": "depends",
              "label": "It depends on the role or recruitment policy"
            },
            {
              "value": "cannot_judge",
              "label": "Cannot judge"
            }
          ]
        },
        {
          "id": "B3_8",
          "code": "B3.8",
          "title": "What most influenced your judgement in this scenario?",
          "type": "textarea",
          "required": false,
          "maxLength": 300
        }
      ]
    }
  },
  "pages": [
    {
      "id": "consent",
      "kicker": "Participant information",
      "title": "AI in Graduate Hiring: Employer Views",
      "kind": "consent",
      "questions": [
        {
          "id": "P1",
          "code": "P1",
          "title": "Consent",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "consent",
              "label": "I confirm that I am aged 18 or over, have read the information above, and consent to participate."
            },
            {
              "value": "no_consent",
              "label": "I do not consent to participate."
            }
          ]
        }
      ]
    },
    {
      "id": "eligibility",
      "kicker": "Section A",
      "title": "Eligibility and hiring involvement",
      "questions": [
        {
          "id": "A1",
          "code": "A1",
          "title": "Are you based in the United Kingdom, or do you recruit for UK-based graduate, placement, internship, apprenticeship, or entry-level roles?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "yes",
              "label": "Yes"
            },
            {
              "value": "no",
              "label": "No"
            }
          ]
        },
        {
          "id": "A2",
          "code": "A2",
          "title": "Have you contributed to decisions about graduate, placement, internship, apprenticeship, or entry-level recruitment during the past 24 months?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "major_decision_maker",
              "label": "Yes, as a final or major decision-maker"
            },
            {
              "value": "contributor",
              "label": "Yes, as a shortlister, interviewer, assessor, line manager, or HR/recruitment contributor"
            },
            {
              "value": "no",
              "label": "No"
            }
          ],
          "showIf": {
            "id": "A1",
            "equals": "yes"
          }
        },
        {
          "id": "A3",
          "code": "A3",
          "title": "Which activities have you undertaken during the past 24 months?",
          "type": "checkbox",
          "required": true,
          "options": [
            {
              "value": "final_decisions",
              "label": "Made or approved final hiring decisions"
            },
            {
              "value": "screened",
              "label": "Screened or shortlisted applications"
            },
            {
              "value": "interviews",
              "label": "Conducted interviews"
            },
            {
              "value": "work_samples",
              "label": "Assessed work samples, technical tasks, or case exercises"
            },
            {
              "value": "hr_recruitment",
              "label": "Worked in HR, recruitment, or talent acquisition"
            },
            {
              "value": "managed_graduates",
              "label": "Managed graduates or entry-level employees"
            },
            {
              "value": "designed_policy",
              "label": "Designed recruitment policy or assessment processes"
            },
            {
              "value": "university_partner",
              "label": "Worked with a university as an employer, careers, or placement partner"
            },
            {
              "value": "other",
              "label": "Other"
            }
          ],
          "randomizeOptions": true,
          "otherTextId": "A3_other",
          "showIf": {
            "all": [
              {
                "id": "A1",
                "equals": "yes"
              },
              {
                "id": "A2",
                "oneOf": [
                  "major_decision_maker",
                  "contributor"
                ]
              }
            ]
          }
        },
        {
          "id": "A3_other",
          "code": "A3 other",
          "title": "Please specify the other activity.",
          "type": "text",
          "required": false,
          "maxLength": 200,
          "showIf": {
            "id": "A3",
            "contains": "other"
          }
        },
        {
          "id": "A4",
          "code": "A4",
          "title": "Approximately how many graduate, placement, internship, apprenticeship, or entry-level candidates have you personally assessed during the past 12 months?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "0",
              "label": "0"
            },
            {
              "value": "1_5",
              "label": "1–5"
            },
            {
              "value": "6_20",
              "label": "6–20"
            },
            {
              "value": "21_50",
              "label": "21–50"
            },
            {
              "value": "51_100",
              "label": "51–100"
            },
            {
              "value": "over_100",
              "label": "More than 100"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            }
          ],
          "showIf": {
            "all": [
              {
                "id": "A1",
                "equals": "yes"
              },
              {
                "id": "A2",
                "oneOf": [
                  "major_decision_maker",
                  "contributor"
                ]
              }
            ]
          }
        }
      ]
    },
    {
      "id": "B4",
      "kicker": "Section B",
      "title": "Overall scenario reflection",
      "questions": [
        {
          "id": "B4",
          "code": "B4",
          "title": "Across the three scenarios, which factor mattered most to your decisions?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "human_authorship",
              "label": "The candidate’s actual level of human authorship"
            },
            {
              "value": "disclosure_specificity",
              "label": "The specificity of the AI-use disclosure"
            },
            {
              "value": "verification",
              "label": "Evidence that outputs were checked or corrected"
            },
            {
              "value": "defence",
              "label": "The candidate’s ability to explain or revise the work"
            },
            {
              "value": "permission",
              "label": "Whether employer instructions permitted AI"
            },
            {
              "value": "final_quality",
              "label": "The quality of the final submission"
            },
            {
              "value": "time_cost",
              "label": "The time or cost of obtaining further evidence"
            },
            {
              "value": "no_material_effect",
              "label": "AI use did not materially affect my decisions"
            },
            {
              "value": "other",
              "label": "Other"
            }
          ],
          "randomizeOptions": true,
          "otherTextId": "B4_other"
        },
        {
          "id": "B4_other",
          "code": "B4 other",
          "title": "Please specify the other factor.",
          "type": "text",
          "required": false,
          "maxLength": 200,
          "showIf": {
            "id": "B4",
            "equals": "other"
          }
        }
      ]
    },
    {
      "id": "norms_applications",
      "kicker": "Section C",
      "title": "Applications and preparation",
      "intro": "Please classify each practice using your professional judgement. Treat each practice independently.",
      "randomizeQuestions": true,
      "keepLastFixed": false,
      "questions": [
        {
          "id": "C1",
          "code": "C1",
          "title": "Using AI for grammar, spelling, and clarity checking, followed by human review of the final text.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C2",
          "code": "C2",
          "title": "Using AI to research an organisation, sector, or role, while checking important claims against current sources.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C3",
          "code": "C3",
          "title": "Using AI to identify skills named in a job description and map them to the candidate’s genuine experience.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C4",
          "code": "C4",
          "title": "Using AI to generate a first draft of a cover letter, followed by substantial rewriting using genuine personal examples.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C5",
          "code": "C5",
          "title": "Using AI to generate most of the final cover letter, followed only by minor editing.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C6",
          "code": "C6",
          "title": "Using AI to align CV wording with a job description when every resulting claim is accurate and can be substantiated.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C7",
          "code": "C7",
          "title": "Using AI to insert skills, achievements, or keywords that the candidate could not substantiate if questioned.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C8",
          "code": "C8",
          "title": "Using AI to organise genuine motivation, values, or lived-experience examples supplied by the candidate.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C9",
          "code": "C9",
          "title": "Using AI to invent or embellish personal motivation, values, achievements, or lived experience.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        }
      ]
    },
    {
      "id": "norms_assessment",
      "kicker": "Section C",
      "title": "Interviews and assessment tasks",
      "intro": "Please classify each practice using your professional judgement. Treat each practice independently.",
      "randomizeQuestions": true,
      "keepLastFixed": false,
      "questions": [
        {
          "id": "C10",
          "code": "C10",
          "title": "Using AI to practise interview questions and improve answers before the interview.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C11",
          "code": "C11",
          "title": "Using undisclosed real-time AI prompts or assistance during a live or recorded video interview.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C12",
          "code": "C12",
          "title": "Using AI in a take-home assessment where the employer expressly permits it, with a specific disclosure of the candidate’s own contribution.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C13",
          "code": "C13",
          "title": "Using AI in a take-home assessment where the instructions are silent, with a specific disclosure of the candidate’s own contribution.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C14",
          "code": "C14",
          "title": "Using AI in a take-home assessment where the instructions are silent, without disclosure.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C15",
          "code": "C15",
          "title": "Submitting AI-generated analysis, code, calculations, or figures without testing or verifying whether they are correct.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C16",
          "code": "C16",
          "title": "Including AI-generated citations or references without checking that the sources exist and support the claims made.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        }
      ]
    },
    {
      "id": "norms_workplace",
      "kicker": "Section C",
      "title": "Workplace use and data protection",
      "intro": "Please classify each practice using your professional judgement. Treat each practice independently.",
      "randomizeQuestions": true,
      "keepLastFixed": true,
      "questions": [
        {
          "id": "C17",
          "code": "C17",
          "title": "Uploading non-public employer, client, applicant, or personal information into an employer-unapproved public AI service.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C18",
          "code": "C18",
          "title": "Using an employer-approved AI tool to draft a routine workplace email, followed by human checking and editing before sending.",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "acceptable_without_disclosure",
              "label": "Acceptable without disclosure"
            },
            {
              "value": "acceptable_if_disclosed",
              "label": "Acceptable only if disclosed"
            },
            {
              "value": "acceptable_if_permitted",
              "label": "Acceptable only if expressly permitted by the employer"
            },
            {
              "value": "acceptable_if_both",
              "label": "Acceptable only if both disclosed and expressly permitted"
            },
            {
              "value": "unacceptable",
              "label": "Unacceptable even if disclosed or expressly permitted"
            },
            {
              "value": "depends",
              "label": "Depends on the task, role, or policy"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable to the roles I recruit for"
            }
          ]
        },
        {
          "id": "C19",
          "code": "C19",
          "title": "Was any practice unclear or difficult to classify?",
          "type": "textarea",
          "required": false,
          "maxLength": 400
        }
      ]
    },
    {
      "id": "professional",
      "kicker": "Section D",
      "title": "Professional judgement and evidence standards",
      "questions": [
        {
          "id": "D1",
          "code": "D1",
          "title": "Which capabilities matter most when a graduate uses AI in an application, assessment task, interview preparation, or early-career work?",
          "type": "checkbox",
          "required": true,
          "options": [
            {
              "value": "explain_reasoning",
              "label": "Explains the reasoning behind AI-assisted work"
            },
            {
              "value": "checks_sources",
              "label": "Checks outputs against reliable sources, data, or tests"
            },
            {
              "value": "detects_errors",
              "label": "Detects errors, bias, unsupported claims, or fabricated information"
            },
            {
              "value": "adapts_outputs",
              "label": "Adapts outputs to the organisation, client, sector, or audience"
            },
            {
              "value": "states_contribution",
              "label": "States clearly what AI assisted and what the candidate contributed"
            },
            {
              "value": "protects_data",
              "label": "Protects confidential, personal, client, and employer information"
            },
            {
              "value": "genuine_identity",
              "label": "Shows genuine personal motivation and professional identity"
            },
            {
              "value": "knows_escalation",
              "label": "Knows when to escalate AI-assisted work to a manager, tutor, recruiter, or supervisor"
            },
            {
              "value": "can_revise",
              "label": "Can revise the work when assumptions or requirements change"
            },
            {
              "value": "efficient_judgement",
              "label": "Uses AI efficiently without allowing it to replace professional judgement"
            }
          ],
          "maxSelections": 3,
          "randomizeOptions": true
        },
        {
          "id": "D2",
          "code": "D2",
          "title": "What is the minimum evidence you would usually require when a graduate applicant submits materially AI-assisted work?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "none",
              "label": "No evidence needed"
            },
            {
              "value": "simple_statement",
              "label": "A simple statement that AI was used"
            },
            {
              "value": "specific_disclosure",
              "label": "A specific disclosure naming the task and the candidate’s contribution"
            },
            {
              "value": "verification_log",
              "label": "A concise source or verification log"
            },
            {
              "value": "oral_explanation",
              "label": "A brief oral explanation of the work"
            },
            {
              "value": "live_defence",
              "label": "A live revision or defence under a changed assumption"
            },
            {
              "value": "supervised_task",
              "label": "A new task completed under supervision"
            },
            {
              "value": "no_ai",
              "label": "AI should not be used in recruitment tasks"
            },
            {
              "value": "depends",
              "label": "It depends on the task or role"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            }
          ]
        },
        {
          "id": "D3",
          "code": "D3",
          "title": "If a university could teach only one principle about AI use in graduate employability, which should it prioritise?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "prepare_not_impersonate",
              "label": "Use AI to prepare, not to impersonate"
            },
            {
              "value": "retain_ownership",
              "label": "Retain human ownership of examples, claims, and final decisions"
            },
            {
              "value": "disclose",
              "label": "Disclose material AI assistance clearly"
            },
            {
              "value": "check",
              "label": "Check outputs before relying on them"
            },
            {
              "value": "defend",
              "label": "Be able to explain and defend every submitted claim"
            },
            {
              "value": "protect_data",
              "label": "Protect confidential and personal information"
            },
            {
              "value": "follow_instructions",
              "label": "Follow employer instructions exactly"
            },
            {
              "value": "approved_tools",
              "label": "Use only tools approved for the task and data involved"
            }
          ],
          "randomizeOptions": true
        },
        {
          "id": "D4",
          "code": "D4",
          "title": "How useful would the following five-part student standard be to your organisation?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "extremely",
              "label": "Extremely useful"
            },
            {
              "value": "very",
              "label": "Very useful"
            },
            {
              "value": "moderately",
              "label": "Moderately useful"
            },
            {
              "value": "slightly",
              "label": "Slightly useful"
            },
            {
              "value": "not_useful",
              "label": "Not useful"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            }
          ],
          "help": "Use – Own – Check – Disclose – Defend: use AI for a defined purpose; retain ownership of the work; check outputs; disclose material assistance when required; and be able to defend the result."
        },
        {
          "id": "D5",
          "code": "D5",
          "title": "What is the longest verification record you would normally consider proportionate for a short graduate take-home task?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "none",
              "label": "No record"
            },
            {
              "value": "half_page",
              "label": "Up to half a page"
            },
            {
              "value": "one_page",
              "label": "About one page"
            },
            {
              "value": "two_pages",
              "label": "Two pages"
            },
            {
              "value": "over_two",
              "label": "More than two pages"
            },
            {
              "value": "depends",
              "label": "It depends on the task"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            }
          ]
        }
      ]
    },
    {
      "id": "policy",
      "kicker": "Section E",
      "title": "Employer AI policy and recruitment practice",
      "questions": [
        {
          "id": "E1",
          "code": "E1",
          "title": "How mature is your organisation’s current guidance on candidate use of AI in recruitment?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "clear_written",
              "label": "Clear written policy used consistently"
            },
            {
              "value": "some_written",
              "label": "Written guidance used in some recruitment processes"
            },
            {
              "value": "informal",
              "label": "Informal guidance only"
            },
            {
              "value": "developing",
              "label": "Guidance currently being developed"
            },
            {
              "value": "none",
              "label": "No guidance"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            }
          ]
        },
        {
          "id": "E2",
          "code": "E2",
          "title": "Does your organisation use a tool that scores, ranks, recommends, filters, or rejects candidates?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "regularly",
              "label": "Yes, regularly"
            },
            {
              "value": "sometimes",
              "label": "Yes, in some recruitment processes"
            },
            {
              "value": "exploring",
              "label": "Currently piloting or exploring"
            },
            {
              "value": "no",
              "label": "No"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            }
          ]
        },
        {
          "id": "E3",
          "code": "E3",
          "title": "Does your organisation use automation only for administrative recruitment activities, such as interview scheduling, routine communication, or application-status updates?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "regularly",
              "label": "Yes, regularly"
            },
            {
              "value": "sometimes",
              "label": "Yes, in some recruitment processes"
            },
            {
              "value": "exploring",
              "label": "Currently piloting or exploring"
            },
            {
              "value": "no",
              "label": "No"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            }
          ]
        },
        {
          "id": "E4",
          "code": "E4",
          "title": "Can an automated score or recommendation materially disadvantage a candidate without meaningful human review?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "never",
              "label": "Never"
            },
            {
              "value": "occasionally",
              "label": "Occasionally"
            },
            {
              "value": "frequently",
              "label": "Frequently"
            },
            {
              "value": "always",
              "label": "Always"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable; we do not use evaluative automation"
            }
          ]
        },
        {
          "id": "E5",
          "code": "E5",
          "title": "Are candidates clearly informed when automated tools are used to assess, score, rank, or make recommendations about them?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "consistently",
              "label": "Yes, consistently"
            },
            {
              "value": "sometimes",
              "label": "Yes, in some recruitment processes"
            },
            {
              "value": "no",
              "label": "No"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable; we do not use evaluative automation"
            }
          ]
        },
        {
          "id": "E6",
          "code": "E6",
          "title": "Can candidates request human reconsideration of a decision materially influenced by an automated tool?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "consistently",
              "label": "Yes, consistently"
            },
            {
              "value": "sometimes",
              "label": "Yes, in some recruitment processes"
            },
            {
              "value": "no",
              "label": "No"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable; we do not use evaluative automation"
            }
          ]
        },
        {
          "id": "E7",
          "code": "E7",
          "title": "Does your organisation test or monitor recruitment technologies for bias, differential outcomes, or accessibility problems?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "regularly",
              "label": "Yes, regularly"
            },
            {
              "value": "occasionally",
              "label": "Yes, occasionally"
            },
            {
              "value": "no",
              "label": "No"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "not_applicable",
              "label": "Not applicable"
            }
          ]
        },
        {
          "id": "E8",
          "code": "E8",
          "title": "Which employer actions would most improve fairness and clarity in AI-enabled graduate recruitment?",
          "type": "checkbox",
          "required": true,
          "options": [
            {
              "value": "clear_instructions",
              "label": "Clear instructions about whether and how candidates may use AI"
            },
            {
              "value": "declaration_field",
              "label": "A standard AI-use declaration field"
            },
            {
              "value": "oral_explanation",
              "label": "More oral explanation of submitted work"
            },
            {
              "value": "live_exercises",
              "label": "More live case exercises or revisions"
            },
            {
              "value": "work_samples",
              "label": "More work-sample assessments"
            },
            {
              "value": "less_cover_letters",
              "label": "Less reliance on generic cover letters"
            },
            {
              "value": "human_review",
              "label": "Meaningful human review of automated screening results"
            },
            {
              "value": "reconsideration",
              "label": "A route for candidates to request human reconsideration"
            },
            {
              "value": "bias_testing",
              "label": "Bias and accessibility testing of recruitment technologies"
            },
            {
              "value": "recruiter_training",
              "label": "Training for recruiters and assessors on responsible AI"
            },
            {
              "value": "clear_notice",
              "label": "Clear notice when evaluative AI is used"
            }
          ],
          "maxSelections": 3,
          "randomizeOptions": true
        }
      ]
    },
    {
      "id": "characteristics",
      "kicker": "Section F",
      "title": "Organisation and respondent characteristics",
      "intro": "These questions help us understand whether expectations differ across types of employer. Results will be reported only in aggregate.",
      "questions": [
        {
          "id": "F1",
          "code": "F1",
          "title": "Which best describes your organisation?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "private",
              "label": "Private-sector organisation"
            },
            {
              "value": "public",
              "label": "Public-sector organisation"
            },
            {
              "value": "charity",
              "label": "Charity, voluntary organisation, or social enterprise"
            },
            {
              "value": "education",
              "label": "University or other education provider"
            },
            {
              "value": "agency",
              "label": "Recruitment agency or staffing organisation"
            },
            {
              "value": "professional_body",
              "label": "Professional or membership body"
            },
            {
              "value": "other",
              "label": "Other"
            },
            {
              "value": "prefer_not",
              "label": "Prefer not to say"
            }
          ],
          "otherTextId": "F1_other"
        },
        {
          "id": "F1_other",
          "code": "F1 other",
          "title": "Please specify the organisation type.",
          "type": "text",
          "required": false,
          "maxLength": 200,
          "showIf": {
            "id": "F1",
            "equals": "other"
          }
        },
        {
          "id": "F2",
          "code": "F2",
          "title": "What is your organisation’s main sector?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "finance",
              "label": "Accounting, banking, finance, insurance, or professional services"
            },
            {
              "value": "business_services",
              "label": "Business services, consulting, law, or recruitment"
            },
            {
              "value": "technology",
              "label": "Technology, software, data, or telecommunications"
            },
            {
              "value": "engineering",
              "label": "Engineering, manufacturing, energy, utilities, or construction"
            },
            {
              "value": "health",
              "label": "Health, pharmaceuticals, life sciences, or social care"
            },
            {
              "value": "education",
              "label": "Education or research"
            },
            {
              "value": "government",
              "label": "Central or local government and public administration"
            },
            {
              "value": "consumer",
              "label": "Retail, hospitality, leisure, or consumer services"
            },
            {
              "value": "transport",
              "label": "Transport, logistics, or supply chain"
            },
            {
              "value": "creative",
              "label": "Creative industries, media, marketing, or communications"
            },
            {
              "value": "charity",
              "label": "Charity, development, or social impact"
            },
            {
              "value": "other",
              "label": "Other"
            },
            {
              "value": "prefer_not",
              "label": "Prefer not to say"
            }
          ],
          "otherTextId": "F2_other"
        },
        {
          "id": "F2_other",
          "code": "F2 other",
          "title": "Please specify the main sector.",
          "type": "text",
          "required": false,
          "maxLength": 200,
          "showIf": {
            "id": "F2",
            "equals": "other"
          }
        },
        {
          "id": "F3",
          "code": "F3",
          "title": "Approximately how many people does your organisation employ in the United Kingdom?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "1_9",
              "label": "1–9"
            },
            {
              "value": "10_49",
              "label": "10–49"
            },
            {
              "value": "50_249",
              "label": "50–249"
            },
            {
              "value": "250_999",
              "label": "250–999"
            },
            {
              "value": "1000_4999",
              "label": "1,000–4,999"
            },
            {
              "value": "5000_plus",
              "label": "5,000 or more"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "prefer_not",
              "label": "Prefer not to say"
            }
          ]
        },
        {
          "id": "F4",
          "code": "F4",
          "title": "Approximately how many UK graduate, placement, internship, apprenticeship, or entry-level hires did your organisation make during the past 12 months?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "0",
              "label": "0"
            },
            {
              "value": "1_5",
              "label": "1–5"
            },
            {
              "value": "6_20",
              "label": "6–20"
            },
            {
              "value": "21_50",
              "label": "21–50"
            },
            {
              "value": "51_200",
              "label": "51–200"
            },
            {
              "value": "over_200",
              "label": "More than 200"
            },
            {
              "value": "not_sure",
              "label": "Not sure"
            },
            {
              "value": "prefer_not",
              "label": "Prefer not to say"
            }
          ]
        },
        {
          "id": "F5",
          "code": "F5",
          "title": "Which occupational families do you recruit for at graduate or entry level?",
          "type": "checkbox",
          "required": true,
          "options": [
            {
              "value": "finance",
              "label": "Finance, accounting, audit, or risk"
            },
            {
              "value": "data_ai",
              "label": "Data, analytics, artificial intelligence, or research"
            },
            {
              "value": "software_it",
              "label": "Software, information technology, or cybersecurity"
            },
            {
              "value": "engineering",
              "label": "Engineering, manufacturing, or technical operations"
            },
            {
              "value": "consulting",
              "label": "Consulting, strategy, project management, or business analysis"
            },
            {
              "value": "marketing_sales",
              "label": "Marketing, communications, sales, or customer success"
            },
            {
              "value": "hr",
              "label": "Human resources, recruitment, or organisational development"
            },
            {
              "value": "law_policy",
              "label": "Law, compliance, policy, or public administration"
            },
            {
              "value": "health",
              "label": "Health, life sciences, or social care"
            },
            {
              "value": "education",
              "label": "Education or training"
            },
            {
              "value": "operations",
              "label": "Operations, logistics, procurement, or supply chain"
            },
            {
              "value": "creative",
              "label": "Creative, design, media, or content roles"
            },
            {
              "value": "other",
              "label": "Other"
            }
          ],
          "randomizeOptions": true,
          "otherTextId": "F5_other"
        },
        {
          "id": "F5_other",
          "code": "F5 other",
          "title": "Please specify the occupational family.",
          "type": "text",
          "required": false,
          "maxLength": 200,
          "showIf": {
            "id": "F5",
            "contains": "other"
          }
        },
        {
          "id": "F6",
          "code": "F6",
          "title": "Where do you recruit graduate or entry-level candidates?",
          "type": "checkbox",
          "required": true,
          "options": [
            {
              "value": "london",
              "label": "London"
            },
            {
              "value": "south_east",
              "label": "South East England"
            },
            {
              "value": "east",
              "label": "East of England"
            },
            {
              "value": "south_west",
              "label": "South West England"
            },
            {
              "value": "west_midlands",
              "label": "West Midlands"
            },
            {
              "value": "east_midlands",
              "label": "East Midlands"
            },
            {
              "value": "north_west",
              "label": "North West England"
            },
            {
              "value": "north_east",
              "label": "North East England"
            },
            {
              "value": "yorkshire",
              "label": "Yorkshire and the Humber"
            },
            {
              "value": "scotland",
              "label": "Scotland"
            },
            {
              "value": "wales",
              "label": "Wales"
            },
            {
              "value": "northern_ireland",
              "label": "Northern Ireland"
            },
            {
              "value": "uk_wide",
              "label": "UK-wide"
            },
            {
              "value": "international",
              "label": "Internationally for UK-based roles"
            }
          ]
        },
        {
          "id": "F7",
          "code": "F7",
          "title": "Which statement best describes your usual level of authority?",
          "type": "radio",
          "required": true,
          "options": [
            {
              "value": "final",
              "label": "I make or approve final hiring decisions"
            },
            {
              "value": "recommend",
              "label": "I make recommendations that usually influence the final decision"
            },
            {
              "value": "assess",
              "label": "I assess candidates but do not make the final decision"
            },
            {
              "value": "design_administer",
              "label": "I design or administer recruitment processes"
            },
            {
              "value": "manage_only",
              "label": "I manage graduate hires but do not usually recruit them"
            },
            {
              "value": "other",
              "label": "Other"
            }
          ],
          "otherTextId": "F7_other"
        },
        {
          "id": "F7_other",
          "code": "F7 other",
          "title": "Please specify your level of authority.",
          "type": "text",
          "required": false,
          "maxLength": 200,
          "showIf": {
            "id": "F7",
            "equals": "other"
          }
        },
        {
          "id": "F8",
          "code": "F8",
          "title": "Would you be willing to provide your organisation’s name solely so the research team can identify multiple responses from the same organisation?",
          "type": "radio",
          "required": false,
          "options": [
            {
              "value": "yes",
              "label": "Yes"
            },
            {
              "value": "no",
              "label": "No"
            }
          ]
        },
        {
          "id": "F8_org_name",
          "code": "F8 organisation name",
          "title": "Organisation name",
          "type": "text",
          "required": false,
          "help": "The organisation name is submitted to a separate identifier table and is not included in the main analytical row.",
          "maxLength": 250,
          "showIf": {
            "id": "F8",
            "equals": "yes"
          }
        }
      ]
    },
    {
      "id": "outputs",
      "kicker": "Section G",
      "title": "Toolkit outputs and final comments",
      "questions": [
        {
          "id": "G1",
          "code": "G1",
          "title": "Which Middlesex University outputs would be useful to your organisation?",
          "type": "checkbox",
          "required": true,
          "options": [
            {
              "value": "student_guidance",
              "label": "One-page student guidance on responsible AI use in applications"
            },
            {
              "value": "model_disclosure",
              "label": "Model AI-use disclosure for applications and take-home tasks"
            },
            {
              "value": "verification_log",
              "label": "Concise verification-log template"
            },
            {
              "value": "five_part_checklist",
              "label": "“Use – Own – Check – Disclose – Defend” checklist"
            },
            {
              "value": "traffic_light",
              "label": "Green/Amber/Red guide to common AI practices"
            },
            {
              "value": "employer_guidance",
              "label": "Employer-facing guidance on transparent AI-enabled recruitment"
            },
            {
              "value": "student_workshop",
              "label": "Short student workshop on AI use without loss of professional judgement"
            },
            {
              "value": "employer_panel",
              "label": "Employer panel or advisory discussion"
            },
            {
              "value": "none",
              "label": "None of these"
            }
          ],
          "randomizeOptions": true
        },
        {
          "id": "G2",
          "code": "G2",
          "title": "What is the most common AI-related mistake you see, or expect to see, in graduate applications or assessment tasks?",
          "type": "textarea",
          "required": false,
          "maxLength": 500
        },
        {
          "id": "G3",
          "code": "G3",
          "title": "What single piece of practical advice would you give students about using AI responsibly in applications, interviews, assessment tasks, or early-career work?",
          "type": "textarea",
          "required": false,
          "maxLength": 500
        },
        {
          "id": "G4",
          "code": "G4",
          "title": "Is there anything else the research team should understand about AI in graduate recruitment?",
          "type": "textarea",
          "required": false,
          "maxLength": 750
        }
      ]
    }
  ]
});
