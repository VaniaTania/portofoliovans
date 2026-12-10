const INK = "#4b3f52";
const BLUSH = "#f2a9ba";

function Face({ x, y, gap }: { x: number; y: number; gap: number }) {
  return (
    <>
      <ellipse cx={x - gap - 9} cy={y + 14} rx="8" ry="5" fill={BLUSH} opacity="0.75" />
      <ellipse cx={x + gap + 9} cy={y + 14} rx="8" ry="5" fill={BLUSH} opacity="0.75" />
      <g className="plush-eyes">
        <circle cx={x - gap} cy={y} r="5" fill={INK} />
        <circle cx={x + gap} cy={y} r="5" fill={INK} />
        <circle cx={x - gap + 1.7} cy={y - 1.8} r="1.6" fill="#fff" />
        <circle cx={x + gap + 1.7} cy={y - 1.8} r="1.6" fill="#fff" />
      </g>
      <ellipse cx={x} cy={y + 10} rx="4.5" ry="3.2" fill={INK} />
      <path
        d={`M${x - 7} ${y + 16}q3.5 4.5 7 0q3.5 4.5 7 0`}
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  );
}

function Bear() {
  return (
    <svg viewBox="0 0 140 100">
      <circle cx="30" cy="34" r="20" fill="#dcb98f" />
      <circle cx="30" cy="34" r="11" fill="#f3c9c4" />
      <circle cx="110" cy="34" r="20" fill="#dcb98f" />
      <circle cx="110" cy="34" r="11" fill="#f3c9c4" />
      <ellipse cx="70" cy="70" rx="54" ry="48" fill="#e6c8a2" />
      <ellipse cx="70" cy="81" rx="21" ry="15" fill="#fbf0e2" />
      <Face x={70} y={68} gap={23} />
      <g fill="#b99ad6">
        <path d="M104 18q-18-14-20 0t20 8zM104 18q18-14 20 0t-20 8z" />
        <circle cx="104" cy="20" r="5" fill="#9579ba" />
      </g>
      <ellipse cx="24" cy="94" rx="17" ry="12" fill="#dcb98f" />
      <ellipse cx="116" cy="94" rx="17" ry="12" fill="#dcb98f" />
    </svg>
  );
}

function Calico() {
  return (
    <svg viewBox="0 0 160 120">
      <clipPath id="calico-head">
        <ellipse cx="80" cy="84" rx="54" ry="47" />
      </clipPath>
      <g fill="#e3d0c6">
        <circle cx="28" cy="80" r="15" />
        <circle cx="132" cy="80" r="15" />
        <circle cx="27" cy="100" r="17" />
        <circle cx="133" cy="100" r="17" />
      </g>
      <path d="M26 66Q20 12 31 7q11 3 36 33z" fill="#eda462" />
      <path d="M134 66q6-54-5-59-11 3-36 33z" fill="#4d4955" />
      <path d="M36 48q-5-22-2-28 8 4 19 18z" fill="#f8cdd5" />
      <path d="M124 48q5-22 2-28-8 4-19 18z" fill="#f8cdd5" />
      <g fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
        <path d="M38 48q0-8 3-13M44 46q0-6 2-9M122 48q0-8-3-13M116 46q0-6-2-9" />
      </g>
      <g fill="#fffaf5" stroke="#e3d0c6" strokeWidth="2" strokeLinejoin="round">
        <path d="M32 78 15 84l13 5-11 9 16 2-6 10 20 2z" />
        <path d="M128 78l17 6-13 5 11 9-16 2 6 10-20 2z" />
      </g>
      <ellipse cx="80" cy="84" rx="54" ry="47" fill="#fffaf5" />
      <g clipPath="url(#calico-head)">
        <path d="M20 30h52q6 24-6 38-14 16-46 14z" fill="#eda462" />
        <path d="M140 30H90q-4 20 6 32 14 18 44 16z" fill="#4d4955" />
        <g stroke="#d98a45" strokeWidth="3" strokeLinecap="round">
          <path d="M50 44l4 10M60 41l2 9" />
        </g>
      </g>
      <ellipse cx="42" cy="101" rx="9" ry="5.5" fill={BLUSH} opacity="0.8" />
      <ellipse cx="118" cy="101" rx="9" ry="5.5" fill={BLUSH} opacity="0.8" />
      <g className="plush-eyes">
        <circle cx="56" cy="83" r="12" fill="#fff" />
        <circle cx="104" cy="83" r="12" fill="#fff" />
        <circle cx="56" cy="83" r="10.5" fill="#79b4dc" />
        <circle cx="104" cy="83" r="10.5" fill="#e9b04c" />
        <circle cx="56.5" cy="83" r="7.2" fill={INK} />
        <circle cx="103.5" cy="83" r="7.2" fill={INK} />
        <circle cx="59.5" cy="79.5" r="3" fill="#fff" />
        <circle cx="106.5" cy="79.5" r="3" fill="#fff" />
        <circle cx="54" cy="87" r="1.5" fill="#fff" />
        <circle cx="101" cy="87" r="1.5" fill="#fff" />
      </g>
      <path d="M75.5 95q4.5-2.5 9 0-.8 5-4.5 6-3.7-1-4.5-6z" fill="#e58aa2" />
      <path
        d="M72 103q4 5 8-1 4 6 8 1"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g stroke="#b9a8a4" strokeWidth="1.6" strokeLinecap="round">
        <path d="M34 93 10 90M34 98 12 102M126 93l24-3M126 98l22 4" />
      </g>
      <g fill="#df8fa8">
        <path d="M30 24q-18-14-20 0t20 8zM30 24q18-14 20 0t-20 8z" />
        <circle cx="30" cy="26" r="5" fill="#c97590" />
      </g>
      <ellipse cx="42" cy="115" rx="17" ry="11" fill="#fffaf5" stroke="#e3d0c6" strokeWidth="2" />
      <ellipse cx="118" cy="115" rx="17" ry="11" fill="#eda462" />
      <path d="M37 112v7M47 112v7" stroke="#e3d3ca" strokeWidth="2" strokeLinecap="round" />
      <path d="M113 112v7M123 112v7" stroke="#d98a45" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Bunny() {
  return (
    <svg viewBox="0 0 160 226">
      <g transform="rotate(-9 56 50)">
        <ellipse cx="56" cy="50" rx="17" ry="46" fill="#cdb8e4" />
        <ellipse cx="56" cy="54" rx="8" ry="32" fill="#f6cfda" />
      </g>
      <g transform="rotate(13 104 50)">
        <ellipse cx="104" cy="50" rx="17" ry="46" fill="#cdb8e4" />
        <ellipse cx="104" cy="54" rx="8" ry="32" fill="#f6cfda" />
      </g>
      <ellipse cx="80" cy="174" rx="46" ry="46" fill="#cdb8e4" />
      <ellipse cx="80" cy="180" rx="30" ry="32" fill="#f3ecfa" />
      <ellipse cx="80" cy="110" rx="51" ry="44" fill="#d9c8ec" />
      <Face x={80} y={108} gap={21} />
      <path d="M80 194q-20-13-20-26 0-9 8-10 8-1 12 8 4-9 12-8 8 1 8 10 0 13-20 26z" fill="#df8fa8" />
      <ellipse cx="48" cy="174" rx="12" ry="18" fill="#d9c8ec" transform="rotate(-38 48 174)" />
      <ellipse cx="112" cy="174" rx="12" ry="18" fill="#d9c8ec" transform="rotate(38 112 174)" />
      <ellipse cx="44" cy="209" rx="23" ry="16" fill="#d9c8ec" />
      <ellipse cx="116" cy="209" rx="23" ry="16" fill="#d9c8ec" />
      <ellipse cx="42" cy="211" rx="10" ry="7" fill="#f6cfda" />
      <ellipse cx="118" cy="211" rx="10" ry="7" fill="#f6cfda" />
    </svg>
  );
}

function Persian() {
  return (
    <svg viewBox="0 0 180 200">
      <path
        d="M120 180c34 4 46-20 36-50"
        fill="none"
        stroke="#413f4a"
        strokeWidth="34"
        strokeLinecap="round"
      />
      <path
        d="M151 136q4-8 4-16"
        fill="none"
        stroke="#73717c"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <g fill="#514f5a">
        <circle cx="54" cy="150" r="25" />
        <circle cx="114" cy="150" r="25" />
        <circle cx="50" cy="172" r="25" />
        <circle cx="118" cy="172" r="25" />
        <ellipse cx="84" cy="162" rx="46" ry="36" />
      </g>
      <ellipse cx="60" cy="188" rx="21" ry="12" fill="#7d7b86" />
      <ellipse cx="108" cy="188" rx="21" ry="12" fill="#7d7b86" />
      <g stroke="#514f5a" strokeWidth="2" strokeLinecap="round">
        <path d="M54 190v6M65 190v6M103 190v6M114 190v6" />
      </g>
      <path d="M24 68Q20 37 31 32q9-2 28 13z" fill="#514f5a" />
      <path d="M144 68Q148 37 137 32q-9-2-28 13z" fill="#514f5a" />
      <path d="M34 53q-2-10 1-12 4 0 12 6z" fill="#f2b9c6" />
      <path d="M134 53q2-10-1-12-4 0-12 6z" fill="#f2b9c6" />
      <g fill="#5f5d68">
        <circle cx="25" cy="92" r="17" />
        <circle cx="143" cy="92" r="17" />
        <circle cx="32" cy="112" r="19" />
        <circle cx="136" cy="112" r="19" />
        <circle cx="50" cy="126" r="17" />
        <circle cx="118" cy="126" r="17" />
        <circle cx="34" cy="70" r="17" />
        <circle cx="134" cy="70" r="17" />
      </g>
      <path
        d="M84 28c16-6 44 6 56 30 10 8 8 16 4 18 12 8 12 18 4 22 8 12 2 20-8 20-6 14-22 14-28 12-10 8-46 8-56 0-6 2-22 2-28-12-10 0-16-8-8-20-8-4-8-14 4-22-4-2-6-10 4-18 12-24 40-36 56-30z"
        fill="#5f5d68"
      />
      <path d="M70 31q14-5 28 0l-5 17-5-9-4 14-4-14-5 9z" fill="#413f4a" />
      <path
        d="M52 124q8 6 12 2 4 12 12 8 4 10 8 12 4-2 8-12 8 4 12-8 4 4 12-2-30 12-64 0z"
        fill="#aeacb6"
      />
      <ellipse cx="72" cy="103" rx="17" ry="14" fill="#aeacb6" />
      <ellipse cx="96" cy="103" rx="17" ry="14" fill="#aeacb6" />
      <ellipse cx="42" cy="102" rx="10" ry="6" fill={BLUSH} opacity="0.7" />
      <ellipse cx="126" cy="102" rx="10" ry="6" fill={BLUSH} opacity="0.7" />
      <g className="plush-eyes">
        <circle cx="56" cy="82" r="13" fill="#eda54b" />
        <circle cx="112" cy="82" r="13" fill="#eda54b" />
        <circle cx="57" cy="82" r="8.5" fill={INK} />
        <circle cx="111" cy="82" r="8.5" fill={INK} />
        <circle cx="60" cy="78" r="3.2" fill="#fff" />
        <circle cx="114" cy="78" r="3.2" fill="#fff" />
      </g>
      <path d="M78 89q6-3 12 0-1 7-6 8-5-1-6-8z" fill="#d97f97" />
      <path
        d="M84 97v5m-10 1q5 6 10-1 5 7 10 1"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g stroke="#f3f1f8" strokeWidth="2" strokeLinecap="round">
        <path d="M54 104 30 110M54 110 34 119M114 104l24 6M114 110l20 9" />
      </g>
      <g fill="#df8fa8">
        <path d="M84 138q-26-18-28 0t28 10zM84 138q26-18 28 0t-28 10z" />
        <circle cx="84" cy="141" r="6.5" fill="#c97590" />
      </g>
    </svg>
  );
}

export const plushArt = { bear: Bear, bunny: Bunny, calico: Calico, persian: Persian };

export type PlushName = keyof typeof plushArt;
