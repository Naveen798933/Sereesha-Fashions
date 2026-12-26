"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";

type ResilientImageProps = Omit<ImageProps, "src"> & { src: string };

function ImageAttempt({ src, alt, fill, width, height, className, style, onError, ...props }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt ? `${alt} — image unavailable` : "Image unavailable"}
        className={`flex items-center justify-center text-center bg-[#EFE8DD] text-[#736B61] ${fill ? "absolute inset-0" : ""} ${className ?? ""}`}
        style={fill ? style : { width, height, ...style }}
      >
        <div className="flex flex-col items-center gap-2 p-3">
          <ImageOff aria-hidden="true" className="h-6 w-6 text-[#B79B63]" />
          <span className="text-xs font-medium">Image unavailable</span>
        </div>
      </div>
    );
  }

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      className={className}
      style={style}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}

export default function ResilientImage(props: ResilientImageProps) {
  return <ImageAttempt key={props.src} {...props} />;
}
