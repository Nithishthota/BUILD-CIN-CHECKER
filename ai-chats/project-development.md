
# FileSure CIN Checker - Project Development

## Project Overview
FileSure CIN Checker is a web application developed using React and Vite.

## Project Purpose
The application checks the format of Company Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN).

## Features Implemented
1. CIN format validation.
2. LLPIN format validation.
3. State identification from CIN state codes.
4. Company category identification using CIN type codes.
5. Duplicate identifier detection.
6. Total entries summary.
7. Valid format count.
8. Invalid format count.
9. Duplicate entries count.
10. Clear input functionality.

## Duplicate Detection Testing
Test identifiers were entered more than once to verify duplicate detection.

Expected test summary:
- Total Entries: 8
- Valid Format: 8
- Invalid Format: 0
- Duplicate Entries: 8

## Technology Used
- React
- JavaScript
- CSS
- Vite
- GitHub
- Vercel

## Repository
https://github.com/Nithishthota/BUILD-CIN-CHECKER

## Deployment
https://build-cin-checker-beige.vercel.app/

## Important Limitation
The application performs format validation only. It does not verify company registration or active status against the official MCA database.
