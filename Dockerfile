# Stage 1: Install dependencies and build the application
FROM node:16-slim AS builder
RUN apt-get update
RUN apt-get install -y openssl
RUN apt-get install -y telnet
# Set the working directory
WORKDIR /app

# Copy package files for dependency installation
COPY package.json package-lock.json* prisma ./

# Install dependencies
RUN npm ci
RUN npx prisma generate

# Copy the rest of the application code
COPY . .

# Use custom npm script for database migration and running the app
CMD ["npm", "run", "dev-env"]

# Expose the default Next.js port
EXPOSE 3000
