import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { existsSync } from 'fs';
import { resolve } from 'path';
import { DatabaseModule } from './database/mongoose-connection.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SubjectsModule } from './subjects/subjects.module';
import { AnnouncementsModule } from './announcements/announcements.module';
import { MarksModule } from './marks/marks.module';
import { AttendanceModule } from './attendance/attendance.module';
import { TimetableModule } from './timetable/timetable.module';
import { FilesModule } from './files/files.module';
import { MessagesModule } from './messages/messages.module';

const envFilePathCandidates = [
  resolve(process.cwd(), '.env'),
  resolve(process.cwd(), 'srs-backend', '.env'),
];

const envFilePaths = envFilePathCandidates.filter((filePath) =>
  existsSync(filePath),
);

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: envFilePaths,
    }),
    DatabaseModule,
    AuthModule,
    UsersModule,
    SubjectsModule,
    AnnouncementsModule,
    MarksModule,
    AttendanceModule,
    TimetableModule,
    FilesModule,
    MessagesModule,
  ],
})
export class AppModule {}
