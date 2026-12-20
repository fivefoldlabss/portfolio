import React from "react";

export default function VerifyApproveIllustration() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 564 564" className="w-full h-full object-cover">
            <g className="stroke-neutral-900 dark:stroke-neutral-100" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round" fill="none">
                {/* Ground dashed shadow */}
                <path d="M115 367 L164 340 L238 297 L276 278 L399 344 L471 385 Q480 391 468 400 L298 500 Q279 510 263 501 L100 411 Q84 400 94 388 Z" strokeDasharray="3 3" />

                {/* Bottom server */}
                <path d="M115 324 L267 237 Q277 231 289 238 L440 319 Q450 325 448 337 L448 389 Q448 399 439 404 L300 485 Q282 495 267 485 L123 403 Q115 398 115 389 Z" className="fill-white/90 dark:fill-neutral-900/90" />

                {/* Server front face */}
                <path d="M115 324 L115 389 Q115 398 123 403 L267 485 Q282 495 300 485 L448 400" className="fill-white/90 dark:fill-neutral-900/90" />

                {/* Green server indicators */}
                <path d="M181 398 C183 394 188 398 189 402 C190 406 187 409 184 408 C181 407 180 402 181 398Z" className="fill-emerald-400" stroke="none" />
                <path d="M208 430 C211 426 216 429 217 434 C218 438 215 442 212 440 C208 439 207 434 208 430Z" className="fill-emerald-400" stroke="none" />

                {/* Middle server top */}
                <path d="M115 324 L263 238 Q276 230 290 238 L440 319 Q451 326 441 337 L301 419 Q281 430 263 420 L123 340 Q110 333 115 324Z" className="fill-white/90 dark:fill-neutral-900/90" />

                {/* Top smaller server base */}
                <path d="M164 277 L264 220 Q275 213 286 220 L389 276 Q399 282 399 290 L399 321 Q399 332 388 338 L288 396 Q278 402 265 395 L174 343 Q164 338 164 328 Z" className="fill-white/90 dark:fill-neutral-900/90" />

                {/* Green circular security light */}
                <path d="M226 274 C231 262 251 251 272 249 C294 247 319 257 331 271 C338 280 332 290 318 298 C295 311 263 314 240 302 C225 294 219 283 226 274Z" className="fill-emerald-400" stroke="none" />

                {/* Front indicator lights */}
                <circle cx="184" cy="314" r="3.3" className="fill-emerald-400" stroke="none" />
                <circle cx="198" cy="322" r="3.3" className="fill-emerald-400" stroke="none" />
                <circle cx="213" cy="329" r="3.3" className="fill-emerald-400" stroke="none" />

                {/* Shield body */}
                <path d="M217 131 L245 116 L272 130 C289 138 299 122 316 135 C331 146 345 171 359 176 L359 208 C357 245 337 269 309 280 L280 284 C251 264 235 233 225 200 C219 179 216 152 217 131Z" className="fill-white/90 dark:fill-neutral-900/90" />

                {/* Lock / security icon */}
                <path d="M264 179 L277 186 L277 207 L271 204 L271 190 L263 186 Z" className="fill-emerald-400" stroke="none" />
                <path d="M263 219 C264 209 271 208 278 213 C285 219 289 231 285 239 C281 247 271 245 265 237 C261 230 260 223 263 219Z" className="fill-emerald-400" stroke="none" />
                <path d="M267 220 C269 214 275 216 279 221 C283 227 283 234 280 237 C276 241 270 236 268 231 C266 227 265 223 267 220Z" className="fill-white/90 dark:fill-neutral-900/90" stroke="none" />
            </g>
        </svg>
    );
}
