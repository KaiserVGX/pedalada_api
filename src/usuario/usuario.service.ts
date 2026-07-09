import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { UsuarioRequestDto } from './dto/usuario_request.dto';
import { Repository } from 'typeorm';
import { usuariomodel } from './usuario.model';
import { InjectRepository } from '@nestjs/typeorm';


@Injectable()
export class UsuarioService {
    constructor(
        @InjectRepository(usuariomodel)
        private readonly usuarioReposiory: Repository<usuariomodel>
    ){}
    
    
    async novoUsuario(request: UsuarioRequestDto): Promise<void> {
        const existeUsuario = await this.usuarioReposiory.findOne({
            where: {
            email: request.email
          }
        })
        
        if (existeUsuario) throw new BadRequestException('Usuário já cadastro') 
        await this.usuarioReposiory.save(request)
   
    
    }
}
    