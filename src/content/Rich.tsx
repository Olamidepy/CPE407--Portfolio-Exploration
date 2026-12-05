/** Renders text, showing words wrapped in **double stars** in white. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <span key={i} className="text-neutral-100">
            {p}
          </span>
        ) : (
          p
        )
      )}
    </>
  );
}
