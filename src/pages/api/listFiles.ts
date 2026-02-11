import type { NextApiRequest, NextApiResponse } from 'next';
import AWS from 'aws-sdk';
import { getEnvConfig } from '@/lib/env';
import { ApiError } from '@/lib/apiError';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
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
    };

    let contents: AWS.S3.ObjectList = [];
    let data = await s3.listObjectsV2(params).promise();

    // 初回のデータを追加
    contents = contents.concat(data.Contents || []);

    // IsTruncatedがtrueの間、継続してデータを取得
    while (data.IsTruncated === true) {
      data = await s3.listObjectsV2({
        ...params,
        ContinuationToken: data.NextContinuationToken
      }).promise();
      contents = contents.concat(data.Contents || []);
    }

    console.log(`Fetched ${contents.length} objects from S3`);
    res.status(200).json(contents);
  } catch (error) {
    console.error('Error fetching files from S3:', error);
    ApiError.internalError(res, 'Error fetching files from S3', error);
  }
}
