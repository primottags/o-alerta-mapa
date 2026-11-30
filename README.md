# Voz Pública Belém

Gostaria de construir esse projeto e deixar um video mostrando como funiona: Contexto do Projeto: App de Reclamações Públicas (estilo Waze)

Use este documento como contexto de projeto ao conversar com qualquer IA sobre este produto.

O que é

Aplicativo colaborativo, no formato de mapa em tempo real (inspirado no Waze), para reclamações sobre falhas em serviços públicos essenciais em Belém do Pará, Brasil. Os cidadãos criam PINs geolocalizados relatando problemas (ex: falta de material em uma UPA, negação de atendimento, falha ambiental), e outros usuários confirmam se o problema ainda persiste — dando atualidade ao dado, como o Waze faz com trânsito.

Foco temático

Três eixos: saúde, assistência social e meio ambiente (não é um app genérico de zeladoria urbana como buraco/iluminação).

Problema que resolve

Reclamações sobre serviços públicos em Belém hoje são fragmentadas entre múltiplas ouvidorias (municipal, SESMA, SEMAS, disque denúncia).

Geram protocolo individual e opaco, sem visibilidade coletiva nem pressão social.

Gestores não enxergam o padrão geográfico/recorrente dos problemas.

Como funciona (telas principais)

Mapa com PINs coloridos por categoria de serviço.

Tela de criar reclamação: foto + localização + categoria.

Feed comunitário com confirmações ("ainda está assim?").

Dashboard de gestão com dados agregados por bairro (para o comprador B2G/B2B).

Modelo de negócio: híbrido B2G + B2B, inspirado no Reclame Aqui

O feed de reclamações é público e gratuito para o cidadão (mantém a pressão social e a transparência).

Camada premium paga por organizações que operam os serviços: Organizações Sociais de Saúde (OSS) que administram UPAs sob contrato de gestão, concessionárias, ONGs que administram CRAS/CREAS por convênio, empresas com investimento ESG na região.

A organização paga por alerta em tempo real, painel de gestão e canal direto de resposta — não é "comprar silêncio", pois a reclamação já está pública antes da resposta.

Contexto de mercado (Belém/PA, Brasil)

Belém: ~1,4 milhão de habitantes (IBGE, estimativa 2025); área de influência de ~9,3 milhões de pessoas na região amazônica.

As UPAs municipais de Belém são geridas por OSS privadas via contrato de gestão (ex: Instituto Diretrizes, ASELC, Associação Cuidar Amazônia), com contratos na casa de dezenas de milhões de reais/ano — cada uma tem incentivo financeiro e reputacional para resolver falhas rápido.

Contexto de pressão pública crescente às vésperas da COP30 (Belém, 2026), com protestos e denúncias sobre a saúde pública municipal.

Concorrência / diferencial

Concorrente mais próximo: Colab (app nacional de "zeladoria urbana" cidadão-prefeitura), parceiro de ~30 prefeituras brasileiras, mas SEM parceria ativa em Belém.

Outros: ouvidorias oficiais (OGM Belém, SESMA), Cidadão Online, Cidade Linda — fragmentados, sem mecânica de confirmação comunitária em tempo real, sem foco em saúde/assistência/meio ambiente.

Diferencial: confirmação comunitária tipo Waze + foco vertical em saúde/assistência/ambiente + índice público de qualidade do atendimento por região.

Equipe (a personalizar com dados reais)

Formação em engenharia cartográfica e de agrimensura, com experiência em geoprocessamento, CAR/SICAR, licenciamento ambiental e governança fundiária. Experiência prévia relevante: projeto de hackathon (assistente digital para produtores rurais sobre notificações de CAR).

Estágio atual e pedido (a personalizar com dados reais)

Protótipo/conceito em fase de pitch acadêmico (disciplina de inovação e empreendedorismo). Próximo passo: piloto com uma OSS ou secretaria parceira em um bairro de Belém. Modelo de receita: assinatura mensal paga por organizações parceiras na camada premium.

Instrução de uso

Ao usar este contexto com outra IA, peça tarefas específicas — por exemplo: "gere um roteiro de pitch de 3 minutos com base neste contexto", "sugira nomes para o produto", "crie wireframes das 4 telas descritas", "escreva o texto de um slide sobre X". Preencha os campos marcados como "a personalizar" com dados reais da equipe antes de compartilhar externamente. Para economizar tokens, me pergunte em caso de duvidas para melhor desenvolver o objetivo

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://o-alerta-mapa.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5793d893-0636-49d2-8a86-bcc73ac01b40).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Banco de dados (Supabase)

As denúncias ficam no projeto Supabase `espia-so` (tabela `public.ocorrencias`) e o mapa e o painel atualizam ao vivo.

- Leitura é pública; escrita só pelas funções `registrar_ocorrencia` e `votar_ocorrencia`, que validam os dados.
- As 18 denúncias de exemplo têm `simulada = true`.
- Se o banco estiver fora do ar, o app usa os dados locais de `src/lib/mock-data.ts`.
- Para limpar as denúncias de teste antes do pitch, rode no SQL Editor do Supabase:
  `delete from public.ocorrencias where simulada = false;`

## Dados oficiais de risco

As camadas "Áreas de risco" e "Canais e igarapés" vêm da **Setorização de Áreas de Risco Geológico de Belém — revisita 2021** do Serviço Geológico do Brasil (SGB/CPRM): https://rigeo.sgb.gov.br/handle/doc/20761.3

- 76 setores de **inundação/alagamento** com risco Alto ou Muito Alto (pessoas e imóveis expostos por setor)
- drenagens nomeadas (canais e igarapés) da área continental
- geometrias simplificadas (~10 m) em `src/data/sgb-risco.ts`

Para regenerar a partir do pacote SIG (`sig_belem_pa_risco_revisita_2021.zip`):

```bash
python3 scripts/sgb2ts.py SIG/Geopackage/Base_de_Dados.gpkg src/data/sgb-risco.ts 0.0001
```

A triagem usa esses polígonos para marcar quando uma denúncia cai em setor de risco oficial.
