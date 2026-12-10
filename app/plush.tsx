"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "./dictionaries";
import { plushArt, type PlushName } from "./plush-art";

const SOUND_EVERY = 4;

// Boneka hiasan yang bereaksi saat diklik atau disentuh.
export default function Plush({ name, text }: { name: PlushName; text: Dictionary["plush"] }) {
  const [pets, setPets] = useState(0);
  const [reacting, setReacting] = useState(false);
  const Drawing = plushArt[name];
  const { label, sounds } = text[name];

  // Bersuara hanya pada klik ke-1, 5, 9, dan seterusnya. Sisanya cukup bereaksi.
  const turn = (pets - 1) / SOUND_EVERY;
  const sound = Number.isInteger(turn) ? sounds[turn % sounds.length] : undefined;

  useEffect(() => {
    if (!reacting) return;
    const timer = setTimeout(() => setReacting(false), 1900);
    return () => clearTimeout(timer);
  }, [reacting, pets]);

  function pet() {
    setPets((count) => count + 1);
    setReacting(true);
  }

  return (
    <button
      className={`plush plush-${name}${reacting ? " is-reacting" : ""}`}
      type="button"
      aria-label={label}
      onClick={pet}
    >
      {/* Key baru setiap klik supaya animasinya mulai dari awal. */}
      <span className="plush-body" key={`body-${pets}`} aria-hidden="true">
        <Drawing />
      </span>
      {reacting && (
        <span className="plush-reaction" key={`reaction-${pets}`} aria-hidden="true">
          {sound && <span className="plush-bubble">{sound}</span>}
          <i>♥</i>
          <i>♥</i>
          <i>♥</i>
        </span>
      )}
    </button>
  );
}
