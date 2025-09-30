# Secure Tendering System

A React + Vite simulation of a secure, multi-phase tendering workflow inspired by sealed-bid auctions used for infrastructure projects. Vendors commit bids with hashed secrets, reveal them for verification, and the system determines the winning bid while producing a transparent audit trail.

---

## 🧭 Project Overview

| Topic           | Details                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------- |
| **Purpose**     | Demonstrate cryptographic commitment, phased bid reveal, and auditing inside a guided UI.   |
| **Tech Stack**  | React 19, Vite 7, lucide-react icons, utility-first styling via the Tailwind CDN.           |
| **Key Modules** | `CryptoUtils`, `BidManager`, `WorkflowManager`, `AuditLogger`, plus reusable UI components. |
| **Phases**      | Submission → Reveal → Winner announcement → Reset.                                          |

---

## 📂 Repository Layout

```
Assignment3/
├─ index.html                # Vite entry HTML (loads Tailwind CDN + root element)
├─ src/
│  ├─ main.jsx               # React bootstrapper
│  ├─ components/            # UI components (Submission, Reveal, Winner, etc.)
│  └─ Logic/                 # Business logic utilities
├─ SecureTenderingSystem.jsx # Feature-complete container component
├─ package.json              # Scripts and dependencies
└─ README.md                 # You are here
```

---

## ✅ Prerequisites

1. **Node.js 18 or newer** (Vite targets modern runtimes).
2. **npm** (bundled with Node) or **pnpm/yarn** if you prefer.
3. Optional: a modern browser (Chrome/Edge/Firefox) for best ES module support.

Verify your versions:

```powershell
node -v
npm -v
```

---

## 🚀 Getting Started (Step-by-Step)

1. **Install dependencies**

   ```powershell
   npm install
   ```

2. **Run the development server**

   ```powershell
   npm run dev
   ```

   - Vite defaults to `http://localhost:5173`. If the port is busy, it auto-increments (5174, 5175, ...). Check the terminal output for the exact URL.

3. **Open the app**

   - Visit the printed URL in your browser.
   - You should see the “Secure Tendering System” dashboard with Submission, Reveal, Audit log, and Information panels.

4. **Build for production** (optional release artifact)

   ```powershell
   npm run build
   ```

   - Outputs optimized assets to `dist/`.

5. **Preview the production build** (optional smoke test)

   ```powershell
   npm run preview
   ```

6. **Lint the project** (enforce code style)
   ```powershell
   npm run lint
   ```

---

## 🧩 How the Workflow Operates

### 1. Submission Phase

- Vendors cycle in the order defined by `WorkflowManager.vendors`.
- Each vendor enters:
  - Bid amount
  - Secret salt (acts as the key for the hash)
- `BidManager.submitBid` hashes `amount + salt` using `CryptoUtils.hashBid` and stores the commitment.
- An audit entry is appended via `AuditLogger.logSubmission`.
- Once all vendors submit, the app transitions to the Reveal phase automatically.

### 2. Reveal Phase

- The current vendor inputs the original amount and salt.
- `BidManager.revealBid` verifies the hash via `CryptoUtils.verifyHash`.
  - ✅ On success: mark bid as revealed, log the amount, and move to the next vendor.
  - ❌ On mismatch: show an alert, add a failure audit entry, and allow retry.
- After all vendors are verified, `BidManager.determineWinner` picks the lowest confirmed bid.

### 3. Winner Phase

- Displays the winning vendor and amount using `WinnerPhase`.
- `AuditLogger.logWinner` finalizes the audit trail.
- A **Reset** button restores initial state, clearing bids and logs.

### 4. Audit Log

- Lives in `AuditLog` component.
- Receives structured entries (`{ timestamp, message }`).
- Auto-scrolls through the entire tender lifecycle for transparent traceability.

### 5. Info Section

- Shows security rationale, process summary, and production-hardening notes.

---

## ⚙️ Configuration Notes

- **Styling** uses Tailwind CSS via CDN (see `index.html`). If you prefer a local Tailwind build, replace the CDN script with a standard Tailwind setup (PostCSS + config file).
- **Component props**:
  - `SubmissionPhase` and `RevealPhase` rely on parent-managed state passed from `SecureTenderingSystem` to keep the UI synchronized.
  - `AuditLog` expects an array of entries; ensure any new log events follow the `{ timestamp, message }` schema.
- **Business logic** is isolated under `src/Logic/` so you can unit-test without the UI.

---

## 🧪 Suggested Testing Flow

1. Launch the dev server (`npm run dev`).
2. Enter bids + salts for all vendors in Submission phase.
3. Reveal each bid with matching data; observe success alerts and audit log entries.
4. (Optional) Try revealing with an incorrect salt to trigger a failure log.
5. Confirm the winner display matches the lowest verified bid.
6. Press **Reset** and confirm all state resets properly.

---

## 🛠️ Extensibility Ideas

- Replace the toy hash in `CryptoUtils` with a real cryptographic function (e.g., SHA-256 via Web Crypto).
- Persist audit logs or bids to a backend/database.
- Add role-based access or authentication around vendor screens.
- Send notifications on winner selection.
- Integrate automated tests using Vitest/Testing Library.

---

## ❓ Troubleshooting

| Symptom                 | Likely Cause                        | Fix                                                             |
| ----------------------- | ----------------------------------- | --------------------------------------------------------------- |
| Port already in use     | Another dev server running          | Stop the other server or let Vite auto-select the next port.    |
| “React is not defined”  | Missing `import React` in component | Ensure each JSX file imports React (already addressed in repo). |
| Audit log empty         | Logger returning strings            | Keep using the structured logger (`AuditLogger`) provided.      |
| Hash mismatch on reveal | Wrong amount or salt                | Re-enter the original pair used during submission.              |

---

## 📜 License

This project is intended for academic/demonstration purposes. Apply your institution’s or organization’s guidelines if you plan to reuse it.

---

## 🙌 Acknowledgements

- Inspired by secure procurement workflows and sealed-bid auctions.
- Built with ❤️ using React + Vite.
