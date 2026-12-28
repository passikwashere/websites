import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 256, height: 256 };
export const contentType = "image/png";

// "F" in Unbounded ExtraBold, bone on ink
export default async function Icon() {
  const font = await readFile(join(process.cwd(), "app/fonts/Unbounded-ExtraBold.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0b0a08",
          color: "#ede6d9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Unbounded",
          fontSize: 170,
          paddingBottom: 12,
        }}
      >
        F
      </div>
    ),
    { ...size, fonts: [{ name: "Unbounded", data: font, weight: 800 }] }
  );
}
