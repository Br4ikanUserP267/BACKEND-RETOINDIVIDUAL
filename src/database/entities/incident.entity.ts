import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Client } from './client.entity';
import { Grade } from './grade.entity';

@Entity('incidents')
export class Incident {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    location: string;

    @Column()
    description: string;

    @ManyToOne(() => Client, (client) => client.incidents)
    client: Client;

    @ManyToOne(() => Grade, (grade) => grade.incidents)
    grade: Grade;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
