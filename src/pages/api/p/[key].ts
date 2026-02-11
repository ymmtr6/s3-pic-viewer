import type { NextApiRequest, NextApiResponse } from 'next';
import AWS from 'aws-sdk';
import { getEnvConfig } from '@/lib/env';
import { ApiError } from '@/lib/apiError';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { key } = req.query;

  if (!key || key === 'undefined') {
    return ApiError.badRequest(res, 'File key is required');
  }

  try {
    // 環境変数の検証
    const env = getEnvConfig();

    // AWS設定
    AWS.config.update({
      accessKeyId: env.AWS_ACCESS_KEY_ID,
      secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
      region: env.AWS_REGION,
    });

    const s3 = new AWS.S3({
      endpoint: env.AWS_ENDPOINT,
    });

    const params = {
      Bucket: env.AWS_BUCKET_NAME,
      Key: key as string,
    };

    const data = s3.getObject(params).createReadStream();

    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Content-Disposition', 'inline');

    data.on('error', (error) => {
      console.error('Error streaming file from S3:', error);
      if (!res.headersSent) {
        ApiError.internalError(res, 'Error fetching file from S3', error);
      }
    });

    data.pipe(res);
  } catch (error) {
    console.error('Error fetching file from S3:', error);
    ApiError.internalError(res, 'Error fetching file from S3', error);
  }
}
