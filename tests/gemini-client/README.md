# Gemini Client Tests

This directory contains comprehensive tests for the Gemini AI client implementation located in `lib/ai/gemini.ts`.

## Test Coverage

The test suite covers all aspects of the Gemini client functionality:

### Client Initialization (4 tests)
- Environment variable validation
- Client initialization with valid API key
- Model creation with default and custom names

### Content Generation (4 tests)
- Successful content generation
- Custom generation configuration handling
- Custom model usage
- Empty response error handling

### Structured Content Generation (3 tests)
- JSON generation and parsing
- Lower temperature for structured content
- Invalid JSON error handling

### Error Handling (2 tests)
- Unknown error wrapping as GeminiAPIError
- GeminiAPIError propagation

### Retry Logic (4 tests)
- Retry on retryable errors with exponential backoff
- No retry on non-retryable errors
- Maximum retry limit enforcement
- Retryable error identification

### Connection Testing (2 tests)
- Successful connection validation
- Failed connection handling

### Error Classes (2 tests)
- GeminiAPIError class functionality
- Default retryable property

## Test Structure

```
tests/gemini-client/
├── gemini-client.test.ts    # Main test file (21 tests)
└── README.md                # This documentation
```

## Running Tests

```bash
# Run all Gemini client tests
npm test -- tests/gemini-client/gemini-client.test.ts

# Run with verbose output
npm test -- tests/gemini-client/gemini-client.test.ts --verbose
```

## Mock Strategy

The tests use Jest mocks to simulate the Google Generative AI SDK:
- `@google/generative-ai` package is fully mocked
- Response objects are mocked to return controlled data
- Error scenarios are simulated for comprehensive testing

## Key Features Tested

1. **Lazy Initialization**: Client is only initialized when first used
2. **Retry Logic**: Exponential backoff with configurable limits
3. **Error Classification**: Proper identification of retryable vs non-retryable errors
4. **Configuration Merging**: Default and custom generation configs are properly merged
5. **JSON Parsing**: Structured content generation with validation
6. **Connection Testing**: API connectivity validation utility

## Test Results

All 21 tests pass, providing comprehensive coverage of the Gemini client implementation with proper error handling, retry logic, and configuration management.