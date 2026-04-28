import "reflect-metadata";
import { DataSource } from "typeorm";
import path from "node:path";
import Artwork from "src/modules/artworks/typeorm/entities/Artwork";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5433,
    username: "postgres",
    password: "docker",
    database: "apiartworks",
    synchronize: false,
    logging: true,
    entities: [Artwork],
    migrations: [path.join("src", "shared", "typeorm", "migrations", "*.ts")]
});