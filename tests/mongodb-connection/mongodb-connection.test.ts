import { connectToDatabase, disconnectFromDatabase } from '../../lib/db/mongodb';
import mongoose from 'mongoose';

describe('MongoDB Connection', () => {
  const originalEnv = process.env;

  afterAll(() => {
    // Restore original environment
    process.env = originalEnv;
  });

  describe('Environment Variables', () => {
    it('should throw error when MONGODB_URI is not defined', async () => {
      const originalUri = process.env.MONGODB_URI;
      delete process.env.MONGODB_URI;

      // Reset cache to force re-evaluation
      global.mongooseCache.conn = null;
      global.mongooseCache.promise = null;

      // Re-import to get fresh module with new env
      const { connectToDatabase: freshConnect } = await import('../../lib/db/mongodb');

      await expect(freshConnect()).rejects.toThrow(
        'Please define the MONGODB_URI environment variable'
      );

      // Restore URI
      process.env.MONGODB_URI = originalUri;
    });

    it('should accept valid MONGODB_URI', async () => {
      // Since we're using memory server from setup, URI should be set
      const { connectToDatabase: freshConnect } = await import('../../lib/db/mongodb');

      // Should not throw during import
      expect(freshConnect).toBeDefined();
    });
  });

  describe('Connection Establishment', () => {
    it('should return existing connection when already connected', async () => {
      // Since global setup already connected, this should return the existing connection
      const connection = await connectToDatabase();

      expect(connection).toBeDefined();
      expect(connection.connection.readyState).toBe(1); // Connected
      expect(connection).toBe(mongoose);
    });

    it('should reuse existing connection on subsequent calls', async () => {
      const connection1 = await connectToDatabase();
      const connection2 = await connectToDatabase();

      expect(connection1).toBe(connection2);
      expect(connection1).toBe(mongoose);
    });
  });

  describe('Connection Lifecycle', () => {
    it('should handle disconnect when connected', async () => {
      // Since we're connected from global setup
      expect(mongoose.connection.readyState).toBe(1);

      await disconnectFromDatabase();
      expect(mongoose.connection.readyState).toBe(0); // Disconnected
    });

    it('should handle disconnect when not connected', async () => {
      // Should not throw when disconnecting without active connection
      await expect(disconnectFromDatabase()).resolves.not.toThrow();
    });
  });

  describe('Error Handling', () => {
    it('should handle invalid connection strings', async () => {
      const originalUri = process.env.MONGODB_URI;
      const invalidUri = 'mongodb://invalid-host:27017/test';
      process.env.MONGODB_URI = invalidUri;

      // Reset cache to force reconnection attempt
      global.mongooseCache.conn = null;
      global.mongooseCache.promise = null;

      const { connectToDatabase: freshConnect } = await import('../../lib/db/mongodb');

      // Should reject with connection error
      await expect(freshConnect()).rejects.toThrow();

      // Restore URI
      process.env.MONGODB_URI = originalUri;
    });
  });
});