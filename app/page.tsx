"use client";

import { css } from "@emotion/react";

const path = "https://cdn.example.com/fonts/";
const family = "MyFont";

const styles = css`
  @font-face {
    font-family: "${family}";
    src: url("${path}${family}-Bold.woff2") format("woff2");
  }
`;

const expected = `src:url("${path}${family}-Bold.woff2") format("woff2");`;
const hasStraySpace = styles.styles.includes(`${path} ${family}`);

export default function Page() {
  return (
    <main
      style={{
        fontFamily: "monospace",
        padding: 24,
        whiteSpace: "pre-wrap",
        wordBreak: "break-all",
      }}
    >
      <h1>SWC emotion plugin stray space bug repro</h1>

      <h2>Compiled CSS</h2>
      <pre data-testid="compiled">{styles.styles}</pre>

      <h2>Expected to contain</h2>
      <pre data-testid="expected">{expected}</pre>

      <h2>Result</h2>
      <p
        data-testid="result"
        style={{ color: hasStraySpace ? "red" : "green" }}
      >
        {hasStraySpace
          ? "Behaviour broken, stray space was inserted between the two interpolations."
          : "Working, the interpolations were concatenated with no space."}
      </p>
    </main>
  );
}
