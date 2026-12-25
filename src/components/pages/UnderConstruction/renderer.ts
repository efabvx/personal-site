import {
  Camera,
  HOUR,
  RAD,
  Vector,
  camera,
  dot,
  galacticPlane,
  normalize,
  siderealTime,
  sun,
  toEquatorial,
  toHorizontal,
} from './astronomy';
import milkyWayUrl from './milkyway.webp';
import {
  METEOR,
  METEOR_LIGHT,
  SCENE,
  SCREEN,
  STAR,
  STAR_LIGHT,
  TRAIL,
  TRAIL_LIGHT,
} from './shaders';
import starsUrl from './stars.bin?url';

/*
 * milkyway.webp: NASA SVS の Deep Star Maps 2020（Gaia DR2: ESA/Gaia/DPAC）を縮めて、星の粒をならした物。
 *   https://svs.gsfc.nasa.gov/4851/
 * stars.bin: Yale Bright Star Catalogue の 8,183 個。1 個 6 バイト。
 */

/** 跡を引かせる星の数。明るい順。 */
const TRAILS = 2600;
const TRAIL_STEPS = 40;
/** 描く画素の数の上限。 */
const MAX_PIXELS = 3_600_000;
/** 海に映す星の数。明るい順。 */
const MIRRORED = 160;
/** 一度に光らせる海の場所の数。 */
const GLOWS = 12;

type Glow = { x: number; y: number; born: number; strength: number };
type Meteor = { from: Vector; to: Vector; born: number; life: number };

const compile = (
  gl: WebGL2RenderingContext,
  vertex: string,
  fragment: string,
) => {
  const program = gl.createProgram()!;
  [
    [gl.VERTEX_SHADER, vertex] as const,
    [gl.FRAGMENT_SHADER, fragment] as const,
  ].forEach(([type, source]) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const logs = (gl.getAttachedShaders(program) ?? []).map((shader) =>
      gl.getShaderInfoLog(shader),
    );
    throw new Error([gl.getProgramInfoLog(program), ...logs].join('\n'));
  }
  const places = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!places.has(name))
      places.set(name, gl.getUniformLocation(program, name));
    return places.get(name) ?? null;
  };
  return { program, at };
};
type Program = ReturnType<typeof compile>;

const loadImage = async (url: string): Promise<HTMLImageElement> => {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
};

/** 画面いっぱいの夜空と海。 */
export class SkyRenderer {
  /** 見ている時刻。 */
  time: number;
  isStill: boolean;

  private readonly gl: WebGL2RenderingContext;
  private readonly programs: Record<
    'scene' | 'star' | 'trail' | 'meteor',
    Program
  >;
  private starArray: WebGLVertexArrayObject | null = null;
  private trailArray: WebGLVertexArrayObject | null = null;
  private starCount = 0;
  private meteors: Meteor[] = [];
  private nextMeteor = 6000;
  private glows: Glow[] = [];
  private trailedTime: number;
  private reveal = 0;
  private half: [number, number] = [1, 1];
  private shift = 0;
  /** 島の方角。 */
  island = 0;
  private view: Camera = camera(0, 0);
  private size: [number, number] = [1, 1];
  private dpr = 1;
  private scale = 1;
  private slow = 0;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    start: number,
    isStill: boolean,
  ) {
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
    });
    if (!gl) throw new Error('WebGL2 を使えない');
    this.gl = gl;
    this.time = start;
    this.trailedTime = start;
    this.isStill = isStill;
    this.programs = {
      scene: compile(gl, SCREEN, SCENE),
      star: compile(gl, STAR, STAR_LIGHT),
      trail: compile(gl, TRAIL, TRAIL_LIGHT),
      meteor: compile(gl, METEOR, METEOR_LIGHT),
    };
  }

  async load(): Promise<void> {
    const { gl } = this;
    const [stars, image] = await Promise.all([
      fetch(starsUrl).then((response) => {
        if (!response.ok)
          throw new Error(`星の一覧を読めない（${response.status}）`);
        return response.arrayBuffer();
      }),
      loadImage(milkyWayUrl),
    ]);
    const buffer = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, stars, gl.STATIC_DRAW);
    this.starArray = this.describeStars(buffer, 0);
    this.trailArray = this.describeStars(buffer, 1);
    this.starCount = stars.byteLength / 6;
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  get isLoaded(): boolean {
    return this.starCount > 0;
  }

  private describeStars(
    buffer: WebGLBuffer,
    divisor: number,
  ): WebGLVertexArrayObject {
    const { gl } = this;
    const array = gl.createVertexArray()!;
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 1, gl.UNSIGNED_SHORT, true, 6, 0);
    gl.vertexAttribDivisor(0, divisor);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.UNSIGNED_BYTE, true, 6, 4);
    gl.vertexAttribDivisor(1, divisor);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.SHORT, true, 6, 2);
    gl.vertexAttribDivisor(2, divisor);
    return array;
  }

  resize(width: number, height: number, halfHeight: number): void {
    // 広い画面では細かさを抑えて、電池と熱を節約する。
    const limit = Math.sqrt(MAX_PIXELS / (width * height));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2, limit) * this.scale;
    this.size = [Math.round(width * this.dpr), Math.round(height * this.dpr)];
    [this.canvas.width, this.canvas.height] = this.size;
    this.half = [(halfHeight * width) / height, halfHeight];
  }

  look(azimuth: number, altitude: number): void {
    this.view = camera(azimuth, 0);
    this.shift = 2 * Math.tan(altitude / 2);
  }

  /** 画面の上の位置（-1 から 1、右と上が正）から、空の向きを求める。 */
  directionAt(x: number, y: number): Vector {
    const [px, py] = [x * this.half[0], y * this.half[1] + this.shift];
    const r = (px * px + py * py) / 4;
    const z = (1 - r) / (1 + r);
    const [vx, vy] = [(px * (1 + z)) / 2, (py * (1 + z)) / 2];
    const { right, up, front } = this.view;
    return [0, 1, 2].map(
      (axis) => vx * right[axis]! + vy * up[axis]! + z * front[axis]!,
    ) as Vector;
  }

  /** 今の向きの見ごたえ。天の川が高く見えて、濃いほど高い。 */
  appeal(time: number): number {
    const sidereal = siderealTime(time);
    // 天の川の真ん中を 6 度ごとに見る。いて座に近いほど明るい。
    return Array.from({ length: 60 }, (_, index) => index * 6).reduce(
      (sum, longitude) => {
        const direction = toHorizontal(galacticPlane(longitude), sidereal);
        const near = dot(direction, this.directionAt(0, 0));
        const away = Math.min(longitude, 360 - longitude);
        return (
          sum +
          (direction[2] > 0.05 && near > 0.6
            ? near * (1 + 2 * Math.exp(-((away / 60) ** 2)))
            : 0)
        );
      },
      0,
    );
  }

  /** 海の上の位置を光らせる。空を指していれば何もせず `false`。 */
  touchSea(x: number, y: number, now: number, strength: number): boolean {
    const [south, west, up] = this.directionAt(x, y);
    if (up > -0.012) return false;
    const [px, py] = [(south / -up) * 3, (west / -up) * 3];
    const last = this.glows[this.glows.length - 1];
    // なぞっている間は、少し離れてから次を光らせる。
    const isNear =
      last &&
      now - last.born < 600 &&
      Math.hypot(px - last.x, py - last.y) < 0.5 + Math.hypot(px, py) * 0.05;
    if (isNear && strength < 1) return true;
    this.glows = [
      ...this.glows.slice(1 - GLOWS),
      { x: px, y: py, born: now, strength },
    ];
    return true;
  }

  addMeteor(now: number): void {
    const sidereal = siderealTime(this.time);
    const [x, y] = [Math.random() * 1.6 - 0.8, 0.45 + Math.random() * 0.5];
    const angle = (200 + Math.random() * 140) * RAD;
    const length = 0.35 + Math.random() * 0.45;
    const aspect = this.half[1] / this.half[0];
    this.meteors.push({
      from: toEquatorial(this.directionAt(x, y), sidereal),
      to: toEquatorial(
        this.directionAt(
          x + Math.cos(angle) * length * aspect,
          y + Math.sin(angle) * length,
        ),
        sidereal,
      ),
      born: now,
      life: 500 + length * 900,
    });
  }

  private use(program: Program, now: number): void {
    const { gl, view } = this;
    const { at } = program;
    gl.useProgram(program.program);
    gl.uniformMatrix3fv(
      at('uView'),
      false,
      [0, 1, 2].flatMap((axis) => [
        view.right[axis]!,
        view.up[axis]!,
        view.front[axis]!,
      ]),
    );
    gl.uniform1f(at('uSidereal'), siderealTime(this.time) % (2 * Math.PI));
    gl.uniform2f(at('uHalf'), ...this.half);
    gl.uniform1f(at('uShift'), this.shift);
    gl.uniform2f(at('uSize'), ...this.size);
    gl.uniform1f(at('uDpr'), this.dpr);
    gl.uniform1f(at('uTime'), this.isStill ? 1 : (now / 1000) % 3600);
    gl.uniform3f(at('uSun'), ...sun(this.time));
    gl.uniform1f(at('uReveal'), this.reveal);
  }

  draw(now: number, elapsed: number): void {
    const { gl, programs } = this;
    if (this.isLoaded)
      this.reveal = this.isStill
        ? 1
        : Math.min(1, this.reveal + elapsed / 1400);
    // 跡は、見ている時刻に少し遅れて付いてくる。
    this.trailedTime +=
      (this.time - this.trailedTime) * (1 - Math.exp(-elapsed / 520));
    if (this.isStill) this.trailedTime = this.time;
    const trail = ((this.time - this.trailedTime) / HOUR) * 15.041 * RAD;
    this.nextMeteor -= elapsed;
    if (this.nextMeteor < 0 && !this.isStill && sun(this.time)[2] < -0.2) {
      this.addMeteor(now);
      this.nextMeteor = 7000 + Math.random() * 14000;
    }

    gl.viewport(0, 0, ...this.size);
    gl.bindVertexArray(null);
    gl.disable(gl.BLEND);
    this.use(programs.scene, now);
    gl.uniform1f(programs.scene.at('uIsland'), this.island);
    this.glows = this.glows.filter(({ born }) => now - born < 6000);
    gl.uniform4fv(
      programs.scene.at('uGlow'),
      Array.from({ length: GLOWS }, (_, index) => {
        const glow = this.glows[index];
        return glow
          ? [glow.x, glow.y, (now - glow.born) / 1000, glow.strength]
          : [0, 0, 0, 0];
      }).flat(),
    );
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    if (this.starArray && this.trailArray) {
      if (Math.abs(trail) > 0.0015) {
        this.use(programs.trail, now);
        gl.uniform1f(
          programs.trail.at('uTrail'),
          Math.max(-2.4, Math.min(2.4, trail)),
        );
        gl.uniform1f(programs.trail.at('uSteps'), TRAIL_STEPS);
        gl.bindVertexArray(this.trailArray);
        gl.drawArraysInstanced(
          gl.TRIANGLE_STRIP,
          0,
          (TRAIL_STEPS + 1) * 2,
          TRAILS,
        );
      }
      this.use(programs.star, now);
      gl.bindVertexArray(this.starArray);
      gl.uniform1f(programs.star.at('uMirror'), 0);
      gl.drawArrays(gl.POINTS, 0, this.starCount);
      gl.uniform1f(programs.star.at('uMirror'), 1);
      gl.drawArrays(gl.POINTS, 0, MIRRORED);
    }
    this.drawMeteors(now);
  }

  private drawMeteors(now: number): void {
    const { gl } = this;
    const { at } = this.programs.meteor;
    this.meteors = this.meteors.filter(
      ({ born, life }) => now - born < life * 1.7,
    );
    if (this.meteors.length === 0) return;
    this.use(this.programs.meteor, now);
    gl.bindVertexArray(null);
    this.meteors.forEach(({ from, to, born, life }) => {
      const t = Math.max(0, Math.min(1, (now - born) / life));
      const fade = Math.max(
        0,
        1 - Math.max(0, now - born - life * 0.55) / (life * 1.1),
      );
      const mix = (k: number) =>
        normalize(from.map((v, axis) => v + (to[axis]! - v) * k) as Vector);
      gl.uniform3f(at('uFrom'), ...mix(Math.max(0, t - 0.55)));
      gl.uniform3f(at('uTo'), ...mix(t + 0.001));
      gl.uniform1f(at('uStrength'), fade ** 2);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
  }

  /** 描くのが間に合わない端末では、細かさを落とす。落としたら `true`。 */
  relax(elapsed: number): boolean {
    // 待っている間と低電力モードでは 1 秒に 30 回なので、それより遅いときだけ数える。
    this.slow = elapsed > 45 ? this.slow + 1 : Math.max(0, this.slow - 0.25);
    if (this.slow < 24 || this.scale < 0.6) return false;
    this.slow = 0;
    this.scale *= 0.8;
    return true;
  }
}
