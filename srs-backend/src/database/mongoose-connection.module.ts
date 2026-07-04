import { Module, Logger, OnModuleInit } from '@nestjs/common';
import { MongooseModule, InjectConnection } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Connection } from 'mongoose';

const logger = new Logger('DatabaseModule');

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const uri =
          configService.get<string>('MONGODB_URI') ||
          'mongodb://127.0.0.1:27017/srs_portal_db';

        logger.log(
          configService.get<string>('MONGODB_URI')
            ? 'Using MONGODB_URI from environment'
            : 'MONGODB_URI is not set, falling back to local MongoDB',
        );

        if (!configService.get<string>('MONGODB_URI')) {
          logger.warn(
            'MONGODB_URI is not defined. Falling back to mongodb://127.0.0.1:27017/srs_portal_db',
          );
        }

        return {
          uri,
          retryAttempts: 5,
          retryDelay: 3000,
          maxPoolSize: 50,
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 45000,
        };
      },
      inject: [ConfigService],
    }),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule implements OnModuleInit {
  constructor(@InjectConnection() private connection: Connection) {}

  onModuleInit() {
    if (this.connection && this.connection.readyState === 1) {
      logger.log('✅ MongoDB connected successfully');
    }
    this.connection.on('connected', () => {
      logger.log('✅ MongoDB connected');
    });
    this.connection.on('disconnected', () => {
      logger.warn('⚠️ MongoDB disconnected');
    });
    this.connection.on('error', (err: Error) => {
      logger.error(`❌ MongoDB connection error: ${err.message}`);
    });
  }
}
