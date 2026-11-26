// main.js — start the site. The hash router renders the first page as soon
// as the document is ready, and re-renders on every hash change after that.
// There is no framework here: the router, the views and the charts are plain
// modules, and the page works from static files alone.
import { startRouter } from './router.js';

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startRouter);
} else {
  startRouter();
}
