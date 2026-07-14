import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { EstacoesService } from './estacoes.service';
import { EstacaoModel } from './estacoes.mode';
import { request } from 'http';
import { EstacaoRequestDto } from 'src/usuario/dto/estacao_request.dto';
import { promiseHooks } from 'v8';

@Controller('estacoes')
export class EstacoesController {

    constructor(
        private readonly estacoesService: EstacoesService
    ){}

    @Post()
    async cadastrarEstacoes(@Body() request: EstacaoRequestDto):Promise<void> {
        await this.estacoesService.addEstacao(request)
    }

     @Get()
    async carregarEstacoes(@Query("nome") nome:string): 
            Promise<EstacaoModel[]>  {
        let estacoes

        if (nome) {
            estacoes = await 
                this.estacoesService.buscarEstacaoUsandoParteDoNome(nome)
        } else {
            estacoes = await this.estacoesService.carregarEstacoes() 
        }

        return estacoes
    }
}

