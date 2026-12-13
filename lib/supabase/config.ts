export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error(
      "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.",
    );
  }

  return { url, publishableKey };
}

function isLocalHostname(hostname: string) {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]"
  );
}

function normalizeUrlOrigin(rawUrl: string) {
  let url: URL;

  try {
    url = new URL(rawUrl);
  } catch (error) {
    throw new Error("SITE_URL must be a valid URL.", {
      cause: error,
    });
  }

  if (url.protocol !== "https:" && !isLocalHostname(url.hostname)) {
    throw new Error("SITE_URL must use HTTPS outside localhost.");
  }

  return url.origin;
}

function getOriginFromHeaders(requestHeaders?: Headers | null): string | null {
  if (!requestHeaders) {
    return null;
  }

  const forwardedHost = requestHeaders
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const host = (forwardedHost || requestHeaders.get("host")?.trim() || "").toLowerCase();

  if (!host || /[\s/@?\\#]/.test(host)) {
    return null;
  }

  const forwardedProto = requestHeaders
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();

  const probe = (() => {
    try {
      return new URL(`http://${host}`);
    } catch {
      return null;
    }
  })();

  if (
    !probe ||
    probe.pathname !== "/" ||
    probe.search !== "" ||
    probe.hash !== "" ||
    probe.username !== "" ||
    probe.password !== ""
  ) {
    return null;
  }

  const isLocal = isLocalHostname(probe.hostname);
  if (isLocal && process.env.VERCEL) {
    return null;
  }

  const protocol = isLocal
    ? forwardedProto === "https"
      ? "https:"
      : "http:"
    : "https:";

  try {
    return new URL(`${protocol}//${host}`).origin;
  } catch {
    return null;
  }
}

export function getSiteOrigin(requestHeaders?: Headers | null) {
  const headerOrigin = getOriginFromHeaders(requestHeaders);
  if (headerOrigin) {
    return headerOrigin;
  }

  const siteUrl = process.env.SITE_URL?.trim();
  if (siteUrl) {
    const parsed = normalizeUrlOrigin(siteUrl);
    const parsedHost = new URL(parsed).hostname;
    if (!process.env.VERCEL || !isLocalHostname(parsedHost)) {
      return parsed;
    }
  }

  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();

  if (vercelHost) {
    const withScheme = vercelHost.startsWith("http")
      ? vercelHost
      : `https://${vercelHost}`;
    return normalizeUrlOrigin(withScheme);
  }

  throw new Error("Set SITE_URL in .env.");
}

export function getSafeRedirectPath(value: string | null | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return "/mi-semana";
  }

  const url = new URL(value, "https://kulinaria.invalid");
  return url.origin === "https://kulinaria.invalid" ? value : "/mi-semana";
}

export function getAuthCallbackUrl(
  nextPath: string,
  requestHeaders?: Headers | null,
) {
  const callbackUrl = new URL("/auth/callback", getSiteOrigin(requestHeaders));
  callbackUrl.searchParams.set("next", getSafeRedirectPath(nextPath));
  return callbackUrl.toString();
}
