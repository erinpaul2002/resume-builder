# Resume Builder - Test Plan Document

## Overview
This document outlines the test-driven development approach for the Resume Builder API routes and utilities. Each test is contained in its own independent folder within the `tests/` directory, following the structure:
- `test-name/` folder
- `test-name.test.js` - Jest test file
- `test-name.md` - Test documentation

## Test Categories

### 1. Database Utilities
**Purpose**: Test MongoDB connection, models, and data operations

#### 1.1 MongoDB Connection (`mongodb-connection`)
- **File**: `tests/mongodb-connection/mongodb-connection.test.js`
- **Doc**: `tests/mongodb-connection/mongodb-connection.md`
- **Tests**: ✅ **COMPLETED** (7 tests)
  - Connect to MongoDB successfully
  - Handle connection failures
  - Close connection properly
  - Environment variable validation

#### 1.2 User Model (`user-model`)
- **File**: `tests/user-model/user-model.test.js`
- **Doc**: `tests/user-model/user-model.md`
- **Tests**: ✅ **COMPLETED** (18 tests)
  - Create user document
  - Validate required fields (name, email)
  - Handle optional fields (phone, location, social links)
  - Update user data
  - Embedded arrays (education, experiences, projects)

#### 1.3 Resume Model (`resume-model`)
- **File**: `tests/resume-model/resume-model.test.js`
- **Doc**: `tests/resume-model/resume-model.md`
- **Tests**: ✅ **COMPLETED** (20 tests)
  - Create resume document with structured sections
  - Validate different resume formats (chronological, functional, hybrid)
  - Handle editing history and export tracking
  - User relationship and querying
  - Job description integration

### 2. AI Integration Utilities
**Purpose**: Test Gemini API integration and prompt handling

#### 2.1 Gemini Client (`gemini-client`)
- **File**: `tests/gemini-client/gemini-client.test.js`
- **Doc**: `tests/gemini-client/gemini-client.md`
- **Tests**:
  - Initialize Gemini client
  - Handle API key validation
  - Make successful API calls
  - Handle API errors and retries
  - Parse JSON responses

#### 2.2 AI Prompts (`ai-prompts`)
- **File**: `tests/ai-prompts/ai-prompts.test.js`
- **Doc**: `tests/ai-prompts/ai-prompts.md`
- **Tests**:
  - Generate system prompts
  - Construct user context prompts
  - Build job description prompts
  - Combine prompts correctly
  - Handle edge cases (empty data, long content)

### 3. General Utilities
**Purpose**: Test helper functions and utilities

#### 3.1 PDF Generation (`pdf-generation`)
- **File**: `tests/pdf-generation/pdf-generation.test.js`
- **Doc**: `tests/pdf-generation/pdf-generation.md`
- **Tests**:
  - Generate PDF from resume data
  - Handle different resume formats
  - Include all sections correctly
  - Error handling for invalid data

#### 3.2 Data Validation (`data-validation`)
- **File**: `tests/data-validation/data-validation.test.js`
- **Doc**: `tests/data-validation/data-validation.md`
- **Tests**:
  - Validate user profile data
  - Validate education entries
  - Validate experience entries
  - Validate project entries
  - Sanitize input data

### 4. API Routes
**Purpose**: Test Next.js API route handlers

#### 4.1 User API (`user-api`)
- **File**: `tests/user-api/user-api.test.js`
- **Doc**: `tests/user-api/user-api.md`
- **Tests**:
  - GET /api/user - fetch user data
  - PUT /api/user - update user data
  - Handle missing user (create vs update)
  - Validate request data
  - Error responses (400, 500)

#### 4.2 Resumes List API (`resumes-list-api`)
- **File**: `tests/resumes-list-api/resumes-list-api.test.js`
- **Doc**: `tests/resumes-list-api/resumes-list-api.md`
- **Tests**:
  - GET /api/resumes - list all resumes
  - POST /api/resumes - create new resume
  - Pagination and sorting
  - Filter by user ID
  - Error handling

#### 4.3 Single Resume API (`single-resume-api`)
- **File**: `tests/single-resume-api/single-resume-api.test.js`
- **Doc**: `tests/single-resume-api/single-resume-api.md`
- **Tests**:
  - GET /api/resumes/[id] - fetch single resume
  - PUT /api/resumes/[id] - update resume
  - DELETE /api/resumes/[id] - delete resume
  - Handle non-existent IDs
  - Authorization checks

#### 4.4 Resume Generation API (`resume-generation-api`)
- **File**: `tests/resume-generation-api/resume-generation-api.test.js`
- **Doc**: `tests/resume-generation-api/resume-generation-api.md`
- **Tests**:
  - POST /api/generate - generate resume from JD
  - Validate job description input
  - Handle AI generation success
  - Handle AI generation failures
  - Store generated resume
  - Different format options

## Test Implementation Order
1. Database utilities ✅ **COMPLETED** (45 tests)
2. AI integration utilities
3. General utilities
4. API routes (end-to-end)

## Test Environment Setup
- **Database**: Use MongoDB Memory Server for isolated testing
- **AI**: Mock Gemini API responses
- **Environment**: Separate test environment variables
- **Cleanup**: Clean up test data after each test

## Current Progress

### Phase 1: Database Layer ✅ **COMPLETED**
- [x] MongoDB Connection Utility - `lib/db/mongodb.ts`
- [x] User Model - `lib/db/models/User.ts` 
- [x] Resume Model - `lib/db/models/Resume.ts`
- [x] Comprehensive Test Coverage - 45 passing tests
- [x] Test Infrastructure - Jest, MongoDB Memory Server, TypeScript

### Phase 2: AI Integration Layer 🔄 **NEXT**
- [ ] Gemini Client (`tests/gemini-client/`)
- [ ] AI Prompts (`tests/ai-prompts/`)

### Phase 3: General Utilities ⏳ **PENDING**
- [ ] Data Validation, PDF Generation utilities

### Phase 4: API Routes ⏳ **PENDING**
- [ ] User API, Resumes API, Generation API

## Success Criteria
- All tests pass before implementation
- Tests provide clear error messages for debugging
- Tests cover happy path and error scenarios
- Tests are independent and can run in parallel
- Test documentation is comprehensive and up-to-date

## Next Steps
1. Set up Jest and testing dependencies
2. Create test folders and initial test files
3. Implement utilities and routes following TDD approach
4. Update tests as implementation evolves

*Last Updated: December 19, 2025*</content>
<parameter name="filePath">c:\Users\user\OneDrive\Desktop\ERIN_PAUL_MANJALY\PersonalGithub\resume-builder\resume-builder\tests\TEST-PLAN.md