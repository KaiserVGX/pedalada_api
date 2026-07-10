import { IsEmail, IsNotEmpty, IsPhoneNumber, MinLength, ValidationArguments } from "class-validator"

export class UsuarioEditarRequestDto {
    @IsNotEmpty({ message: 'campo obrigatório' })
        @MinLength(6, {
            message: (args: ValidationArguments) =>
            `O campo '${args.property}' deve ter no mínimo ${args.constraints[0]} caracteres.`,
        })
        
        nome: string
    
        @IsEmail()
        email: string
        @IsPhoneNumber("BR", {message: "Informe um telefone valído"})
        telefone: string
    }

