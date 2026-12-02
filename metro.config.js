const https = require('node:https');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
const apiOrigin = 'https://proyecto-idgs9-v1.onrender.com';
const libraryRoutes = [
  [/^\/api\/auth\/(?:login|register)$/, ['POST']],
  [/^\/api\/auth\/me$/, ['GET']],
  [/^\/api\/books$/, ['GET']],
  [/^\/api\/books\/categories$/, ['GET']],
  [/^\/api\/books\/\d+$/, ['GET']],
  [/^\/api\/loans\/books$/, ['GET', 'POST']],
];

function sendError(response, status, code, message) {
  response.writeHead(status, {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  });
  response.end(JSON.stringify({ code, message }));
}

const enhanceMiddleware = config.server.enhanceMiddleware;
config.server.enhanceMiddleware = (middleware, server) => {
  const metro = enhanceMiddleware ? enhanceMiddleware(middleware, server) : middleware;

  return (request, response, next) => {
    const { pathname, search } = new URL(request.url ?? '/', 'http://localhost');
    const route = libraryRoutes.find(([pattern]) => pattern.test(pathname));
    if (!route) {
      if (pathname.startsWith('/api/')) {
        return sendError(response, 404, 'NOT_FOUND', 'Ruta no disponible en la app móvil.');
      }
      return metro(request, response, next);
    }

    const [, methods] = route;
    if (!methods.includes(request.method)) {
      response.setHeader('Allow', methods.join(', '));
      return sendError(response, 405, 'METHOD_NOT_ALLOWED', 'Método no permitido.');
    }

    const token = process.env.API_TOKEN?.trim();
    if (!token) {
      return sendError(response, 503, 'APP_TOKEN_MISSING', 'Falta configurar el token del equipo.');
    }

    const headers = { Accept: 'application/json', 'x-api-token': token };
    for (const name of ['authorization', 'content-type', 'content-length']) {
      if (request.headers[name]) headers[name] = request.headers[name];
    }

    const upstream = https.request(new URL(pathname + search, apiOrigin), {
      method: request.method,
      headers,
      timeout: 55_000,
    }, (reply) => {
      response.writeHead(reply.statusCode ?? 502, {
        'Content-Type': reply.headers['content-type'] ?? 'application/json',
        'Cache-Control': 'no-store',
      });
      reply.on('error', () => response.destroy());
      reply.pipe(response);
    });

    upstream.on('timeout', () => upstream.destroy(new Error('La API tardó demasiado.')));
    upstream.on('error', () => {
      if (response.headersSent) {
        response.destroy();
      } else if (!response.destroyed) {
        sendError(response, 502, 'API_UNAVAILABLE', 'No se pudo conectar con la API de Biblioteca UTR.');
      }
    });
    response.on('close', () => {
      if (!response.writableEnded) upstream.destroy();
    });
    request.pipe(upstream);
  };
};

module.exports = config;
