import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { UsuarioRequestDto } from './dto/usuario_request.dto';
import { ILike, Repository } from 'typeorm';
import { UsuarioModel } from './usuario.model';
import { InjectRepository } from '@nestjs/typeorm';
import { UsuarioEditarRequestDto } from './dto/usuario_editar_request.dts';
import { promises } from 'dns';


@Injectable()
export class UsuarioService {
    constructor(
        @InjectRepository(UsuarioModel)
        private readonly usuarioReposiory: Repository<UsuarioModel>
    ){}
    
    
    async novoUsuario(request: UsuarioRequestDto): Promise<void> {
        const existeUsuario = await this.usuarioReposiory.findOne({
            where: {
            email: request.email
          }
        })
        
        if (existeUsuario) throw new BadRequestException('Usuário já cadastro') 
        await this.usuarioReposiory.save(request);
    }
    async carregarTodosUsuarios():Promise<UsuarioModel[]>{
        return await this.usuarioReposiory.find();
    
    }
    
    async buscarUsuarioPorEmail(email: string): Promise<UsuarioModel | null> {
        return this.usuarioReposiory.findOne({
            where: { email },
        });
    }

    async atualizarUsuario(id: string, request: UsuarioEditarRequestDto)
        :Promise<void>{
     await this.usuarioReposiory.update(id, request)
        }

    async buscarEmailUsandoPorPalavra(query: string):Promise<UsuarioModel[]>{
        const result = await this.usuarioReposiory.find({
            where: {
                email: ILike('%'+query+'%')
            }
        })
        console.log(result)
        return result
    
    }


    }
    