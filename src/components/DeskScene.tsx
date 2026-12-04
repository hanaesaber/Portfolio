"use client";

// Hero 3D layer: soft, toy-like desk objects (a scarlet folder, a pointer cursor, a pencil,
// a scarlet binder clip, sparkles) scattered around the cover sheet. Each one has motion that
// fits what it is: the cursor "clicks", the pencil rocks, the folder bobs, sparkles twinkle.
// All tilt toward the pointer, and a click flips one around.

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Outlines, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// Palette: Aegean Sky, Sandy Linen, Scarlet Bikini.
const INK = "#13233a";
const HIGHLIGHT = "#d91a2a";
const HIGHLIGHT_DEEP = "#a8121f";
const POP = "#d91a2a";
const SKY = "#9cc3ea";
const PAPER = "#f5f0e8";

type Kind = "folder" | "cursor" | "pencil" | "clip" | "sparklePop" | "sparkleHighlight";

// u/v place an object relative to the cover sheet: (0,0) is its center, ±0.5 its edges, v up.
// size is a fraction of the sheet's width; rot is the resting z-rotation in radians.
type Placement = { kind: Kind; u: number; v: number; size: number; rot: number; delay: number };

// Native width of each model in its own units, so `size` maps to an on-screen width.
const NATIVE_WIDTH: Record<Kind, number> = {
  folder: 1.65,
  cursor: 0.8,
  pencil: 2.4,
  clip: 1.0,
  sparklePop: 2,
  sparkleHighlight: 2,
};

const WIDE: Placement[] = [
  { kind: "folder", u: -0.47, v: 0.44, size: 0.15, rot: 0.18, delay: 0.9 },
  { kind: "clip", u: 0.44, v: 0.53, size: 0.07, rot: -0.12, delay: 1.0 },
  { kind: "pencil", u: -0.5, v: -0.44, size: 0.2, rot: 0.75, delay: 1.1 },
  { kind: "cursor", u: 0.04, v: -0.26, size: 0.045, rot: 0.1, delay: 1.3 },
  { kind: "sparklePop", u: 0.53, v: -0.12, size: 0.045, rot: 0.2, delay: 1.2 },
  { kind: "sparkleHighlight", u: -0.54, v: 0.04, size: 0.035, rot: -0.1, delay: 1.25 },
];

const TALL: Placement[] = [
  { kind: "folder", u: 0.36, v: 0.5, size: 0.3, rot: -0.15, delay: 0.9 },
  { kind: "pencil", u: -0.3, v: -0.52, size: 0.42, rot: 0.5, delay: 1.1 },
  { kind: "sparklePop", u: -0.44, v: 0.49, size: 0.1, rot: 0.2, delay: 1.2 },
  { kind: "cursor", u: 0.38, v: -0.47, size: 0.1, rot: 0.1, delay: 1.3 },
];

// ---------- models ----------

function Folder() {
  return (
    <group>
      <RoundedBox args={[1.6, 1.15, 0.06]} radius={0.03} position={[0, 0, -0.06]}>
        <meshStandardMaterial color={HIGHLIGHT_DEEP} roughness={0.55} />
      </RoundedBox>
      <RoundedBox args={[0.6, 0.22, 0.06]} radius={0.03} position={[-0.45, 0.62, -0.06]}>
        <meshStandardMaterial color={HIGHLIGHT_DEEP} roughness={0.55} />
      </RoundedBox>
      <RoundedBox args={[1.4, 1.0, 0.02]} radius={0.01} position={[0.04, 0.14, 0]} rotation={[0, 0, 0.05]}>
        <meshStandardMaterial color={PAPER} roughness={0.8} />
      </RoundedBox>
      <RoundedBox args={[1.32, 0.95, 0.02]} radius={0.01} position={[0.1, 0.2, 0.025]} rotation={[0, 0, -0.07]}>
        <meshStandardMaterial color={SKY} roughness={0.8} />
      </RoundedBox>
      {/* Front flap, hinged at the bottom and tipped slightly open */}
      <group position={[0, -0.575, 0.06]} rotation={[-0.32, 0, 0]}>
        <RoundedBox args={[1.64, 1.02, 0.06]} radius={0.03} position={[0, 0.51, 0]}>
          <meshStandardMaterial color={HIGHLIGHT} roughness={0.5} />
        </RoundedBox>
      </group>
    </group>
  );
}

function useCursorGeometry() {
  return useMemo(() => {
    const pts: [number, number][] = [
      [4, 3], [35, 26], [21, 28], [29, 43], [22, 46], [14, 31], [4, 40],
    ];
    const shape = new THREE.Shape();
    pts.forEach(([x, y], i) => {
      const px = x / 40;
      const py = -y / 40;
      if (i === 0) shape.moveTo(px, py);
      else shape.lineTo(px, py);
    });
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
    geo.center();
    return geo;
  }, []);
}

function CursorModel() {
  const geo = useCursorGeometry();
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={HIGHLIGHT} roughness={0.4} />
      {/* drei's thickness is in pixels when screenspace is false (the default) */}
      <Outlines thickness={3} color={INK} />
    </mesh>
  );
}

function Pencil() {
  // Built along +y (tip up), centered on the body.
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.13, 0.13, 1.6, 6]} />
        <meshStandardMaterial color={HIGHLIGHT} roughness={0.45} flatShading />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <coneGeometry args={[0.13, 0.3, 6]} />
        <meshStandardMaterial color="#efc58f" roughness={0.8} flatShading />
      </mesh>
      <mesh position={[0, 1.07, 0]}>
        <coneGeometry args={[0.045, 0.1, 12]} />
        <meshStandardMaterial color={INK} roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.88, 0]}>
        <cylinderGeometry args={[0.135, 0.135, 0.16, 20]} />
        <meshStandardMaterial color="#b9c1d0" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, -1.06, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.2, 20]} />
        <meshStandardMaterial color={POP} roughness={0.6} />
      </mesh>
    </group>
  );
}

function Clip() {
  const { body, wire } = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.5, 0.25);
    s.lineTo(0.5, 0.25);
    s.lineTo(0.4, -0.3);
    s.lineTo(-0.4, -0.3);
    s.closePath();
    const bodyGeo = new THREE.ExtrudeGeometry(s, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    bodyGeo.center();
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.3, 0.2, 0),
      new THREE.Vector3(-0.29, 0.62, 0),
      new THREE.Vector3(0, 0.74, 0),
      new THREE.Vector3(0.29, 0.62, 0),
      new THREE.Vector3(0.3, 0.2, 0),
    ]);
    const wireGeo = new THREE.TubeGeometry(curve, 40, 0.028, 8, false);
    return { body: bodyGeo, wire: wireGeo };
  }, []);
  useEffect(
    () => () => {
      body.dispose();
      wire.dispose();
    },
    [body, wire],
  );
  return (
    <group position={[0, -0.2, 0]}>
      <mesh geometry={body}>
        <meshStandardMaterial color={POP} roughness={0.4} />
      </mesh>
      <mesh geometry={wire} position={[0, 0, 0.06]}>
        <meshStandardMaterial color="#c3cad8" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh geometry={wire} position={[0, 0, -0.06]} rotation={[0.25, 0, 0]}>
        <meshStandardMaterial color="#c3cad8" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function useSparkleGeometry() {
  return useMemo(() => {
    const c = 0.12;
    const s = new THREE.Shape();
    s.moveTo(0, 1);
    s.quadraticCurveTo(c, c, 1, 0);
    s.quadraticCurveTo(c, -c, 0, -1);
    s.quadraticCurveTo(-c, -c, -1, 0);
    s.quadraticCurveTo(-c, c, 0, 1);
    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.25,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.05,
      bevelSegments: 3,
      curveSegments: 24,
    });
    geo.center();
    return geo;
  }, []);
}

function SparkleModel({ color }: { color: string }) {
  const geo = useSparkleGeometry();
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={color} roughness={0.35} />
    </mesh>
  );
}

function Model({ kind }: { kind: Kind }) {
  switch (kind) {
    case "folder":
      return <Folder />;
    case "cursor":
      return <CursorModel />;
    case "pencil":
      return <Pencil />;
    case "clip":
      return <Clip />;
    case "sparklePop":
      return <SparkleModel color={POP} />;
    case "sparkleHighlight":
      return <SparkleModel color={HIGHLIGHT} />;
  }
}

// ---------- motion ----------

function easeOutBack(p: number) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
}

type FloatingProps = {
  place: Placement;
  index: number;
  unit: number;
  baseX: number;
  baseY: number;
  reduced: boolean;
};

function Floating({ place, index, unit, baseX, baseY, reduced }: FloatingProps) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const spinTarget = useRef(0);
  const hover = useRef(0);
  const [hovered, setHovered] = useState(false);

  const phase = index * 1.9;
  const baseScale = (place.size * unit) / NATIVE_WIDTH[place.kind];

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const live = reduced ? 0 : 1;

    const appear = reduced ? 1 : THREE.MathUtils.clamp((t - place.delay) / 0.7, 0, 1);
    hover.current = THREE.MathUtils.damp(hover.current, hovered ? 1 : 0, 8, delta);
    spin.current = THREE.MathUtils.damp(spin.current, spinTarget.current, 3.5, delta);

    let scale = 1;
    let dx = 0;
    let dy = Math.sin(t * 0.8 + phase) * 0.012 * unit * live; // gentle bob for everything
    let rz = 0;

    switch (place.kind) {
      case "cursor": {
        // Abrupt "click": a short press toward the tip every ~2.4s, then rest.
        const p = (t * 0.42 + phase) % 1;
        const press = p < 0.1 ? Math.sin((p / 0.1) * Math.PI) : 0;
        dx = -press * 0.012 * unit * live;
        dy = press * 0.012 * unit * live;
        scale = 1 - press * 0.12 * live;
        break;
      }
      case "pencil":
        rz = Math.sin(t * 0.9 + phase) * 0.07 * live;
        break;
      case "sparklePop":
      case "sparkleHighlight":
        scale = 1 + Math.sin(t * 2.2 + phase) * 0.14 * live;
        rz = t * 0.3 * live;
        break;
      default:
        rz = Math.sin(t * 0.6 + phase) * 0.05 * live;
    }

    g.scale.setScalar(Math.max(easeOutBack(appear) * baseScale * scale * (1 + hover.current * 0.08), 0.0001));
    g.position.set(baseX + dx, baseY + dy, 0);
    g.rotation.z = place.rot + rz;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.4, 4, delta);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, state.pointer.x * 0.5 + spin.current, 4, delta);
  });

  return (
    <group
      ref={group}
      position={[baseX, baseY, 0]}
      scale={0.0001}
      onClick={(e) => {
        e.stopPropagation();
        spinTarget.current += Math.PI * 2;
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <Model kind={place.kind} />
    </group>
  );
}

// ---------- layout ----------

type AnchorRect = { x: number; y: number; w: number; h: number };

/**
 * The anchor's layout box in canvas pixels (the canvas fills the hero <header>).
 * Uses offsets rather than getBoundingClientRect so the intro tween's transforms
 * don't shift the objects.
 */
function useAnchorRect(anchor: React.RefObject<HTMLElement | null>) {
  const size = useThree((s) => s.size);
  const [rect, setRect] = useState<AnchorRect | null>(null);

  useEffect(() => {
    const el = anchor.current;
    const host = el?.closest("header");
    if (!el || !host) return;
    const measure = () => {
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = el;
      while (node && node !== host) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      setRect({ x, y, w: el.offsetWidth, h: el.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(host);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [anchor, size.width, size.height]);

  return rect;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

function DeskObjects({ reduced, anchor }: { reduced: boolean; anchor: React.RefObject<HTMLElement | null> }) {
  const viewport = useThree((s) => s.viewport);
  const size = useThree((s) => s.size);
  const rect = useAnchorRect(anchor);

  if (!rect || size.width === 0 || size.height === 0) return null;

  // Matches the md breakpoint where the cover switches to two columns.
  const tall = size.width < 768;
  const layout = tall ? TALL : WIDE;

  const pxToWorld = viewport.width / size.width;
  const sheetW = rect.w * pxToWorld;
  const sheetH = rect.h * pxToWorld;
  const cx = (rect.x + rect.w / 2 - size.width / 2) * pxToWorld;
  const cy = -(rect.y + rect.h / 2 - size.height / 2) * pxToWorld;

  return (
    <>
      {layout.map((place, i) => (
        <Floating
          key={`${tall ? "t" : "w"}-${i}`}
          place={place}
          index={i}
          unit={sheetW}
          baseX={cx + place.u * sheetW}
          baseY={cy + place.v * sheetH}
          reduced={reduced}
        />
      ))}
    </>
  );
}

export default function DeskScene({ anchor }: { anchor: React.RefObject<HTMLElement | null> }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const reduced = usePrefersReducedMotion();

  // Stop rendering when the cover is scrolled out of view.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0 z-[5]" aria-hidden="true">
      <Canvas
        flat
        frameloop={visible ? "always" : "never"}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 10], fov: 30 }}
        gl={{ antialias: true, alpha: true }}
      >
        <hemisphereLight args={["#ffffff", "#5d8fc4", 1.4]} />
        <directionalLight position={[3, 5, 6]} intensity={2.2} />
        <directionalLight position={[-4, -2, 3]} intensity={0.5} />
        <DeskObjects reduced={reduced} anchor={anchor} />
      </Canvas>
    </div>
  );
}
