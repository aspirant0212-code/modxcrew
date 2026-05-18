'use client';

import React, { useEffect, useRef } from 'react';
import { ReactTyped } from "react-typed";
import { cn } from "@/lib/utils";

// --- Canvas Logic (Interactive Cursor Trails) ---
export const InteractiveBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d")!;
    
    let frame = 1;
    let running = true;
    let lines: any[] = [];
    const pos = { x: 0, y: 0 };
    
    const E = {
      debug: false,
      friction: 0.5,
      trails: 40, // Reduced for performance
      size: 40,
      dampening: 0.025,
      tension: 0.98,
    };

    function Oscillator(this: any, e: any) {
      this.init(e || {});
    }
    Oscillator.prototype = {
      init: function (this: any, e: any) {
        this.phase = e.phase || 0;
        this.offset = e.offset || 0;
        this.frequency = e.frequency || 0.001;
        this.amplitude = e.amplitude || 1;
      },
      update: function (this: any) {
        this.phase += this.frequency;
        return this.offset + Math.sin(this.phase) * this.amplitude;
      }
    };

    const f = new (Oscillator as any)({
      phase: Math.random() * 2 * Math.PI,
      amplitude: 85,
      frequency: 0.0015,
      offset: 285,
    });

    function Node(this: any) {
      this.x = 0;
      this.y = 0;
      this.vy = 0;
      this.vx = 0;
    }

    function Line(this: any, e: any) {
      this.init(e || {});
    }

    Line.prototype = {
      init: function (this: any, e: any) {
        this.spring = e.spring + 0.1 * Math.random() - 0.05;
        this.friction = E.friction + 0.01 * Math.random() - 0.005;
        this.nodes = [];
        for (let n = 0; n < E.size; n++) {
          const t = new (Node as any)();
          t.x = pos.x;
          t.y = pos.y;
          this.nodes.push(t);
        }
      },
      update: function (this: any) {
        let e = this.spring;
        let t = this.nodes[0];
        t.vx += (pos.x - t.x) * e;
        t.vy += (pos.y - t.y) * e;
        for (let n, i = 0, a = this.nodes.length; i < a; i++) {
          t = this.nodes[i];
          if (0 < i) {
            n = this.nodes[i - 1];
            t.vx += (n.x - t.x) * e;
            t.vy += (n.y - t.y) * e;
            t.vx += n.vx * E.dampening;
            t.vy += n.vy * E.dampening;
          }
          t.vx *= this.friction;
          t.vy *= this.friction;
          t.x += t.vx;
          t.y += t.vy;
          e *= E.tension;
        }
      },
      draw: function (this: any) {
        let e, t, n = this.nodes[0].x, i = this.nodes[0].y;
        ctx.beginPath();
        ctx.moveTo(n, i);
        let a;
        for (a = 1; a < this.nodes.length - 2; a++) {
          e = this.nodes[a];
          t = this.nodes[a + 1];
          n = 0.5 * (e.x + t.x);
          i = 0.5 * (e.y + t.y);
          ctx.quadraticCurveTo(e.x, e.y, n, i);
        }
        e = this.nodes[a];
        t = this.nodes[a + 1];
        ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
        ctx.stroke();
        ctx.closePath();
      },
    };

    function onMousemove(e: any) {
      function createLines() {
        lines = [];
        for (let e = 0; e < E.trails; e++)
          lines.push(new (Line as any)({ spring: 0.45 + (e / E.trails) * 0.025 }));
      }
      
      function updatePos(e: any) {
        if (e.touches) {
          pos.x = e.touches[0].pageX;
          pos.y = e.touches[0].pageY;
        } else {
          pos.x = e.clientX;
          pos.y = e.clientY;
        }
      }

      window.removeEventListener("mousemove", onMousemove);
      window.removeEventListener("touchstart", onMousemove);
      window.addEventListener("mousemove", updatePos);
      window.addEventListener("touchmove", updatePos);
      window.addEventListener("touchstart", updatePos);
      
      updatePos(e);
      createLines();
      render();
    }

    const render = () => {
      if (running) {
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "hsla(" + Math.round(f.update()) + ",100%,50%,0.2)";
        ctx.lineWidth = 1;
        for (let t = 0; t < E.trails; t++) {
          if (lines[t]) {
            lines[t].update();
            lines[t].draw();
          }
        }
        frame++;
        requestAnimationFrame(render);
      }
    };

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    window.addEventListener("mousemove", onMousemove);
    window.addEventListener("touchstart", onMousemove);
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    return () => {
      running = false;
      window.removeEventListener("mousemove", onMousemove);
      window.removeEventListener("touchstart", onMousemove);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.4
      }}
    />
  );
};

// --- TypeWriter ---
interface TypeWriterProps {
  strings: string[];
}

export const TypeWriter = ({ strings }: TypeWriterProps) => {
  return (
    <ReactTyped
      loop
      typeSpeed={80}
      backSpeed={20}
      strings={strings}
      smartBackspace
      backDelay={1000}
      loopCount={0}
      showCursor
      cursorChar="|"
    />
  );
};

// --- Shine Border ---
type TColorProp = string | string[];

interface ShineBorderProps {
  borderRadius?: number;
  borderWidth?: number;
  duration?: number;
  color?: TColorProp;
  className?: string;
  children: React.ReactNode;
}

export function ShineBorder({
  borderRadius = 32,
  borderWidth = 2,
  duration = 8,
  color = ["#FF8000", "#E8A020", "#FF8000"], // Brand colors
  className,
  children,
}: ShineBorderProps) {
  return (
    <div
      style={
        {
          "--border-radius": `${borderRadius}px`,
        } as React.CSSProperties
      }
      className={cn(
        "relative grid h-full w-full place-items-center rounded-[--border-radius] bg-[#111] p-0 text-white overflow-hidden",
        className,
      )}
    >
      <div
        style={
          {
            "--border-width": `${borderWidth}px`,
            "--border-radius": `${borderRadius}px`,
            "--shine-pulse-duration": `${duration}s`,
            "--mask-linear-gradient": `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
            "--background-radial-gradient": `radial-gradient(transparent,transparent, ${color instanceof Array ? color.join(",") : color},transparent,transparent)`,
          } as React.CSSProperties
        }
        className={`before:bg-shine-size before:absolute before:inset-0 before:aspect-square before:size-full before:rounded-[--border-radius] before:p-[--border-width] before:will-change-[background-position] before:content-[""] before:![-webkit-mask-composite:xor] before:[background-image:--background-radial-gradient] before:[background-size:300%_300%] before:![mask-composite:exclude] before:[mask:--mask-linear-gradient] motion-safe:before:animate-[shine-pulse_var(--shine-pulse-duration)_infinite_linear]`}
      ></div>
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
