import React from "react";

export default function ReasonPlanIllustration() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" className="w-full h-full object-cover">
            <g className="stroke-neutral-900 dark:stroke-neutral-100" strokeWidth="1.3" strokeLinejoin="round" fill="none">
                {/* Background shadows */}
                <path d="M375 156 L514 179 L587 221 L441 298 L360 264 Z" className="fill-neutral-200/50 dark:fill-neutral-800/50" stroke="none" />
                <path d="M441 276 L515 289 L578 325 L420 408 L359 367 Z" className="fill-neutral-200/50 dark:fill-neutral-800/50" stroke="none" />

                {/* Base shadow */}
                <path d="M212 277 L357 355 L506 285 L360 210 Z" className="fill-white/80 dark:fill-neutral-900/80" />

                {/* Computer base */}
                <path d="M212 277 L359 353 L506 285 L361 210 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M212 277 L212 349 L359 427 L359 353 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M359 353 L506 285 L506 359 L359 427 Z" className="fill-neutral-100/80 dark:fill-neutral-800/80" />

                {/* Base front left panel */}
                <path d="M227 287 L227 337" />
                <path d="M232 290 L232 341 M238 293 L238 344 M243 296 L243 347 M248 299 L248 350" strokeWidth="1.1" />

                {/* Base front lower edge */}
                <path d="M212 349 L359 427 L506 359" strokeWidth="2" />
                <path d="M220 354 L356 425 L497 359" strokeWidth="0.8" />
                <path d="M265 384 L299 403 M307 408 L317 414" strokeDasharray="12 5" />

                {/* Front ventilation and panel */}
                <path d="M367 363 L498 301 L498 371 L367 408 Z" className="fill-neutral-200/80 dark:fill-neutral-800/80" />
                <path d="M371 367 L494 309 L494 368 L371 402 Z" className="fill-neutral-50/80 dark:fill-neutral-900/80" />
                <path d="M375 371 L375 394 M380 369 L380 392 M385 367 L385 390 M390 365 L390 388 M395 363 L395 386 M400 361 L400 384 M405 359 L405 382 M410 357 L410 380 M415 355 L415 378 M420 353 L420 376 M425 351 L425 374 M430 349 L430 372 M435 347 L435 370 M440 345 L440 368" strokeWidth="1" />
                <path d="M447 342 L488 323 L488 353 L447 372 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M451 345 L483 330 M451 351 L483 336 M451 357 L483 342 M451 363 L483 348" strokeWidth="1.1" />

                {/* Monitor bottom shadow */}
                <path d="M261 225 L359 276 L441 234 L360 190 Z" className="fill-neutral-200/80 dark:fill-neutral-800/80" stroke="none" />

                {/* Monitor body */}
                <path d="M261 222 L360 273 L440 231 L360 180 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M261 222 L261 260 L360 314 L360 273 Z" className="fill-neutral-100/80 dark:fill-neutral-800/80" />
                <path d="M360 273 L440 231 L440 270 L360 314 Z" className="fill-neutral-200/80 dark:fill-neutral-800/80" />

                {/* Monitor top */}
                <path d="M261 222 L360 273 L440 231 L375 156 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M375 156 L435 190 L360 232 L294 201 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M385 169 L435 197" strokeWidth="1" />
                <path d="M389 166 L433 191" strokeWidth="0.8" />
                <path d="M316 211 Q355 227 400 201 L360 231 Z" className="fill-neutral-200/80 dark:fill-neutral-800/80" stroke="none" />

                {/* Monitor left ventilation */}
                <path d="M278 230 L340 263 L342 287 L278 253 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M286 234 L286 257 M293 238 L293 261 M301 242 L301 265 M309 246 L309 269 M317 250 L317 273 M325 254 L325 277 M333 258 L333 281" strokeWidth="1.4" />

                {/* Screen frame */}
                <path d="M370 242 L428 211 L428 267 L370 297 Z" className="fill-neutral-900 dark:fill-neutral-100" />
                <path d="M375 245 L423 220 L423 262 L375 288 Z" className="fill-red-500" />
                <path d="M379 251 L416 232 M379 256 L416 237 M379 261 L416 242 M379 266 L409 250 M379 271 L405 254 M379 276 L400 259" stroke="currentColor" strokeWidth="0.9" />
                <path d="M432 266 L436 264 L436 269 L432 271 Z" className="fill-emerald-400" />

                {/* Monitor side details */}
                <path d="M360 273 L360 314 M440 231 L440 270" strokeWidth="1.5" />

                {/* Left speaker */}
                <path d="M341 320 L361 310 L380 320 L360 331 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M341 320 L341 344 L360 355 L360 331 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M360 331 L380 320 L380 344 L360 355 Z" className="fill-neutral-100/80 dark:fill-neutral-800/80" />
                <ellipse cx="367" cy="335" rx="5.5" ry="8" transform="rotate(28 367 335)" className="fill-neutral-900 dark:fill-neutral-100" />
                <ellipse cx="367" cy="335" rx="2.5" ry="4" transform="rotate(28 367 335)" className="fill-neutral-400" />

                {/* Right speaker */}
                <path d="M456 254 L476 245 L495 255 L475 267 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M456 254 L456 278 L475 289 L475 267 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M475 267 L495 255 L495 278 L475 289 Z" className="fill-neutral-100/80 dark:fill-neutral-800/80" />
                <ellipse cx="484" cy="269" rx="5.5" ry="8" transform="rotate(28 484 269)" className="fill-neutral-900 dark:fill-neutral-100" />
                <ellipse cx="484" cy="269" rx="2.5" ry="4" transform="rotate(28 484 269)" className="fill-neutral-400" />

                {/* Cable */}
                <path d="M507 297 L572 337" />
                <path d="M572 337 L586 345" />
                <path d="M586 345 L607 350 L608 358 L597 361 L575 348 L574 341 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M575 341 L594 351 L609 350 M580 339 L590 345 M581 346 L594 353" strokeWidth="1" />

                {/* Keyboard */}
                <path d="M425 409 L522 354 L573 383 L473 444 Z" className="fill-white/80 dark:fill-neutral-900/80" />
                <path d="M425 409 L425 416 L473 444 L473 437 Z" className="fill-neutral-200/80 dark:fill-neutral-800/80" />
                <path d="M473 437 L573 376 L573 383 L473 444 Z" className="fill-neutral-300/80 dark:fill-neutral-700/80" />
                <path d="M435 407 L522 359 L564 383 L474 434 Z" className="fill-white/80 dark:fill-neutral-900/80" />

                {/* Keyboard keys */}
                <g strokeWidth="0.85">
                    <path d="M442 406 L530 356 M449 410 L538 361 M457 414 L545 366 M465 418 L553 371 M473 422 L560 376" />
                    <path d="M439 403 L476 425 M451 396 L488 418 M463 389 L500 411 M475 382 L512 404 M487 375 L524 397 M499 368 L536 390 M511 361 L548 383" />
                    <path d="M447 414 L556 351" />
                    <path d="M450 409 L450 418 M460 403 L460 423 M470 397 L470 428 M480 391 L480 433 M490 385 L490 428 M500 379 L500 423 M510 373 L510 418 M520 367 L520 413 M530 361 L530 407" />
                    <path d="M463 422 L510 395" strokeWidth="1.4" />
                </g>

                {/* Cable base */}
                <path d="M191 318 Q184 331 202 342 L355 426 Q361 430 368 426 L506 359" strokeWidth="1.4" />
                <path d="M209 309 L209 327" />
            </g>
        </svg>
    );
}
