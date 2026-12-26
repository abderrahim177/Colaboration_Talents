export default function MoroccoVisual({ className = "" }) {
  return (
    <div className={`pointer-events-none flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 600 480"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="moroccoDots"
            width="9"
            height="9"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.2" fill="currentColor" />
          </pattern>

          <mask id="moroccoMask">
            <path
              fill="white"
              d="M230 45
                L280 60
                L320 90
                L340 120
                L375 140
                L390 175
                L380 210
                L405 245
                L390 275
                L410 305
                L380 340
                L365 370
                L340 400
                L315 425
                L285 430
                L260 415
                L240 395
                L220 365
                L200 345
                L185 320
                L165 290
                L155 255
                L145 220
                L130 190
                L145 160
                L165 135
                L175 105
                L200 80
                Z"
            />
          </mask>
        </defs>

        <rect
          width="600"
          height="480"
          fill="url(#moroccoDots)"
          mask="url(#moroccoMask)"
        />
      </svg>
    </div>
  );
}
