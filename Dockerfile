# Multi-stage build for production optimization
FROM node:18-alpine AS frontend-build

WORKDIR /app/frontend
COPY Zerelle/frontend/package*.json ./
RUN npm ci --only=production
COPY Zerelle/frontend/ ./
RUN npm run build

FROM python:3.11-slim AS backend

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copy and install Python dependencies
COPY Zerelle/backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY Zerelle/backend/ ./

# Copy built frontend
COPY --from=frontend-build /app/frontend/build ./static

# Create uploads directory
RUN mkdir -p uploads

# Expose port
EXPOSE 8000

# Run the application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]