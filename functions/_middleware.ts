interface MiddlewareEnv {
  ASSETS?: {
    fetch: (input: Request | URL | string) => Promise<Response>;
  };
}

function acceptsMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  return acceptHeader
    .toLowerCase()
    .split(',')
    .some((part) => {
      const [type, ...params] = part.trim().split(';');
      if (type.trim() !== 'text/markdown') return false;
      const qParam = params.find((p) => p.trim().startsWith('q='));
      if (!qParam) return true;
      const qVal = Number.parseFloat(qParam.trim().slice(2));
      return Number.isNaN(qVal) || qVal > 0;
    });
}

function resolveMarkdownAssetPath(pathname: string): string | null {
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/markdown/')
  ) {
    return null;
  }

  // Skip requests targeting explicit static files (images, scripts, xml, txt, etc.)
  if (/\.[a-z0-9]+$/i.test(pathname) && !pathname.endsWith('.html')) {
    return null;
  }

  const normalized = pathname.replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
  if (normalized === '/' || normalized === '/index') {
    return '/markdown/index.md';
  }
  if (normalized === '/services') {
    return '/markdown/services.md';
  }
  if (/^\/services\/[a-z0-9-]+$/i.test(normalized)) {
    return `/markdown${normalized}.md`;
  }
  if (normalized === '/blog') {
    return '/markdown/blog.md';
  }
  if (/^\/blog\/[a-z0-9-]+$/i.test(normalized)) {
    return `/markdown${normalized}.md`;
  }
  if (normalized === '/contact') {
    return '/markdown/contact.md';
  }

  return null;
}

export const onRequest: PagesFunction<MiddlewareEnv> = async (context) => {
  const { request, env, next } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return next();
  }

  if (!acceptsMarkdown(request.headers.get('Accept'))) {
    return next();
  }

  const url = new URL(request.url);
  const mdPath = resolveMarkdownAssetPath(url.pathname);
  if (!mdPath || !env.ASSETS) {
    return next();
  }

  const assetUrl = new URL(mdPath, url.origin);
  const assetResponse = await env.ASSETS.fetch(assetUrl);
  if (!assetResponse.ok) {
    return next();
  }

  const headers = new Headers(assetResponse.headers);
  headers.set('Content-Type', 'text/markdown; charset=utf-8');
  headers.set('Vary', 'Accept');
  headers.set('Cache-Control', 'public, max-age=3600');
  headers.set('X-Markdown-Negotiation', 'metricdevs-static');

  return new Response(request.method === 'HEAD' ? null : assetResponse.body, {
    status: 200,
    headers,
  });
};
