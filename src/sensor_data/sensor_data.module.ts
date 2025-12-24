import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { SensorDataController } from "./sensor_data.controller";
import { SensorDataEntity } from "./sensor_data.entity";
import { SensorDataService } from "./sensor_data.service";
import { DeviceEntity } from "../device/device.entity";

@Module({
    imports: [
        // Đăng ký Entity vào module để Service có thể truy vấn DB 
        TypeOrmModule.forFeature([
            SensorDataEntity,
            DeviceEntity,
        ]),
    ],
    controllers: [SensorDataController], // Khai báo Controller xử lý request
    providers: [SensorDataService],     // Khai báo Service xử lý logic
    exports: [SensorDataService]
})
export class SensorDataModule { }