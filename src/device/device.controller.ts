import { Controller, Post, Body, Param, Get, Delete, Put, Query } from "@nestjs/common";
import { DeviceService } from "./device.service";
import { ApiOperation, ApiParam, ApiBody, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('Devices')
@Controller("devices")
export class DeviceController {
    constructor(private readonly service: DeviceService) { }

    // Tạo device mới
    @ApiOperation({ summary: 'Tạo thiết bị mới' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                user_id: { type: 'string', example: '658a5f2b9d3e2a1b3c4d5e6f', description: 'ID của người tạo thiết bị' },
                name: { type: 'string', example: 'Temperature Sensor 01' },
                device_key: { type: 'string', example: 'DEV-TEMP-001' },
                is_online: { type: 'boolean', example: false },
            },
            required: ['user_id', 'name', 'device_key'],
        },
    })
    @Post()
    createDevice(@Body() body: any) {
        return this.service.createDevice(body);
    }

    // Cập nhật device
    @ApiOperation({ summary: 'Cập nhật thông tin thiết bị' })
    @ApiParam({
        name: 'id',
        required: true,
        description: 'ID của thiết bị (MongoDB ObjectId)',
        type: 'string',
    })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                name: { type: 'string', example: 'Temperature Sensor 01' },
                device_key: { type: 'string', example: 'DEV-TEMP-001' },
                is_online: { type: 'boolean', example: true },
            },
        },
    })
    @Put(":id")
    updateDevice(@Param("id") id: string, @Body() body: any) {
        return this.service.updateDevice(id, body);
    }

    // Xóa device
    @ApiOperation({ summary: 'Xóa thiết bị' })
    @ApiParam({
        name: 'id',
        required: true,
        description: 'ID của thiết bị (MongoDB ObjectId)',
        type: 'string',
    })
    @Delete(":id")
    deleteDevice(@Param("id") id: string) {
        return this.service.deleteDevice(id);
    }

    // Lấy tất cả devices (kèm tên người tạo)
    @ApiOperation({ summary: 'Lấy danh sách tất cả thiết bị (kèm tên người tạo)' })
    @Get()
    getAllDevices() {
        return this.service.getAllDevices();
    }

    // Tìm kiếm device theo tên người tạo
    @ApiOperation({ summary: 'Tìm kiếm thiết bị theo tên người tạo' })
    @ApiQuery({
        name: 'creator_name',
        required: true,
        description: 'Tên người tạo thiết bị (hỗ trợ tìm gần đúng)',
        type: 'string',
    })
    @Get("search/by-creator")
    searchByCreator(@Query("creator_name") creatorName: string) {
        return this.service.searchByCreatorName(creatorName);
    }

    // Lấy danh sách thiết bị offline
    @ApiOperation({ summary: 'Lấy danh sách thiết bị offline' })
    @Get("offline")
    getOfflineDevices() {
        return this.service.getOfflineDevices();
    }

    // Tìm kiếm device theo tên thiết bị
    @ApiOperation({ summary: 'Tìm kiếm thiết bị theo tên' })
    @ApiQuery({
        name: 'name',
        required: true,
        description: 'Tên thiết bị cần tìm (hỗ trợ tìm gần đúng)',
        type: 'string',
    })
    @Get("search")
    searchByDeviceName(@Query("name") name: string) {
        return this.service.searchByDeviceName(name);
    }

    // Lấy device theo ID (kèm tên người tạo)
    @ApiOperation({ summary: 'Lấy thông tin thiết bị theo ID (kèm tên người tạo)' })
    @ApiParam({
        name: 'id',
        required: true,
        description: 'ID của thiết bị (MongoDB ObjectId)',
        type: 'string',
    })
    @Get(":id")
    getDeviceById(@Param("id") id: string) {
        return this.service.getDeviceById(id);
    }
}
