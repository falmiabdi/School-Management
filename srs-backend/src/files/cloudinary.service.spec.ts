import { CloudinaryService } from './cloudinary.service';

const uploadStreamMock = jest.fn();

jest.mock('cloudinary', () => ({
  v2: {
    config: jest.fn(() => ({
      cloud_name: '',
      api_key: '',
      api_secret: '',
    })),
    uploader: {
      upload_stream: uploadStreamMock,
    },
  },
}));

jest.mock('streamifier', () => ({
  createReadStream: jest.fn(() => ({
    pipe: jest.fn(),
  })),
}));

describe('CloudinaryService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('falls back to a data URL when Cloudinary is not configured', async () => {
    uploadStreamMock.mockImplementation((callback: any) => {
      callback(new Error('Missing Cloudinary config'));
      return {};
    });

    const service = new CloudinaryService({});
    const file = {
      fieldname: 'photo',
      buffer: Buffer.from('test-image'),
      mimetype: 'image/jpeg',
    } as Express.Multer.File;

    const result = await service.uploadFile(file);

    expect(result.secure_url).toMatch(/^data:image\/jpeg;base64,/);
  });
});
