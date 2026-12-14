import { Fragment, type ReactNode } from "react";

/** Renders inline copy: **bold** and \n line breaks. */
export function Rich({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {renderBold(line)}
        </Fragment>
      ))}
    </>
  );
}

function renderBold(line: string): ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <strong key={i}>{p.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  );
}

/** Strip markup for meta tags / JSON-LD. */
export function plain(text: string) {
  return text.replace(/\*\*/g, "").replace(/\n/g, " ");
}
