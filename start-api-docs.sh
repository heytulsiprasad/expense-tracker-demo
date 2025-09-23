#!/bin/bash

# Start API Documentation Server
echo "Starting API Documentation Server..."

cd api-docs-server

# Check if node_modules exists, if not install dependencies
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Start the server
echo "Starting server on port 3002..."
npm start