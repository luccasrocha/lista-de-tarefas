import { QueryRunner } from 'typeorm';

export class CreateTables1688312345678 extends QueryRunner {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "users" (
        "id" UUID PRIMARY KEY,
        "email" VARCHAR(255) NOT NULL UNIQUE,
        "password" TEXT NOT NULL,
        "first_name" VARCHAR(100),
        "last_name" VARCHAR(100),
        "avatar" TEXT,
        "role" VARCHAR(20) NOT NULL DEFAULT 'user',
        "is_active" BOOLEAN NOT NULL DEFAULT TRUE,
        "last_login" TIMESTAMP,
        "created_at" TIMESTAMP NOT NULL,
        "updated_at" TIMESTAMP NOT NULL
      );

      CREATE TABLE IF NOT EXISTS "tasks" (
        "id" UUID PRIMARY KEY,
        "title" VARCHAR(255) NOT NULL,
        "description" TEXT,
        "status" VARCHAR(20) NOT NULL DEFAULT 'todo',
        "user_id" UUID NOT NULL,
        "category_id" UUID,
        "priority_id" UUID,
        "due_date" TIMESTAMP,
        "completed_at" TIMESTAMP,
        "completed" BOOLEAN NOT NULL DEFAULT FALSE,
        "position" INTEGER NOT NULL DEFAULT 0,
        "created_at" TIMESTAMP NOT NULL,
        "updated_at" TIMESTAMP NOT NULL,
        FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE,
        FOREIGN KEY ("category_id") REFERENCES "categories" ("id") ON DELETE SET NULL,
        FOREIGN KEY ("priority_id") REFERENCES "priorities" ("id") ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS "categories" (
        "id" UUID PRIMARY KEY,
        "name" VARCHAR(100) NOT NULL,
        "color" VARCHAR(7),
        "is_active" BOOLEAN NOT NULL DEFAULT TRUE,
        "created_at" TIMESTAMP NOT NULL,
        "updated_at" TIMESTAMP NOT NULL
      );

      CREATE TABLE IF NOT EXISTS "priorities" (
        "id" UUID PRIMARY KEY,
        "name" VARCHAR(20) NOT NULL,
        "color" VARCHAR(7),
        "is_active" BOOLEAN NOT NULL DEFAULT TRUE,
        "created_at" TIMESTAMP NOT NULL,
        "updated_at" TIMESTAMP NOT NULL
      );
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE IF EXISTS "tasks";
      DROP TABLE IF EXISTS "categories";
      DROP TABLE IF EXISTS "priorities";
    `);
  }
}