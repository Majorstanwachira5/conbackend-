#!/bin/bash

# Complete API Test Script for DataProtect Co. Platform
# Tests all endpoints including authentication, resources, content, certifications, analytics, and search

BASE_URL="http://localhost:4000"
echo "Testing API at $BASE_URL"
echo "================================"

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test counter
TESTS_PASSED=0
TESTS_FAILED=0

test_endpoint() {
    local name=$1
    local method=$2
    local endpoint=$3
    local data=$4
    local auth=$5
    
    echo -e "\n${BLUE}Testing: $name${NC}"
    
    if [ -z "$auth" ]; then
        response=$(curl -s -X $method "$BASE_URL$endpoint" \
            -H "Content-Type: application/json" \
            -d "$data")
    else
        response=$(curl -s -X $method "$BASE_URL$endpoint" \
            -H "Content-Type: application/json" \
            -H "Authorization: Bearer $auth" \
            -d "$data")
    fi
    
    echo "Response: $response"
    
    if echo "$response" | grep -q "error"; then
        echo -e "${RED}❌ FAILED${NC}"
        ((TESTS_FAILED++))
        return 1
    else
        echo -e "${GREEN}✓ PASSED${NC}"
        ((TESTS_PASSED++))
        return 0
    fi
}

echo -e "\n${BLUE}=== 1. HEALTH CHECK ===${NC}"
curl -s "$BASE_URL/health" | jq '.'

echo -e "\n${BLUE}=== 2. USER AUTHENTICATION ===${NC}"

# User Signup
echo -e "\n${BLUE}2.1 User Signup${NC}"
USER_SIGNUP_RESPONSE=$(curl -s -X POST "$BASE_URL/api/user/signup" \
    -H "Content-Type: application/json" \
    -d '{
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com",
        "phoneNumber": "+1234567890",
        "role": "consultant",
        "password": "SecurePass123!"
    }')
echo "$USER_SIGNUP_RESPONSE" | jq '.'

# User Signin
echo -e "\n${BLUE}2.2 User Signin${NC}"
USER_SIGNIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/user/signin" \
    -H "Content-Type: application/json" \
    -d '{
        "email": "john.doe@example.com",
        "password": "SecurePass123!"
    }')
echo "$USER_SIGNIN_RESPONSE" | jq '.'
USER_TOKEN=$(echo "$USER_SIGNIN_RESPONSE" | jq -r '.token')
echo "User Token: $USER_TOKEN"

echo -e "\n${BLUE}=== 3. ADMIN AUTHENTICATION ===${NC}"

# Admin Register
echo -e "\n${BLUE}3.1 Admin Register${NC}"
ADMIN_REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/register" \
    -H "Content-Type: application/json" \
    -d '{
        "email": "admin@dataprotect.co",
        "password": "AdminPass123!",
        "name": "Super Admin"
    }')
echo "$ADMIN_REGISTER_RESPONSE" | jq '.'

# Admin Login
echo -e "\n${BLUE}3.2 Admin Login${NC}"
ADMIN_LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/login" \
    -H "Content-Type: application/json" \
    -d '{
        "email": "admin@dataprotect.co",
        "password": "AdminPass123!"
    }')
echo "$ADMIN_LOGIN_RESPONSE" | jq '.'
ADMIN_TOKEN=$(echo "$ADMIN_LOGIN_RESPONSE" | jq -r '.token')
echo "Admin Token: $ADMIN_TOKEN"

echo -e "\n${BLUE}=== 4. DASHBOARD ===${NC}"
curl -s -X GET "$BASE_URL/api/dashboard" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

echo -e "\n${BLUE}=== 5. RESOURCES ===${NC}"

# Create Resource
echo -e "\n${BLUE}5.1 Create Resource${NC}"
RESOURCE_CREATE_RESPONSE=$(curl -s -X POST "$BASE_URL/api/resources" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    -d '{
        "title": "GDPR Compliance Guide",
        "type": "document",
        "url": "https://example.com/gdpr-guide.pdf",
        "category": "compliance",
        "metadata": {"author": "John Doe", "pages": 50}
    }')
echo "$RESOURCE_CREATE_RESPONSE" | jq '.'
RESOURCE_ID=$(echo "$RESOURCE_CREATE_RESPONSE" | jq -r '._id')

# Get All Resources
echo -e "\n${BLUE}5.2 Get All Resources${NC}"
curl -s -X GET "$BASE_URL/api/resources" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

# Update Resource
echo -e "\n${BLUE}5.3 Update Resource${NC}"
curl -s -X PUT "$BASE_URL/api/resources/$RESOURCE_ID" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    -d '{
        "title": "GDPR Compliance Guide - Updated",
        "type": "document",
        "url": "https://example.com/gdpr-guide-v2.pdf",
        "category": "compliance",
        "metadata": {"author": "John Doe", "pages": 75, "version": 2}
    }' | jq '.'

# Search Resources
echo -e "\n${BLUE}5.4 Search Resources${NC}"
curl -s -X GET "$BASE_URL/api/resources/search?q=GDPR&category=compliance" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

echo -e "\n${BLUE}=== 6. CONTENT ===${NC}"

# Create Content
echo -e "\n${BLUE}6.1 Create Content${NC}"
CONTENT_CREATE_RESPONSE=$(curl -s -X POST "$BASE_URL/api/contents" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    -d '{
        "title": "Data Protection Best Practices",
        "slug": "data-protection-best-practices",
        "body": "This is a comprehensive guide on data protection best practices...",
        "status": "published"
    }')
echo "$CONTENT_CREATE_RESPONSE" | jq '.'
CONTENT_ID=$(echo "$CONTENT_CREATE_RESPONSE" | jq -r '._id')

# Get All Content
echo -e "\n${BLUE}6.2 Get All Content${NC}"
curl -s -X GET "$BASE_URL/api/contents" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

# Update Content
echo -e "\n${BLUE}6.3 Update Content${NC}"
curl -s -X PUT "$BASE_URL/api/contents/$CONTENT_ID" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    -d '{
        "title": "Data Protection Best Practices - Updated",
        "slug": "data-protection-best-practices",
        "body": "This is an updated comprehensive guide on data protection best practices...",
        "status": "published"
    }' | jq '.'

# Search Content
echo -e "\n${BLUE}6.4 Search Content${NC}"
curl -s -X GET "$BASE_URL/api/contents/search?q=protection&status=published" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

echo -e "\n${BLUE}=== 7. CERTIFICATIONS ===${NC}"

# Create Certification
echo -e "\n${BLUE}7.1 Create Certification${NC}"
CERT_CREATE_RESPONSE=$(curl -s -X POST "$BASE_URL/api/certifications" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    -d '{
        "title": "ISO 27001 Certification",
        "body": "Information Security Management System certification",
        "issued_by": "ISO Organization",
        "valid_until": "2025-12-31"
    }')
echo "$CERT_CREATE_RESPONSE" | jq '.'
CERT_ID=$(echo "$CERT_CREATE_RESPONSE" | jq -r '._id')

# Get All Certifications
echo -e "\n${BLUE}7.2 Get All Certifications${NC}"
curl -s -X GET "$BASE_URL/api/certifications" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

# Update Certification
echo -e "\n${BLUE}7.3 Update Certification${NC}"
curl -s -X PUT "$BASE_URL/api/certifications/$CERT_ID" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    -d '{
        "title": "ISO 27001:2022 Certification",
        "body": "Updated Information Security Management System certification",
        "issued_by": "ISO Organization",
        "valid_until": "2026-12-31"
    }' | jq '.'

echo -e "\n${BLUE}=== 8. ANALYTICS ===${NC}"

# Add Analytics Events
echo -e "\n${BLUE}8.1 Add Visit Event${NC}"
curl -s -X POST "$BASE_URL/api/analytics" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    -d '{
        "event": "visits",
        "value": 10
    }' | jq '.'

echo -e "\n${BLUE}8.2 Add Lead Event${NC}"
curl -s -X POST "$BASE_URL/api/analytics" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    -d '{
        "event": "leads",
        "value": 3
    }' | jq '.'

# Get Analytics
echo -e "\n${BLUE}8.3 Get All Analytics${NC}"
curl -s -X GET "$BASE_URL/api/analytics" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

echo -e "\n${BLUE}=== 9. UPDATED DASHBOARD ===${NC}"
curl -s -X GET "$BASE_URL/api/dashboard" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

echo -e "\n${BLUE}=== 10. CLEANUP (Optional) ===${NC}"

# Delete Resource
echo -e "\n${BLUE}10.1 Delete Resource${NC}"
curl -s -X DELETE "$BASE_URL/api/resources/$RESOURCE_ID" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

# Delete Content
echo -e "\n${BLUE}10.2 Delete Content${NC}"
curl -s -X DELETE "$BASE_URL/api/contents/$CONTENT_ID" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

# Delete Certification
echo -e "\n${BLUE}10.3 Delete Certification${NC}"
curl -s -X DELETE "$BASE_URL/api/certifications/$CERT_ID" \
    -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'

echo -e "\n${GREEN}================================${NC}"
echo -e "${GREEN}API Testing Complete!${NC}"
echo -e "${GREEN}================================${NC}"
echo -e "\n${BLUE}Visit Swagger Documentation at:${NC}"
echo -e "${GREEN}http://localhost:4000/api-docs${NC}"
