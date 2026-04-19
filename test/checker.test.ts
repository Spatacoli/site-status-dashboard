import { checkSite, checkAll } from '../src/checker';

// Mock fetch globally so tests don't make real network requests
const mockFetch = jest.spyOn(global, 'fetch');

beforeEach(() => {
  mockFetch.mockReset();
});

describe('checkSite', () => {
  it('returns UP for a successful response', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true, status: 200 } as Response);

    const result = await checkSite({ name: 'Google', url: 'https://google.com' });

    expect(result.status).toBe('UP');
    expect(result.statusCode).toBe(200);
    expect(result.responseTimeMs).toBeGreaterThanOrEqual(0);
    expect(result.checkedAt).toBeTruthy();
  });

  it('returns DOWN when fetch throws (network error)', async () => {
    mockFetch.mockRejectedValueOnce(new Error('getaddrinfo ENOTFOUND fake-xyz.invalid'));

    const result = await checkSite({ name: 'Fake', url: 'https://fake-xyz.invalid' });

    expect(result.status).toBe('DOWN');
    expect(result.error).toMatch(/ENOTFOUND|fake-xyz/);
  });

  it('returns DOWN for a non-ok HTTP response', async () => {
    mockFetch.mockResolvedValueOnce({ ok: false, status: 503 } as Response);

    const result = await checkSite({ name: 'Broken', url: 'https://broken.example.com' });

    expect(result.status).toBe('DOWN');
    expect(result.statusCode).toBe(503);
  });

  it('includes the site name and url in the result', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true, status: 200 } as Response);

    const site = { name: 'Google', url: 'https://google.com' };
    const result = await checkSite(site);

    expect(result.name).toBe(site.name);
    expect(result.url).toBe(site.url);
  });
});

describe('checkAll', () => {
  it('returns one result per site', async () => {
    mockFetch.mockResolvedValue({ ok: true, status: 200 } as Response);

    const sites = [
      { name: 'Google', url: 'https://google.com' },
      { name: 'GitHub', url: 'https://github.com' },
    ];
    const results = await checkAll(sites);

    expect(results).toHaveLength(2);
  });

  it('preserves the order of sites', async () => {
    mockFetch.mockResolvedValue({ ok: true, status: 200 } as Response);

    const sites = [
      { name: 'Google', url: 'https://google.com' },
      { name: 'GitHub', url: 'https://github.com' },
    ];
    const results = await checkAll(sites);

    expect(results[0].name).toBe('Google');
    expect(results[1].name).toBe('GitHub');
  });

  it('handles a mix of UP and DOWN sites', async () => {
    mockFetch
      .mockResolvedValueOnce({ ok: true,  status: 200 } as Response)
      .mockRejectedValueOnce(new Error('Network error'));

    const sites = [
      { name: 'Google', url: 'https://google.com' },
      { name: 'Fake',   url: 'https://fake-xyz.invalid' },
    ];
    const results = await checkAll(sites);

    expect(results[0].status).toBe('UP');
    expect(results[1].status).toBe('DOWN');
  });
});
