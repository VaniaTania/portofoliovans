"use client";

import Image from "next/image";
import { useState } from "react";

export default function HeroProfile({ src }: { src: string | null }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (src && !imageFailed) {
    return (
      <div className="profile-photo">
        <Image
          src={src}
          alt="Foto profil Vannesa Tania"
          fill
          sizes="(max-width: 620px) 240px, 330px"
          onError={() => setImageFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className="portrait" aria-hidden="true">
      <div className="portrait-hair" />
      <div className="portrait-face" />
      <div className="portrait-neck" />
      <div className="portrait-body" />
    </div>
  );
}
