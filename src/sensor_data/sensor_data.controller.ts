import { Controller, Post, Body, Param, Get, Delete, Put, Query } from "@nestjs/common";
import { SensorDataService } from "./sensor_data.service";
import { ApiOperation, ApiParam, ApiBody, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('Sensor Data')
@Controller("sensor_data")
export class SensorDataController {
    constructor(private readonly service: SensorDataService) { }

    // Tạo sensor data mới
    @ApiOperation({ summary: 'Tạo dữ liệu sensor' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                device_id: { type: 'string', example: '658a5f2b9d3e2a1b3c4d5e6f', description: 'ID của thiết bị gửi dữ liệu' },
                type: { type: 'string', example: 'temperature', description: 'Loại cảm biến' },
                value: { type: 'number', example: 25.5 },
            },
            required: ['device_id', 'type', 'value'],
        },
    })
    @Post()
    createSensorData(@Body() body: any) {
        return this.service.createSensorData(body);
    }

    // Cập nhật sensor data
    @ApiOperation({ summary: 'Cập nhật dữ liệu sensor' })
    @ApiParam({
        name: 'id',
        required: true,
        description: 'ID của dữ liệu (MongoDB ObjectId)',
        type: 'string',
        example: '658a5f2b9d3e2a1b3c4d5e6f'
    })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                device_id: { type: 'string', example: '658a5f2b9d3e2a1b3c4d5e6f' },
                type: { type: 'string', example: 'temperature' },
                value: { type: 'number', example: 26.0 },
            },
        },
    })
    @Put(":id")
    updateSensorData(@Param("id") id: string, @Body() body: any) {
        return this.service.updateSensorData(id, body);
    }

    // Xóa sensor data
    @ApiOperation({ summary: 'Xóa dữ liệu sensor' })
    @ApiParam({
        name: 'id',
        required: true,
        description: 'ID của dữ liệu (MongoDB ObjectId)',
        type: 'string',
    })
    @Delete(":id")
    deleteSensorData(@Param("id") id: string) {
        return this.service.deleteSensorData(id);
    }

    // Lấy tất cả sensor data (kèm tên thiết bị)
    @ApiOperation({ summary: 'Lấy toàn bộ dữ liệu sensor (kèm tên thiết bị)' })
    @Get()
    getAllSensorData() {
        return this.service.getAllData();
    }

    // Tìm kiếm theo tên thiết bị
    @ApiOperation({ summary: 'Tìm dữ liệu sensor theo tên thiết bị' })
    @ApiQuery({
        name: 'device_name',
        required: true,
        description: 'Tên thiết bị cần tìm (hỗ trợ tìm gần đúng)',
        type: 'string',
    })
    @Get("search/by-device")
    searchByDeviceName(@Query("device_name") deviceName: string) {
        return this.service.searchByDeviceName(deviceName);
    }

    // Lấy dữ liệu trong khoảng thời gian gần nhất
    @ApiOperation({ summary: 'Lấy dữ liệu sensor trong khoảng thời gian gần nhất (tính theo giây)' })
    @ApiQuery({
        name: 'seconds',
        required: true,
        description: 'Số giây tính từ thời điểm hiện tại (VD: 60 = 1 phút, 3600 = 1 giờ)',
        type: 'number',
        example: 60,
    })
    @Get("recent")
    getRecentData(@Query("seconds") seconds: string) {
        return this.service.getRecentData(parseInt(seconds));
    }

    // Tìm kiếm theo loại cảm biến
    @ApiOperation({ summary: 'Tìm dữ liệu sensor theo loại cảm biến' })
    @ApiQuery({
        name: 'type',
        required: true,
        description: 'Loại cảm biến cần tìm (temperature, humidity, etc.)',
        type: 'string',
    })
    @Get("search/by-type")
    searchByType(@Query("type") type: string) {
        return this.service.searchByType(type);
    }

    // Lấy sensor data theo ID (kèm tên thiết bị)
    @ApiOperation({ summary: 'Lấy thông tin dữ liệu sensor theo ID (kèm tên thiết bị)' })
    @ApiParam({
        name: 'id',
        required: true,
        description: 'ID của dữ liệu (MongoDB ObjectId)',
        type: 'string',
    })
    @Get(":id")
    getDataById(@Param("id") id: string) {
        return this.service.getDataById(id);
    }
}