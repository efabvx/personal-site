/**
 * iPhone の Safari では、画面いっぱいに置いた部品も、上の時計と下のバーの裏までは届かない。
 * 届くのはページの続きだけなので、ページを上下に長くして、その分だけ下げた所で止めておく。
 */

/** はみ出させる長さの上限。iPad で窓を小さくしたときに、長くなりすぎないようにする。 */
const LIMIT = 200;

const isIOS = () =>
  typeof CSS !== 'undefined' && CSS.supports('-webkit-touch-callout', 'none');

/** ページを上下にはみ出させる長さ。時計とバーがどちらの端にあっても足りるように、両方の分を取る。 */
export const overscanOf = () => {
  if (!isIOS()) return 0;
  const { innerWidth, innerHeight, screen } = window;
  // iOS では、横に向けても screen の幅と高さが入れ替わらない。
  const full = (innerWidth > innerHeight ? Math.min : Math.max)(
    screen.width,
    screen.height,
  );
  return Math.min(LIMIT, Math.max(0, full - innerHeight));
};

/** ページを画面の端まで広げて、下げた位置に保つ。 */
export const fillScreen = (page: HTMLElement) => {
  const { scrollRestoration } = window.history;
  window.history.scrollRestoration = 'manual';
  let timer = 0;
  const settle = () => {
    const isZoomed = (window.visualViewport?.scale ?? 1) > 1.01;
    if (!isZoomed && Math.abs(window.scrollY - overscanOf()) > 1)
      window.scrollTo(0, overscanOf());
  };
  // 上の時計を押すとページの頭まで動く。動き終わってから戻す。
  const wait = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(settle, 160);
  };
  const fit = () => {
    page.style.setProperty('--overscan', `${overscanOf()}px`);
    settle();
    wait();
  };
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('pageshow', fit);
  window.addEventListener('scroll', wait, { passive: true });
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener('resize', fit);
    window.removeEventListener('pageshow', fit);
    window.removeEventListener('scroll', wait);
    window.history.scrollRestoration = scrollRestoration;
  };
};
