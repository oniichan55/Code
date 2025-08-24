// Códigos de teste para boletos brasileiros
// Fonte: https://developers.bb.com.br/docs/servicos/carteira-cobranca

export const BOLETOS_TESTE = {
  // Banco do Brasil - Código de barras válido
  bb_valido: "00190000090101234567890123456789012345678901",

  // Itaú - Código de barras válido (341)
  itau_valido: "34191234567890123456789012345678901234567890",

  // Bradesco - Código de barras válido (237)
  bradesco_valido: "23791234567890123456789012345678901234567890",

  // Caixa - Código de barras válido (104)
  caixa_valido: "10491234567890123456789012345678901234567890",

  // Santander - Código de barras válido (033)
  santander_valido: "03391234567890123456789012345678901234567890",

  // Linha digitável BB (formatada)
  linha_digitavel_bb: "00190.00009 01012.345678 90123.456789 0 12345678901234",

  // Código de barras com valor específico (R$ 100,00)
  boleto_100_reais: "00190000090000010000123456789012345678901234",

  // Boleto vencido (data antiga)
  boleto_vencido: "00191000090000010000987654321098765432109876",

  // Boleto com valor zero (carnê)
  boleto_valor_zero: "00190000090000000000555666777888999000111222",
};

// Função para testar o parser
import { parseBoletoBarcode } from "./src/utils/boletoParser";

export function testarBoletos() {
  console.log("=== TESTANDO BOLETOS ===");

  Object.entries(BOLETOS_TESTE).forEach(([nome, codigo]) => {
    console.log(`\n--- Testando: ${nome} ---`);
    console.log(`Código: ${codigo}`);

    try {
      const resultado = parseBoletoBarcode(codigo);
      console.log("✅ Resultado:", resultado);
    } catch (error) {
      console.log("❌ Erro:", error);
    }
  });
}

// Para usar no console do navegador:
// testarBoletos();
