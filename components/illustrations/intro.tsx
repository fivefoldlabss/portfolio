import React from "react";

export default function IntroIllustration() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" className="w-full h-full object-cover">
            <g className="stroke-neutral-900 dark:stroke-neutral-100" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" fill="none">
                {/* Folded layers */}
                <rect x="150" y="130" width="380" height="230" rx="18" className="fill-neutral-200/70 dark:fill-neutral-800/70" />
                <rect x="205" y="175" width="380" height="230" rx="18" className="fill-neutral-100/90 dark:fill-neutral-800/90" />
                <rect x="260" y="220" width="380" height="230" rx="18" className="fill-white/90 dark:fill-neutral-900/90" />

                {/* Layer dots */}
                <circle cx="178" cy="158" r="4" className="fill-red-400" stroke="none" />
                <circle cx="233" cy="203" r="4" className="fill-neutral-400" stroke="none" />
                <circle cx="288" cy="248" r="4" className="fill-emerald-400" stroke="none" />

                {/* Front layer content */}
                <path d="M296 286 L470 286 M296 306 L440 306" strokeWidth="1.1" className="stroke-neutral-300 dark:stroke-neutral-600" />
                <path d="M296 348 L344 348 M358 348 L406 348 M420 348 L468 348" strokeWidth="2" />
                <path d="M296 372 L380 372 M394 372 L478 372" strokeWidth="2" />
                <path d="M296 396 L428 396" strokeWidth="2" />

                {/* Flow arrow */}
                <path d="M520 338 L594 338" />
                <path d="M582 328 L594 338 L582 348" />
                <circle cx="630" cy="338" r="30" className="fill-emerald-400/20 stroke-emerald-500 dark:stroke-emerald-400" />
                <path d="M618 338 L627 347 L643 329" className="stroke-emerald-500 dark:stroke-emerald-400" strokeWidth="2" />

                {/* Sparkles */}
                <g className="stroke-emerald-500 dark:stroke-emerald-400" strokeWidth="1.2">
                    <path d="M600 180 L600 200 M590 190 L610 190" />
                    <path d="M660 230 L660 244 M653 237 L667 237" />
                </g>
            </g>
        </svg>
    );
}
