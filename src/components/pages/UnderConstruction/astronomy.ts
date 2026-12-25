/** 空の向き。`Equatorial` は星と一緒に回り、`Horizontal` は南・西・天頂の順。 */
export type Vector = [number, number, number];

export const RAD = Math.PI / 180;
export const HOUR = 3_600_000;
/** 宮古島の空にする。見ている人の場所は聞かない。 */
const LATITUDE = 24.8 * RAD;
const LONGITUDE = 125.28;
const [SIN, COS] = [Math.sin(LATITUDE), Math.cos(LATITUDE)];

const days = (time: number): number =>
  (time - Date.UTC(2000, 0, 1, 12)) / (24 * HOUR);

/** 恒星時。星空がどれだけ回ったか。 */
export const siderealTime = (time: number): number =>
  (280.46062 + 360.98564737 * days(time) + LONGITUDE) * RAD;

export const equatorial = (
  rightAscension: number,
  declination: number,
): Vector => {
  const [a, d] = [rightAscension * RAD, declination * RAD];
  return [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)];
};

export const toHorizontal = ([x, y, z]: Vector, sidereal: number): Vector => {
  const [s, c] = [Math.sin(sidereal), Math.cos(sidereal)];
  const meridian = x * c + y * s;
  return [meridian * SIN - z * COS, x * s - y * c, meridian * COS + z * SIN];
};

export const toEquatorial = (
  [south, west, up]: Vector,
  sidereal: number,
): Vector => {
  const [s, c] = [Math.sin(sidereal), Math.cos(sidereal)];
  const meridian = south * SIN + up * COS;
  return [
    c * meridian + s * west,
    s * meridian - c * west,
    up * SIN - south * COS,
  ];
};

/** 天の川の真ん中の線。銀経で表す。 */
export const galacticPlane = (longitude: number): Vector => {
  const l = (122.932 - longitude) * RAD;
  const pole = 27.12825 * RAD;
  const rightAscension =
    192.85948 + Math.atan2(Math.sin(l), -Math.sin(pole) * Math.cos(l)) / RAD;
  return equatorial(
    rightAscension,
    Math.asin(Math.cos(pole) * Math.cos(l)) / RAD,
  );
};

/** 太陽の向き。 */
export const sun = (time: number): Vector => {
  const d = days(time);
  const anomaly = (357.529 + 0.98560028 * d) * RAD;
  const longitude =
    (280.459 +
      0.98564736 * d +
      1.915 * Math.sin(anomaly) +
      0.02 * Math.sin(2 * anomaly)) *
    RAD;
  const tilt = 23.439 * RAD;
  const position: Vector = [
    Math.cos(longitude),
    Math.cos(tilt) * Math.sin(longitude),
    Math.sin(tilt) * Math.sin(longitude),
  ];
  return toHorizontal(position, siderealTime(time));
};

/** 星の見える時刻。今が明るければ、次に暗くなる時刻。 */
export const nextNight = (now: number): number => {
  const isDark = (time: number) => sun(time)[2] < Math.sin(-15 * RAD);
  if (isDark(now)) return now;
  // 明るい間は、いつ聞かれても同じ時刻を返す。
  const step = HOUR / 12;
  let time = Math.ceil(now / step) * step;
  while (!isDark(time) && time < now + 24 * HOUR) time += step;
  return time;
};

export const dot = (a: Vector, b: Vector): number =>
  a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export const normalize = (v: Vector): Vector => {
  const length = Math.hypot(...v);
  return [v[0] / length, v[1] / length, v[2] / length];
};

/** 見ている向き。右・上・前。 */
export type Camera = { right: Vector; up: Vector; front: Vector };

/** 方角は南が 0 で、西が正。 */
export const camera = (azimuth: number, altitude: number): Camera => {
  const [sa, ca, sh, ch] = [
    Math.sin(azimuth),
    Math.cos(azimuth),
    Math.sin(altitude),
    Math.cos(altitude),
  ];
  return {
    right: [-sa, ca, 0],
    up: [-ca * sh, -sa * sh, ch],
    front: [ca * ch, sa * ch, sh],
  };
};
