import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DeviceController } from "./device.controller";
import { DeviceEntity } from "./device.entity";
import { DeviceService } from "./device.service";
import { UserEntity } from "../user/user.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([DeviceEntity, UserEntity]),
    ],
    controllers: [DeviceController],
    providers: [DeviceService],
    exports: [DeviceService, TypeOrmModule]
})
export class DeviceModule { }
