# Dockerfile for the COLC Backend

# --- Base Image ---
# Use a lightweight and secure Node.js image
FROM node:18-alpine

# --- Environment Variables ---
# Set the environment to production
ENV NODE_ENV=production

# --- Working Directory ---
# Set the working directory inside the container
WORKDIR /app

# --- Install Dependencies ---
# Copy package.json and package-lock.json (if it exists)
# This step is separated to leverage Docker's build cache.
# Dependencies will only be re-installed if these files change.
COPY backend/package*.json ./

# Install dependencies using 'npm ci' for clean, reproducible builds
# 'npm ci' is generally preferred over 'npm install' in CI/CD environments.
RUN npm ci

# --- Copy Application Code ---
# Copy the rest of the backend source code
COPY backend/ .

# --- Expose Port ---
# Expose the port the application runs on
EXPOSE 3001

# --- Start Command ---
# Define the command to run the application
CMD ["node", "server.js"]