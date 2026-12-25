import './styles/site.css';
import { renderChrome } from './js/render.js';
import { initBackground } from './js/bg.js';
import { initTouchFx } from './js/touch.js';
import { initRouter } from './js/router.js';

renderChrome();
initBackground();
initTouchFx();
initRouter();
