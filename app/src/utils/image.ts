export type ImageSize =
  | "square_hd"
  | "square"
  | "portrait_4_3"
  | "portrait_16_9"
  | "landscape_4_3"
  | "landscape_16_9";

export function imageUrl(prompt: string, imageSize: ImageSize) {
  const encoded = encodeURIComponent(prompt.trim());
  return `https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encoded}&image_size=${imageSize}`;
}
