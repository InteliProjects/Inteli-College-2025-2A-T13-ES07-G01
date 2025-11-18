import { handler } from '../src/index';
import { APIGatewayProxyEvent } from 'aws-lambda';

// Mock do evento do API Gateway para teste local
const createMockEvent = (
  httpMethod: string,
  resource: string,
  body?: string
): APIGatewayProxyEvent => ({
  httpMethod,
  resource,
  path: resource,
  body: body || null,
  headers: {},
  multiValueHeaders: {},
  queryStringParameters: null,
  multiValueQueryStringParameters: null,
  pathParameters: null,
  stageVariables: null,
  requestContext: {} as any,
  isBase64Encoded: false,
});

/**
 * Teste para consulta de todos os atendimentos
 */
const testQueryAllAtendimentos = async () => {
  console.log('🧪 Testando GET /query-all-atendimentos');
  
  const event = createMockEvent('GET', '/query-all-atendimentos');
  
  try {
    const result = await handler(event);
    console.log('✅ Resultado:', JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('❌ Erro:', error);
  }
};

/**
 * Teste para atualização de atendimento
 */
const testUpdateAtendimento = async () => {
  console.log('🧪 Testando POST /update-atendimento');
  
  const requestBody = JSON.stringify({
    id_atendimento: 1,
    status: 'Analisado',
    score_qualidade: 8.5,
    conf_qualidade: 95.0
  });
  
  const event = createMockEvent('POST', '/update-atendimento', requestBody);
  
  try {
    const result = await handler(event);
    console.log('✅ Resultado:', JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('❌ Erro:', error);
  }
};

/**
 * Teste de erro - ID não fornecido
 */
const testUpdateError = async () => {
  console.log('🧪 Testando erro - ID não fornecido');
  
  const requestBody = JSON.stringify({
    status: 'Analisado'
    // id_atendimento ausente propositalmente
  });
  
  const event = createMockEvent('POST', '/update-atendimento', requestBody);
  
  try {
    const result = await handler(event);
    console.log('✅ Resultado (deve ser 400):', JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('❌ Erro:', error);
  }
};

/**
 * Executa todos os testes
 */
const runTests = async () => {
  console.log('🚀 Iniciando testes da Lambda Atendimentos\n');
  
  // Verificar se variáveis de ambiente estão configuradas
  const requiredEnvVars = ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];
  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('❌ Variáveis de ambiente não configuradas:', missingVars);
    console.log('📝 Configure as variáveis baseado no arquivo .env.example');
    return;
  }
  
  await testQueryAllAtendimentos();
  console.log('\n');
  
  await testUpdateAtendimento();
  console.log('\n');
  
  await testUpdateError();
  console.log('\n');
  
  console.log('✅ Testes concluídos!');
};

// Executar testes se chamado diretamente
if (require.main === module) {
  runTests().catch(console.error);
}

export { testQueryAllAtendimentos, testUpdateAtendimento, testUpdateError };