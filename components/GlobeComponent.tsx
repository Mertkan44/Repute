"use client";

import { useMedia } from "@/hooks/useMedia";
import { useEffect, useRef, useState } from "react";

type TopoArc = number[][];
type TopoGeometry =
  | {
      type: "GeometryCollection";
      geometries: TopoGeometry[];
    }
  | {
      type: "MultiPolygon";
      arcs: number[][][];
    }
  | {
      type: "Polygon";
      arcs: number[][];
    };
type Topology = {
  transform: {
    scale: [number, number];
    translate: [number, number];
  };
  arcs: TopoArc[];
  objects: Record<string, TopoGeometry>;
};
type CobeGlobe = {
  update: (props: { phi: number; theta: number }) => void;
  destroy: () => void;
};
type CobeModule = {
  default: (
    canvas: HTMLCanvasElement,
    options: {
      devicePixelRatio: number;
      width: number;
      height: number;
      phi: number;
      theta: number;
      dark: number;
      diffuse: number;
      mapSamples: number;
      mapBrightness: number;
      baseColor: [number, number, number];
      markerColor: [number, number, number];
      glowColor: [number, number, number];
      markers: Array<{ location: [number, number]; size: number }>;
    }
  ) => CobeGlobe;
};
type KillableCanvas = HTMLCanvasElement & {
  __kill?: () => void;
};

/* ── Minimal TopoJSON → coordinate rings decoder ── */
function decodeTopo(topo: Topology, objName: string): number[][][] {
  const { scale, translate } = topo.transform;
  const decoded: number[][][] = topo.arcs.map((arc: number[][]) => {
    let x = 0,
      y = 0;
    return arc.map(([dx, dy]: number[]) => {
      x += dx;
      y += dy;
      return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
    });
  });

  const rings: number[][][] = [];
  function walk(g: TopoGeometry) {
    if (g.type === "GeometryCollection") return g.geometries.forEach(walk);
    if (!g.arcs) return;
    const groups = g.type === "MultiPolygon" ? g.arcs.flat() : g.arcs;
    groups.forEach((ring: number[]) => {
      const pts: number[][] = [];
      ring.forEach((i: number) => {
        const rev = i < 0;
        const a = decoded[rev ? ~i : i];
        (rev ? [...a].reverse() : a).forEach((p) => pts.push(p));
      });
      rings.push(pts);
    });
  }
  walk(topo.objects[objName]);
  return rings;
}

/* ── Orthographic projection (matches cobe internally) ── */
const D = Math.PI / 180;
const R = 0.8;

function proj(
  lat: number,
  lon: number,
  phi: number,
  theta: number
): { x: number; y: number; v: boolean } {
  const cl = Math.cos(lat * D),
    sl = Math.sin(lat * D);
  const cn = Math.cos(lon * D),
    sn = Math.sin(lon * D);
  const sx = cl * cn * R,
    sy = sl * R,
    sz = -cl * sn * R;
  const cp = Math.cos(phi),
    sp = Math.sin(phi);
  const ct = Math.cos(theta),
    st = Math.sin(theta);
  const xr = cp * sx + sp * sz;
  const yr = sp * st * sx + ct * sy - cp * st * sz;
  const zr = -sp * ct * sx + st * sy + cp * ct * sz;
  return { x: (xr + 1) / 2, y: (-yr + 1) / 2, v: zr > 0.005 };
}

/* ── Graticule lines ── */
function graticule(): number[][][] {
  const L: number[][][] = [];
  for (let lat = -80; lat <= 80; lat += 20) {
    const l: number[][] = [];
    for (let lon = -180; lon <= 180; lon += 3) l.push([lat, lon]);
    L.push(l);
  }
  for (let lon = -180; lon < 180; lon += 20) {
    const l: number[][] = [];
    for (let lat = -90; lat <= 90; lat += 3) l.push([lat, lon]);
    L.push(l);
  }
  return L;
}

/* ── Draw projected lines on 2D canvas ── */
function drawLines(
  ctx: CanvasRenderingContext2D,
  lines: number[][][],
  phi: number,
  theta: number,
  sz: number,
  color: string,
  lw: number,
  lonLat = false
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  for (const line of lines) {
    ctx.beginPath();
    let pen = false;
    for (const pt of line) {
      const p = proj(lonLat ? pt[1] : pt[0], lonLat ? pt[0] : pt[1], phi, theta);
      if (p.v) {
        const px = p.x * sz,
          py = p.y * sz;
        if (!pen) {
          ctx.moveTo(px, py);
          pen = true;
        } else ctx.lineTo(px, py);
      } else if (pen) {
        ctx.stroke();
        ctx.beginPath();
        pen = false;
      }
    }
    if (pen) ctx.stroke();
  }
}

/* ── Component ── */
export default function GlobeComponent({
  size,
  ratio = 1,
}: { size?: number; ratio?: number } = {}) {
  const draw = useRef<(() => void) | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  /* Rendered at a fixed 800px before, which is over twice the width of a phone
     — the globe ended up cropped instead of framed. */
  const [box, setBox] = useState(size ?? 800);
  const ptrRef = useRef<{ x: number; y: number } | null>(null);
  /* Centring longitude L requires phi = -PI/2 - L(rad); for Istanbul (28.98°E)
     that is -2.0766. Theta sits below Istanbul's latitude on purpose so the city
     lands in the upper half — the globe is cropped at the card's bottom edge. */
  const phiRef = useRef(-2.0766);
  const thetaRef = useRef(0.45);
  const coastRef = useRef<number[][][]>([]);
  const gratRef = useRef(graticule());

  const motion = useMedia("(prefers-reduced-motion: no-preference)");

  /* Track the parent's width when no explicit size is given, so the globe fills
     its card on phones instead of overflowing it. */
  useEffect(() => {
    if (size) return;
    /* Explicit marker rather than walking parents: the globe's own wrapper is
       sized by `box`, so measuring an ancestor by position would be circular. */
    const el = canvasRef.current?.closest("[data-globe-frame]") as HTMLElement | null;
    if (!el) return;
    const measure = () => {
      const w = el.getBoundingClientRect().width * ratio;
      if (w > 0) setBox(Math.round(Math.min(Math.max(w, 260), 900)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [size, ratio]);

  /* Cobe globe + overlay render loop */
  useEffect(() => {
    const canvas = canvasRef.current;
    const overlay = overlayRef.current;
    if (!canvas || !overlay) return;

    canvas.style.cursor = "grab";
    const ctx = overlay.getContext("2d");
    if (!ctx) return;
    const overlayCtx = ctx;
    const SZ = box;
    overlay.width = SZ * 2;
    overlay.height = SZ * 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(2, 2);

    let raf = 0;
    let dead = false;
    let visible = false;
    let tickFn: (() => void) | null = null;

    const start = () => {
      if (raf || !tickFn) return;
      raf = requestAnimationFrame(tickFn);
    };
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    let loaded = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          visible = e.isIntersecting;
          if (visible && !loaded) {
            loaded = true;
            void load().catch(() => { if (!dead) setUnavailable(true); });
          }
          if (visible) start();
          else stop();
        }
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    const load = async () => {
      const [mod, land] = await Promise.all([import("cobe"), import("world-atlas/land-110m.json")]);
      if (dead) return;
      coastRef.current = decodeTopo(land.default as unknown as Topology, "land");
      const globe = (mod as CobeModule).default(canvas, {
        devicePixelRatio: 2,
        width: SZ * 2,
        height: SZ * 2,
        phi: phiRef.current,
        theta: thetaRef.current,
        dark: 1,
        diffuse: 1.2,
        mapSamples: 24000,
        mapBrightness: 10,
        baseColor: [0.4, 0.4, 0.4],
        markerColor: [0.85, 0.25, 0.04],
        glowColor: [0.15, 0.15, 0.15],
        markers: [{ location: [41.0082, 28.9784], size: 0.06 }],
      });

      tickFn = function tick() {
        if (dead || !visible) {
          raf = 0;
          return;
        }
        if (motion && !ptrRef.current) phiRef.current += 0.002;
        globe.update({ phi: phiRef.current, theta: thetaRef.current });

        /* overlay */
        overlayCtx.clearRect(0, 0, SZ, SZ);
        drawLines(overlayCtx, gratRef.current, phiRef.current, thetaRef.current, SZ, "rgba(255,255,255,0.07)", 0.5);
        if (coastRef.current.length)
          drawLines(overlayCtx, coastRef.current, phiRef.current, thetaRef.current, SZ, "rgba(255,255,255,0.25)", 0.8, true);

        raf = motion ? requestAnimationFrame(tickFn!) : 0;
      };
      draw.current = start;
      if (visible) start();

      (canvas as KillableCanvas).__kill = () => {
        dead = true;
        stop();
        globe.destroy();
      };
    };

    return () => {
      dead = true;
      io.disconnect();
      draw.current = null;
      stop();
      (canvas as KillableCanvas).__kill?.();
    };
  }, [box, motion]);

  if (unavailable) return <span className="text-white/80">Istanbul · 41° N, 29° E</span>;

  return (
    <div style={{ position: "relative", width: box, height: box }}>
      <canvas
        ref={canvasRef}
        style={{ width: box, height: box, display: "block" }}
        onPointerDown={(e) => {
          ptrRef.current = { x: e.clientX, y: e.clientY };
          /* Capture so a drag keeps working past the canvas edge */
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.style.cursor = "grabbing";
        }}
        onPointerUp={(e) => {
          ptrRef.current = null;
          e.currentTarget.releasePointerCapture(e.pointerId);
          e.currentTarget.style.cursor = "grab";
        }}
        onPointerCancel={() => {
          ptrRef.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onPointerMove={(e) => {
          if (!ptrRef.current) return;
          const dx = e.clientX - ptrRef.current.x;
          const dy = e.clientY - ptrRef.current.y;
          /* Raising phi moves the surface right, so a rightward drag adds to it —
             the previous subtraction made the globe fight the pointer. */
          if (!motion) draw.current?.();
          phiRef.current += dx * 0.005;
          thetaRef.current = Math.max(
            -1,
            Math.min(1, thetaRef.current + dy * 0.005)
          );
          ptrRef.current = { x: e.clientX, y: e.clientY };
        }}
      />
      <canvas
        ref={overlayRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: box,
          height: box,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
