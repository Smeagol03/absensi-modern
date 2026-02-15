import { account } from '../config';

export interface User {
  $id: string;
  email: string;
  name: string;
  role?: string;
  tenantId?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export class AuthService {
  static async login(credentials: LoginCredentials) {
    try {
      const session = await account.createEmailPasswordSession(
        credentials.email,
        credentials.password
      );

      const user = await account.get();

      return {
        data: {
          id: user.$id,
          email: user.email,
          name: user.name,
          role: user.prefs?.role,
          tenantId: user.prefs?.tenantId,
        },
        error: null,
      };
    } catch (error) {
      return {
        data: null,
        error: error as Error,
      };
    }
  }

  static async logout() {
    try {
      await account.deleteSession('current');
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  }

  static async getCurrentUser() {
    try {
      const user = await account.get();

      return {
        data: {
          id: user.$id,
          email: user.email,
          name: user.name,
          role: user.prefs?.role,
          tenantId: user.prefs?.tenantId,
        } as User,
        error: null,
      };
    } catch (error) {
      return {
        data: null,
        error: error as Error,
      };
    }
  }

  static async isAuthenticated() {
    try {
      await account.get();
      return true;
    } catch {
      return false;
    }
  }
}
