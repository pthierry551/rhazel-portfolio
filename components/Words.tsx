/** Splits display text into words that rise into place, keeping it readable as plain text. */
export function Words({ text }: { text: string }) {
  return text.split(' ').map((word, i, all) => (
    <span key={i}>
      <span className="word"><span style={{ '--i': i } as React.CSSProperties}>{word}</span></span>
      {i < all.length - 1 ? ' ' : ''}
    </span>
  ));
}
