import Constants from 'expo-constants';

const hostedProxyUrl = 'https://biblioteca-utr-web-rho.vercel.app';

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string;
  signal?: AbortSignal;
};

type ErrorData = {
  code?: string;
  message?: string;
  errors?: { mensaje?: string }[];
};

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(status: number, data: ErrorData | null) {
    const validation = Array.isArray(data?.errors) ? data.errors[0]?.mensaje : null;
    super(data?.code === 'APP_TOKEN_MISSING'
      ? 'Falta configurar API_TOKEN en el servidor.'
      : validation || data?.message || 'No se pudo completar la solicitud.');
    this.status = status;
    this.code = data?.code;
  }
}

function getProxyUrl() {
  const configuredUrl = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, '');
  if (configuredUrl) return configuredUrl;
  if (!__DEV__) return hostedProxyUrl;

  const bundleUrl = Constants.manifest2?.launchAsset?.url;
  const hostUri = Constants.expoConfig?.hostUri;
  const devUrl = bundleUrl ?? (hostUri ? 'http://' + hostUri : '');
  return devUrl.match(/^https?:\/\/[^/?#]+/)?.[0];
}

export async function requestApi<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const proxyUrl = getProxyUrl();
  if (!proxyUrl) throw new Error('Abre la app con Expo o configura EXPO_PUBLIC_API_URL.');

  const { method = 'GET', body, token, signal } = options;
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = 'Bearer ' + token;

  const controller = new AbortController();
  const cancel = () => controller.abort();
  if (signal?.aborted) cancel();
  signal?.addEventListener('abort', cancel, { once: true });
  const timeout = setTimeout(cancel, 60_000);

  try {
    let response;
    try {
      response = await fetch(proxyUrl + '/api' + path, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: controller.signal,
      });
    } catch {
      throw new Error('No se pudo conectar con la API. Comprueba tu conexión con el servidor.');
    }

    const data = await response.json().catch(() => null);
    if (!response.ok) throw new ApiError(response.status, data);
    if (data === null) throw new Error('La API no devolvió datos válidos.');
    return data as T;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener('abort', cancel);
  }
}
