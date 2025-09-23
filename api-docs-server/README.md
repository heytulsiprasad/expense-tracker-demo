# API Documentation Server

Standalone server for Expense Tracker API documentation using Swagger UI.

## Features

- 🚀 Standalone Express server running on port 3002
- 📚 Interactive Swagger UI for API exploration
- 🎨 Custom styled interface
- 🔐 Full API documentation with authentication details
- 📋 OpenAPI 3.0 specification

## Quick Start

1. Install dependencies:
   ```bash
   cd api-docs-server
   npm install
   ```

2. Run the server:
   ```bash
   npm start
   ```

3. Access the documentation:
   - Home: http://localhost:3002
   - API Docs: http://localhost:3002/api-docs
   - OpenAPI Spec: http://localhost:3002/openapi.json

## Environment Variables

The server will use the following environment variables if available:

- `PORT` - Server port (default: 3002)
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL

## Endpoints

- `/` - Welcome page with links
- `/api-docs` - Interactive Swagger UI documentation
- `/openapi.json` - Raw OpenAPI specification
- `/health` - Health check endpoint

## Customization

The documentation styling and configuration can be modified in `server.js`:
- Custom CSS for Swagger UI styling
- Swagger options for behavior
- HTML template for the welcome page

## Running in Production

For production deployment, consider using PM2 or similar process manager:

```bash
npm install -g pm2
pm2 start server.js --name api-docs
```

## Docker Support

You can also run this in a Docker container. Create a Dockerfile:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3002
CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t expense-tracker-api-docs .
docker run -p 3002:3002 expense-tracker-api-docs
```