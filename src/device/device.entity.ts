import { Entity, Column, ObjectIdColumn } from "typeorm";

@Entity("devices")
export class DeviceEntity {
    @ObjectIdColumn()
    _id: any;

    get id(): string {
        return this._id.toString();
    }

    @Column()
    user_id: string; // ID của người tạo thiết bị (MongoDB ObjectId as string)

    @Column()
    name: string;

    @Column()
    device_key: string;

    @Column({ default: false })
    is_online: boolean;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;
}
