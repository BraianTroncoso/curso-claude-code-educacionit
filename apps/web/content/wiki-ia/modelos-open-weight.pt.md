---
title: "Modelos open-weight"
summary: "Modelos cujos pesos podem ser baixados para executá-los em infraestrutura própria e adaptá-los."
---

## O que é

Um modelo *open-weight* publica seus pesos (os parâmetros treinados) para que qualquer pessoa possa baixá-los e executá-los. Nem sempre é "código aberto" em sentido estrito: a licença pode limitar os usos e os dados de treinamento geralmente não são publicados.

## Para que serve

- Manter os dados dentro da empresa ou trabalhar sem conexão.
- Ajustar o modelo (*fine-tuning*) a um domínio próprio.
- Controlar custos em grande escala.

## Exemplo

Uma equipe baixa um modelo do Hugging Face e o executa em seus próprios servidores para classificar documentos internos que não podem saber da rede.

## Limitações

- Executar modelos grandes exige GPUs e conhecimento operacional.
- É preciso ler a licença de cada modelo antes de usá-lo comercialmente.
