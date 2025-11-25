import { ChecklistItem } from "../../../types/checklist";
import { ChecklistSectionEnum } from "./EnumChecklistSection";

const itemsChecklist: ChecklistItem[] = [
  // 1️⃣ EDIFICAÇÃO E INSTALAÇÕES
  {
    id: "1.1",
    section: ChecklistSectionEnum.EDIFICACAO_INSTALACOES,
    question:
      "Área externa livre de objetos em desuso, lixo e focos de insalubridade?",
    answer: "NA",
  },
  {
    id: "1.2",
    section: ChecklistSectionEnum.EDIFICACAO_INSTALACOES,
    question:
      "Pisos, paredes e tetos em bom estado de conservação, de fácil higienização e impermeáveis?",
    answer: "NA",
  },
  {
    id: "1.3",
    section: ChecklistSectionEnum.EDIFICACAO_INSTALACOES,
    question:
      "Portas, janelas e aberturas protegidas contra vetores e pragas urbanas?",
    answer: "NA",
  },
  {
    id: "1.4",
    section: ChecklistSectionEnum.EDIFICACAO_INSTALACOES,
    question:
      "Instalações sanitárias adequadas e em bom estado de conservação?",
    answer: "NA",
  },
  {
    id: "1.5",
    section: ChecklistSectionEnum.EDIFICACAO_INSTALACOES,
    question:
      "Existência de lavatórios exclusivos para higienização das mãos, dotados de sabonete líquido, papel toalha e lixeira com tampa e pedal?",
    answer: "NA",
  },
  {
    id: "1.6",
    section: ChecklistSectionEnum.EDIFICACAO_INSTALACOES,
    question: "Ambientes bem ventilados e iluminados?",
    answer: "NA",
  },
  {
    id: "1.7",
    section: ChecklistSectionEnum.EDIFICACAO_INSTALACOES,
    question:
      "Instalações elétricas, hidráulicas e de esgoto em boas condições de funcionamento?",
    answer: "NA",
  },

  // 2️⃣ EQUIPAMENTOS, MÓVEIS E UTENSÍLIOS
  {
    id: "2.1",
    section: ChecklistSectionEnum.EQUIPAMENTOS_MOVEIS_UTENSILIOS,
    question:
      "Equipamentos e utensílios em número suficiente e destinados exclusivamente à manipulação de alimentos?",
    answer: "NA",
  },
  {
    id: "2.2",
    section: ChecklistSectionEnum.EQUIPAMENTOS_MOVEIS_UTENSILIOS,
    question:
      "Móveis e utensílios de material liso, não poroso, resistente à corrosão e de fácil higienização?",
    answer: "NA",
  },
  {
    id: "2.3",
    section: ChecklistSectionEnum.EQUIPAMENTOS_MOVEIS_UTENSILIOS,
    question: "Equipamentos de refrigeração com termômetro em funcionamento?",
    answer: "NA",
  },
  {
    id: "2.4",
    section: ChecklistSectionEnum.EQUIPAMENTOS_MOVEIS_UTENSILIOS,
    question: "Utensílios e equipamentos mantidos limpos e em bom estado?",
    answer: "NA",
  },

  // 3️⃣ HIGIENIZAÇÃO DE INSTALAÇÕES, EQUIPAMENTOS, MÓVEIS E UTENSÍLIOS
  {
    id: "3.1",
    section: ChecklistSectionEnum.HIGIENIZACAO,
    question:
      "Procedimentos de higienização descritos em POPs e aplicados rotineiramente?",
    answer: "NA",
  },
  {
    id: "3.2",
    section: ChecklistSectionEnum.HIGIENIZACAO,
    question:
      "Produtos saneantes utilizados estão regularizados pelo Ministério da Saúde?",
    answer: "NA",
  },
  {
    id: "3.3",
    section: ChecklistSectionEnum.HIGIENIZACAO,
    question:
      "Utensílios de limpeza (pás, panos, esponjas) identificados e utilizados exclusivamente em cada área?",
    answer: "NA",
  },
  {
    id: "3.4",
    section: ChecklistSectionEnum.HIGIENIZACAO,
    question: "Há registros da periodicidade e responsáveis pela higienização?",
    answer: "NA",
  },

  // 4️⃣ HIGIENE E SAÚDE DOS MANIPULADORES
  {
    id: "4.1",
    section: ChecklistSectionEnum.MANIPULADORES,
    question:
      "Manipuladores com uniforme limpo e de uso exclusivo nas áreas de manipulação?",
    answer: "NA",
  },
  {
    id: "4.2",
    section: ChecklistSectionEnum.MANIPULADORES,
    question:
      "Cabelos protegidos por touca, sem uso de adornos, unhas curtas e sem esmalte?",
    answer: "NA",
  },
  {
    id: "4.3",
    section: ChecklistSectionEnum.MANIPULADORES,
    question: "Higienização das mãos realizada sempre que necessário?",
    answer: "NA",
  },
  {
    id: "4.4",
    section: ChecklistSectionEnum.MANIPULADORES,
    question: "Existem exames de saúde atualizados dos manipuladores?",
    answer: "NA",
  },
  {
    id: "4.5",
    section: ChecklistSectionEnum.MANIPULADORES,
    question:
      "Há programa de capacitação em higiene e boas práticas de manipulação?",
    answer: "NA",
  },

  // 5️⃣ MATÉRIAS-PRIMAS, INGREDIENTES E EMBALAGENS
  {
    id: "5.1",
    section: ChecklistSectionEnum.MATERIAS_PRIMAS,
    question: "Fornecedores estão regularizados e sob inspeção sanitária?",
    answer: "NA",
  },
  {
    id: "5.2",
    section: ChecklistSectionEnum.MATERIAS_PRIMAS,
    question:
      "Matérias-primas recebidas em condições higiênico-sanitárias adequadas?",
    answer: "NA",
  },
  {
    id: "5.3",
    section: ChecklistSectionEnum.MATERIAS_PRIMAS,
    question: "Armazenamento realizado em local limpo, seco e ventilado?",
    answer: "NA",
  },
  {
    id: "5.4",
    section: ChecklistSectionEnum.MATERIAS_PRIMAS,
    question:
      "Matérias-primas e produtos estocados de forma organizada e afastada do piso e paredes?",
    answer: "NA",
  },
  {
    id: "5.5",
    section: ChecklistSectionEnum.MATERIAS_PRIMAS,
    question: "Embalagens primárias íntegras e apropriadas ao alimento?",
    answer: "NA",
  },

  // 6️⃣ PREPARAÇÃO DO ALIMENTO
  {
    id: "6.1",
    section: ChecklistSectionEnum.PREPARACAO_ALIMENTO,
    question:
      "Fluxo de preparo evita cruzamento entre alimentos crus e prontos?",
    answer: "NA",
  },
  {
    id: "6.2",
    section: ChecklistSectionEnum.PREPARACAO_ALIMENTO,
    question:
      "Equipamentos e utensílios higienizados entre diferentes operações?",
    answer: "NA",
  },
  {
    id: "6.3",
    section: ChecklistSectionEnum.PREPARACAO_ALIMENTO,
    question: "Controle de tempo e temperatura nas etapas de preparo?",
    answer: "NA",
  },
  {
    id: "6.4",
    section: ChecklistSectionEnum.PREPARACAO_ALIMENTO,
    question: "Descongelamento realizado sob refrigeração ou em micro-ondas?",
    answer: "NA",
  },

  // 7️⃣ ESTABELECIMENTO QUE UTILIZA TRANSPORTE
  {
    id: "7.1",
    section: ChecklistSectionEnum.ESTABELECIMENTO_UTILIZA_TRANSPORTE,
    question:
      "Veículos utilizados para transporte de alimentos são exclusivos para esse fim?",
    answer: "NA",
  },
  {
    id: "7.2",
    section: ChecklistSectionEnum.ESTABELECIMENTO_UTILIZA_TRANSPORTE,
    question:
      "Veículos e caixas isotérmicas limpos, íntegros e com controle de temperatura?",
    answer: "NA",
  },
  {
    id: "7.3",
    section: ChecklistSectionEnum.ESTABELECIMENTO_UTILIZA_TRANSPORTE,
    question:
      "Transporte realizado de forma a evitar contaminação cruzada e deterioração?",
    answer: "NA",
  },

  // 8️⃣ EXPOSIÇÃO AO CONSUMO DO ALIMENTO PREPARADO
  {
    id: "8.1",
    section: ChecklistSectionEnum.EXPOSICAO_CONSUMO,
    question:
      "Alimentos expostos protegidos de contaminação ambiental e manuseio direto?",
    answer: "NA",
  },
  {
    id: "8.2",
    section: ChecklistSectionEnum.EXPOSICAO_CONSUMO,
    question:
      "Equipamentos de exposição com controle de temperatura adequado (frio <10ºC / quente >60ºC)?",
    answer: "NA",
  },
  {
    id: "8.3",
    section: ChecklistSectionEnum.EXPOSICAO_CONSUMO,
    question: "Utensílios para servir higienizados e de uso individual?",
    answer: "NA",
  },
  {
    id: "8.4",
    section: ChecklistSectionEnum.EXPOSICAO_CONSUMO,
    question:
      "Manipuladores evitam contato direto com alimentos prontos para consumo?",
    answer: "NA",
  },

  // 9️⃣ AMOSTRA DE ALIMENTOS
  {
    id: "9.1",
    section: ChecklistSectionEnum.AMOSTRA_ALIMENTOS,
    question: "São coletadas amostras de alimentos preparados diariamente?",
    answer: "NA",
  },
  {
    id: "9.2",
    section: ChecklistSectionEnum.AMOSTRA_ALIMENTOS,
    question:
      "Amostras são identificadas, armazenadas sob refrigeração e mantidas por 72 horas?",
    answer: "NA",
  },

  // 🔟 DOCUMENTAÇÃO E RESPONSABILIDADE TÉCNICA
  {
    id: "10.1",
    section: ChecklistSectionEnum.DOCUMENTACAO,
    question:
      "Manual de Boas Práticas disponível, atualizado e compatível com as atividades do estabelecimento?",
    answer: "NA",
  },
  {
    id: "10.2",
    section: ChecklistSectionEnum.DOCUMENTACAO,
    question:
      "Procedimentos Operacionais Padronizados (POPs) implementados e disponíveis?",
    answer: "NA",
  },
  {
    id: "10.3",
    section: ChecklistSectionEnum.DOCUMENTACAO,
    question:
      "Registros de controle (higienização, temperatura, recebimento) mantidos e arquivados?",
    answer: "NA",
  },
  {
    id: "10.4",
    section: ChecklistSectionEnum.DOCUMENTACAO,
    question:
      "Responsável técnico formalmente designado e com registro ativo no conselho de classe?",
    answer: "NA",
  },
];

export default itemsChecklist;
