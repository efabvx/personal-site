import { useCallback, useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { AppIcon, AppIconName } from './AppIcon';
import { HOUR, RAD, nextNight } from './astronomy';
import { fillScreen, overscanOf } from './fullScreen';
import { SkyRenderer } from './renderer';
import './UnderConstruction.css';
import { SNS } from '@/constants';

const MINUTE = HOUR / 60;
/** 時刻の目盛りで、1 分にあたる長さ。 */
const MINUTE_WIDTH = 1.2;
const INTRO = { hours: 7, duration: 3600 };
const LAND_COLOR = '#020306';

const contacts: { name: AppIconName; url: string }[] = [
  { name: 'メール', url: SNS.MAIL.URL },
  { name: 'X', url: SNS.X.URL },
  { name: 'GitHub', url: SNS.GITHUB.URL },
  { name: 'Instagram', url: SNS.INSTAGRAM.URL },
  { name: 'Qiita', url: SNS.QIITA.URL },
];

type Stage = {
  sky: SkyRenderer;
  base: number;
  offset: number;
  /** 時刻を元に戻す動き。 */
  settling: { from: number; start: number; duration: number } | null;
  /** 1 ミリ秒に進む時間。手を離したあとの惰性。 */
  timeSpeed: number;
  azimuth: number;
  altitude: number;
  home: number;
  /** 1 画素にあたる角度。 */
  pixel: number;
  lookSpeed: [number, number];
  isTouched: boolean;
  isReady: boolean;
  /** 自分で時刻を動かしたか。動かしたら、始まりの動きは出さない。 */
  isTimeChosen: boolean;
};

const clamp = (value: number, low: number, high: number): number =>
  Math.min(high, Math.max(low, value));

/** 宮古島の時刻。0 時からの分で表す。 */
const minutesOf = (time: number): number =>
  Math.floor((time + 9 * HOUR) / MINUTE) % (24 * 60);

const describe = (minutes: number): string =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

/** トップページを作り直している間の表示。画面いっぱいに、今夜の宮古島の空と海を描く。 */
export const UnderConstruction: React.FC = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const page = useRef<HTMLElement>(null);
  const foot = useRef<HTMLElement>(null);
  const slider = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const [time, setTime] = useState(() => nextNight(Date.now()));
  const [isMoved, setIsMoved] = useState(false);
  const [isPlain, setIsPlain] = useState(false);

  useEffect(() => fillScreen(page.current!), []);

  useEffect(() => {
    const isStill = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const base = nextNight(Date.now());
    let sky: SkyRenderer;
    try {
      sky = new SkyRenderer(canvas.current!, base, isStill);
    } catch (error) {
      console.warn(error);
      setIsPlain(true);
      return undefined;
    }
    const current: Stage = {
      sky,
      base,
      offset: isStill ? 0 : -INTRO.hours * HOUR,
      settling: null,
      timeSpeed: 0,
      azimuth: 0,
      altitude: 0,
      home: 0,
      pixel: 0.001,
      lookSpeed: [0, 0],
      isTouched: false,
      isReady: false,
      isTimeChosen: false,
    };
    stage.current = current;

    let isPlaced = false;
    let isStale = true;
    const layout = () => {
      isStale = true;
      // 絵は、見えている範囲（seen）より上下に overscan ずつ長い。
      const [width, seen] = [window.innerWidth, window.innerHeight];
      const overscan = overscanOf();
      const height = seen + 2 * overscan;
      const isTall = seen > width;
      const halfHeight =
        (2 * Math.tan(((isTall ? 76 : 66) * RAD) / 4) * height) / seen;
      const land = clamp(
        (foot.current!.offsetHeight - overscan + (isTall ? 28 : 60)) / seen,
        isTall ? 0.3 : 0.25,
        0.5,
      );
      const horizon = -1 + (2 * (land * seen + overscan)) / height;
      sky.resize(width, height, halfHeight);
      current.pixel = (2 * halfHeight) / height;
      const altitude = 2 * Math.atan((-horizon * halfHeight) / 2);
      const isFirst = !isPlaced;
      isPlaced = true;
      if (isFirst) {
        // 天の川がよく見える向きから始める。
        const best = Array.from({ length: 72 }, (_, index) => index * 5)
          .map((degree) => {
            sky.look(degree * RAD, altitude + 0.12);
            return { degree, appeal: sky.appeal(base) };
          })
          .reduce((a, b) => (b.appeal > a.appeal ? b : a));
        current.azimuth = best.degree * RAD;
        const side = isTall ? 0.12 : 0.42;
        sky.island = current.azimuth + side;
        current.altitude = altitude;
      }
      current.altitude += altitude - (isFirst ? altitude : current.home);
      current.home = altitude;
    };
    layout();
    window.addEventListener('resize', layout);

    let isAlive = true;
    let last = performance.now();
    let frame = 0;
    let shown = 0;
    let drawn = '';
    const target = canvas.current!;
    const stop = () => {
      isAlive = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', layout);
      target.removeEventListener('webglcontextlost', giveUp);
      stage.current = null;
    };
    // 描けなくなったら、写真に替える。
    const giveUp = () => {
      if (!isAlive) return;
      stop();
      setIsPlain(true);
    };
    target.addEventListener('webglcontextlost', giveUp);
    sky.load().then(
      () => {
        if (!isAlive || isStill || current.isTimeChosen) return;
        current.settling = {
          from: current.offset,
          start: performance.now() + 250,
          duration: INTRO.duration,
        };
      },
      (error) => {
        console.warn(error);
        giveUp();
      },
    );

    const step = (now: number) => {
      frame = requestAnimationFrame(step);
      const elapsed = Math.min(80, now - last);
      const isBusy =
        current.isTouched ||
        current.settling !== null ||
        Math.abs(current.timeSpeed) > 1 ||
        Math.hypot(...current.lookSpeed) > 1e-5;
      // 誰も触っていない間は、1 秒に 30 回だけ描く。
      if (!isBusy && !isStale && now - last < 30) return;
      last = now;

      if (current.settling) {
        const { from, start, duration } = current.settling;
        const t = clamp((now - start) / duration, 0, 1);
        current.offset = from * (1 - t) ** 3;
        if (t === 1) current.settling = null;
      } else if (Math.abs(current.timeSpeed) > 1) {
        current.offset += current.timeSpeed * elapsed;
        current.timeSpeed *= Math.exp(-elapsed / 380);
      }
      const live = nextNight(Date.now());
      if (!current.isTouched && current.offset === 0) current.base = live;
      sky.time = current.base + current.offset;

      if (!current.isTouched && Math.hypot(...current.lookSpeed) > 1e-5) {
        current.azimuth += current.lookSpeed[0] * elapsed;
        current.altitude += current.lookSpeed[1] * elapsed;
        const slow = Math.exp(-elapsed / 420);
        current.lookSpeed = [
          current.lookSpeed[0] * slow,
          current.lookSpeed[1] * slow,
        ];
      }
      current.altitude = clamp(current.altitude, current.home - 0.1, 1.4);
      sky.look(current.azimuth, current.altitude);

      if (sky.isLoaded && !current.settling) current.isReady = true;

      if (!isStill && sky.relax(elapsed)) layout();
      // 動きを減らす設定では、変わったときだけ描く。
      const state = [
        Math.floor(sky.time / MINUTE),
        current.azimuth,
        current.altitude,
        sky.isLoaded,
      ].join();
      if (!isStill || isStale || state !== drawn) sky.draw(now, elapsed);
      drawn = state;
      isStale = false;

      const minute = Math.floor(sky.time / MINUTE);
      if (minute !== shown || isBusy) {
        shown = minute;
        setTime(sky.time);
        setIsMoved(current.isReady && Math.abs(current.offset) > MINUTE);
      }
    };
    frame = requestAnimationFrame(step);

    return stop;
  }, []);

  useEffect(() => {
    const [html, { body }] = [document.documentElement, document];
    html.style.background = LAND_COLOR;
    body.style.background = LAND_COLOR;
    return () => {
      html.style.background = '';
      body.style.background = '';
    };
  }, []);

  const place = (event: React.PointerEvent): [number, number] => {
    const box = event.currentTarget.getBoundingClientRect();
    return [
      ((event.clientX - box.left) / box.width) * 2 - 1,
      1 - ((event.clientY - box.top) / box.height) * 2,
    ];
  };

  /** 空を引いて見回す。 */
  const grip = useRef<{
    x: number;
    y: number;
    at: number;
    startX: number;
    startY: number;
    startAt: number;
  } | null>(null);
  const takeSky = (event: React.PointerEvent) => {
    const current = stage.current;
    if (!current || !event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const { clientX: x, clientY: y, timeStamp: at } = event;
    grip.current = { x, y, at, startX: x, startY: y, startAt: at };
    current.isTouched = true;
    current.lookSpeed = [0, 0];
    current.sky.touchSea(...place(event), performance.now(), 1);
  };
  const dragSky = (event: React.PointerEvent) => {
    const current = stage.current;
    // 2 本目の指は見ない。
    if (!current || !event.isPrimary) return;
    // 海の上をなぞると光る。
    current.sky.touchSea(...place(event), performance.now(), 0.7);
    if (!grip.current) return;
    const { clientX: x, clientY: y, timeStamp: at } = event;
    const turn = -(x - grip.current.x) * current.pixel;
    const rise = (y - grip.current.y) * current.pixel;
    const elapsed = Math.max(4, at - grip.current.at);
    current.azimuth += turn;
    current.altitude += rise;
    current.lookSpeed = [
      current.lookSpeed[0] * 0.5 + (turn / elapsed) * 0.5,
      current.lookSpeed[1] * 0.5 + (rise / elapsed) * 0.5,
    ];
    Object.assign(grip.current, { x, y, at });
  };
  const releaseSky = (event: React.PointerEvent) => {
    if (!event.isPrimary) return;
    const [current, held] = [stage.current, grip.current];
    grip.current = null;
    if (!current || !held) return;
    current.isTouched = false;
    if (event.timeStamp - held.at > 90 || current.sky.isStill)
      current.lookSpeed = [0, 0];
    const isTap =
      Math.hypot(event.clientX - held.startX, event.clientY - held.startY) <
        6 && event.timeStamp - held.startAt < 400;
    if (!isTap || event.type === 'pointercancel') return;
    current.lookSpeed = [0, 0];
    const isSea = current.sky.touchSea(...place(event), performance.now(), 1);
    if (!isSea && !current.sky.isStill)
      current.sky.addMeteor(performance.now());
  };

  /** 目盛りを引いて時刻を変える。 */
  const dial = useRef<{ x: number; at: number } | null>(null);
  const takeTime = (event: React.PointerEvent) => {
    const current = stage.current;
    if (!current || !event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dial.current = { x: event.clientX, at: event.timeStamp };
    current.isTouched = true;
    current.isTimeChosen = true;
    current.settling = null;
    current.timeSpeed = 0;
  };
  const dragTime = (event: React.PointerEvent) => {
    const current = stage.current;
    if (!current || !dial.current || !event.isPrimary) return;
    const moved = (-(event.clientX - dial.current.x) / MINUTE_WIDTH) * MINUTE;
    const elapsed = Math.max(4, event.timeStamp - dial.current.at);
    current.offset += moved;
    current.timeSpeed = current.timeSpeed * 0.5 + (moved / elapsed) * 0.5;
    dial.current = { x: event.clientX, at: event.timeStamp };
  };
  const releaseTime = (event: React.PointerEvent) => {
    if (!event.isPrimary) return;
    const [current, held] = [stage.current, dial.current];
    dial.current = null;
    if (!current || !held) return;
    current.isTouched = false;
    if (event.timeStamp - held.at > 90 || current.sky.isStill)
      current.timeSpeed = 0;
  };
  const goHome = useCallback(() => {
    const current = stage.current;
    if (!current) return;
    current.timeSpeed = 0;
    if (current.sky.isStill) current.offset = 0;
    else {
      current.settling = {
        from: current.offset,
        start: performance.now(),
        duration: 1600,
      };
    }
  }, []);
  const pressTime = (event: React.KeyboardEvent) => {
    const current = stage.current;
    const minutes = {
      ArrowRight: 10,
      ArrowUp: 10,
      ArrowLeft: -10,
      ArrowDown: -10,
      PageUp: 60,
      PageDown: -60,
    }[event.key];
    if (!current || (minutes === undefined && event.key !== 'Home')) return;
    event.preventDefault();
    if (minutes === undefined) goHome();
    else {
      current.settling = null;
      current.isTimeChosen = true;
      current.offset += minutes * MINUTE;
      setTime(current.base + current.offset);
    }
  };

  const minutes = minutesOf(time);
  // 昼に開いた人には、今夜の空を見せている。
  const isTonight = nextNight(Date.now()) - Date.now() > MINUTE;
  const seconds = (time % MINUTE) / MINUTE;
  const shift = ((minutes % 60) + seconds) * MINUTE_WIDTH;

  return (
    <main ref={page} className={isPlain ? 'uc is-plain' : 'uc'}>
      <Helmet>
        <title>ただいまサイト改修中 | efabvx</title>
        <meta name="theme-color" content={LAND_COLOR} />
      </Helmet>
      <canvas
        ref={canvas}
        className="uc-sky"
        role="img"
        aria-label="今夜の宮古島の星空と海"
        onPointerDown={takeSky}
        onPointerMove={dragSky}
        onPointerUp={releaseSky}
        onPointerCancel={releaseSky}
      />
      <footer ref={foot} className="uc-foot">
        <div className="uc-about">
          <h1>
            <span>ただいまサイト</span>改修中
          </h1>
          <ul>
            {contacts.map(({ name, url }) => (
              <li key={name}>
                <a href={url} aria-label={name} title={name}>
                  <AppIcon name={name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="uc-time">
          <button
            type="button"
            className="uc-now"
            hidden={!isMoved}
            onClick={() => {
              goHome();
              // ボタンは消えるので、キーボードの位置を目盛りに移す。
              slider.current?.focus({ preventScroll: true });
            }}
          >
            {isTonight ? '今夜に戻す' : '今に戻す'}
          </button>
          <div
            ref={slider}
            className="uc-dial"
            role="slider"
            tabIndex={0}
            aria-label="空の時刻"
            aria-valuemin={0}
            aria-valuemax={1439}
            aria-valuenow={minutes}
            aria-valuetext={describe(minutes)}
            onPointerDown={takeTime}
            onPointerMove={dragTime}
            onPointerUp={releaseTime}
            onPointerCancel={releaseTime}
            onKeyDown={pressTime}
          >
            <span className="uc-clock">{describe(minutes)}</span>
            <span
              className="uc-ruler"
              style={{ '--shift': `${-shift}px` } as React.CSSProperties}
            >
              {[-3, -2, -1, 0, 1, 2, 3, 4].map((hour) => (
                <span
                  key={hour}
                  style={{
                    left: `calc(50% + ${hour * 60 * MINUTE_WIDTH - shift}px)`,
                  }}
                >
                  {(Math.floor(minutes / 60) + hour + 24) % 24}
                </span>
              ))}
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
};
