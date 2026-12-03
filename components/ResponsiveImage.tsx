type ResponsiveImageProps = {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
};

export default function ResponsiveImage({ name, alt, sizes, className, loading = "lazy", fetchPriority = "auto" }: ResponsiveImageProps) {
  const isFeature = name === "yoga-bali";
  const widths = isFeature ? [800, 1200, 1600] : [480, 640, 960, 1200, 1600];
  const fallback = isFeature ? 1200 : 640;

  return (
    <img
      src={`/images/${name}-${fallback}.webp`}
      srcSet={widths.map((width) => `/images/${name}-${width}.webp ${width}w`).join(", ")}
      sizes={sizes}
      width="1600"
      height="1067"
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
    />
  );
}
