import { Body, Controller, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { UsuarioRequestDto } from './dto/usuario_request.dto';
import { promises } from 'dns';
import { UsuarioEditarRequestDto } from './dto/usuario_editar_request.dts';
import { request } from 'http';

@Controller('usuarios')
export class UsuarioController {

    constructor(private readonly usuarioService: UsuarioService){}

    //http://localhost:3000/usuarios/
     @Get()
  carregarUsuarios() {
    return this.usuarioService.carregarTodosUsuarios();
  }

 //   //http://localhost:3000/usuarios/buscar/jose@mail.com
     @Get('/buscar/:email')
  carregarUsuarioPorEmail(@Param('email') email: string) {
    return this.usuarioService.buscarUsuarioPorEmail(email);
  }

    //http://localhost:3000/usuarios/consultar?email=jose@mail.com
    @Get("/consultar")
    carregarUsuarioPorQuery(@Query("email") email:string) {
       return this.usuarioService.buscarUsuarioPorEmail(email);
    }

    //http://localhost:3000/usuarios
   @Post()
   async addUsuario(@Body() request: UsuarioRequestDto) {
      await this.usuarioService.novoUsuario(request);
   }

   @Put("/editar/:id")
   @HttpCode(204)
   async editarUsuarioCadastro(@Param("id") idUsuario: string,
        @Body() request: UsuarioEditarRequestDto):Promise<void>{
         await this.usuarioService.atualizarUsuario(idUsuario, request)
        }
        
   }