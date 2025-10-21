import { ConfigType, registerAs } from '@nestjs/config';
import Joi from 'joi';

import { DatabaseConfig as IDatabaseConfig } from '../types/schemas';

export const databaseSchema = Joi.object<IDatabaseConfig>({
    DATABASE_HOST: Joi.string().required(),
    DATABASE_PORT: Joi.number().required(),
    DATABASE_NAME: Joi.string().required(),
    DATABASE_USERNAME: Joi.string().required(),
    DATABASE_PASSWORD: Joi.string().required(),
});

export const databaseConfig = registerAs('database', () => {
    const { value, error } = databaseSchema.validate(process.env, {
        allowUnknown: true,
        abortEarly: false,
        stripUnknown: true,
    });

    if (error) throw new Error(`Database configuration validation error: ${error.message}`);

    return {
        host: value.DATABASE_HOST,
        port: value.DATABASE_PORT,
        name: value.DATABASE_NAME,
        username: value.DATABASE_USERNAME,
        password: value.DATABASE_PASSWORD,
    };
});

export type DatabaseConfig = ConfigType<typeof databaseConfig>;