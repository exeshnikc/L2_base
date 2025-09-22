function extractDomain(rawUrl) {
  const cleaned = rawUrl
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '');

  const parts = cleaned.split('.');
  return parts[0];
}

