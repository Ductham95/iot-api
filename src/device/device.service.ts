import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { DeviceEntity } from "./device.entity";
import { UserEntity } from "../user/user.entity";
import { ObjectId } from 'mongodb';

@Injectable()
export class DeviceService {
    constructor(
        @InjectRepository(DeviceEntity)
        private deviceRepository: Repository<DeviceEntity>,
        @InjectRepository(UserEntity)
        private userRepository: Repository<UserEntity>
    ) { }

    // Tạo device mới
    async createDevice(body: any) {
        if (!body.created_at) {
            body.created_at = new Date();
        }
        if (body.is_online === undefined) {
            body.is_online = false;
        }
        const result = await this.deviceRepository.save(body);
        return { success: true, data: result };
    }

    // Cập nhật device
    async updateDevice(id: string, body: any) {
        const objectId = new ObjectId(id);
        const device = await this.deviceRepository.findOne({ where: { _id: objectId } });

        if (!device) {
            return { success: false, message: "Device not found." };
        }

        await this.deviceRepository.update(objectId, body);
        return { success: true, id: id };
    }

    // Xóa device
    async deleteDevice(id: string) {
        const objectId = new ObjectId(id);
        const device = await this.deviceRepository.findOne({ where: { _id: objectId } });

        if (!device) {
            return { success: false, message: "Device not found." };
        }

        await this.deviceRepository.delete(objectId);
        return { success: true, id: id };
    }

    // Lấy tất cả devices kèm tên người tạo
    async getAllDevices() {
        const devices = await this.deviceRepository.find();

        // Lấy thêm tên người tạo cho mỗi device
        const devicesWithCreator = await Promise.all(
            devices.map(async (device) => {
                let creatorName = "Unknown";
                try {
                    if (device.user_id) {
                        const user = await this.userRepository.findOne({
                            where: { _id: new ObjectId(device.user_id) }
                        });
                        if (user) {
                            creatorName = user.username;
                        }
                    }
                } catch (error) {
                    creatorName = "Unknown";
                }
                return {
                    ...device,
                    creator_name: creatorName
                };
            })
        );

        return { success: true, data: devicesWithCreator };
    }

    // Lấy device theo ID kèm tên người tạo
    async getDeviceById(id: string) {
        const objectId = new ObjectId(id);
        const device = await this.deviceRepository.findOne({ where: { _id: objectId } });

        if (!device) {
            return { success: false, message: "Device not found." };
        }

        let creatorName = "Unknown";
        try {
            if (device.user_id) {
                const user = await this.userRepository.findOne({
                    where: { _id: new ObjectId(device.user_id) }
                });
                if (user) {
                    creatorName = user.username;
                }
            }
        } catch (error) {
            creatorName = "Unknown";
        }

        return {
            success: true,
            data: {
                ...device,
                creator_name: creatorName
            }
        };
    }

    // Tìm kiếm device theo tên người tạo
    async searchByCreatorName(creatorName: string) {
        if (!creatorName) {
            return { success: false, message: "Parameter creator_name is required" };
        }

        // Tìm tất cả users có username khớp
        const users = await this.userRepository.find({
            where: {
                username: { $regex: new RegExp(creatorName, "i") } as any
            }
        });

        if (users.length === 0) {
            return { success: true, count: 0, data: [] };
        }

        // Lấy danh sách user_id
        const userIds = users.map(user => user._id.toString());

        // Tìm tất cả devices của các users này
        const devices = await this.deviceRepository.find();
        const matchedDevices = devices.filter(device =>
            userIds.includes(device.user_id)
        );

        // Map tên người tạo vào kết quả
        const devicesWithCreator = matchedDevices.map(device => {
            const user = users.find(u => u._id.toString() === device.user_id);
            return {
                ...device,
                creator_name: user ? user.username : "Unknown"
            };
        });

        return {
            success: true,
            count: devicesWithCreator.length,
            data: devicesWithCreator
        };
    }

    // Lấy danh sách thiết bị offline
    async getOfflineDevices() {
        const devices = await this.deviceRepository.find({
            where: { is_online: false }
        });

        // Lấy thêm tên người tạo cho mỗi device
        const devicesWithCreator = await Promise.all(
            devices.map(async (device) => {
                let creatorName = "Unknown";
                try {
                    if (device.user_id) {
                        const user = await this.userRepository.findOne({
                            where: { _id: new ObjectId(device.user_id) }
                        });
                        if (user) {
                            creatorName = user.username;
                        }
                    }
                } catch (error) {
                    creatorName = "Unknown";
                }
                return {
                    ...device,
                    creator_name: creatorName
                };
            })
        );

        return {
            success: true,
            count: devicesWithCreator.length,
            data: devicesWithCreator
        };
    }

    // Tìm kiếm device theo tên
    async searchByDeviceName(name: string) {
        if (!name) {
            return { success: false, message: "Parameter name is required" };
        }

        const devices = await this.deviceRepository.find({
            where: {
                name: { $regex: new RegExp(name, "i") } as any
            }
        });

        // Lấy thêm tên người tạo cho mỗi device
        const devicesWithCreator = await Promise.all(
            devices.map(async (device) => {
                let creatorName = "Unknown";
                try {
                    if (device.user_id) {
                        const user = await this.userRepository.findOne({
                            where: { _id: new ObjectId(device.user_id) }
                        });
                        if (user) {
                            creatorName = user.username;
                        }
                    }
                } catch (error) {
                    creatorName = "Unknown";
                }
                return {
                    ...device,
                    creator_name: creatorName
                };
            })
        );

        return {
            success: true,
            count: devicesWithCreator.length,
            data: devicesWithCreator
        };
    }
}
