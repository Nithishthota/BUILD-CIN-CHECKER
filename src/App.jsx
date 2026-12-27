
import { useState } from "react";
import "./App.css";

const stateCodes = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Daman and Diu",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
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
  TG: "Telangana",
  UT: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal"
};

function checkIdentifier(value) {
  const id = value.trim().toUpperCase();

  // CIN format
  if (/^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(id)) {
    const stateCode = id.substring(6, 8);
    const companyCode = id.substring(12, 15);

    if (!stateCodes[stateCode]) {
      return {
        id,
        type: "CIN",
        valid: false,
        error: "Unrecognized state code: " + stateCode
      };
    }

    let category = "Company (type code: " + companyCode + ")";

    if (companyCode === "PLC") {
      category = "Public Limited Company";
    } else if (companyCode === "PTC") {
      category = "Private Limited Company";
    } else if (companyCode === "OPC") {
      category = "One Person Company";
    } else if (companyCode === "NPL") {
      category = "Section 8 Company";
    }

    return {
      id,
      type: "CIN",
      valid: true,
      state: stateCodes[stateCode],
      category,
      listing: id.startsWith("L")
        ? "Listed indicator"
        : "Unlisted indicator",
      error: ""
    };
  }

  // LLPIN format
  if (/^[A-Z]{3}-\d{4}$/.test(id)) {
    return {
      id,
      type: "LLPIN",
      valid: true,
      state: "Not encoded",
      category: "Limited Liability Partnership",
      listing: "Not applicable",
      error: ""
    };
  }

  return {
    id,
    type: "Unknown",
    valid: false,
    error:
      "Invalid format. Enter a 21-character CIN or LLPIN like AAA-1234."
  };
}

function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [checked, setChecked] = useState(false);

  function handleCheck() {
    const entries = input
      .split(/[\n,;]+/)
      .map((item) => item.trim().toUpperCase())
      .filter((item) => item !== "");

    if (entries.length === 0) {
      setResults([]);
      setChecked(false);
      return;
    }

    const counts = {};

    entries.forEach((entry) => {
      counts[entry] = (counts[entry] || 0) + 1;
    });

    const checkedResults = entries.map((entry, index) => {
      const result = checkIdentifier(entry);

      return {
        ...result,
        duplicate: counts[entry] > 1,
        rowId: entry + "-" + index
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

  const total = results.length;
  const validCount = results.filter((item) => item.valid).length;
  const invalidCount = total - validCount;
  const duplicateCount = results.filter(
    (item) => item.duplicate
  ).length;

  return (
    <div className="app">
      <header className="header">
        <div className="logo">FS</div>
        <div>
          <h1>FileSure CIN Checker</h1>
          <p>Company Identification Number Validation Tool</p>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <h2>Verify CIN & LLPIN Details</h2>
          <p>
            Enter one or multiple company identifiers to check
            their format, identify duplicates, and view
            code-based information.
          </p>
        </section>

        <section className="input-card">
          <label htmlFor="identifierInput">
            Enter CIN / LLPIN Numbers
          </label>

          <textarea
            id="identifierInput"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={
              "Enter identifiers, one per line:\nL17110MH1973PLC019786\nAAA-1234"
            }
            rows={7}
          />

          <div className="input-help">
            Enter multiple identifiers separated by new lines,
            commas, or semicolons.
          </div>

          <div className="actions">
            <button className="check-button" onClick={handleCheck}>
              Check Identifiers
            </button>

            <button className="clear-button" onClick={handleClear}>
              Clear
            </button>
          </div>
        </section>

        {checked && (
          <>
            <section className="summary">
              <div className="summary-card">
                <span>Total Entries</span>
                <strong>{total}</strong>
              </div>

              <div className="summary-card valid-summary">
                <span>Valid Format</span>
                <strong>{validCount}</strong>
              </div>

              <div className="summary-card invalid-summary">
                <span>Invalid Format</span>
                <strong>{invalidCount}</strong>
              </div>

              <div className="summary-card duplicate-summary">
                <span>Duplicate Entries</span>
                <strong>{duplicateCount}</strong>
              </div>
            </section>

            <section className="results-card">
              <h2>Validation Results</h2>

              {results.map((result) => (
                <div className="result-row" key={result.rowId}>
                  <div className="result-top">
                    <h3>{result.id}</h3>

                    <span
                      className={
                        result.valid
                          ? "status valid"
                          : "status invalid"
                      }
                    >
                      {result.valid ? "Valid Format" : "Invalid Format"}
                    </span>
                  </div>

                  {result.duplicate && (
                    <div className="duplicate-warning">
                      ⚠ Duplicate detected — This identifier appears
                      more than once.
                    </div>
                  )}

                  {result.valid ? (
                    <div className="details">
                      <p>
                        <strong>Identifier Type:</strong> {result.type}
                      </p>
                      <p>
                        <strong>Company Category:</strong>{" "}
                        {result.category}
                      </p>
                      <p>
                        <strong>State:</strong> {result.state}
                      </p>
                      <p>
                        <strong>Listing Indicator:</strong>{" "}
                        {result.listing}
                      </p>
                    </div>
                  ) : (
                    <p className="error-message">{result.error}</p>
                  )}
                </div>
              ))}
            </section>
          </>
        )}

        <section className="notice">
          <strong>Important:</strong> This tool checks identifier
          format and derives limited information from CIN/LLPIN
          characters. It does not connect to the MCA database or
          confirm actual company registration, active status, or
          listing status.
        </section>
      </main>

      <footer>
        <p>FileSure CIN Checker | Format Validation Tool</p>
      </footer>
    </div>
  );
}

export default App;
