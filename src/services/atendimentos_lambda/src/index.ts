import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { queryAllAtendimentos, updateAtendimento } from './service';
import { UpdateAtendimentoRequest, ApiResponse } from './types';

/**
 * Cria uma resposta HTTP padronizada
 */
const createResponse = (statusCode: number, body: any): APIGatewayProxyResult => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  },
  body: JSON.stringify(body),
});

/**
 * Handler para consultar todos os atendimentos
 */
const handleQueryAllAtendimentos = async (): Promise<APIGatewayProxyResult> => {
  try {
    console.log('Iniciando consulta de todos os atendimentos');
    
    const atendimentos = await queryAllAtendimentos();
    
    console.log(`Consulta concluída com sucesso. ${atendimentos.length} atendimentos encontrados`);
    
    return createResponse(200, {
      success: true,
      data: atendimentos,
      count: atendimentos.length
    });

  } catch (error) {
    console.error('Erro ao consultar atendimentos:', error);
    
    return createResponse(500, {
      success: false,
      error: 'Erro interno do servidor ao consultar atendimentos',
      message: error instanceof Error ? error.message : 'Erro desconhecido'
    });
  }
};

/**
 * Handler para atualizar um atendimento
 */
const handleUpdateAtendimento = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  try {
    console.log('Iniciando atualização de atendimento');
    
    // Valida se o body existe
    if (!event.body) {
      console.error('Body da requisição não fornecido');
      return createResponse(400, {
        success: false,
        error: 'Body da requisição é obrigatório'
      });
    }

    // Parse do JSON
    let requestData: UpdateAtendimentoRequest;
    try {
      requestData = JSON.parse(event.body);
    } catch (parseError) {
      console.error('Erro ao fazer parse do JSON:', parseError);
      return createResponse(400, {
        success: false,
        error: 'JSON inválido no body da requisição'
      });
    }

    // Valida se id_atendimento foi fornecido
    if (!requestData.id_atendimento) {
      console.error('id_atendimento não fornecido');
      return createResponse(400, {
        success: false,
        error: 'Campo id_atendimento é obrigatório'
      });
    }

    // Valida tipos dos campos numéricos se fornecidos
    if (requestData.score_qualidade !== undefined && 
        (typeof requestData.score_qualidade !== 'number' || 
         requestData.score_qualidade < 0 || 
         requestData.score_qualidade > 10)) {
      return createResponse(400, {
        success: false,
        error: 'Campo score_qualidade deve ser um número entre 0 e 10'
      });
    }

    if (requestData.conf_qualidade !== undefined && 
        (typeof requestData.conf_qualidade !== 'number' || 
         requestData.conf_qualidade < 0 || 
         requestData.conf_qualidade > 100)) {
      return createResponse(400, {
        success: false,
        error: 'Campo conf_qualidade deve ser um número entre 0 e 100'
      });
    }

    if (requestData.score_sentimento !== undefined && 
        (typeof requestData.score_sentimento !== 'number' || 
         requestData.score_sentimento < -1 || 
         requestData.score_sentimento > 1)) {
      return createResponse(400, {
        success: false,
        error: 'Campo score_sentimento deve ser um número entre -1 e 1'
      });
    }

    if (requestData.conf_sentimento !== undefined && 
        (typeof requestData.conf_sentimento !== 'number' || 
         requestData.conf_sentimento < 0 || 
         requestData.conf_sentimento > 100)) {
      return createResponse(400, {
        success: false,
        error: 'Campo conf_sentimento deve ser um número entre 0 e 100'
      });
    }

    // Valida status se fornecido
    if (requestData.status !== undefined) {
      const validStatuses = ['Em Processamento', 'Analisado', 'Concluído', 'Erro'];
      if (!validStatuses.includes(requestData.status)) {
        return createResponse(400, {
          success: false,
          error: `Status deve ser um dos seguintes valores: ${validStatuses.join(', ')}`
        });
      }
    }

    console.log('Dados validados, executando atualização:', {
      id_atendimento: requestData.id_atendimento,
      fields: Object.keys(requestData).filter(key => key !== 'id_atendimento')
    });

    // Executa a atualização
    const updatedAtendimento = await updateAtendimento(requestData);

    if (!updatedAtendimento) {
      console.error(`Atendimento não encontrado: ${requestData.id_atendimento}`);
      return createResponse(404, {
        success: false,
        error: 'Atendimento não encontrado'
      });
    }

    console.log('Atendimento atualizado com sucesso:', requestData.id_atendimento);

    return createResponse(200, {
      success: true,
      data: updatedAtendimento,
      message: 'Atendimento atualizado com sucesso'
    });

  } catch (error) {
    console.error('Erro ao atualizar atendimento:', error);
    
    return createResponse(500, {
      success: false,
      error: 'Erro interno do servidor ao atualizar atendimento',
      message: error instanceof Error ? error.message : 'Erro desconhecido'
    });
  }
};

/**
 * Handler principal da Lambda
 */
export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  console.log('Lambda iniciada:', {
    httpMethod: event.httpMethod,
    path: event.path,
    resource: event.resource
  });

  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return createResponse(200, { message: 'OK' });
  }

  try {
    // Roteamento baseado no path
    switch (event.resource) {
      case '/query-all-atendimentos':
        if (event.httpMethod === 'GET') {
          return await handleQueryAllAtendimentos();
        }
        break;

      case '/update-atendimento':
        if (event.httpMethod === 'POST' || event.httpMethod === 'PUT') {
          return await handleUpdateAtendimento(event);
        }
        break;

      default:
        console.error('Endpoint não encontrado:', event.resource);
        return createResponse(404, {
          success: false,
          error: 'Endpoint não encontrado'
        });
    }

    // Método HTTP não suportado para o endpoint
    return createResponse(405, {
      success: false,
      error: 'Método HTTP não permitido para este endpoint'
    });

  } catch (error) {
    console.error('Erro não tratado na Lambda:', error);
    
    return createResponse(500, {
      success: false,
      error: 'Erro interno do servidor',
      message: error instanceof Error ? error.message : 'Erro desconhecido'
    });
  }
};