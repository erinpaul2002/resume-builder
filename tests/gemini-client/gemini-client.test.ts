import {
  generateContent,
  generateStructuredContent,
  testConnection,
  getGeminiModel,
  GeminiAPIError,
  getGeminiClient,
  isRetryableError
} from '../../lib/ai/gemini';

// eslint-disable @typescript-eslint/no-explicit-any

// Mock the Google Generative AI SDK
interface MockModel {
  generateContent: jest.Mock;
}

interface MockGenAI {
  getGenerativeModel: jest.MockedFunction<() => MockModel>;
}

const mockResponse = { text: jest.fn() };

const mockGenerateContent = jest.fn() as jest.Mock;

const mockModel: MockModel = {
  generateContent: mockGenerateContent,
};

const mockGenAI: MockGenAI = {
  getGenerativeModel: jest.fn(() => mockModel),
};

jest.mock('@google/generative-ai', () => ({
  GoogleGenerativeAI: jest.fn(() => mockGenAI),
}));

import { GoogleGenerativeAI } from '@google/generative-ai';

describe('Gemini Client', () => {
  const originalEnv = process.env;
  let mockGenAI: MockGenAI;
  let mockModel: MockModel;
  let mockGenerateContent: jest.Mock;

  beforeEach(() => {
    // Reset environment
    process.env.GEMINI_API_KEY = 'test-api-key';

    // Get references to mocked functions
    mockGenAI = (GoogleGenerativeAI as jest.Mock)();
    mockModel = mockGenAI.getGenerativeModel();
    mockGenerateContent = mockModel.generateContent;

    // Reset mocks
    jest.clearAllMocks();
    mockResponse.text.mockClear();
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe('Client Initialization', () => {
    it('should throw error when GEMINI_API_KEY is not defined', () => {
      delete process.env.GEMINI_API_KEY;

      expect(() => {
        // Try to get the client to trigger the environment check
        getGeminiClient();
      }).toThrow('Please define the GEMINI_API_KEY environment variable');
    });

    it('should initialize Gemini client with valid API key', () => {
      // Try to get the client to trigger initialization
      getGeminiClient();

      expect(GoogleGenerativeAI).toHaveBeenCalledWith('test-api-key');
    });

    it('should create model with default name', () => {
      getGeminiModel();

      expect(mockGenAI.getGenerativeModel).toHaveBeenCalledWith({
        model: 'gemini-1.5-flash'
      });
    });

    it('should create model with custom name', () => {
      getGeminiModel('gemini-pro');

      expect(mockGenAI.getGenerativeModel).toHaveBeenCalledWith({
        model: 'gemini-pro'
      });
    });
  });

  describe('Content Generation', () => {
    beforeEach(() => {
      mockResponse.text.mockReturnValue('Test response from Gemini');
      mockGenerateContent.mockResolvedValue({ response: mockResponse });
    });

    it('should generate content successfully', async () => {
      const prompt = 'Write a short summary about software development';
      const result = await generateContent(prompt);

      expect(result).toBe('Test response from Gemini');
      expect(mockGenerateContent).toHaveBeenCalledWith({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
      });
    });

    it('should handle custom generation config', async () => {
      const prompt = 'Test prompt';
      const customConfig = {
        temperature: 0.9,
        maxOutputTokens: 1000,
      };

      await generateContent(prompt, { generationConfig: customConfig });

      expect(mockGenerateContent).toHaveBeenCalledWith({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.9,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1000,
        },
      });
    });

    it('should use custom model when specified', async () => {
      const prompt = 'Test prompt';
      await generateContent(prompt, { model: 'gemini-pro' });

      expect(mockGenAI.getGenerativeModel).toHaveBeenCalledWith({
        model: 'gemini-pro'
      });
    });

    it('should throw GeminiAPIError on empty response', async () => {
      mockResponse.text.mockReturnValue('');

      await expect(generateContent('Test prompt')).rejects.toThrow(GeminiAPIError);
      await expect(generateContent('Test prompt')).rejects.toThrow('Empty response from Gemini API');
    });
  });

  describe('Structured Content Generation', () => {
    it('should generate and parse JSON successfully', async () => {
      const jsonResponse = '{"name": "John Doe", "skills": ["JavaScript", "React"]}';
      mockResponse.text.mockReturnValue(jsonResponse);
      mockGenerateContent.mockResolvedValue({ response: mockResponse });

      const prompt = 'Generate a person object with name and skills';
      const result = await generateStructuredContent(prompt);

      expect(result).toEqual({
        name: 'John Doe',
        skills: ['JavaScript', 'React']
      });

      // Should have added JSON instruction to prompt
      const callArgs = mockGenerateContent.mock.calls[0][0];
      expect(callArgs.contents[0].parts[0].text).toContain('Please respond with valid JSON only');
    });

    it('should use lower temperature for JSON generation', async () => {
      mockResponse.text.mockReturnValue('{"test": "data"}');
      mockGenerateContent.mockResolvedValue({ response: mockResponse });

      await generateStructuredContent('Test prompt');

      const callArgs = mockGenerateContent.mock.calls[0][0];
      expect(callArgs.generationConfig.temperature).toBe(0.1);
    });

    it('should throw error on invalid JSON response', async () => {
      mockResponse.text.mockReturnValue('Invalid JSON response {');
      mockGenerateContent.mockResolvedValue({ response: mockResponse });

      await expect(generateStructuredContent('Test prompt')).rejects.toThrow(GeminiAPIError);
      await expect(generateStructuredContent('Test prompt')).rejects.toThrow('Failed to parse JSON response');
    });
  });

  describe('Error Handling', () => {
    it('should wrap unknown errors as GeminiAPIError', async () => {
      const unknownError = new Error('Unknown error');
      mockGenerateContent.mockRejectedValue(unknownError);

      await expect(generateContent('Test prompt')).rejects.toThrow(GeminiAPIError);
      await expect(generateContent('Test prompt')).rejects.toThrow('Gemini API request failed after 4 attempts: Unknown error');
    });

    it('should propagate GeminiAPIError as-is', async () => {
      const geminiError = new GeminiAPIError('Custom error', 400, false);
      mockGenerateContent.mockRejectedValue(geminiError);

      await expect(generateContent('Test prompt')).rejects.toThrow(geminiError);
    });
  });

  describe('Retry Logic', () => {
    it('should retry on retryable errors', async () => {
      let callCount = 0;
      mockGenerateContent.mockImplementation(() => {
        callCount++;
        if (callCount <= 2) {
          throw new Error('Network timeout');
        }
        mockResponse.text.mockReturnValue('Success after retry');
        return Promise.resolve({ response: mockResponse });
      });

      const result = await generateContent('Test prompt');

      expect(result).toBe('Success after retry');
      expect(callCount).toBe(3);
    });

    it('should not retry on non-retryable errors', async () => {
      const nonRetryableError = new Error('Invalid request');
      mockGenerateContent.mockRejectedValue(nonRetryableError);

      await expect(generateContent('Test prompt')).rejects.toThrow(GeminiAPIError);
      expect(mockGenerateContent).toHaveBeenCalledTimes(1);
    });

    it('should respect max retry limit', async () => {
      const retryableError = new Error('Network timeout');
      mockGenerateContent.mockRejectedValue(retryableError);

      await expect(generateContent('Test prompt')).rejects.toThrow(GeminiAPIError);
      expect(mockGenerateContent).toHaveBeenCalledTimes(4); // 1 initial + 3 retries
    });

    it('should identify retryable errors correctly', () => {
      // Network errors should be retryable
      expect(isRetryableError(new Error('Network error'))).toBe(true);
      expect(isRetryableError(new Error('Timeout occurred'))).toBe(true);

      // Rate limit errors should be retryable
      expect(isRetryableError(new Error('Rate limit exceeded'))).toBe(true);

      // Client errors should not be retryable
      expect(isRetryableError(new Error('Invalid prompt'))).toBe(false);

      // Server errors should be retryable
      const serverError = new Error('Server error');
      (serverError as { statusCode?: number }).statusCode = 500;
      expect(isRetryableError(serverError)).toBe(true);
    });
  });

  describe('Connection Testing', () => {
    it('should return true on successful connection test', async () => {
      mockResponse.text.mockReturnValue('OK');
      mockGenerateContent.mockResolvedValue({ response: mockResponse });

      const result = await testConnection();

      expect(result).toBe(true);
      expect(mockGenerateContent).toHaveBeenCalledWith({
        contents: [{ role: 'user', parts: [{ text: 'Hello, respond with "OK" if you can read this.' }] }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 10,
        },
      });
    });

    it('should return false on failed connection test', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      mockGenerateContent.mockRejectedValue(new Error('Connection failed'));

      const result = await testConnection();

      expect(result).toBe(false);
      expect(consoleSpy).toHaveBeenCalledWith(
        'Gemini API connection test failed:',
        expect.any(Error)
      );

      consoleSpy.mockRestore();
    });
  });

  describe('GeminiAPIError Class', () => {
    it('should create error with message and properties', () => {
      const error = new GeminiAPIError('Test error', 400, true);

      expect(error.message).toBe('Test error');
      expect(error.name).toBe('GeminiAPIError');
      expect(error.statusCode).toBe(400);
      expect(error.retryable).toBe(true);
    });

    it('should have default retryable value', () => {
      const error = new GeminiAPIError('Test error');

      expect(error.retryable).toBe(false);
    });
  });
});