(async function () {
  const sidebar = document.querySelector('[data-stats-endpoint]');
  if (!sidebar) return;

  const post = document.querySelector('[data-stats-post-path]');
  const metrics = [...sidebar.querySelectorAll('[data-stats-metric]')];
  const isCount = value => Number.isSafeInteger(value) && value >= 0;

  try {
    const url = new URL(sidebar.dataset.statsEndpoint, document.baseURI);
    if (post) url.searchParams.append('paths', post.dataset.statsPostPath);

    const response = await fetch(url, { credentials: 'omit' });
    if (!response.ok) return;

    const stats = await response.json();
    const formatter = new Intl.NumberFormat(document.documentElement.lang || undefined);
    const counts = metrics.map(element => stats[element.dataset.statsMetric]);

    if (counts.every(isCount)) {
      metrics.forEach((element, index) => {
        element.textContent = formatter.format(counts[index]);
      });
      sidebar.hidden = false;
    }

    if (post) {
      const views = stats.pageViews?.[post.dataset.statsPostPath];
      if (isCount(views)) {
        post.querySelector('[data-stats-count]').textContent = formatter.format(views);
        post.hidden = false;
      }
    }
  } catch {
    // Statistics are optional. Keep their slots hidden when the request fails.
  }
})();