# Cost of Living Calculator (COLC) - India

This project is a full-stack application designed to calculate and compare the cost of living across various cities and states in India. It is built with a strict adherence to using only free and open data sources, ensuring transparency and accessibility.

**NOTE:** This is a scaffolded project. The code has been generated but not executed. You will need to follow the setup instructions below to run it on your local machine.

## Project Goal

The primary goal is to deliver a user-friendly tool that provides accurate, up-to-date cost of living estimates without relying on paid APIs or commercial datasets. The application will feature:
- A landing page with an integrated cost of living calculator.
- Side-by-side city comparisons and data visualizations.
- Clear attribution of all data sources.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Recharts
- **Backend:** Node.js, Express
- **Database:** SQLite
- **Deployment:** A `Dockerfile` is included for easy containerization of the backend.

---

## Local Development Setup

To run this project on your local machine, you will need to have [Node.js](https://nodejs.org/) (version 18 or higher) and `npm` installed.

The project is split into two main parts: a `backend` server and a `frontend` client. You will need to run them in two separate terminal windows.

### 1. Backend Setup

The backend server handles the data, calculations, and API endpoints.

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Install the required dependencies
npm install

# 3. Start the development server
# The server will run on http://localhost:3001
# It will use nodemon to automatically restart on file changes.
npm run dev
```

The first time you start the server, it will automatically create a `colc.db` file, which is the SQLite database, and set up the necessary tables.

### 2. Frontend Setup

The frontend is a React application built with Vite that provides the user interface.

```bash
# 1. Open a new terminal and navigate to the frontend directory
cd frontend

# 2. Install the required dependencies
npm install

# 3. Start the development server
# The frontend will be available at http://localhost:5173 (or another port if 5173 is busy)
npm run dev
```

Once both the backend and frontend are running, you can open your browser to the frontend URL to use the application.

---

## Data Ingestion

The application's database is initially empty. To populate it with data, you must run the data ingestion scripts located in the `backend/data` directory.

### Important Prerequisites

1.  **Rent Data:** Before running the rent ingestion script, you must download the required dataset from Kaggle.
    -   **Dataset:** [Indian House Rent Dataset](https://www.kaggle.com/datasets/ebrahim2005/indian-house-rent-dataset-csv)
    -   **Action:** Download the `Indian_House_Rent_Dataset.csv` file and place it inside the `backend/data` directory.

2.  **CPI Data:** The CPI ingestion script is a placeholder that demonstrates how to parse data from a PDF. The real implementation will require building a robust PDF parser.

### Running the Scripts

Run these commands from the `backend` directory:

```bash
# From the 'backend' directory:

# 1. Run the rent data ingestion (after placing the CSV file)
npm run ingest:rent

# 2. Run the CPI data ingestion (this is a placeholder)
npm run ingest:cpi
```

---

## Legal & Attribution

This project provides clear attribution to all data sources. Where public pages are scraped, it is done with respect to their Terms of Service. All crowd-sourced data is explicitly marked. All data in the final application is intended to be from free and open sources like MoSPI, data.gov.in, and public Kaggle datasets.