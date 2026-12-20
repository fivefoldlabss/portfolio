import { cn } from "@/lib/utils"
import Link from "next/link"

export default function Logo() {
    return (
        <Link href={"/"} aria-label="Five Folds home" className={cn("flex items-center gap-1")}>
            <LogoIcon aria-hidden="true" />
            {/* <span className="text-md text-neutral-600">FoldFive</span> */}
        </Link>
    )
}

export function LogoIcon(props: React.SVGAttributes<SVGSVGElement>) {
    return (
        <div>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="245 210 420 480"
                width="24"
                height="24"
                fill="none"
                {...props}
            >
                <path
                    d="M607 257 L593 251 L390 251 L369 255 L347 264 L329 276 L311 294 L294 323 L286 353 L285 611 L292 634 L303 645 L321 652 L345 649 L360 639 L370 621 L371 380 L380 360 L391 350 L410 343 L584 343 L595 340 L615 325 L625 303 L622 276 Z"
                    className="fill-black dark:fill-white"
                />
                <path
                    d=" M382 502 L547 500 L559 494 L573 479 L578 464 L577 445 L573 435 L561 421 L542 412 L419 412 L400 421 L385 441 L382 453 Z "
                    className="fill-black dark:fill-white"
                />
            </svg>
        </div>
    )
}
