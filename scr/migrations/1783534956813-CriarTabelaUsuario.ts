import { MigrationInterface, QueryRunner, Unique } from "typeorm";

export class CriarTabelaUsuario1783534956813 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS Usuario(
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                nome VARCHAR(150) NOT null,
                email VARCHAR(150) UNIQUE NOT NULL,
                telefone VARCHAR(20) NOT NULL,
                dt_criacao TIMETAMP DAFAULT 'now()'

            );
        `)
    }
    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("usuarios")
    }

}
