import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SensorDataModule } from './sensor_data/sensor_data.module';
import { SensorDataEntity } from './sensor_data/sensor_data.entity';
import { UserModule } from './user/user.module';
import { UserEntity } from './user/user.entity';
import { DeviceModule } from './device/device.module';
import { DeviceEntity } from './device/device.entity';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mongodb',
      host: 'localhost',
      port: 27017,
      username: 'admin',
      password: 'admin123',
      database: 'iot_management_db',
      authSource: 'admin',
      entities: [SensorDataEntity, UserEntity, DeviceEntity],
      synchronize: true,
    }),
    UserModule,
    DeviceModule,
    SensorDataModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }