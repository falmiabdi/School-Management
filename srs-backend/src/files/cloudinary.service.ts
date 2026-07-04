import { Injectable, Inject } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryResponse } from './cloudinary-response';
const streamifier = require('streamifier');

@Injectable()
export class CloudinaryService {
  constructor(@Inject('CLOUDINARY') private cloudinaryProvider: any) {}

  private createDataUrlFallback(file: Express.Multer.File): { secure_url: string } {
    const mimeType = file.mimetype || 'application/octet-stream';
    const base64 = Buffer.from(file.buffer || []).toString('base64');
    return {
      secure_url: `data:${mimeType};base64,${base64}`,
    };
  }

  uploadFile(file: Express.Multer.File): Promise<CloudinaryResponse | { secure_url: string }> {
    const config = cloudinary.config();
    console.log('Cloudinary Config Check - Cloud Name:', config.cloud_name);

    if (!config.cloud_name || !config.api_key || !config.api_secret) {
      console.warn(
        'Cloudinary is not configured. Falling back to a data URL for this upload.',
      );
      return Promise.resolve(this.createDataUrlFallback(file));
    }

    console.log(
      'CloudinaryService: Starting upload for field:',
      file.fieldname,
    );
    if (!file.buffer) {
      console.error(
        'CloudinaryService: No file buffer found! Check multer configuration.',
      );
      return Promise.resolve(this.createDataUrlFallback(file));
    }

    return new Promise((resolve) => {
      const upload = cloudinary.uploader.upload_stream((error, result) => {
        if (error) {
          console.error('Cloudinary Upload Stream Error:', error);
          resolve(this.createDataUrlFallback(file));
          return;
        }
        if (!result) {
          console.error('Cloudinary Upload Error: No result returned');
          resolve(this.createDataUrlFallback(file));
          return;
        }
        console.log('Cloudinary Upload Success:', result.secure_url);
        resolve(result);
      });

      try {
        streamifier.createReadStream(file.buffer).pipe(upload);
      } catch (err) {
        console.error('Streamifier/Pipe Error:', err);
        resolve(this.createDataUrlFallback(file));
      }
    });
  }
}
