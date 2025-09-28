# AGENTS.md: Instructions for AI Developers

This document provides essential guidelines for developing the Cost of Living Calculator (COLC) project. Adherence to these rules is critical to meet the project's core requirements.

## 1. Data Source Constraints: FREE ONLY

**This is the most important rule.**

- **ABSOLUTELY NO paid APIs or commercial data subscriptions.** Do not use, suggest, or implement any service that requires an API key for a paid tier.
- **Allowed data sources are:**
    1.  **Government Portals (Primary):** MoSPI (Ministry of Statistics and Programme Implementation) for CPI data, and data.gov.in for HPI and other relevant datasets. Prioritize direct CSV downloads.
    2.  **Official Public Web Pages:** For data like fuel prices from Oil Marketing Companies (OMCs). Scrape responsibly and cache aggressively.
    3.  **Free Public Datasets:** Kaggle datasets or other open-source data collections (e.g., for rent estimates). The data must be freely downloadable and have a license that permits this type of use.
    4.  **Free, public, anonymous APIs:** If a government or other organization provides a free API that does not require an account or key, it may be used.
- **Attribution is Mandatory:** All data sources must be clearly attributed in the UI and in the `README.md`.
- **Label Data Correctly:** Data derived directly from official city-level government sources should be marked "Official". Data estimated from state-level data, or bootstrapped from other sources (like Kaggle), **must** be labeled "Estimated".

## 2. Technical Stack

- **Frontend:** React (with Vite), Tailwind CSS, and a free charting library like Recharts or Chart.js.
- **Backend:** Node.js with Express or Fastify.
- **Database:** Use SQLite for the MVP to ensure maximum portability and no cost. A migration to PostgreSQL is acceptable if it stays within a free-tier hosting plan.
- **Dependencies:** Use only free and open-source libraries.

## 3. Development Workflow

1.  **Data Ingestion First:** Before building features, ensure the data ingestion scripts are functional. These scripts are the foundation of the application. They should be robust, handle errors gracefully (e.g., a source URL changing), and log their activities.
2.  **Backend API:** Build the API endpoints as specified in the project brief. Ensure the calculation logic is transparent and follows the prescribed methodology (CPI-based adjustments, fallbacks for missing data).
3.  **Frontend:** The UI should be clean, minimal, and focused on usability. The primary user flow is: select city -> see results.
4.  **Testing:** Write unit tests for the calculation engine. For data ingestion, write validation tests to ensure the parsed data is in the expected format.

## 4. Code Conventions

- **Directory Structure:** Keep the `frontend` and `backend` code in their respective directories. Inside the `backend`, consider organizing by feature (e.g., `data-ingestion`, `api`, `database`).
- **Style:** Follow standard JavaScript/Node.js or TypeScript style guides. Use a linter (like ESLint) if possible.
- **Commits:** Write clear, descriptive commit messages.

## 5. Fallback Mechanisms

If city-level data is unavailable, the application **must** gracefully fall back to using state-level data for estimations. The UI must clearly communicate this to the user. Do not present an estimate as an official figure.

By following these guidelines, we will build a valuable tool for users while strictly adhering to the project's foundational principles of using free and open data.