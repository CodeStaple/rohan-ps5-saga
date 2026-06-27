export default function RuneDivider({ runes = "\u16B1 \u16A8 \u16BE \u16D2 \u16A0" }) {
  return (
    <div className="rune-divider" aria-hidden="true">
      <span className="line" />
      <span className="runes">{runes}</span>
      <span className="line" />
    </div>
  );
}
