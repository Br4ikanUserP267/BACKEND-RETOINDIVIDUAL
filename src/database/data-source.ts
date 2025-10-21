import 'dotenv/config';
import { DataSource } from 'typeorm';
import { databaseConfig } from 'src/configs/database.config';
import { resolvePath } from 'src/utils/resolve-paths.util';

const { host, port, username, password, name } = databaseConfig();

export const dataSource = new DataSource({
    type: 'postgres',
    host,
    port,
    username,
    password,
    database: name,
    synchronize: true,
    ssl: false,
    entities: [resolvePath('database/entities/*.entity.{ts,js}')],
    migrations: [resolvePath('database/migrations/*.{ts,js}')],
    subscribers: [resolvePath('database/subscribers/*.{ts,js}')],
});