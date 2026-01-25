/**
 * ファイル拡張子からMIMEタイプを判定するユーティリティ
 */

const MIME_TYPES: Record<string, string> = {
  // 画像形式
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.bmp': 'image/bmp',
  '.ico': 'image/x-icon',
  '.tiff': 'image/tiff',
  '.tif': 'image/tiff',
  '.avif': 'image/avif',
  '.heic': 'image/heic',
  '.heif': 'image/heif',
};

const DEFAULT_MIME_TYPE = 'application/octet-stream';
const DEFAULT_IMAGE_MIME_TYPE = 'image/jpeg';

/**
 * ファイルパスまたはキーから拡張子を取得
 */
function getFileExtension(filePath: string): string {
  const lastDotIndex = filePath.lastIndexOf('.');
  if (lastDotIndex === -1) return '';
  return filePath.slice(lastDotIndex).toLowerCase();
}

/**
 * ファイルパスからMIMEタイプを取得
 * @param filePath ファイルパスまたはS3キー
 * @param defaultType 拡張子が不明な場合のデフォルトMIMEタイプ
 * @returns MIMEタイプ文字列
 */
export function getMimeType(
  filePath: string,
  defaultType: string = DEFAULT_MIME_TYPE
): string {
  const ext = getFileExtension(filePath);
  return MIME_TYPES[ext] || defaultType;
}

/**
 * ファイルパスから画像のMIMEタイプを取得
 * 拡張子が不明な場合は image/jpeg を返す
 * @param filePath ファイルパスまたはS3キー
 * @returns 画像のMIMEタイプ文字列
 */
export function getImageMimeType(filePath: string): string {
  return getMimeType(filePath, DEFAULT_IMAGE_MIME_TYPE);
}

/**
 * MIMEタイプが画像形式かどうかを判定
 */
export function isImageMimeType(mimeType: string): boolean {
  return mimeType.startsWith('image/');
}

/**
 * ファイルパスが画像ファイルかどうかを判定
 */
export function isImageFile(filePath: string): boolean {
  const ext = getFileExtension(filePath);
  return ext in MIME_TYPES;
}
