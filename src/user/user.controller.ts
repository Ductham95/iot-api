import { Controller, Post, Body, Param, Get, Delete, Put, Query } from "@nestjs/common";
import { UserService } from "./user.service";
import { ApiOperation, ApiParam, ApiBody, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('Users')
@Controller("users")
export class UserController {
    constructor(private readonly service: UserService) { }

    // Tạo user mới
    @ApiOperation({ summary: 'Tạo user mới' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                username: { type: 'string', example: 'john_doe' },
                password: { type: 'string', example: '123456' },
                email: { type: 'string', example: 'john@example.com' },
            },
            required: ['username', 'password', 'email'],
        },
    })
    @Post()
    createUser(@Body() body: any) {
        return this.service.createUser(body);
    }

    // Cập nhật user
    @ApiOperation({ summary: 'Cập nhật thông tin user' })
    @ApiParam({
        name: 'id',
        required: true,
        description: 'ID của user (MongoDB ObjectId)',
        type: 'string',
    })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                username: { type: 'string', example: 'john_doe' },
                password: { type: 'string', example: '123456' },
                email: { type: 'string', example: 'john@example.com' },
            },
        },
    })
    @Put(":id")
    updateUser(@Param("id") id: string, @Body() body: any) {
        return this.service.updateUser(id, body);
    }

    // Xóa user
    @ApiOperation({ summary: 'Xóa user' })
    @ApiParam({
        name: 'id',
        required: true,
        description: 'ID của user (MongoDB ObjectId)',
        type: 'string',
    })
    @Delete(":id")
    deleteUser(@Param("id") id: string) {
        return this.service.deleteUser(id);
    }

    // Lấy tất cả users
    @ApiOperation({ summary: 'Lấy danh sách tất cả users' })
    @Get()
    getAllUsers() {
        return this.service.getAllUsers();
    }

    // Tìm kiếm user theo username
    @ApiOperation({ summary: 'Tìm kiếm user theo username' })
    @ApiQuery({
        name: 'username',
        required: true,
        description: 'Username cần tìm (hỗ trợ tìm gần đúng)',
        type: 'string',
    })
    @Get("search")
    searchUser(@Query("username") username: string) {
        return this.service.searchByUsername(username);
    }

    // Lấy user theo ID
    @ApiOperation({ summary: 'Lấy thông tin user theo ID' })
    @ApiParam({
        name: 'id',
        required: true,
        description: 'ID của user (MongoDB ObjectId)',
        type: 'string',
    })
    @Get(":id")
    getUserById(@Param("id") id: string) {
        return this.service.getUserById(id);
    }
}
