# FileSure CIN Checker — Project Testing and YouTube Presentation

This document collects the project-testing guidance and the 5-minute YouTube presentation material from our conversation.

> **Important:** FileSure currently performs identifier **format validation only**. It does not connect to the MCA database and does not confirm that a company is registered, active, or listed. All sample identifiers below are demonstration values, not verified company records.

---

## 1. Test values for FileSure

Copy and paste these values into the checker, one per line.

### Valid-format CIN examples

```text
L17110MH1973PLC019786
U74999TG2020PTC123456
L12345KA2010PLC012345
```

### Invalid CIN examples

```text
ABC123
123456789
X12345MH2020PLC123456
L12345XX2020PLC012345
```

### LLPIN examples

```text
AAA-1234
AAB-5678
ABC-123
123-ABCD
```

### Duplicate test

```text
L17110MH1973PLC019786
L17110MH1973PLC019786
AAA-1234
AAA-1234
ABC123
```

Expected behavior:
- Correctly structured values should be marked as valid format.
- Incorrectly structured values should be marked as invalid format.
- Repeated values should be detected if duplicate detection is implemented and displayed.

---

## 2. State-code additions

The checker should recognize the jurisdiction codes that are valid for the CIN format it is designed to validate.

The conversation identified these additions:

```jsx
TG: "Telangana",
UP: "Uttar Pradesh",
UT: "Uttarakhand",
```

Add them inside the existing `states` object in the file that contains your state-code list.

**Important:** Do not assume that ordinary vehicle-registration abbreviations are automatically valid CIN jurisdiction codes. Verify the complete mapping against reliable MCA documentation before treating it as authoritative. In particular, do not keep conflicting or duplicate entries for the same code.

---

## 3. Interpreting the sample results

Example result:

```text
Total Entries: 3
Valid Format: 2
Invalid Format: 1
Duplicate Entries: 0

L17110MH1973PLC019786
Valid Format
Identifier Type: CIN
Company Category: Public Limited Company
State: Maharashtra
Listing Indicator: Listed indicator

U74999TG2020PTC123456
Invalid Format
Unrecognized state code: TG

L12345KA2010PLC012345
Valid Format
Identifier Type: CIN
Company Category: Public Limited Company
State: Karnataka
Listing Indicator: Listed indicator
```

If `TG` is missing from the configured state-code object, the Telangana sample may be rejected by the app. Add the appropriate verified mapping, save the file, and test again.

The app should reject:

```text
ABC123
```

because it does not match the expected 21-character CIN structure or the configured LLPIN pattern (`AAA-1234`).

---

# 4. Five-minute YouTube presentation script

## 0:00–0:40 — Introduction

"Hello everyone! My name is [Your Name].

Today, I am presenting my project called FileSure CIN Checker.

The purpose of this application is to simplify the format validation of company identification numbers. Instead of manually checking every character, users can enter multiple identifiers and get instant validation results."

## 0:40–1:30 — Explain CIN structure

"Before demonstrating the application, let's understand the structure of a CIN.

A CIN contains 21 characters, and each section represents different information."

Use this demonstration value:

```text
L17110MH1973PLC019786
```

Breakdown:

| Part | Meaning |
|---|---|
| `L` | Listed-company indicator character |
| `17110` | Industry/activity code |
| `MH` | State/jurisdiction code — Maharashtra |
| `1973` | Year component |
| `PLC` | Public limited company category |
| `019786` | Registration-number component |

"For example, MH represents Maharashtra, while PLC represents a public limited company. The first character is an indicator in the CIN structure; it should not be treated as proof of current stock-exchange listing status."

## 1:30–3:40 — Live demonstration with sample values

Type these into your actual website and explain the result for each.

### Test 1 — CIN format example

```text
L17110MH1973PLC019786
```

Say:

"This follows the expected CIN structure, so the application identifies it as a valid format."

### Test 2 — Another jurisdiction

```text
L12345KA2010PLC012345
```

Say:

"Here, KA is the configured code for Karnataka. The application checks the jurisdiction code and the remaining structure."

### Test 3 — Private limited company format

```text
U12345TN2021PTC654321
```

Say:

"This example starts with U and contains PTC, which represents a private limited company category. The application checks these structural elements."

### Test 4 — Unrecognized jurisdiction code

```text
L12345XX2020PLC012345
```

Say:

"Here, XX is not in my configured jurisdiction-code list. Therefore, the application identifies it as invalid."

### Test 5 — Incorrect input

```text
ABC123
```

Say:

"This value does not follow the expected CIN or LLPIN format, so the application rejects it."

### Test 6 — LLPIN format

```text
AAA-1234
```

Say:

"Now I am testing an LLPIN. The application checks the expected three-letter, hyphen and four-digit structure."

### Test 7 — Duplicate detection

```text
L17110MH1973PLC019786
L17110MH1973PLC019786
AAA-1234
AAA-1234
```

Say:

"The application also checks repeated entries and helps users identify duplicates."

**Recording note:** Only say a test passed or a duplicate was detected if your current app actually displays that result. These are format-test examples, not verified company registration numbers.

## 3:40–4:20 — Explain the summary dashboard

"After processing the entries, the application displays a summary containing total entries, valid formats, invalid formats and duplicate entries.

This gives users a quick overview without having to inspect every result individually."

## 4:20–5:00 — Technical explanation and conclusion

"Technically, I developed this project using React components and JavaScript. I used regular expressions to validate the identifier patterns and React state to manage user input and display results.

One important point is that this is a format-validation tool, not a live MCA verification system. It does not confirm actual company registration or active status.

Through this project, I gained practical experience in frontend development, validation logic and building user-friendly applications.

Thank you!"

---

## 5. Live demonstration cheat sheet

| Scenario | Sample value | Intended test |
|---|---|---|
| Maharashtra CIN | `L17110MH1973PLC019786` | CIN structure and MH mapping |
| Karnataka CIN | `L12345KA2010PLC012345` | CIN structure and KA mapping |
| Tamil Nadu CIN | `U12345TN2021PTC654321` | CIN structure and TN mapping |
| Unknown jurisdiction | `L12345XX2020PLC012345` | Unrecognized-code handling |
| Incorrect input | `ABC123` | Invalid-format handling |
| LLPIN | `AAA-1234` | LLPIN pattern |
| Repeated values | Enter the same CIN twice | Duplicate detection |

### Recording tips

- Record your screen using Windows Snipping Tool or Xbox Game Bar (`Win + G`).
- Speak slowly and clearly.
- Show your actual working website during the demonstration.
- Keep the video close to five minutes.
- Do not claim that the app verifies live MCA records.
- Upload the video to YouTube and share the link as requested by the company.

---

## 6. Project limitation statement

Use this wording in your presentation or project description:

"FileSure CIN Checker validates the format and selected structural components of CIN and LLPIN inputs. It does not connect to the MCA database and does not verify actual company registration, current activity, or stock-exchange listing status."
