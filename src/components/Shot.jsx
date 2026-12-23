// A real project screenshot in a plain window frame.
// Every file in /public/shots has a 640px-wide sibling for phones.
export default function Shot({ src, alt, sizes = '(max-width: 800px) calc(100vw - 56px), 560px', priority = false, className = '' }) {
  const small = src.replace(/\.webp$/, '-640.webp');

  return (
    <div className={`frame ${className}`.trim()}>
      <div className="frame__bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="frame__view">
        <img
          src={src}
          srcSet={`${small} 640w, ${src} 1200w`}
          sizes={sizes}
          alt={alt}
          width="1200"
          height="750"
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : undefined}
          decoding="async"
        />
      </div>
    </div>
  );
}
