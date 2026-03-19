import { PhotonImage } from "@cf-wasm/photon";

/**
 * Convert an image to WebP format.
 *
 * Note: @cf-wasm/photon's `get_bytes_webp()` does not accept a quality
 * parameter — the output quality is fixed by the underlying WASM encoder.
 * We still accept `quality` in the signature so the rest of the codebase
 * can pass it through without branching, but it is currently unused.
 */
export function convertToWebP(inputBytes: Uint8Array, _quality: number): Uint8Array {
  if (_quality < 1 || _quality > 100) {
    throw new Error("Quality must be between 1 and 100");
  }

  const image = PhotonImage.new_from_byteslice(new Uint8Array(inputBytes));
  try {
    const webpBytes = image.get_bytes_webp();
    return webpBytes;
  } finally {
    image.free();
  }
}

/**
 * Return the pixel dimensions of an image.
 */
export function getImageInfo(inputBytes: Uint8Array): {
  width: number;
  height: number;
} {
  const image = PhotonImage.new_from_byteslice(new Uint8Array(inputBytes));
  try {
    return {
      width: image.get_width(),
      height: image.get_height(),
    };
  } finally {
    image.free();
  }
}

/**
 * Guard that rejects unsupported formats early.
 */
export function assertSupportedFormat(format: string): void {
  if (format === "avif") {
    throw new FormatNotSupportedError("AVIF format is not currently supported");
  }
}

export class FormatNotSupportedError extends Error {
  status = 501;
  constructor(message: string) {
    super(message);
    this.name = "FormatNotSupportedError";
  }
}
