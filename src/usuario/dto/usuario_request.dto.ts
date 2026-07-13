import { IS_EMAIL, isEmail, IsEmail, IsNotEmpty, IsPhoneNumber, MinLength, minLength, ValidationArguments } from "class-validator"

export class UsuarioRequestDto {
    

    @IsNotEmpty({ message: 'campo obrigatório' })
    @MinLength(6, {
        message: (args: ValidationArguments) =>
        `O campo '${args.property}' deve ter no mínimo ${args.constraints[0]} caracteres.`,
    })
    
    nome: string

    @IsEmail()
    email: string
    @IsPhoneNumber("BR")
    telefone: string
}