// use buildFormData function for formData api compatibility

import type { ImageFormat, ProcessRequest } from "../types";
import { formatFromMime, supportsQuality } from "../utils/format-utils";

/**
 * Maps typed UI options to the multipart fields the backend expects.
 * Fields that don't apply are omitted (e.g. no quality for PNG output).
 */
// export function buildFormData(request: ProcessRequest): FormData {
//   const form = new FormData();
//   form.append("file", request.file);

//   switch (request.tool) {
//     case "resize": {
//       const { width, height, fit, withoutEnlargement } = request.options;
//       if (width !== null) form.append("width", String(width));
//       if (height !== null) form.append("height", String(height));
//       form.append("fit", fit);
//       form.append("withoutEnlargement", String(withoutEnlargement));
//       break;
//     }
//     case "convert": {
//       const { format, quality } = request.options;
//       form.append("format", format);
//       if (supportsQuality(format)) form.append("quality", String(quality));
//       break;
//     }
//     case "compress": {
//       // The backend keeps the original format. PNG is lossless: no quality sent.
//       const sourceFormat = formatFromMime(request.file.type);
//       if (supportsQuality(sourceFormat)) form.append("quality", String(request.options.quality));
//       break;
//     }
//     case "removeBackground": {
//       const { fill, color } = request.options;
//       form.append("fill", fill);
//       if (fill === "custom") form.append("color", color);
//       break;
//     }
//   }
//   return form;
// }

// /** Format we expect back when the response has no usable Content-Type. */
// export function expectedOutputFormat(request: ProcessRequest): ImageFormat | null {
//   switch (request.tool) {
//     case "convert":
//       return request.options.format;
//     case "removeBackground":
//       return "png";
//     default:
//       return formatFromMime(request.file.type);
//   }
// }

export type QueryParams = Record<string, string | number | boolean>;

/** Options -> query string, e.g. ?width=1920&height=1080&fit=cover&withoutEnlargement=true */
export function buildQuery(request: ProcessRequest): QueryParams {
  switch (request.tool) {
    case "resize": {
      const { width, height, fit, withoutEnlargement } = request.options;
      return {
        ...(width !== null && { width }),
        ...(height !== null && { height }),
        fit,
        withoutEnlargement,
      };
    }
    case "convert": {
      const { format, quality } = request.options;
      return { format, ...(supportsQuality(format) && { quality }) };
    }
    case "compress": {
      // Format is kept; PNG is lossless so no quality is sent.
      const sourceFormat = formatFromMime(request.file.type);
      return supportsQuality(sourceFormat) ? { quality: request.options.quality } : {};
    }
    case "removeBackground": {
      const { fill, color } = request.options;
      return { fill, ...(fill === "custom" && { color }) };
    }
  }
}

/** The body only carries the image. */
export function buildBody(file: File): FormData {
  const form = new FormData();
  form.append("file", file);
  return form;
}

/** Format we expect back when the response has no usable Content-Type. */
export function expectedOutputFormat(request: ProcessRequest): ImageFormat | null {
  switch (request.tool) {
    case "convert":
      return request.options.format;
    case "removeBackground":
      return "png";
    default:
      return formatFromMime(request.file.type);
  }
}
