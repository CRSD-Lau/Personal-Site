import ResponsiveImage from "./ResponsiveImage";
import { profile } from "@/data/profile";

// A set of curved paths fans out from a single line, then converges again.
// Reuse one path to keep the server-rendered illustration small.
export default function SystemGraph() {
  return (
    <figure className="portrait-scene">
      <div className="portrait-scene__image">
        <ResponsiveImage
          base="/images/portrait"
          widths={[320, 480, 640, 960]}
          alt="Portrait of Neil Mitchell"
          width={960}
          height={1280}
          sizes="(max-width: 560px) 320px, (max-width: 900px) 380px, 580px"
          preload
        />
      </div>
      <svg className="portrait-scene__lines" aria-hidden="true" viewBox="0 0 800 640" fill="none">
        <defs>
          <linearGradient id="current" x1="0" x2="1" y1="0" y2="0">
            <stop stopColor="#53e695" stopOpacity="0" />
            <stop offset=".24" stopColor="#49efad" />
            <stop offset=".5" stopColor="#57ffc0" stopOpacity=".46" />
            <stop offset=".88" stopColor="#63fac5" />
            <stop offset="1" stopColor="#46cd8d" />
          </linearGradient>
          <path
            id="flow"
            d="M-55 384 C120 384 132 525 284 525 S502 305 717 305 S938 406 1060 406"
          />
        </defs>
        <g className="flow-lines" stroke="url(#current)" strokeWidth=".8">
          {Array.from({ length: 23 }, (_, i) => (
            <use key={i} href="#flow" transform={`rotate(${(i - 11) * 1.18} 458 412)`} />
          ))}
        </g>
        <g className="flow-trace" stroke="url(#current)" strokeWidth="1.4">
          <use href="#flow" />
        </g>
        <g className="flow-points" fill="#93ffcf">
          <circle cx="284" cy="525" r="3.4" />
          <circle cx="717" cy="305" r="3.4" />
        </g>
      </svg>
      <figcaption>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M17 8c0 5-7 10-7 10S3 13 3 8a7 7 0 1 1 14 0Z" />
          <circle cx="10" cy="8" r="2.5" />
        </svg>
        {profile.location}
      </figcaption>
    </figure>
  );
}
