import { ID, Permission, Role } from 'appwrite';
import { client, account, databases, DB_ID, COLLECTIONS } from '../config';

export class AppwriteService {
  static async createDocument(
    collectionId: string,
    data: Record<string, unknown>,
    permissions?: string[]
  ) {
    try {
      if (!permissions) {
        permissions = [
          Permission.read(Role.any()),
          Permission.update(Role.user(client.getCurrentUserId())),
        ];
      }

      const response = await databases.createDocument(
        DB_ID,
        collectionId,
        ID.unique(),
        data,
        permissions
      );

      return { data: response, error: null };
    } catch (error) {
      return {
        data: null,
        error: error as Error,
      };
    }
  }

  static async getDocument(collectionId: string, documentId: string) {
    try {
      const response = await databases.getDocument(
        DB_ID,
        collectionId,
        documentId
      );
      return { data: response, error: null };
    } catch (error) {
      return {
        data: null,
        error: error as Error,
      };
    }
  }

  static async listDocuments(
    collectionId: string,
    queries?: string[],
    permissions?: string[]
  ) {
    try {
      const response = await databases.listDocuments(
        DB_ID,
        collectionId,
        queries,
        permissions
      );
      return { data: response.documents, error: null };
    } catch (error) {
      return {
        data: null,
        error: error as Error,
      };
    }
  }

  static async updateDocument(
    collectionId: string,
    documentId: string,
    data: Record<string, unknown>,
    permissions?: string[]
  ) {
    try {
      const response = await databases.updateDocument(
        DB_ID,
        collectionId,
        documentId,
        data,
        permissions
      );
      return { data: response, error: null };
    } catch (error) {
      return {
        data: null,
        error: error as Error,
      };
    }
  }

  static async deleteDocument(collectionId: string, documentId: string) {
    try {
      await databases.deleteDocument(DB_ID, collectionId, documentId);
      return { error: null };
    } catch (error) {
      return {
        error: error as Error,
      };
    }
  }

  static async uploadFile(
    bucketId: string,
    fileId: string,
    file: File,
    permissions?: string[]
  ) {
    try {
      const response = await storage.createFile(
        bucketId,
        fileId,
        file,
        permissions
      );
      return { data: response, error: null };
    } catch (error) {
      return {
        data: null,
        error: error as Error,
      };
    }
  }

  static async getFilePreview(
    bucketId: string,
    fileId: string,
    width?: number,
    height?: number
  ) {
    try {
      const response = storage.getFilePreview(
        bucketId,
        fileId,
        width,
        height
      );
      return { data: response, error: null };
    } catch (error) {
      return {
        data: null,
        error: error as Error,
      };
    }
  }
}
