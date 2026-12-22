"use client";

import { useEffect, useRef } from "react";

const ART = `
                                                                                          .+#%####=.                                                            
                                                                                         .+*#*#%####*-                                                          
                                                                                         :*#%#**++==++                                                          
                                                                                        :*#%**+=+****.                                                          
                                                                                       :********##+.                                                            
                                                                                     :+*******++-.                                                              
                                                   .=*+++++==-                     :=******:                                                                    
                                             ..:+++*==++++++*++**-.          .:+=+++********.                                                                   
                                   .-=+++==-=++******++=+++*++****#-        .=++=+**********=                                                                   
                                 :++*****+++++**##*************#%#%#+        -*++****#%#****#                                                                   
                                 *+***************#***********##%#%#*:       .++*%#+*%##****#                                                                   
                                 *+************#**##**********###%##*+:        =*#****#*++++#.                                                                  
                                 ************#**#*##*#******####*#****+=:      +*%***#****+++++=                                                                
                                 -*+**********##%#####******#**********+==-   :*#%#+*###***##*++*=.                                                             
                                 :**********##%%%###%%#****************+*==-. -*#%#**#%*****#*****:                                                             
                                  ********#####%%%#*#%#****************+**==: =*%%#***#***###***+##.                                                            
                                  :**********%#%#%##*%%#*****#********+****+=-=*%%%*********#****##:                                                            
                                  .+*****#**##%#%%%%#+%%#******#*##*********+=+#@@%*********#*#**###                                                            
                                   -*******###%#*###%*+%%*++****##******#***++**%@%#***#********+*#-                                                            
                                   .=*****####%#%**%##++##*++********#***###**##%@%#************+**.                                                            
                                    .+****#**#%###**%%#**%#*++=*******#*#*%****#%@@@#************+*.      .........:=+******=:..                                
                                     -*****########*+%#%*+##*+=+**#*########*###*%@%###***+*****+++. .:=+++++++++=++++**+******+++**+-:                         
                                      -****####%#%%%%=#%#++%*+=+****%#%%#%###%%#%%@@%#%***********+=+==+++++++**************************+:                      
                                   .+- =**#####%#%%%%#*+%#*+#*++*+***##%%%####%#*%%%%%#********++*===+++++*+********+***********************.                   
                                      .=**#*#####%%%%%%#+#%*+*+*++++*####%########%%%**********++====++++*******+*+++++==******#**********###*:                 
                                        :+**+#%#%##%%%#%%++%#*+=+*+*+**########***#%%#*****+=+++++++***+*******+++=++==+====+***************#**-                
                                         -**###=*%#%#%#%%##=*%*++***+***####******##%#*+**+=**+===*+**********++*=+++++=======**************#***-.              
                                          -**#%#%###%%%%%%%%%*#*+*******#*#*##***###%%===+***=+*+***********+++==++==++=====++******####***#*****-              
                                      :-===+***##%%%%##*##%%%%%*+++***************###*===+*+*++***********+======++=+++++=++*****####*##*###*###**-             
                                .=+*=====++==****###%%%%%#++%%%@%******************##*==+***************+=====+++++++*******#%#%##%#%%%%###%##****#             
                            .-*#++**+=+=======+******#%%%%%%%++#%%%********++*####%##==-+*************+=======++++******##**#%#%%%%%%%%%%%#%#%##*+*             
                         .-+******++++++++======*********##%%%%#*+*#%#**+****++#%%##+-:+*#**#****++===++++++*+*+*****#########%##%%%%%###%######**              
                       :+********+**++++=====++++************##%%%%#+*******+. .*#*+=:=*****++=====++++++*++++++********#**###%####%#%#%%%%%%****.              
                      -*+++*+*************++=========****++****+==+++##*+*+****=:==-::=+*+++*****+*****+*+**+*****************#*###**##%####%#***-              
                     :*++++***************##***+===++*#%%%%##******+*************===*******++++**++*++++**********************************###**#*#              
                     :===+*+************######*+++*+++=====+*******+++*+==+***##++=+***++****+++++++++++**************************##*####**#******+             
                     :+=++*+****##*******##+=+*%%%%**====++==+========-===*+==++===-+*+=+++++*+++++=+++**********#***************#**##%###%#****#*#+            
                     .-=++*=+++********+==++**#%#%#%###***++===============--=========+++++=++=+**+*++*+******************************#***##******+=            
                      .===++******#*+==+*#####%%%%%%%%#####*******+****##***=-::.-:====+++++++++++**+*++*+**********+*+++*+**+****************+-.               
                       -+++******+==+**%*%#####*######**#*****+*****####%#**===-=+-:-==-=-+*++**+**+**+*+**+++**++*+*+++=+++*+*+****==:....                     
                       -++****+++=####*#*#*************#***=#####***#**#%%*+-::-+**======-:::+**+********+*+++*++=+++++++==:                                    
                      .=++*+++*#************************#%%##*##*****###%%*+---++*+***=-==---=+++++****+****+=======---.                                        
                :==+=+*##*#***=::::-=*****************#%###**#*******#%%##*===++===*##=-=======++++*******+++=:                                                 
               :**####-                  :********+*%%%#**++++****%#%%%##*==+++=====+#=++****==++====++*****=-+:                                                
                -*#=                         .=+==*#**+=++++****##%%%%#*+==++***+=+#%#==******===++++++****+==*:                                                
                                          .-=-::=**+++==+****###%%%%%#*==++++=====+##*++*******+=+********+*+==+.                                               
                                        ++:   ***+=+===*****#%%%%%##*+==============*=++*********+*##*********+++                                               
                                            .+**======+***##%%%%%%**++==+===========#%*+*******###**###**********=                                              
                                           :+*++==-=+***##%%%%%%**#*+===++==========#%#*********###**#%##*********.                                             
                                          -*+==+===+***#%%%%%%##+##*===+*+=========-*%##*********#%%**##%#*******%+                                             
                                         -*+++=--=+***#%%%%%#*+#%#*==++**+====-=====*%*#*+****%*##%%#%#%%%###****#=                                             
                                        =*+=+====+***#%%###**##%#*===****+=========:.=*+*******#####%%#%%%%####****                                             
                                       :++=+=====+***%####+**%%#+===******+=======-.   -*####*####%#%%%#%%%%##****+.                                            
                                      =*+++=====****#%##++*#%##+==+***#***+=======:     .+#%#%#%##*#%%%%%%%%##****+                                             
                                     =**+======+***###*++*%%%#+==++*******+=--===:        -#%%#####*%%%%%%#%#*****                                              
                                    :+*++=====++****#*++#%%%*+=++****##****+=====          :##%*****#%%%%#%##**++                                               
                                   .=***+++==+=+***#**+*%%#*+=+*******##****+==+             -##**+=*%#%%%%%#++:                                                
                                   :***+++====*******+####*=+*****##*##*#%#***+.               -+====*##%#%**=                                                  
                                   :**+*++==++********##**++*************#****.                   .-++*#%#**=                                                   
                                   -*++**++=+++******+#**++++****************-                      ++**##*+                                                    
                                   -*++*+*+=++******+##**+******************-                        +*###*                                                     
                                   :*+++**++++*+++=+*#**+=+***************+                           .=***                                                     
                                   .=+++*++++****==+*#*+==+*+*++********:.                           .==+++                                                     
                                    -*+=*+===++*+=+=***==++*+*=+*+***-                             .===*+==                                                     
                                    .++========**===+*+=========+++.                           .:-+*##*+=-                                                      
                                     .+*+======+=====++=========+**:                                 ..                                                         
                                       :*+======================***+                                                                                            
                                         .-=====-----===========****:                                                                                           
                                              .......   .:-=====***+.                                                                                           
                                                            ..:=+**:                                                                                            
                                                                 :                                                                                              
`;

const RAW_LINES = ART.replace(/^\n/, "")
  .split("\n")
  .map((line) => line.replace(/\s+$/, ""));
const CONTENT_LINES = RAW_LINES.filter((line) => line.trim() !== "");
const LEFT = Math.min(
  ...CONTENT_LINES.map((line) => line.length - line.trimStart().length)
);
const RIGHT = Math.max(...CONTENT_LINES.map((line) => line.trimEnd().length));
const FIRST = RAW_LINES.findIndex((line) => line.trim() !== "");
const LAST =
  RAW_LINES.length -
  1 -
  [...RAW_LINES].reverse().findIndex((line) => line.trim() !== "");

const LINES = RAW_LINES.slice(FIRST, LAST + 1).map((line) =>
  line.slice(LEFT, RIGHT)
);
const ROWS = LINES.length;
const COLS = Math.max(...LINES.map((line) => line.length));
const ART_ASPECT = (COLS * 0.6) / ROWS;

const RAMP = ".:-=+*#%@";

const COLOR_STOPS = [
  { t: 0, rgb: [96, 150, 186] },
  { t: 0.5, rgb: [150, 214, 235] },
  { t: 1, rgb: [242, 253, 255] },
];

function colorFor(level: number) {
  const t = level / (RAMP.length - 1);
  const upperIndex = COLOR_STOPS.findIndex((stop) => stop.t >= t);
  const upper = COLOR_STOPS[Math.max(1, upperIndex)];
  const lower = COLOR_STOPS[Math.max(0, upperIndex - 1)] ?? upper;
  const span = upper.t - lower.t || 1;
  const k = (t - lower.t) / span;
  const rgb = lower.rgb.map((from, i) => Math.round(from + (upper.rgb[i] - from) * k));
  return `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`;
}

const LEVEL_COLORS = RAMP.split("").map((_, index) => colorFor(index));

interface Dot {
  level: number;
  x: number;
  y: number;
  ox: number;
  oy: number;
  size: number;
}

export default function AsciiFlower() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrap || !ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let dots: Dot[] = [];
    let levels: Dot[][] = [];
    let fontSize = 6;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;

    const draw = () => {
      const snap = (value: number) => Math.round(value * dpr) / dpr;
      ctx.clearRect(0, 0, width, height);
      levels.forEach((group, level) => {
        if (!group.length) return;
        ctx.fillStyle = LEVEL_COLORS[level];
        for (const dot of group) {
          const size = dot.size;
          ctx.fillRect(
            snap(dot.x + dot.ox - size / 2),
            snap(dot.y + dot.oy - size / 2),
            size,
            size
          );
        }
      });
    };

    const tick = () => {
      let active = false;
      const radius = Math.max(48, fontSize * 16);
      const force = Math.max(8, fontSize * 3);

      for (const dot of dots) {
        let tx = 0;
        let ty = 0;

        if (pointer) {
          const dx = dot.x + dot.ox - pointer.x;
          const dy = dot.y + dot.oy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.001) {
            const falloff = 1 - dist / radius;
            const push = force * falloff * falloff;
            tx = (dx / dist) * push;
            ty = (dy / dist) * push;
          }
        }

        dot.ox += (tx - dot.ox) * 0.18;
        dot.oy += (ty - dot.oy) * 0.18;

        if (
          Math.abs(dot.ox) > 0.02 ||
          Math.abs(dot.oy) > 0.02 ||
          tx !== 0 ||
          ty !== 0
        ) {
          active = true;
        }
      }

      draw();
      raf = active ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const build = () => {
      const wrapWidth = wrap.clientWidth;
      if (!wrapWidth) return;

      const drawWidth = wrapWidth;
      const drawHeight = drawWidth / ART_ASPECT;
      if (drawWidth === width && drawHeight === height && dots.length) return;

      width = drawWidth;
      height = drawHeight;

      dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 3));
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.textBaseline = "middle";

      fontSize = Math.floor((width * dpr) / (COLS * 0.6)) / dpr;
      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      const charWidth = Math.round(ctx.measureText("M").width * dpr) / dpr;
      const lineHeight = Math.round(fontSize * dpr) / dpr;
      const offsetX =
        Math.round(((width - COLS * charWidth) / 2) * dpr) / dpr;
      const offsetY =
        Math.round(((height - ROWS * lineHeight) / 2) * dpr) / dpr;

      dots = [];
      levels = RAMP.split("").map(() => []);
      LINES.forEach((line, row) => {
        for (let col = 0; col < line.length; col++) {
          const char = line[col];
          if (char === " ") continue;
          const level = Math.max(0, RAMP.indexOf(char));
          const sizeDev = Math.max(
            1,
            Math.round(((level + 1) / RAMP.length) * charWidth * dpr)
          );
          const dot = {
            level,
            x: offsetX + col * charWidth,
            y: offsetY + (row + 0.5) * lineHeight,
            ox: 0,
            oy: 0,
            size: sizeDev / dpr,
          };
          dots.push(dot);
          levels[level].push(dot);
        }
      });

      draw();
    };

    const onMove = (event: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      start();
    };

    const onLeave = () => {
      pointer = null;
      start();
    };

    build();
    const observer = new ResizeObserver(build);
    observer.observe(wrap);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="flex h-full w-full items-center justify-center overflow-hidden"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="cursor-pointer" />
    </div>
  );
}
