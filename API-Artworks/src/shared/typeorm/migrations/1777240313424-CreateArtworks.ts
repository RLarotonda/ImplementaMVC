import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateArtworks1777240313424 implements MigrationInterface {
    name = 'CreateArtworks1777240313424'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "artworks" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying NOT NULL, "description" character varying NOT NULL, "year_created" integer NOT NULL, "height" numeric(10,2) NOT NULL, "width" numeric(10,2) NOT NULL, "materials" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "update_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_e452ea65fb5958274badfe245de" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "artworks"`);
    }

}
