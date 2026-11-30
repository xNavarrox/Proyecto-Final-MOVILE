import { ApiError, requestApi } from './api';

type Credentials = {
  email: string;
  password: string;
  nombre?: string;
  matricula?: string;
};

type User = {
  id: number;
  nombre: string;
  matricula: string;
  email: string;
  rol: 'USER' | 'ADMIN';
  activo: boolean;
};

type AuthResponse = { token?: string; user?: User };

export async function submitAuth(
  mode: 'login' | 'register',
  credentials: Credentials,
  signal: AbortSignal,
): Promise<AuthResponse> {
  const data = await requestApi<AuthResponse>('/auth/' + mode, { method: 'POST', body: credentials, signal });
  if (mode === 'login' && (!data.token || !data.user)) {
    throw new Error('La API no devolvió una sesión válida.');
  }
  return data;
}

export async function getCurrentUser(token: string, signal: AbortSignal) {
  try {
    const { user } = await requestApi<AuthResponse>('/auth/me', { token, signal });
    if (!user) throw new Error('La API no devolvió un usuario válido.');
    return user;
  } catch (error) {
    if (error instanceof ApiError && (error.status === 401 || error.status === 403) && !error.code?.startsWith('APP_TOKEN_')) {
      return null;
    }
    throw error;
  }
}
