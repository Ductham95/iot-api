import { Entity, Column, ObjectIdColumn } from "typeorm";

@Entity("sensor_data_table")
export class SensorDataEntity {
    @ObjectIdColumn() // Định nghĩa đây là ID của MongoDB
    _id: any; // MongoDB dùng _id thay vì id

    get id(): string {
        return this._id.toString();
    }

    @Column()
    device_id: string; // ID của thiết bị gửi dữ liệu (MongoDB ObjectId as string)

    @Column()
    type: string; // Loại cảm biến (temperature, humidity, etc.)

    @Column({ type: 'double' })
    value: number;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    received_at: Date;
}