import './calma.js';
import { semMovimento } from './viva.js';
const agua = document.querySelector('.f-agua i');
if (agua && !semMovimento) { let y = scrollY * .22, id = 0; const anda = () => { const alvo = scrollY * .22, passo = parseFloat(getComputedStyle(agua).getPropertyValue('--lado-agua')) || 640; y += (alvo - y) * .12; agua.style.transform = `translate3d(0,${(y % passo).toFixed(2)}px,0)`; id = Math.abs(alvo - y) > .2 ? requestAnimationFrame(anda) : 0; };
  addEventListener('scroll', () => { id ||= requestAnimationFrame(anda); }, { passive: true }); anda(); }
const coluna = document.querySelector('div.f-via');
if (coluna) { const fecha = () => { coluna.style.marginBottom = ''; coluna.style.paddingBottom = '0px'; const a = coluna.getBoundingClientRect().height; coluna.style.paddingBottom = `${(Math.ceil(a) - a).toFixed(3)}px`; }; fecha(); document.fonts?.ready.then(fecha); let l = innerWidth; addEventListener('resize', () => { if (l !== innerWidth) { l = innerWidth; fecha(); } }); new ResizeObserver(() => { if (coluna.getBoundingClientRect().height % 1 > .02 && coluna.getBoundingClientRect().height % 1 < .98) fecha(); }).observe(coluna); }
