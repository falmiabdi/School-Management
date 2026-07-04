import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { RegisterDto } from './register.dto';

describe('RegisterDto', () => {
  it('allows teacher registration even when teacher-specific fields are omitted', async () => {
    const dto = plainToInstance(RegisterDto, {
      fullname: 'Alice Teacher',
      username: 'aliceteacher456',
      password: 'TestPass789',
      email: 'alice@school.com',
      role: 'teacher',
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });
});
