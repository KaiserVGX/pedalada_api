import { Module } from '@nestjs/common';
import { UsuarioController } from './usuario.controller';
import { UsuarioService } from './usuario.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { usuariomodel } from './usuario.model';

@Module({
  imports:[TypeOrmModule.forFeature([usuariomodel])],
  controllers: [UsuarioController],
  providers: [UsuarioService]
})
export class UsuarioModule {}
