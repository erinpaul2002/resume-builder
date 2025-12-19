import { GoogleGenerativeAI, GenerativeModel, GenerateContentResult, GenerationConfig } from '@google/generative-ai';

// Configuration for retry logic
const RETRY_CONFIG = {
  maxRetries: 3,
  baseDelay: 1000, // 1 second
  maxDelay: 10000, // 10 seconds
};

interface GenerateOptions {
  generationConfig?: GenerationConfig;
  timeout?: number;
}

// Lazy initialization of Gemini client
let genAI: GoogleGenerativeAI | null = null;

function getGeminiClient(): GoogleGenerativeAI {
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

  if (!GEMINI_API_KEY) {
    throw new Error('Please define the GEMINI_API_KEY environment variable');
  }

  if (!genAI) {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  }

  return genAI;
}

/**
 * Custom error class for Gemini API errors
 */
export class GeminiAPIError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public retryable: boolean = false
  ) {
    super(message);
    this.name = 'GeminiAPIError';
  }
}

/**
 * Sleep utility for retry delays
 */
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Calculate exponential backoff delay
 */
function calculateDelay(attempt: number): number {
  const delay = RETRY_CONFIG.baseDelay * Math.pow(2, attempt);
  return Math.min(delay, RETRY_CONFIG.maxDelay);
}

function isRetryableError(error: unknown): boolean {
  // Network errors, timeouts, rate limits, and server errors are retryable
  const err = error as { message?: string; statusCode?: number };
  const message = err.message?.toLowerCase() || '';
  if (message.includes('network') ||
      message.includes('timeout') ||
      message.includes('rate limit') ||
      message.includes('server error') ||
      (err.statusCode && err.statusCode >= 500)) {
    return true;
  }
  return false;
}

/**
 * Generate content using Gemini API with retry logic
 */
async function generateWithRetry(
  model: GenerativeModel,
  prompt: string,
  options: GenerateOptions = {}
): Promise<GenerateContentResult> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= RETRY_CONFIG.maxRetries; attempt++) {
    try {
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
          ...options.generationConfig,
        },
      });

      return result;
    } catch (error: unknown) {
      lastError = error as Error;

      // Check if error is retryable and we haven't exceeded max retries
      if (attempt < RETRY_CONFIG.maxRetries && isRetryableError(error)) {
        const delay = calculateDelay(attempt);
        console.warn(`Gemini API attempt ${attempt + 1} failed, retrying in ${delay}ms:`, (error as Error).message);
        await sleep(delay);
        continue;
      }

      // Not retryable or max retries exceeded
      break;
    }
  }

  // All retries failed
  if (lastError instanceof GeminiAPIError) {
    throw lastError;
  }

  throw new GeminiAPIError(
    `Gemini API request failed after ${RETRY_CONFIG.maxRetries + 1} attempts: ${lastError!.message}`,
    (lastError as GeminiAPIError).statusCode,
    isRetryableError(lastError!)
  );
}

/**
 * Initialize and return a Gemini model instance
 */
function getGeminiModel(modelName: string = 'gemini-1.5-flash'): GenerativeModel {
  const client = getGeminiClient();
  return client.getGenerativeModel({ model: modelName });
}

/**
 * Generate content using Gemini API
 */
export async function generateContent(
  prompt: string,
  options: {
    model?: string;
    generationConfig?: GenerationConfig;
    timeout?: number;
  } = {}
): Promise<string> {
  try {
    const model = getGeminiModel(options.model);
    const result = await generateWithRetry(model, prompt, options);

    const response = result.response;
    const text = response.text();

    if (!text) {
      throw new GeminiAPIError('Empty response from Gemini API');
    }

    return text;
  } catch (error: unknown) {
    // Don't wrap GeminiAPIError instances
    if (error instanceof GeminiAPIError) {
      throw error;
    }

    // Wrap unknown errors
    throw new GeminiAPIError(
      `Unexpected error calling Gemini API: ${error instanceof Error ? (error as Error).message : 'Unknown error'}`,
      undefined,
      isRetryableError(error)
    );
  }
}

/**
 * Generate structured content (JSON) using Gemini API
 */
export async function generateStructuredContent<T = Record<string, unknown>>(
  prompt: string,
  options: {
    model?: string;
    generationConfig?: GenerationConfig;
    timeout?: number;
  } = {}
): Promise<T> {
  // Add JSON formatting instruction to prompt
  const jsonPrompt = `${prompt}\n\nPlease respond with valid JSON only, no additional text or formatting.`;

  const response = await generateContent(jsonPrompt, {
    ...options,
    generationConfig: {
      temperature: 0.1, // Lower temperature for more consistent JSON
      ...options.generationConfig,
    },
  });

  try {
    // Clean the response and parse JSON
    const cleanedResponse = response.trim();
    return JSON.parse(cleanedResponse);
  } catch (parseError) {
    throw new GeminiAPIError(
      `Failed to parse JSON response from Gemini API: ${parseError instanceof Error ? parseError.message : 'Unknown parse error'}\nResponse: ${response}`,
      undefined,
      false
    );
  }
}

/**
 * Test Gemini API connectivity
 */
export async function testConnection(): Promise<boolean> {
  try {
    await generateContent('Hello, respond with "OK" if you can read this.', {
      generationConfig: { maxOutputTokens: 10 }
    });
    return true;
  } catch (error) {
    console.error('Gemini API connection test failed:', error);
    return false;
  }
}

export { getGeminiModel, generateWithRetry, isRetryableError, getGeminiClient };
export default generateContent;