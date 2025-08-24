// Script de teste para debugar o parser de boletos
import { parseBoletoBarcode } from './src/utils/boletoParser.ts';

console.log('🧪 Testando parser de boletos...\n');

// Códigos de teste
const testCodes = [
  // Código de teste do sistema
  "34191790010104351004791020150008291070026000",
  
  // Exemplos de códigos reais (diferentes bancos)
  "00190500954014481606906809350314337370000000100", // Banco do Brasil
  "10499898100000214032166006200017496781740030", // Caixa
  "23790448095237576022096809350314359000002620", // Bradesco
  "34195678901234567890123456789012345678901234", // Itaú exemplo
  "03399668900000100009999999999999999999999999", // Santander exemplo
  
  // Código muito curto
  "123456789",
  
  // Código muito longo
  "123456789012345678901234567890123456789012345",
  
  // Código com 44 dígitos mas formato inválido
  "11111111111111111111111111111111111111111111",
  
  // Código vazio
  "",
  
  // Código com letras (vai ser limpo)
  "34191.79001 01043.510047 91020.150008 2 91070026000"
];

testCodes.forEach((code, index) => {
  console.log(`\n--- Teste ${index + 1}: ---`);
  console.log(`Código: "${code}"`);
  
  const result = parseBoletoBarcode(code);
  
  console.log(`✅ Válido: ${result.isValid}`);
  console.log(`💰 Valor: R$ ${result.amount.toFixed(2)}`);
  console.log(`🏦 Banco: ${result.bankCode} - ${result.recipientName || 'Não identificado'}`);
  console.log(`📅 Vencimento: ${result.dueDate ? result.dueDate.toLocaleDateString('pt-BR') : 'Não informado'}`);
  
  if (result.errors.length > 0) {
    console.log(`❌ Erros:`);
    result.errors.forEach(error => console.log(`   - ${error}`));
  }
  
  console.log('---');
});

// Teste específico do algoritmo de validação
console.log('\n🔍 Testando validação de dígitos...\n');

// Função para testar manualmente a validação
function testCheckDigit(barcode: string) {
  console.log(`Testando: ${barcode}`);
  const result = parseBoletoBarcode(barcode);
  console.log(`Resultado: ${result.isValid ? '✅ Válido' : '❌ Inválido'}`);
  if (result.errors.length > 0) {
    console.log(`Erros: ${result.errors.join(', ')}`);
  }
  console.log('---');
}

// Códigos específicos para testar validação
testCheckDigit("34191790010104351004791020150008291070026000");
testCheckDigit("00190500954014481606906809350314337370000000100");
testCheckDigit("10499898100000214032166006200017496781740030");
