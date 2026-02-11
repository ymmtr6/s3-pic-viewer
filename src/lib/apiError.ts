import type { NextApiResponse } from 'next';

/**
 * APIエラーレスポンスのユーティリティ
 * 本番環境では詳細情報を隠蔽し、開発環境では詳細を表示
 */

interface ErrorResponse {
  error: string;
  details?: unknown;
}

const isDevelopment = process.env.NODE_ENV === 'development';

/**
 * エラーレスポンスを送信する
 * @param res Next.js APIレスポンスオブジェクト
 * @param statusCode HTTPステータスコード
 * @param message エラーメッセージ
 * @param error オリジナルのエラーオブジェクト（開発環境でのみ表示）
 */
export function sendErrorResponse(
  res: NextApiResponse,
  statusCode: number,
  message: string,
  error?: unknown
): void {
  const response: ErrorResponse = {
    error: message,
  };

  // 開発環境でのみ詳細情報を含める
  if (isDevelopment && error) {
    if (error instanceof Error) {
      response.details = {
        message: error.message,
        stack: error.stack,
      };
    } else {
      response.details = error;
    }
  }

  res.status(statusCode).json(response);
}

/**
 * 一般的なエラーパターンのヘルパー関数
 */
export const ApiError = {
  badRequest: (res: NextApiResponse, message: string, error?: unknown) =>
    sendErrorResponse(res, 400, message, error),

  notFound: (res: NextApiResponse, message: string, error?: unknown) =>
    sendErrorResponse(res, 404, message, error),

  internalError: (res: NextApiResponse, message: string, error?: unknown) =>
    sendErrorResponse(res, 500, message, error),

  serviceUnavailable: (res: NextApiResponse, message: string, error?: unknown) =>
    sendErrorResponse(res, 503, message, error),
};
