import { QueryRunner } from 'typeorm';
import { hash } from 'bcrypt';

export class SeedAdmin1688312345678 extends QueryRunner {
  async run(queryRunner: QueryRunner): Promise<void> {
    const email = 'admin@example.com';
    const password = 'admin123';
    const hashedPassword = await hash(password, 10);

    await queryRunner.query(`
      INSERT INTO "users" ("id", "email", "password", "role", "is_active", "created_at", "updated_at")
      VALUES (
        'a1b2c3d4-e5f6-7890-1234-567890abcdef',
        '${email}',
        '${hashedPassword}',
        'admin',
        TRUE,
        NOW(),
        NOW()
    `);
    }
  }
}