# Security boundaries

This is a static, client-side application. Never put secrets, credentials or private configuration in HTML, JavaScript, content files, or other files served to the browser. `.env` is ignored by Git, but that does not prevent a web server from serving it; do not deploy it. `.env.example` is documentation only and must not contain real secrets.

Documentation and changelog markup is copied through a tag allowlist; scripts, embedded content and unsafe URLs are discarded. Updates use text nodes. Hash routes accept only known views and bounded identifier characters. The interpreter does not use `eval` or `new Function`. Input, expression, value, and output limits reduce resource consumption, but this main-thread interpreter is not a complete isolation boundary. For untrusted code, use a worker that can be terminated and enforce independent budgets.

The CSP meta tag blocks external scripts, network connections, frames, objects and base URL overrides. `style-src 'unsafe-inline'` is currently necessary because theme colors are applied through inline CSS custom properties. It weakens style protection and should be removed after themes use external stylesheets. A meta CSP cannot enforce `frame-ancestors`; set the HTTP response header `Content-Security-Policy: frame-ancestors 'none'` on the host. Also consider `X-Content-Type-Options: nosniff` and a restrictive `Referrer-Policy`. Hosting headers cannot be configured from this static workspace.

Errors displayed to users contain messages, not stack traces. Do not rely on client-side controls to protect server resources or secrets.
