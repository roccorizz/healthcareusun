"use client";

import { useEffect, useState } from "react";

type Props = React.ImgHTMLAttributes<HTMLImageElement> & { photo: string };

/**
 * Shows the bundled illustration first and swaps in the photo once it has
 * loaded, so the page never shows a broken image if the photo host is down.
 */
export default function PhotoImg({ photo, src, alt, width, height, style, ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.src = photo;
  }, [photo]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...rest}
      alt={alt ?? ""}
      src={loaded ? photo : (src as string)}
      width={width}
      height={height}
      style={loaded ? { ...style, aspectRatio: `${width}/${height}`, objectFit: "cover" } : style}
    />
  );
}

/** Same idea for a section background: returns true once the photo loaded. */
export function usePhotoLoaded(url: string) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.src = url;
  }, [url]);
  return loaded;
}
