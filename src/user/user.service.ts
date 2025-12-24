import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserEntity } from "./user.entity";
import { ObjectId } from 'mongodb';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(UserEntity)
        private userRepository: Repository<UserEntity>
    ) { }

    // Tạo user mới
    async createUser(body: any) {
        if (!body.created_at) {
            body.created_at = new Date();
        }
        const result = await this.userRepository.save(body);
        return { success: true, data: result };
    }

    // Cập nhật user
    async updateUser(id: string, body: any) {
        const objectId = new ObjectId(id);
        const user = await this.userRepository.findOne({ where: { _id: objectId } });

        if (!user) {
            return { success: false, message: "User not found." };
        }

        await this.userRepository.update(objectId, body);
        return { success: true, id: id };
    }

    // Xóa user
    async deleteUser(id: string) {
        const objectId = new ObjectId(id);
        const user = await this.userRepository.findOne({ where: { _id: objectId } });

        if (!user) {
            return { success: false, message: "User not found." };
        }

        await this.userRepository.delete(objectId);
        return { success: true, id: id };
    }

    // Lấy tất cả users
    async getAllUsers() {
        const users = await this.userRepository.find();
        return { success: true, data: users };
    }

    // Lấy user theo ID
    async getUserById(id: string) {
        const objectId = new ObjectId(id);
        const user = await this.userRepository.findOne({ where: { _id: objectId } });

        if (!user) {
            return { success: false, message: "User not found." };
        }

        return { success: true, data: user };
    }

    // Tìm kiếm user theo username
    async searchByUsername(username: string) {
        if (!username) {
            return { success: false, message: "Parameter username is required" };
        }

        const users = await this.userRepository.find({
            where: {
                username: { $regex: new RegExp(username, "i") } as any
            }
        });

        return {
            success: true,
            count: users.length,
            data: users
        };
    }
}
