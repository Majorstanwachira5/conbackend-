#!/bin/bash

BASE_URL="http://localhost:4000"

echo "Testing Health Check..."
curl -s "$BASE_URL/health" | grep "ok" && echo "Health Check Passed" || echo "Health Check Failed"

echo "Testing Root..."
curl -s "$BASE_URL/" | grep "Welcome" && echo "Root Check Passed" || echo "Root Check Failed"

echo "Testing User Routes (List)..."
# Assuming there's a GET /api/user endpoint
curl -s "$BASE_URL/api/user" -H "Content-Type: application/json"
echo ""
