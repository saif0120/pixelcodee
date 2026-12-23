import './Logo.css';

// Mark as an image, wordmark as live text: sharp at any size and readable in both themes.
export default function Logo() {
  return (
    <span className="logo">
      <img src="/logo-mark.webp" alt="" width="202" height="127" />
      <span className="logo__word" aria-hidden="true">
        <b>Pixel</b>Codee
      </span>
      <span className="sr-only">PixelCodee</span>
    </span>
  );
}
