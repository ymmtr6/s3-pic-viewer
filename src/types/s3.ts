/**
 * S3オブジェクトの型定義
 */

export interface S3Object {
  Key?: string;
  LastModified?: string;
  ETag?: string;
  Size?: number;
  StorageClass?: string;
  Owner?: {
    DisplayName?: string;
    ID?: string;
  };
}

/**
 * 画像ファイルとして有効なS3オブジェクト
 * Key と LastModified が必須
 */
export interface ImageFile extends S3Object {
  Key: string;
  LastModified: string;
}

/**
 * S3Object を ImageFile として型ガード
 */
export function isImageFile(obj: S3Object): obj is ImageFile {
  return typeof obj.Key === 'string' && typeof obj.LastModified === 'string';
}

/**
 * S3Object配列から有効な画像ファイルのみをフィルタリング
 */
export function filterImageFiles(objects: S3Object[]): ImageFile[] {
  return objects.filter(isImageFile);
}
