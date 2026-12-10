import Image from "next/image";
import type { ReactNode } from "react";
import type { Project, ProjectArt } from "./project-types";

function Bar({ x, y, w, soft }: { x: number; y: number; w: number; soft?: boolean }) {
  return <rect className={soft ? "art-soft" : "art-tone"} x={x} y={y} width={w} height="7" rx="3.5" />;
}

function Paper(props: { x: number; y: number; w: number; h: number; r?: number }) {
  return (
    <rect className="art-paper" x={props.x} y={props.y} width={props.w} height={props.h} rx={props.r ?? 12} />
  );
}

function Post({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <>
      <Paper x={x} y={y} w={96} h={124} />
      <rect className="art-soft" x={x + 9} y={y + 9} width="78" height="72" rx="7" />
      {children}
      <Bar x={x + 9} y={y + 92} w={62} />
      <Bar x={x + 9} y={y + 106} w={40} soft />
    </>
  );
}

// Ilustrasi pengganti untuk proyek yang belum punya screenshot.
const illustrations: Record<ProjectArt, ReactNode> = {
  nlp: (
    <>
      <path
        className="art-link"
        d="M152 52C190 52 178 60 212 60M152 102C184 102 180 102 212 102M152 152C190 152 178 144 212 144"
      />
      {[30, 80, 130].map((y, i) => (
        <g key={y}>
          <Paper x={34} y={y} w={120} h={42} r={14} />
          <Bar x={50} y={y + 11} w={[84, 64, 76][i]} soft />
          <Bar x={50} y={y + 24} w={[56, 80, 48][i]} soft />
        </g>
      ))}
      {[44, 86, 128].map((y, i) => (
        <g key={y}>
          <rect className="art-tone" x="212" y={y} width="76" height="32" rx="16" />
          <circle className="art-paper" cx="229" cy={y + 16} r="6" />
          <rect className="art-paper" x="242" y={y + 12.5} width={[32, 24, 30][i]} height="7" rx="3.5" />
        </g>
      ))}
    </>
  ),
  shopping: (
    <>
      <Paper x={104} y={22} w={112} h={220} r={20} />
      <rect className="art-soft" x="144" y="32" width="32" height="6" rx="3" />
      <rect className="art-tone" x="118" y="50" width="56" height="10" rx="5" />
      {[76, 106, 136, 166].map((y, i) => (
        <g key={y}>
          <rect className={i < 2 ? "art-tone" : "art-soft"} x="118" y={y} width="20" height="20" rx="6" />
          {i < 2 && <path className="art-check" d={`m123 ${y + 10} 4 4 7-8`} />}
          <Bar x={148} y={y + 6} w={[48, 36, 52, 40][i]} soft />
        </g>
      ))}
      <circle className="art-ink" cx="216" cy="158" r="20" />
      <path className="art-check" d="M208 158h16M216 150v16" />
    </>
  ),
  social: (
    <>
      <g transform="rotate(-9 90 110)">
        <Post x={44} y={48}>
          <circle className="art-tone" cx="92" cy="93" r="22" />
        </Post>
      </g>
      <g transform="rotate(9 230 110)">
        <Post x={180} y={48}>
          <path className="art-tone" d="m228 70 24 44h-48Z" />
        </Post>
      </g>
      <Post x={112} y={36}>
        <rect className="art-ink" x="138" y="58" width="44" height="44" rx="12" />
        <path className="art-check" d="m150 80 7 7 13-14" />
      </Post>
    </>
  ),
  brand: (
    <>
      <Paper x={40} y={34} w={136} h={132} r={16} />
      <circle className="art-soft" cx="108" cy="100" r="46" />
      <path
        className="art-tone"
        d="m108 66 10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3Z"
      />
      <Paper x={190} y={34} w={90} h={60} r={16} />
      <rect className="art-ink" x="206" y="52" width="24" height="24" rx="12" />
      <rect className="art-tone" x="222" y="52" width="24" height="24" rx="12" />
      <rect className="art-soft" x="238" y="52" width="24" height="24" rx="12" />
      <rect className="art-ink" x="190" y="106" width="90" height="60" rx="16" />
      <rect className="art-paper" x="206" y="124" width="46" height="9" rx="4.5" />
      <rect className="art-paper" x="206" y="141" width="30" height="7" rx="3.5" opacity=".6" />
    </>
  ),
  lab: (
    <>
      <Paper x={40} y={34} w={240} h={190} r={14} />
      <rect className="art-soft" x="40" y="34" width="62" height="190" rx="14" />
      {[56, 76, 96, 116].map((y, i) => (
        <Bar key={y} x={54} y={y} w={[34, 26, 32, 22][i]} />
      ))}
      <rect className="art-ink" x="118" y="52" width="72" height="10" rx="5" />
      {[118, 196].map((x) => (
        <rect key={x} className="art-soft" x={x} y="76" width="68" height="84" rx="10" />
      ))}
      <path className="art-tone" d="M147 88h10v16l13 24q3 8-5 8h-26q-8 0-5-8l13-24Z" />
      <g className="art-tone">
        <circle cx="230" cy="102" r="11" />
        <path d="M209 136q0-19 21-19t21 19Z" />
      </g>
    </>
  ),
  dashboard: (
    <>
      <Paper x={36} y={32} w={158} h={92} r={14} />
      {[26, 44, 34, 56, 48, 64].map((h, i) => (
        <rect
          key={i}
          className={i === 5 ? "art-ink" : "art-tone"}
          x={52 + i * 22}
          y={112 - h}
          width="14"
          height={h}
          rx="4"
        />
      ))}
      <Paper x={206} y={32} w={78} h={92} r={14} />
      <circle className="art-ring art-ring-soft" cx="245" cy="78" r="24" />
      <path className="art-ring" d="M245 54a24 24 0 1 1-22.8 16.6" />
      <Paper x={36} y={136} w={248} h={90} r={14} />
      <path className="art-line" d="M54 180c22 0 24-24 48-24s28 20 54 14 26-26 52-18 28 2 56-4" />
    </>
  ),
  media: (
    <>
      <Paper x={62} y={26} w={134} h={200} r={16} />
      <circle className="art-tone" cx="86" cy="50" r="11" />
      <Bar x={104} y={47} w={52} soft />
      <rect className="art-soft" x="62" y="72" width="134" height="84" />
      <path className="art-tone" d="M104 106v20l12 1v13h10v-12l28 13v-50l-30 14Z" />
      <Bar x={78} y={170} w={70} soft />
      <rect className="art-ink" x="180" y="50" width="84" height="50" rx="16" />
      <path
        className="art-paper"
        d="M212 86c-12-8-15-13-15-18a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 5-3 10-15 18Z"
      />
      <rect className="art-paper" x="234" y="71" width="18" height="7" rx="3.5" />
      <Paper x={206} y={112} w={76} h={40} r={14} />
      <Bar x={220} y={122} w={46} soft />
      <Bar x={220} y={135} w={30} soft />
    </>
  ),
};

export default function ProjectCover({
  project,
  alt,
  sizes,
}: {
  project: Project;
  alt: string;
  sizes: string;
}) {
  return (
    <div className={`project-cover cover-${project.color}`}>
      {project.image ? (
        <div className="project-shot">
          <Image src={project.image} alt={alt} fill sizes={sizes} />
        </div>
      ) : (
        <svg viewBox="0 0 320 200" aria-hidden="true">
          {project.art && illustrations[project.art]}
        </svg>
      )}
    </div>
  );
}
