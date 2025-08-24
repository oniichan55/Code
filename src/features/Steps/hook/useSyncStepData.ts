import { useEffect } from "react";
import { UseFormReset } from "react-hook-form";

/**
 * Mapeamento que conecta os campos do formulário (TFormData)
 * com os campos dos dados da API (TStepData).
 * Ex: { formFieldName: 'api_field_name' }
 */
export type FieldMap<TFormDataGlobal, TStepData> = {
  [K in keyof Partial<TFormDataGlobal>]: keyof TStepData;
};

interface UseSyncStepDataProps<TStepData extends object, TFormDataGlobal extends object, TFormData extends object> {
  /**
   * Dados vindos da API. O hook será executado quando este objeto mudar.
   */
  stepData: TStepData | undefined;
  /**
   * Função que obtém uma fatia do estado global. Recebe a chave e retorna o valor.
   */
  getGlobalStateValue: (key: keyof TFormDataGlobal) => any;
  /**
   * Função para atualizar o estado global com os novos valores.
   */
  updateGlobalState: (data: Partial<TFormDataGlobal>) => void;
  /**
   * Função `reset` do React Hook Form.
   */
  reset: UseFormReset<TFormData>;
  /**
   * Objeto que mapeia os campos do formulário para os campos da API.
   * Fornece type safety e flexibilidade.
   */
  fieldMap: FieldMap<TFormDataGlobal, TStepData>;
  /**
   * Flag opcional para controlar quando o hook deve ser executado.
   */
  enabled?: boolean;
}

/**
 * @description Hook de alta performance e type-safe para sincronizar dados de uma fonte
 * (API) com dois destinos: o estado global (ex: Zustand) e o estado local de um formulário (React Hook Form).
 */
export function useSyncStepData<TStepData extends object, TFormDataGlobal extends object, TFormData extends object>({
  stepData,
  getGlobalStateValue,
  updateGlobalState,
  reset,
  fieldMap,
  enabled = true,
}: UseSyncStepDataProps<TStepData, TFormDataGlobal, TFormData>) {
  useEffect(() => {
    // Guards para garantir a execução segura
    if (!stepData || !enabled) {
      return;
    }

    // Inicializa os objetos de estado a serem atualizados
    const stateToUpdateGlobally: Partial<TFormDataGlobal> = {};
    // Inicializa o objeto de estado a ser resetado
    const stateToResetInForm: Partial<TFormDataGlobal> = {};

    // Com base nos dados do fieldMap, cria o formKey que são as chaves do formulário.
    for (const formKey in fieldMap) {
      const typedFormKey = formKey as keyof TFormDataGlobal;
      const apiFieldKey = fieldMap[typedFormKey]; // Com o formKey, obtém a chave correspondente ao valor do stepData.

      const apiValue = stepData[apiFieldKey as keyof TStepData]; // Obtém o valor do stepData.

      // Verifica se o valor do apiValue é válido para ser resetado no formulário.
      if (apiValue !== undefined && apiValue !== null) {
        stateToResetInForm[typedFormKey] = apiValue as any;
      }

      // Verifica se o estado global precisa de atualização.
      const globalValue = getGlobalStateValue(typedFormKey);
      if (apiValue !== globalValue) {
        stateToUpdateGlobally[typedFormKey] = apiValue as any;
      }
    }

    // Atualiza o estado global apenas se houver mudanças
    if (Object.keys(stateToUpdateGlobally).length > 0) {
      console.log("Sincronizando novos dados para o estado global...", stateToUpdateGlobally);
      updateGlobalState(stateToUpdateGlobally);
    }

    // Reseta o formulário com o estado completo vindo da API
    console.log("Resetando formulário com os dados da API...", stateToResetInForm);
    reset(stateToResetInForm as TFormData);

    // O array de dependências é mais estável. `fieldMap` deve ser memoizado no componente pai (com useMemo).
  }, []);
}
