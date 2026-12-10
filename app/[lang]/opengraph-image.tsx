import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { mediaRoutes } from "../portfolio-media";

export const alt = "Vannesa Tania, Information System Student & Creative Digital Enthusiast";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public", mediaRoutes.profile), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: "0 90px",
          background: "#fffaf6",
          color: "#34313b",
        }}
      >
        <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ display: "flex", fontSize: 112, lineHeight: 1, letterSpacing: -5 }}>Vannesa</div>
          <div style={{ display: "flex", fontSize: 112, lineHeight: 1, letterSpacing: -5 }}>
            Tania<span style={{ color: "#df8fa8" }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 32, color: "#775c9d" }}>
            Information System Student
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#775c9d" }}>
            & Creative Digital Enthusiast
          </div>
        </div>
        { }
        <img
          src={`data:image/jpeg;base64,${photo}`}
          alt=""
          width={405}
          height={540}
          style={{ borderRadius: "200px 200px 0 0", objectFit: "cover" }}
        />
      </div>
    ),
    size,
  );
}
