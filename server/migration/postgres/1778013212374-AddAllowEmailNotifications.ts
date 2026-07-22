import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddAllowEmailNotifications1778013212374 implements MigrationInterface {
  name = 'AddAllowEmailNotifications1778013212374';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_settings" ADD "allowEmailNotifications" boolean NOT NULL DEFAULT true`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_settings" DROP COLUMN "allowEmailNotifications"`
    );
  }
}
