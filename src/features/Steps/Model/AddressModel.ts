export type AddressViaCepModel = {
  cep: string;
  logradouro: string;
  complemento: string;
  unidade: string;
  bairro: string;
  localidade: string;
  uf: string;
  estado: string;
  regiao: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
};

export interface AddressModel {
  zip: string;
  city: string;
  street: string;
  state: string;
  country: string;
  number: string;
  complement: string;
  district: string;
}
