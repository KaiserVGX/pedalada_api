import { IS_EMAIL, isEmail, IsEmail, IsNotEmpty, IsPhoneNumber } from "class-validator"

export class UsuarioRequestDto {
    

    @IsNotEmpty()
    nome: string
    @IsEmail()
    email: string
    @IsPhoneNumber("BR")
    telefone: string
}