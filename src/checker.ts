export interface Site {
  name: string;
  url: string;
}

export interface SiteStatus {
  name: string;
  url: string;
  status: 'UP' | 'DOWN';
  statusCode?: number;
  responseTimeMs?: number;
  error?: string;
  checkedAt: string;
}

export async function checkSite(site: Site): Promise<SiteStatus> {
  const start = Date.now();

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(site.url, { signal: controller.signal });
    clearTimeout(timeout);

    return {
      name: site.name,
      url: site.url,
      status: response.ok ? 'UP' : 'DOWN',
      statusCode: response.status,
      responseTimeMs: Date.now() - start,
      checkedAt: new Date().toISOString(),
    };
  } catch (error) {
    return {
      name: site.name,
      url: site.url,
      status: 'DOWN',
      error: error instanceof Error ? error.message : String(error),
      checkedAt: new Date().toISOString(),
    };
  }
}

export async function checkAll(sites: Site[]): Promise<SiteStatus[]> {
  return Promise.all(sites.map(checkSite));
}
