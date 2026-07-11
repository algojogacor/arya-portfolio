import type { CSSProperties } from "react";

type BlossomProps = {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  variant?: 0 | 1 | 2;
};

function Blossom({ x, y, scale = 1, rotate = 0, opacity = 1, variant = 0 }: BlossomProps) {
  const petals = variant === 1
    ? "M0-2 C-9-12-18-8-17 1C-16 9-7 12 0 7C4 15 14 16 18 8C22 1 17-7 8-7C7-16-1-20-7-14C-13-9-10-1 0-2Z"
    : variant === 2
      ? "M0-1 C-8-13-18-11-18-2C-18 7-9 11-1 7C3 16 13 17 18 10C23 2 19-6 10-7C8-16 0-19-6-13C-12-8-10-1 0-1Z"
      : "M0-1 C-7-13-17-12-18-4C-20 5-11 11-2 8C2 17 12 19 18 12C24 5 20-5 11-7C9-16 1-19-6-13C-13-8-10-1 0-1Z";

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
      <path d={petals} fill="currentColor" />
      <circle cx="0" cy="0" r="2.4" className="sakura-center" />
      <circle cx="4" cy="2" r="1.2" className="sakura-center" opacity=".7" />
    </g>
  );
}

type ClusterProps = {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  density?: "small" | "medium" | "large";
  opacity?: number;
};

function BlossomCluster({ x, y, scale = 1, rotate = 0, density = "medium", opacity = 1 }: ClusterProps) {
  const blossoms = density === "large"
    ? [
        [0, 0, 1, 0, 0], [18, -11, .82, 24, 1], [-20, -8, .75, -18, 2], [9, 17, .66, 8, 1],
        [-12, 18, .58, -24, 0], [31, 9, .48, 12, 2], [-31, 8, .44, -8, 1], [4, -29, .48, 16, 0],
      ]
    : density === "small"
      ? [[0, 0, .72, 0, 0], [13, -8, .45, 18, 1], [-12, 7, .4, -12, 2]]
      : [[0, 0, .88, 0, 0], [16, -9, .62, 22, 1], [-16, -5, .55, -16, 2], [7, 16, .48, 8, 1], [-10, 15, .42, -20, 0]];

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
      {blossoms.map(([bx, by, bs, br, variant], index) => (
        <Blossom key={index} x={bx} y={by} scale={bs} rotate={br} variant={variant as 0 | 1 | 2} />
      ))}
    </g>
  );
}

const upperClusters: ClusterProps[] = [
  { x: 1500, y: 93, scale: 1.15, density: "large", rotate: 8 },
  { x: 1420, y: 145, scale: .92, density: "medium", rotate: -8 },
  { x: 1347, y: 180, scale: .82, density: "large", rotate: 16 },
  { x: 1255, y: 205, scale: .8, density: "medium", rotate: -12 },
  { x: 1185, y: 163, scale: .68, density: "small", rotate: 12 },
  { x: 1115, y: 217, scale: .85, density: "large", rotate: 7 },
  { x: 1035, y: 249, scale: .68, density: "medium", rotate: -14 },
  { x: 955, y: 273, scale: .7, density: "large", rotate: 13 },
  { x: 870, y: 286, scale: .56, density: "medium", rotate: -4 },
  { x: 815, y: 242, scale: .52, density: "small", rotate: 15 },
  { x: 745, y: 214, scale: .5, density: "medium", rotate: -14 },
  { x: 676, y: 174, scale: .43, density: "small", rotate: 9 },
  { x: 1285, y: 86, scale: .58, density: "medium", rotate: 18 },
  { x: 1195, y: 66, scale: .46, density: "small", rotate: -8 },
  { x: 1088, y: 110, scale: .47, density: "small", rotate: 14 },
];

const leftClusters: ClusterProps[] = [
  { x: 76, y: 178, scale: .72, density: "medium", rotate: -12 },
  { x: 155, y: 191, scale: .6, density: "small", rotate: 15 },
  { x: 235, y: 214, scale: .78, density: "large", rotate: -5 },
  { x: 324, y: 250, scale: .58, density: "medium", rotate: 10 },
  { x: 405, y: 286, scale: .5, density: "small", rotate: -17 },
  { x: 487, y: 316, scale: .56, density: "medium", rotate: 12 },
];

const lowerClusters: ClusterProps[] = [
  { x: 112, y: 726, scale: .54, density: "small", rotate: 8, opacity: .7 },
  { x: 210, y: 688, scale: .7, density: "medium", rotate: -14, opacity: .78 },
  { x: 308, y: 640, scale: .66, density: "large", rotate: 8, opacity: .82 },
  { x: 400, y: 589, scale: .56, density: "medium", rotate: -9, opacity: .78 },
  { x: 490, y: 530, scale: .47, density: "small", rotate: 12, opacity: .72 },
];

export function SakuraArtwork({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 900"
      className={className}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="inkRough" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.011 0.08" numOctaves="2" seed="9" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="inkWash" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>

      <g className="sakura-wash" filter="url(#inkWash)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-72 830C92 783 220 724 340 653C405 615 455 572 505 526" strokeWidth="24" />
      </g>
      <g className="sakura-faded" filter="url(#inkRough)" strokeLinecap="round" strokeLinejoin="round" opacity=".78">
        <path d="M-38 836C112 789 235 730 348 660C411 621 458 579 496 538" strokeWidth="9" />
        <path d="M180 742C170 682 139 633 94 597" strokeWidth="6" />
        <path d="M286 688C279 628 250 580 208 544" strokeWidth="5" />
        <path d="M389 618C382 567 356 525 319 494" strokeWidth="5" />
        <path d="M482 546C480 503 460 469 429 440" strokeWidth="4" />
      </g>

      <g className="sakura-branch" filter="url(#inkRough)" strokeLinecap="round" strokeLinejoin="round">
        <g transform="translate(0 -118)">
          <path d="M1655 66C1492 91 1370 137 1240 196C1105 257 1005 286 894 294" strokeWidth="36" />
          <path d="M925 291C837 300 752 282 674 246" strokeWidth="21" />
          <path d="M702 254C642 225 590 191 541 150" strokeWidth="14" />
          <path d="M1245 194C1273 129 1275 67 1254 -10" strokeWidth="22" />
          <path d="M1340 149C1320 91 1318 45 1337 -18" strokeWidth="16" />
          <path d="M1448 111C1468 64 1505 23 1558 -12" strokeWidth="13" />
          <path d="M1175 224C1149 167 1103 117 1040 72" strokeWidth="17" />
          <path d="M1096 254C1058 205 1010 168 950 139" strokeWidth="13" />
          <path d="M1002 292C953 244 912 199 884 137" strokeWidth="12" />
          <path d="M905 307C871 277 837 251 791 232" strokeWidth="9" />
          <path d="M792 311C744 283 704 246 671 199" strokeWidth="8" />
          <path d="M722 263C699 231 671 205 635 187" strokeWidth="7" />
          <path d="M649 231C625 196 598 171 565 156" strokeWidth="6" />
          <path d="M1394 132C1361 104 1346 73 1347 34" strokeWidth="7" />
          <path d="M1318 169C1289 144 1268 116 1256 81" strokeWidth="6" />
          <path d="M1218 207C1191 188 1167 161 1151 126" strokeWidth="5" />
          <path d="M1126 238C1099 219 1073 192 1057 159" strokeWidth="5" />
          <path d="M1038 270C1010 252 982 227 960 194" strokeWidth="4" />
        </g>

        <g transform="translate(0 -72)">
          <path d="M-55 140C87 145 209 176 322 225C419 267 496 309 570 355" strokeWidth="19" />
          <path d="M548 343C603 369 653 378 704 369" strokeWidth="13" />
          <path d="M684 372C725 365 758 350 788 326" strokeWidth="7" />
          <path d="M91 158C75 107 38 66 -12 36" strokeWidth="9" />
          <path d="M197 189C184 140 153 102 112 75" strokeWidth="8" />
          <path d="M297 222C310 172 345 132 397 101" strokeWidth="9" />
          <path d="M391 267C412 216 453 174 507 148" strokeWidth="7" />
          <path d="M487 320C525 274 570 241 629 224" strokeWidth="6" />
          <path d="M568 352C598 320 636 296 681 282" strokeWidth="5" />
          <path d="M145 178C130 140 101 108 65 84" strokeWidth="5" />
          <path d="M245 207C245 166 261 130 291 101" strokeWidth="5" />
          <path d="M341 242C360 202 394 171 438 151" strokeWidth="4" />
          <path d="M442 292C466 254 502 226 545 211" strokeWidth="4" />
        </g>

      </g>

      <g className="sakura-bark" filter="url(#inkRough)" fill="none" strokeLinecap="round" opacity=".65">
        <g transform="translate(0 -118)">
          <path d="M1588 79C1452 107 1337 149 1231 199" strokeWidth="5" />
          <path d="M1216 211C1110 259 1018 280 913 287" strokeWidth="4" />
          <path d="M910 289C828 296 754 279 686 248" strokeWidth="3" />
        </g>
        <g transform="translate(0 -72)">
          <path d="M-20 145C106 151 214 181 312 222" strokeWidth="3" />
          <path d="M326 229C418 268 489 309 556 348" strokeWidth="2.5" />
        </g>
      </g>

      <g className="sakura-twig" filter="url(#inkRough)" strokeLinecap="round">
        <g transform="translate(0 -118)">
          <path d="M1512 89l-22-55M1476 106l-54-38M1400 137l-9-64M1368 155l-46-45M1298 181l-22-52M1267 200l-56-24M1199 217l-15-57M1155 232l-45-40M1074 260l-8-58M1029 278l-51-34M942 301l-13-54M890 307l-38-42M813 302l-28-52M748 279l-50-27M684 247l-18-41M632 218l-39-25" />
        </g>
        <g transform="translate(0 -72)">
          <path d="M44 153l14-50M131 171l-7-55M212 200l28-47M290 225l52-28M372 260l18-48M452 300l48-31M541 341l24-42M621 368l34-31M693 369l29-28" />
        </g>
      </g>

      <g className="sakura-bloom">
        <g transform="translate(0 -118)">{upperClusters.map((cluster, index) => <BlossomCluster key={`u-${index}`} {...cluster} />)}</g>
        <g transform="translate(0 -72)">{leftClusters.map((cluster, index) => <BlossomCluster key={`l-${index}`} {...cluster} />)}</g>
        {lowerClusters.map((cluster, index) => <BlossomCluster key={`b-${index}`} {...cluster} />)}
      </g>

      <g className="sakura-buds">
        <g transform="translate(0 -88)">{[
          [1540, 72, 6], [1474, 47, 4], [1432, 116, 5], [1389, 73, 4], [1323, 115, 5], [1278, 134, 4],
          [1231, 96, 4], [1171, 139, 5], [1118, 175, 4], [1064, 191, 4], [1005, 225, 5], [944, 242, 4],
          [872, 251, 4], [790, 262, 4], [715, 225, 3], [647, 175, 3], [32, 147, 4], [104, 165, 4],
          [186, 185, 4], [278, 218, 4], [356, 249, 4], [435, 283, 3], [522, 331, 3], [161, 696, 3],
          [257, 650, 4], [350, 604, 4], [442, 548, 3],
        ].map(([cx, cy, r], index) => <circle key={index} cx={cx} cy={cy} r={r} />)}</g>
      </g>
    </svg>
  );
}

export function SakuraSeal({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={className}>
      <rect x="6" y="6" width="52" height="52" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M16 17h12v12H16zM36 17h12v12H36zM16 37h12v12H16zM36 37h12v12H36z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M21 22l22 22M43 22L21 44" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
