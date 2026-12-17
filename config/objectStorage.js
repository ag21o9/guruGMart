import { randomUUID } from 'node:crypto';
import { Files } from 'files-sdk';
import { neon } from 'files-sdk/neon';

let files;

function getFiles() {
    if (!files) {
        const endpoint = process.env.AWS_ENDPOINT_URL_S3;
        if (!endpoint) {
            throw new Error('AWS_ENDPOINT_URL_S3 is required to upload images to Neon Object Storage');
        }

        files = new Files({
            adapter: neon({
                bucket: 'uploads-public',
                publicBaseUrl: `${endpoint.replace(/\/+$/, '')}/uploads-public`
            })
        });
    }

    return files;
}

export async function uploadImageBuffer(buffer, contentType = 'application/octet-stream') {
    const storage = getFiles();
    const key = `images/${randomUUID()}`;

    await storage.upload(key, buffer, { contentType });
    return storage.url(key);
}

export async function uploadImageBuffers(uploadFiles) {
    const urls = [];
    for (const file of uploadFiles) {
        urls.push(await uploadImageBuffer(file.buffer, file.mimetype));
    }
    return urls;
}
