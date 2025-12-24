import { Entity, Column, ObjectIdColumn } from "typeorm";

@Entity("users")
export class UserEntity {
    @ObjectIdColumn()
    _id: any;

    get id(): string {
        return this._id.toString();
    }

    @Column()
    username: string;

    @Column()
    password: string;

    @Column()
    email: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;
}
