export const getSafeUrl = (url: string): string => {
  const parsedUrl = new URL(url);

  for (const key of ['apikey', 'api_key']) {
    if (parsedUrl.searchParams.has(key)) {
      parsedUrl.searchParams.set(key, '[REDACTED]');
    }
  }

  return parsedUrl.toString();
}