```jsx
import { useState } from "react";
import "./App.css";

const states = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal",
};

function checkIdentifier(value) {
  const id = value.trim().toUpperCase();

  if (!id) return null;

  // LLPIN validation
  if (id.includes("-") || /^[A-Z]{3}/.test(id)) {
    if (!/^[A-Z]{3}-\d{4}$/.test(id)) {
      return {
        id,
        valid: false,
        type: "LLP",
        error:
          "Invalid LLPIN format. Expected 3 letters, a hyphen and 4 digits (e.g. AAA-1234).",
      };
    }

    return {
      id,
      valid: true,
      type: "LLP",
      category: "Limited Liability Partnership",
      state: "Requires MCA record lookup",
      listing: "Not applicable",
      note:
        "Format is valid. LLP existence and state require official record verification.",
    };
  }

  // CIN validation
  if (id.length !== 21) {
    return {
      id,
      valid: false,
      type: "Company",
      error:
        "CIN must contain exactly 21 characters. Your entry has " +
        id.length +
        ".",
    };
  }

  if (!/^[LU]/.test(id)) {
    return {
      id,
      valid: false,
      type: "Company",
      error:
        "The first character must be L (listed) or U (unlisted).",
    };
  }

  if (!/^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(id)) {
    return {
      id,
      valid: false,
      type: "Company",
      error:
        "Incorrect CIN structure. Check the industry code, state code, year, company type and registration number.",
    };
  }

  const stateCode = id.substring(6, 8);
  const companyCode = id.substring(12, 15);

  if (!states[stateCode]) {
    return {
      id,
      valid: false,
      type: "Company",
      error: "Unrecognized state code: " + stateCode + ".",
    };
  }

  let category = "Company (type code: " + companyCode + ")";

  if (companyCode === "PLC") {
    category = "Public Limited Company";
  } else if (companyCode === "PTC") {
    category = "Private Limited Company";
  }

  return {
    id,
    valid: true,
    type: "Company",
    category,
    listing: id[0] === "L" ? "Listed" : "Unlisted",
    state: states[stateCode],
    note:
      "Format is valid. Actual company registration and current listing status require official record verification.",
  };
}

function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [checked, setChecked] = useState(false);

  // Duplicate detection and validation
  function handleCheck() {
    const entries = input
      .split(/\r?\n/)
      .map((item) => item.trim().toUpperCase())
      .filter(Boolean);

    if (entries.length === 0) {
      setResults([]);
      setChecked(true);
      return;
    }

    const counts = {};

    entries.forEach((entry) => {
      counts[entry] = (counts[entry] || 0) + 1;
    });

    const checkedResults = entries.map((entry) => {
      const result = checkIdentifier(entry);

      return {
        ...result,
        duplicate: counts[entry] > 1,
      };
    });

    setResults(checkedResults);
    setChecked(true);
  }

  function handleClear() {
    setInput("");
    setResults([]);
    setChecked(false);
  }

  const validCount = results.filter(
    (item) => item.valid
  ).length;

  const invalidCount = results.filter(
    (item) => !item.valid
  ).length;

  const duplicateCount = results.filter(
    (item) => item.duplicate
  ).length;

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">F</span>
          <span>FileSure</span>
        </div>

        <span className="nav-label">CIN Checker</span>
        <span className="nav-tag">Company verification</span>
      </header>

      <main className="container">
        <section className="hero">
          <div className="eyebrow">
            INDIA COMPANY IDENTIFICATION
          </div>

          <h1>
            Know your company.
            <br />
            Verify with confidence.
          </h1>

          <p>
            Check Corporate Identity Numbers (CIN) and LLP
            Identification Numbers (LLPIN) in one simple place.
          </p>
        </section>

        <section className="checker-card">
          <div className="card-heading">
            <div>
              <h2>Check your identifiers</h2>
              <p>Enter one CIN or LLPIN per line.</p>
            </div>

            <span className="secure-icon">✓ Secure check</span>
          </div>

          <label htmlFor="identifiers">
            CIN / LLPIN numbers
          </label>

          <textarea
            id="identifiers"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setChecked(false);
            }}
            placeholder={"L17110MH1973PLC019786\nAAA-1234"}
            rows={6}
          />

          <div className="input-help">
            <span>One identifier per line</span>

            <span>
              {input
                .split(/\r?\n/)
                .filter((line) => line.trim()).length}{" "}
              entries
            </span>
          </div>

          <div className="actions">
            <button
              className="check-button"
              onClick={handleCheck}
            >
              Check identifiers <span>→</span>
            </button>

            <button
              className="clear-button"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>

          <p className="privacy-note">
            Your entries are processed in this browser.
            This version checks identifier format, not live MCA
            registration records.
          </p>
        </section>

        {checked && (
          <section className="results-section">
            <div className="results-heading">
              <div>
                <h2>Verification results</h2>
                <p>Review the format of each identifier.</p>
              </div>
            </div>

            {results.length === 0 ? (
              <div className="empty-state">
                Please enter at least one CIN or LLPIN.
              </div>
            ) : (
              <>
                <div className="summary">
                  <div className="summary-box">
                    <strong>{results.length}</strong>
                    <span>Total</span>
                  </div>

                  <div className="summary-box valid-summary">
                    <strong>{validCount}</strong>
                    <span>Valid format</span>
                  </div>

                  <div className="summary-box invalid-summary">
                    <strong>{invalidCount}</strong>
                    <span>Invalid format</span>
                  </div>

                  <div className="summary-box">
                    <strong>{duplicateCount}</strong>
                    <span>Duplicate entries</span>
                  </div>
                </div>

                <div className="result-list">
                  {results.map((result, index) => (
                    <article
                      className="result-card"
                      key={result.id + "-" + index}
                    >
                      <div className="result-top">
                        <div>
                          <span className="result-number">
                            IDENTIFIER {index + 1}
                          </span>

                          <h3>{result.id}</h3>
                        </div>

                        <span
                          className={
                            result.valid
                              ? "status valid"
                              : "status invalid"
                          }
                        >
                          {result.valid
                            ? "✓ Valid format"
                            : "✕ Invalid"}
                        </span>
                      </div>

                      {result.duplicate && (
                        <p
                          style={{
                            color: "#b45309",
                            background: "#fff7ed",
                            padding: "10px",
                            borderRadius: "8px",
                            fontWeight: "bold",
                            marginTop: "12px",
                          }}
                        >
                          ⚠ Duplicate detected — This identifier
                          appears more than once.
                        </p>
                      )}

                      {result.valid ? (
                        <>
                          <div className="details-grid">
                            <div>
                              <span>Entity type</span>
                              <strong>{result.category}</strong>
                            </div>

                            <div>
                              <span>State</span>
                              <strong>{result.state}</strong>
                            </div>

                            <div>
                              <span>Listing indicator</span>
                              <strong>{result.listing}</strong>
                            </div>
                          </div>

                          <p className="result-note">
                            {result.note}
                          </p>
                        </>
                      ) : (
                        <p className="error-message">
                          {result.error}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </>
            )}
          </section>
        )}
      </main>

      <footer>
        <strong>FileSure</strong> · CIN Checker

        <p>
          Identifier format checking for Indian companies and LLPs.
        </p>
      </footer>
    </div>
  );
}

export default App;
```
