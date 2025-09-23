const express = require('express');
const swaggerUi = require('swagger-ui-express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3002;

// Enable CORS for all origins
app.use(cors());

// Load the OpenAPI specification
const swaggerDocument = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../public/api-docs.json'), 'utf8')
);

// Update the server URL with environment variable if available
if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
  swaggerDocument.servers[0].url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1`;
  swaggerDocument.servers[0].variables.SUPABASE_URL.default = process.env.NEXT_PUBLIC_SUPABASE_URL;
}

// Custom CSS for better styling
const customCss = `
  .swagger-ui .topbar { display: none; }
  .swagger-ui { font-family: system-ui, -apple-system, sans-serif; }
  .swagger-ui .info .title { font-size: 2.5rem; font-weight: 700; color: #1a202c; }
  .swagger-ui .info .description { font-size: 1.1rem; color: #4a5568; margin: 1rem 0; }
  .swagger-ui .scheme-container {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 1.5rem;
    border-radius: 0.75rem;
    margin: 2rem 0;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  }
  .swagger-ui .scheme-container label { color: white; }
  .swagger-ui .scheme-container select {
    background: white;
    color: #1a202c;
    border: none;
    padding: 0.5rem;
    border-radius: 0.375rem;
  }
  .swagger-ui .btn.authorize {
    background: #48bb78;
    color: white;
    border: none;
    border-radius: 0.375rem;
    padding: 0.75rem 1.5rem;
    font-weight: 600;
    transition: all 0.2s;
  }
  .swagger-ui .btn.authorize:hover {
    background: #38a169;
    transform: translateY(-1px);
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }
  .swagger-ui .opblock.opblock-post .opblock-summary { border-color: #48bb78; }
  .swagger-ui .opblock.opblock-post .opblock-summary-method { background: #48bb78; }
  .swagger-ui .opblock.opblock-get .opblock-summary { border-color: #4299e1; }
  .swagger-ui .opblock.opblock-get .opblock-summary-method { background: #4299e1; }
  .swagger-ui .opblock.opblock-patch .opblock-summary { border-color: #ed8936; }
  .swagger-ui .opblock.opblock-patch .opblock-summary-method { background: #ed8936; }
  .swagger-ui .opblock.opblock-delete .opblock-summary { border-color: #f56565; }
  .swagger-ui .opblock.opblock-delete .opblock-summary-method { background: #f56565; }
  .swagger-ui .opblock-tag {
    border-bottom: 2px solid #e2e8f0;
    margin: 2rem 0;
    padding-bottom: 1rem;
  }
  .swagger-ui .opblock-tag-section h3 {
    font-size: 1.75rem;
    color: #2d3748;
  }
  body {
    margin: 0;
    padding: 2rem;
    background: linear-gradient(to bottom right, #edf2f7, #ffffff);
    min-height: 100vh;
  }
  .swagger-ui-wrap {
    max-width: 1400px;
    margin: 0 auto;
    background: white;
    padding: 2rem;
    border-radius: 1rem;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  }
`;

// Custom HTML template
const customHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Expense Tracker API Documentation</title>
  <link rel="icon" type="image/x-icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📚</text></svg>">
  <style>
    ${customCss}
    .header-banner {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 3rem 2rem;
      border-radius: 1rem;
      margin-bottom: 2rem;
      text-align: center;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    }
    .header-banner h1 {
      margin: 0;
      font-size: 3rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
    }
    .header-banner p {
      margin: 0;
      font-size: 1.25rem;
      opacity: 0.95;
    }
    .badges {
      margin-top: 1.5rem;
      display: flex;
      gap: 1rem;
      justify-content: center;
    }
    .badge {
      background: rgba(255, 255, 255, 0.2);
      padding: 0.5rem 1rem;
      border-radius: 2rem;
      font-weight: 600;
      backdrop-filter: blur(10px);
    }
    .info-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin: 2rem 0;
    }
    .info-card {
      background: #f7fafc;
      padding: 1.5rem;
      border-radius: 0.5rem;
      border-left: 4px solid #4299e1;
    }
    .info-card h3 {
      margin: 0 0 0.5rem 0;
      color: #2d3748;
      font-size: 1.1rem;
    }
    .info-card p {
      margin: 0;
      color: #4a5568;
      font-size: 0.95rem;
    }
    .info-card code {
      background: #e2e8f0;
      padding: 0.125rem 0.25rem;
      border-radius: 0.25rem;
      font-family: monospace;
    }
  </style>
</head>
<body>
  <div class="swagger-ui-wrap">
    <div class="header-banner">
      <h1>📊 Expense Tracker API</h1>
      <p>Complete API documentation for the Expense Tracker application</p>
      <div class="badges">
        <span class="badge">v1.0.0</span>
        <span class="badge">REST API</span>
        <span class="badge">Powered by Supabase</span>
      </div>
    </div>

    <div class="info-cards">
      <div class="info-card">
        <h3>🔐 Authentication</h3>
        <p>Use your Supabase <code>anon</code> key in the <code>apikey</code> header</p>
      </div>
      <div class="info-card">
        <h3>🔗 Base URL</h3>
        <p><code>${swaggerDocument.servers[0].url || 'Configure in .env'}</code></p>
      </div>
      <div class="info-card">
        <h3>📝 Content Type</h3>
        <p>All requests use <code>application/json</code></p>
      </div>
    </div>

    <div id="swagger-ui"></div>
  </div>
</body>
</html>
`;

// Swagger UI options
const options = {
  customCss,
  customSiteTitle: "Expense Tracker API Documentation",
  customfavIcon: "📚",
  explorer: true,
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
    docExpansion: 'list',
    filter: true,
    showRequestHeaders: true,
    tryItOutEnabled: true,
  }
};

// Serve Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, options));

// Root route
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>API Documentation Server</title>
      <style>
        body {
          margin: 0;
          padding: 0;
          font-family: system-ui, -apple-system, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .container {
          background: white;
          padding: 3rem;
          border-radius: 1rem;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          text-align: center;
          max-width: 500px;
        }
        h1 {
          color: #2d3748;
          margin: 0 0 1rem 0;
          font-size: 2.5rem;
        }
        p {
          color: #4a5568;
          font-size: 1.1rem;
          margin: 0 0 2rem 0;
        }
        a {
          display: inline-block;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 1rem 2rem;
          border-radius: 0.5rem;
          text-decoration: none;
          font-weight: 600;
          font-size: 1.1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        a:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2);
        }
        .info {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid #e2e8f0;
        }
        .info-item {
          margin: 0.5rem 0;
          color: #718096;
        }
        code {
          background: #f7fafc;
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-family: monospace;
          color: #2d3748;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>📚 API Documentation</h1>
        <p>Welcome to the Expense Tracker API Documentation Server</p>
        <a href="/api-docs">View API Documentation</a>

        <div class="info">
          <div class="info-item">
            <strong>Server:</strong> <code>http://localhost:${PORT}</code>
          </div>
          <div class="info-item">
            <strong>Documentation:</strong> <code>http://localhost:${PORT}/api-docs</code>
          </div>
          <div class="info-item">
            <strong>OpenAPI Spec:</strong> <code>http://localhost:${PORT}/openapi.json</code>
          </div>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Serve the OpenAPI JSON spec
app.get('/openapi.json', (req, res) => {
  res.json(swaggerDocument);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🚀 API Documentation Server Started Successfully!        ║
║                                                            ║
║   📚 Documentation:  http://localhost:${PORT}/api-docs        ║
║   🏠 Home:          http://localhost:${PORT}                  ║
║   📋 OpenAPI Spec:  http://localhost:${PORT}/openapi.json     ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});