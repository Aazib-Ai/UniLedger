import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const r2Client = new S3Client({
    region: 'auto',
    endpoint: process.env.R2_ENDPOINT!,
    credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID!,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
    },
});

export const uploadToR2 = async (file: File, key: string) => {
    const buffer = Buffer.from(await file.arrayBuffer());

    const command = new PutObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME!,
        Key: key,
        Body: buffer,
        ContentType: file.type,
    });

    try {
        await r2Client.send(command);
        return `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${key}`;
    } catch (error) {
        console.error('Error uploading to R2:', error);
        throw error;
    }
};

export { r2Client };
