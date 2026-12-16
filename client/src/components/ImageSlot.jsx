export default function ImageSlot({
  src,
  alt,
  slotName,
  className = '',
  loading = 'lazy',
  width,
  height
}) {
  return (
    <div className={`image-slot ${className}`.trim()} data-rgb-slot={slotName}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        width={width}
        height={height}
      />
    </div>
  );
}
