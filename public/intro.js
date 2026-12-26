// Runs before the first paint. The intro greets people who arrive or reload, not those who move inside the site, follow a link to a section or prefer less motion.
{
  const how = performance.getEntriesByType('navigation')[0]?.type
  const arrives = how === 'reload' || (how !== 'back_forward' && !document.referrer.startsWith(location.origin + '/'))
  const root = document.documentElement
  if (arrives && !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('intro')
  // On a slow connection the intro is not ready in time, so the page shows without it. See "late" in Intro.astro.
  addEventListener('animationend', (e) => { if (e.animationName === 'late') root.classList.remove('intro') })
}
