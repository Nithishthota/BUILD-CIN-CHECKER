# FileSure CIN Checker — Project Development Notes

> This is a project-development summary prepared from the information available in the current conversation. It is **not** an official ChatGPT data export or a complete verbatim chat transcript.

## Project overview

FileSure CIN Checker is a React and Vite web application that checks the format of Corporate Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN).

## Project repository and deployment

- GitHub repository: https://github.com/Nithishthota/BUILD-CIN-CHECKER
- Vercel deployment: https://build-cin-checker-beige.vercel.app/

## Features discussed and implemented

- CIN format checking using a 21-character pattern.
- LLPIN format checking using a pattern such as `AAA-1234`.
- State-code lookup from the CIN.
- Basic company-category inference from the CIN type code.
- Duplicate identifier detection.
- Summary counts for total, valid-format, invalid-format, and duplicate entries.
- Clear-input functionality.

## Duplicate detection test

The following sample values were used to test duplicate detection:

```text
L17110MH1973PLC019786
L17110MH1973PLC019786
AAA-1234
AAA-1234
U12345MH2020PTC123456
U12345MH2020PTC123456
L12345TS2021PLC123456
L12345TS2021PLC123456
```

Expected summary for the format-checker implementation:

- Total entries: 8
- Valid format: 8
- Invalid format: 0
- Duplicate entries: 8

The duplicate count includes every row whose identifier occurs more than once.

## Technologies

- React
- JavaScript
- CSS
- Vite
- GitHub
- Vercel

## Important limitations

The application performs format checks and derives limited information from identifier characters. It does not connect to the Ministry of Corporate Affairs (MCA) database and does not independently confirm company registration, current active status, or stock-exchange listing.

The sample identifiers are test inputs and should not be treated as proof of real company records.
