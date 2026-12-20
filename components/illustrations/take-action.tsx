import React from "react";

export default function TakeActionIllustration() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1199 481" className="w-full h-full object-cover">
            <g className="stroke-neutral-900 dark:stroke-neutral-100" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
                {/* Sync symbol */}
                <g className="stroke-emerald-500 dark:stroke-emerald-400" transform="translate(500 83)">
                    <path d="M44 5 C18 17 2 41 3 70 C4 96 19 119 43 130 L48 101 C35 92 27 77 27 61 C27 45 36 30 49 22 Z" />
                    <path d="M73 47 L73 5 C98 12 119 36 124 64 C130 93 115 119 88 133 L80 104 C95 94 102 78 99 62 C97 47 89 36 79 29 L79 47 Z" />
                </g>

                {/* Smartphone */}
                <g transform="rotate(-11 390 243)">
                    <path d="M321 88 Q322 87 335 90 L413 117 Q431 124 431 145 L431 365 Q431 384 414 380 L337 350 Q319 344 319 324 L319 107 Q319 91 321 88Z" className="fill-white/90 dark:fill-neutral-900/90" />
                    <path d="M327 99 Q330 94 340 99 L408 123 Q424 129 424 147 L424 359 Q424 372 412 368 L340 342 Q327 337 327 322 Z" strokeWidth="0.8" />
                    <path d="M365 104 L393 114 Q398 116 396 119 L370 109 Q365 107 365 104Z" strokeWidth="0.8" />
                    <path d="M402 117 Q406 117 406 121" strokeWidth="0.8" />
                    <circle cx="411" cy="125" r="2" strokeWidth="0.8" />
                    <text x="337" y="111" fontSize="5" className="fill-neutral-900 dark:fill-neutral-100" stroke="none">9:41</text>
                    <text x="337" y="131" fontSize="6" className="fill-neutral-900 dark:fill-neutral-100" stroke="none">Execution Flow</text>
                    <text x="337" y="146" fontSize="5" className="fill-neutral-500" stroke="none">ACTIVE TASKS</text>
                    <text x="337" y="160" fontSize="10" className="fill-neutral-900 dark:fill-neutral-100" stroke="none">24 / 24</text>
                    <circle cx="341" cy="169" r="2" className="fill-emerald-400" stroke="none" />
                    <text x="347" y="171" fontSize="4" className="fill-neutral-500" stroke="none">100% success rate</text>

                    {/* Phone chart */}
                    <path d="M337 202 L347 190 L354 195 L362 181 L370 191 L378 185 L387 193 L396 174 L405 182 L417 168" strokeWidth="1" className="stroke-indigo-400" />
                    <path d="M337 205 L417 205" strokeWidth="0.8" />
                    <path d="M337 210 L417 210 M337 215 L417 215" strokeWidth="0.6" className="stroke-neutral-300 dark:stroke-neutral-700" />

                    <text x="337" y="229" fontSize="6" className="fill-neutral-900 dark:fill-neutral-100" stroke="none">Automated Actions</text>
                    <g fontSize="5" className="fill-neutral-600 dark:fill-neutral-400" stroke="none">
                        <circle cx="341" cy="242" r="5" className="fill-neutral-100 dark:fill-neutral-800" />
                        <text x="339" y="244">⚡</text>
                        <text x="352" y="241" className="fill-neutral-900 dark:fill-neutral-100">API Sync</text>
                        <text x="352" y="249" className="fill-neutral-400">Webhook</text>
                        <text x="400" y="245" className="fill-neutral-900 dark:fill-neutral-100">Completed</text>

                        <circle cx="341" cy="269" r="5" className="fill-neutral-100 dark:fill-neutral-800" />
                        <text x="339" y="271">🔄</text>
                        <text x="352" y="268" className="fill-neutral-900 dark:fill-neutral-100">Database</text>
                        <text x="352" y="276" className="fill-neutral-400">Migration</text>
                        <text x="400" y="272" className="fill-neutral-900 dark:fill-neutral-100">Verified</text>
                    </g>
                </g>

                {/* Laptop screen */}
                <g>
                    <path d="M702 142 Q702 133 713 127 L879 58 Q895 51 896 66 L887 286 Q887 295 878 301 L684 354 Z" className="fill-white/90 dark:fill-neutral-900/90" />
                    <path d="M707 146 Q708 138 716 135 L879 68 Q889 64 890 72 L880 282 L691 342 Z" className="fill-neutral-900 dark:fill-neutral-800" strokeWidth="1.2" />
                    <path d="M691 342 L880 282 L879 296 L687 350 Z" className="fill-white/90 dark:fill-neutral-900/90" />

                    {/* Laptop display */}
                    <path d="M729 163 L857 109 L852 260 L719 304 Z" className="fill-white/90 dark:fill-neutral-900/90" strokeWidth="0.8" />
                    <text x="742" y="174" fontSize="5" className="fill-neutral-500" stroke="none">Agent Dashboard</text>
                    <text x="758" y="191" fontSize="6" className="fill-neutral-900 dark:fill-neutral-100" stroke="none">Autonomous Runner</text>
                    <path d="M761 230 L772 216 L785 220 L799 208 L812 215 L825 199 L839 194" strokeWidth="1" className="stroke-indigo-400" />

                    {/* Laptop base */}
                    <path d="M687 350 L879 297 L887 299 L710 422 Q702 428 690 432 L514 474 Q507 475 509 467 L686 354 Z" className="fill-white/90 dark:fill-neutral-900/90" />
                    <path d="M687 350 L710 363 L879 297" className="fill-neutral-200 dark:fill-neutral-700" stroke="none" />
                </g>
            </g>
        </svg>
    );
}
