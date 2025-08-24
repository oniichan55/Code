export const formatCPF = (value: string | null | undefined) => {
  if (value === null || value === undefined || !value) {
    return "";
  }
  const digits = value?.replace(/\D/g, "");
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
};

export const formatPhone = (value: string | null | undefined) => {
  if (value === null || value === undefined || !value) {
    return "";
  }
  const digits = value.replace(/\D/g, "");
  if (digits.length <= 1) return `${digits}`;
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
};

export const formatZipCode = (value: string | null | undefined) => {
  if (value === null || value === undefined || !value) {
    return "";
  }
  const digits = value.replace(/\D/g, "");
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5, 8)}`;
};

export const formatRG = (value: string | null | undefined) => {
  if (value === null || value === undefined || !value) {
    return "";
  }

  return `${value.slice(0, 2)}${value.slice(2, 5)}${value.slice(5, 8)}${value.slice(8, 9)}`;
};

export const formatCardNumber = (value: string | null | undefined) => {
  if (value === null || value === undefined || !value) {
    return "";
  }
  const digits = value.replace(/\D/g, "");
  const groups = [];

  // Group digits in sets of 4
  for (let i = 0; i < digits.length; i += 4) {
    groups.push(digits.slice(i, i + 4));
  }

  // Join groups with spaces, limit to 19 characters (16 digits + 3 spaces)
  return groups.join(" ").substring(0, 19);
};

export const formatExpirationDate = (value: string | null | undefined) => {
  if (value === null || value === undefined || !value) {
    return "";
  }

  const digits = value.replace(/\D/g, "");

  // Format as MM/YY
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}`;
};

export const formatCurrency = (
  value: string | number | null | undefined,
  options: { fallbackValue?: string } = {},
): string => {
  const { fallbackValue = "R$ 0,00" } = options; // Um fallback padrão mais informativo

  let numericValue: number = 0;

  if (value === null || value === undefined) {
    return fallbackValue;
  }

  if (value === 0) {
    return "R$ 0,00";
  }

  // Se for número, usa diretamente
  if (typeof value === "number") {
    numericValue = value;
  }
  // Se for string, trata como string de dígitos em centavos
  else if (typeof value === "string") {
    // Remove tudo que não for dígito
    const digits = value.replace(/\D/g, "");

    // Se não sobrar dígitos, retorna o fallback
    if (digits === "") {
      // Considerar se uma string vazia "" deve ser R$ 0,00 ou o fallback ""
      // Vamos retornar o fallbackValue definido (R$ 0,00 por padrão)
      return fallbackValue;
    }

    // Converte a string de centavos para um valor numérico em Reais
    const len = digits.length;
    const integerPart = len > 2 ? digits.slice(0, len - 2) : "0";
    const fractionalPart = digits.slice(-2).padStart(2, "0");
    numericValue = parseFloat(`${integerPart}.${fractionalPart}`);
  }

  const formatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return formatter.format(numericValue);
};

export const parseCurrency = (
  formattedValue: string | number | null | undefined,
  options: { invalidAs?: "null" | number } = {},
): number | null => {
  const { invalidAs = NaN } = options; // Padrão é retornar NaN

  // 1. Verifica entradas nulas, indefinidas ou strings vazias/só com espaços
  if (formattedValue === null || formattedValue === undefined || String(formattedValue).trim() === "") {
    // Retorna baseado na opção para entrada vazia/nula
    if (invalidAs === "null") return null;
    if (typeof invalidAs === "number") return invalidAs;
  }

  // Garante que estamos trabalhando com string
  const valueStr = String(formattedValue);

  // 2. Limpa a string:
  //    - Remove o prefixo "R$" (ignorando maiúsculas/minúsculas) e espaços opcionais após ele.
  //    - Remove todos os separadores de milhares (pontos ".")
  //    - Remove espaços em branco no início e fim (trim já feito na checagem inicial, mas pode haver internos)
  const cleanedValue = valueStr
    .replace(/R\$\s?/i, "") // Remove 'R$' e espaço opcional (case-insensitive)
    .replace(/\./g, "") // Remove todos os pontos (separador de milhar)
    .trim(); // Remove espaços extras (redundante se trim inicial foi feito, mas seguro)

  // 3. Normaliza o separador decimal: Troca a vírgula "," por ponto "."
  //    Isso é necessário porque parseFloat espera o ponto como separador decimal.
  const normalizedValue = cleanedValue.replace(/,/g, ".");

  // 4. Tenta converter a string normalizada para número (float)
  const parsedNumber = parseFloat(normalizedValue);

  // 5. Valida o resultado do parse
  //    Verifica se o resultado NÃO é NaN (Not a Number) e se é um número finito
  if (isNaN(parsedNumber) || !isFinite(parsedNumber)) {
    // Retorna baseado na opção para falha no parse
    if (invalidAs === "null") return null;
    if (typeof invalidAs === "number") return invalidAs;
  }

  // Se chegou até aqui, a conversão foi bem-sucedida
  return parsedNumber;
};
