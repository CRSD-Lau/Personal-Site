import ResponsiveImage from "./ResponsiveImage";
import { profile } from "@/data/profile";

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
          sizes="(max-width: 760px) min(64vw, 320px), min(35vw, 480px)"
          preload
        />
      </div>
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
