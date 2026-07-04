import { Module, Logger } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const logger = new Logger('DatabaseModule');
        const uri =
          configService.get<string>('MONGODB_URI') || 'mongodb://127.0.0.1:27017/srs_portal_db';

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
          onConnectionCreate: (connection: any) => {
            connection.on('connected', () => logger.log('✅ MongoDB connected'));
            connection.on('disconnected', () => logger.warn('⚠️  MongoDB disconnected'));
            connection.on('error', (err: Error) =>
              logger.error(`MongoDB connection error: ${err.message}`),
            );
            return connection;
          },
        };
      },
      inject: [ConfigService],
    }),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}
