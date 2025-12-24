import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, MoreThanOrEqual } from "typeorm";
import { SensorDataEntity } from "./sensor_data.entity";
import { DeviceEntity } from "../device/device.entity";
import { ObjectId } from 'mongodb';

@Injectable()
export class SensorDataService {
    constructor(
        @InjectRepository(SensorDataEntity)
        private sensorData: Repository<SensorDataEntity>,
        @InjectRepository(DeviceEntity)
        private deviceRepository: Repository<DeviceEntity>
    ) { }

    // Tạo sensor data mới
    async createSensorData(body: any) {
        if (!body.received_at) {
            body.received_at = new Date();
        }
        const result = await this.sensorData.save(body);
        return { success: true, data: result };
    }

    // Cập nhật sensor data
    async updateSensorData(id: string, body: any) {
        const objectId = new ObjectId(id);
        const data = await this.sensorData.findOne({ where: { _id: objectId } });

        if (!data) {
            return { success: false, message: "Sensor data not found." };
        }

        await this.sensorData.update(objectId, body);
        return { success: true, id: id };
    }

    // Xóa sensor data
    async deleteSensorData(id: string) {
        const objectId = new ObjectId(id);
        const data = await this.sensorData.findOne({ where: { _id: objectId } });

        if (!data) {
            return { success: false, message: "Sensor data not found." };
        }

        await this.sensorData.delete(objectId);
        return { success: true, id: id };
    }

    // Lấy tất cả sensor data kèm tên thiết bị
    async getAllData() {
        const listData = await this.sensorData.find();

        // Lấy thêm tên thiết bị cho mỗi sensor data
        const dataWithDeviceName = await Promise.all(
            listData.map(async (data) => {
                let deviceName = "Unknown";
                try {
                    if (data.device_id) {
                        const device = await this.deviceRepository.findOne({
                            where: { _id: new ObjectId(data.device_id) }
                        });
                        if (device) {
                            deviceName = device.name;
                        }
                    }
                } catch (error) {
                    deviceName = "Unknown";
                }
                return {
                    ...data,
                    device_name: deviceName
                };
            })
        );

        return { success: true, data: dataWithDeviceName };
    }

    // Lấy sensor data theo ID kèm tên thiết bị
    async getDataById(id: string) {
        const objectId = new ObjectId(id);
        const data = await this.sensorData.findOne({ where: { _id: objectId } });

        if (!data) {
            return { success: false, message: "Sensor data not found." };
        }

        let deviceName = "Unknown";
        try {
            if (data.device_id) {
                const device = await this.deviceRepository.findOne({
                    where: { _id: new ObjectId(data.device_id) }
                });
                if (device) {
                    deviceName = device.name;
                }
            }
        } catch (error) {
            deviceName = "Unknown";
        }

        return {
            success: true,
            data: {
                ...data,
                device_name: deviceName
            }
        };
    }

    // Tìm kiếm theo tên thiết bị
    async searchByDeviceName(deviceName: string) {
        if (!deviceName) {
            return { success: false, message: "Parameter device_name is required" };
        }

        // Tìm tất cả devices có name khớp
        const devices = await this.deviceRepository.find({
            where: {
                name: { $regex: new RegExp(deviceName, "i") } as any
            }
        });

        if (devices.length === 0) {
            return { success: true, count: 0, data: [] };
        }

        // Lấy danh sách device_id
        const deviceIds = devices.map(device => device._id.toString());

        // Tìm tất cả sensor data của các devices này
        const allData = await this.sensorData.find();
        const matchedData = allData.filter(data =>
            deviceIds.includes(data.device_id)
        );

        // Map tên thiết bị vào kết quả
        const dataWithDeviceName = matchedData.map(data => {
            const device = devices.find(d => d._id.toString() === data.device_id);
            return {
                ...data,
                device_name: device ? device.name : "Unknown"
            };
        });

        return {
            success: true,
            count: dataWithDeviceName.length,
            data: dataWithDeviceName
        };
    }

    // Lấy dữ liệu trong khoảng thời gian gần nhất (tính theo giây)
    async getRecentData(seconds: number) {
        if (!seconds || seconds <= 0) {
            return { success: false, message: "Parameter seconds must be a positive number" };
        }

        const currentTime = new Date();
        const startTime = new Date(currentTime.getTime() - seconds * 1000);

        // Lấy tất cả dữ liệu và lọc theo thời gian
        const allData = await this.sensorData.find();
        const recentData = allData.filter(data => {
            const receivedAt = new Date(data.received_at);
            return receivedAt >= startTime && receivedAt <= currentTime;
        });

        // Lấy thêm tên thiết bị cho mỗi sensor data
        const dataWithDeviceName = await Promise.all(
            recentData.map(async (data) => {
                let deviceName = "Unknown";
                try {
                    if (data.device_id) {
                        const device = await this.deviceRepository.findOne({
                            where: { _id: new ObjectId(data.device_id) }
                        });
                        if (device) {
                            deviceName = device.name;
                        }
                    }
                } catch (error) {
                    deviceName = "Unknown";
                }
                return {
                    ...data,
                    device_name: deviceName
                };
            })
        );

        return {
            success: true,
            count: dataWithDeviceName.length,
            time_range: {
                from: startTime,
                to: currentTime,
                seconds: seconds
            },
            data: dataWithDeviceName
        };
    }

    // Tìm kiếm theo loại cảm biến
    async searchByType(type: string) {
        if (!type) {
            return { success: false, message: "Parameter type is required" };
        }

        const listData = await this.sensorData.find({
            where: {
                type: { $regex: new RegExp(type, "i") } as any
            }
        });

        // Lấy thêm tên thiết bị cho mỗi sensor data
        const dataWithDeviceName = await Promise.all(
            listData.map(async (data) => {
                let deviceName = "Unknown";
                try {
                    if (data.device_id) {
                        const device = await this.deviceRepository.findOne({
                            where: { _id: new ObjectId(data.device_id) }
                        });
                        if (device) {
                            deviceName = device.name;
                        }
                    }
                } catch (error) {
                    deviceName = "Unknown";
                }
                return {
                    ...data,
                    device_name: deviceName
                };
            })
        );

        return {
            success: true,
            count: dataWithDeviceName.length,
            data: dataWithDeviceName
        };
    }
}