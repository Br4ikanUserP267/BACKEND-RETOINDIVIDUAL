import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, JoinColumn } from 'typeorm';
import { Client } from './client.entity';
import { Grade } from './grade.entity';

export enum ServiceType {
    WATER = 'water',
    ELECTRICITY = 'electricity',
    TRANSPORT = 'transport',
    OTHER = 'other',
}

export enum IncidentStatus {
    OPEN = 'open',
    IN_PROGRESS = 'in_progress',
    RESOLVED = 'resolved',
    CLOSED = 'closed',
}

export enum Priority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
}

@Entity('incidents')
export class Incident {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    location: string;

    @Column('text')
    description: string;

    @Column({
        type: 'enum',
        enum: ServiceType,
        default: ServiceType.OTHER,
    })
    serviceType: ServiceType;

    @Column({
        type: 'enum',
        enum: IncidentStatus,
        default: IncidentStatus.OPEN,
    })
    status: IncidentStatus;

    @Column({
        type: 'enum',
        enum: Priority,
        default: Priority.MEDIUM,
    })
    priority: Priority;

    @Column({ nullable: true })
    assignedTo: string;

    @ManyToOne(() => Client, (client) => client.incidents)
    @JoinColumn({ name: 'clientId' })
    client: Client;

    @Column()
    clientId: string;

    @ManyToOne(() => Grade, (grade) => grade.incidents, { nullable: true })
    grade: Grade;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
