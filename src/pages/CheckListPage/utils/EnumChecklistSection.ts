export enum ChecklistSectionEnum {
  EDIFICACAO_INSTALACOES = "Edificação e Instalações",
  EQUIPAMENTOS_MOVEIS_UTENSILIOS = "Equipamentos, móveis e utensílios",
  HIGIENIZACAO = "Higienização de Instalações, Equipamentos, Móveis e Utensílios",
  MANIPULADORES = "Higiene e Saúde dos Manipuladores",
  MATERIAS_PRIMAS = "Matérias-primas, Ingredientes e Embalagens",
  PREPARACAO_ALIMENTO = "Preparação do Alimento",
  ESTABELECIMENTO_UTILIZA_TRANSPORTE = "Estabelecimento que utiliza transporte",
  EXPOSICAO_CONSUMO = "Exposição ao Consumo do Alimento Preparado",
  AMOSTRA_ALIMENTOS = "Amostra de alimentos",
  DOCUMENTACAO = "Documentação e Responsabilidade Técnica",
}

export const ChecklistSectionOrder = [
  ChecklistSectionEnum.EDIFICACAO_INSTALACOES,
  ChecklistSectionEnum.EQUIPAMENTOS_MOVEIS_UTENSILIOS,
  ChecklistSectionEnum.HIGIENIZACAO,
  ChecklistSectionEnum.MANIPULADORES,
  ChecklistSectionEnum.MATERIAS_PRIMAS,
  ChecklistSectionEnum.PREPARACAO_ALIMENTO,
  ChecklistSectionEnum.ESTABELECIMENTO_UTILIZA_TRANSPORTE,
  ChecklistSectionEnum.EXPOSICAO_CONSUMO,
  ChecklistSectionEnum.AMOSTRA_ALIMENTOS,
  ChecklistSectionEnum.DOCUMENTACAO,
];
