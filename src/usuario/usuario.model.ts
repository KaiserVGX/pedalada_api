import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm"

@Entity("usuarios")
export class usuariomodel {
    
    @PrimaryGeneratedColumn('uuid')
    id: string
    @Column()
    nome: string
    @Column()
    email: string
    @Column()
    telefone: string
    
    @CreateDateColumn({name: "dt_criacao"})
    datacriação: Date
}