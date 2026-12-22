// The preview receives a query string from the browser's location.search.
export function renderSearchHeading(search) {
  const params = new URLSearchParams(search);
  const term = params.get('q') || 'All items';

  return `<header><h1>Results for ${term}</h1></header>`;
}
