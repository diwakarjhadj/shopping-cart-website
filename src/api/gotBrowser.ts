/**
 * Browser-compatible got client using fetch.
 * Webpack aliases the got package to this module for CRA builds.
 */

interface GotClientOptions {
  prefixUrl?: string;
  headers?: Record<string, string>;
  timeout?: { request?: number };
  retry?: { limit?: number };
}

interface GotResponse<T> {
  body: T;
  statusCode: number;
}

interface GotClient {
  get<T>(path: string): Promise<GotResponse<T>>;
  extend(options: GotClientOptions): GotClient;
}

function buildUrl(prefixUrl: string, path: string): string {
  const base = prefixUrl.endsWith('/') ? prefixUrl.slice(0, -1) : prefixUrl;
  const segment = path.startsWith('/') ? path : `/${path}`;
  return `${base}${segment}`;
}

function createClient(options: GotClientOptions = {}): GotClient {
  const { prefixUrl = '', headers = {}, timeout = {}, retry = {} } = options;
  const requestTimeout = timeout.request || 15000;
  const retryLimit = retry.limit ?? 0;

  async function request<T>(method: string, path: string, attempt = 0): Promise<GotResponse<T>> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), requestTimeout);

    try {
      const response = await fetch(buildUrl(prefixUrl, path), {
        method,
        headers: {
          Accept: 'application/json',
          ...headers,
        },
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const body = (await response.json()) as T;
      return { body, statusCode: response.status };
    } catch (error) {
      clearTimeout(timer);
      if (attempt < retryLimit) {
        return request<T>(method, path, attempt + 1);
      }
      throw error;
    }
  }

  return {
    get<T>(path: string) {
      return request<T>('GET', path);
    },
    extend(extendOptions: GotClientOptions) {
      return createClient({
        prefixUrl: extendOptions.prefixUrl || prefixUrl,
        headers: { ...headers, ...extendOptions.headers },
        timeout: { ...timeout, ...extendOptions.timeout },
        retry: { ...retry, ...extendOptions.retry },
      });
    },
  };
}

const got = {
  extend: (options: GotClientOptions) => createClient(options),
};

export default got;
