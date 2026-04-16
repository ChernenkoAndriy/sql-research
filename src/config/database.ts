import "reflect-metadata";
import { DataSource } from "typeorm";
import pkg from "pg";
const { Pool } = pkg;
import dotenv from "dotenv";
import { ResearchPaper } from "../entities/ResearchPaper.js";

dotenv.config();

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432"),
    username: process.env.DB_USER || "user",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_NAME || "security_demo",
    entities: [ResearchPaper],
    synchronize: false,
    logging: true,
});

export const pgPool = new Pool({
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432"),
    user: process.env.DB_USER || "user",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_NAME || "security_demo",
});