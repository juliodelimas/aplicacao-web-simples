# Banco Aula - Simulação de Transferência

Este projeto é uma aplicação Web simples de página única criada com HTML, CSS e JavaScript puro para simular uma tela de transferência de valores de um banco digital.

O objetivo é apoiar aulas e exercícios sobre qualidade de software, testes e análise de defeitos. A ideia é usar essa interface como base para demonstrar como problemas podem surgir em regras de negócio, validações e comportamento da interface.

Este material foi criado com base em uma aula publicada no canal do YouTube de Julio de Lima:

[https://youtube.com/juliodelimas](https://youtu.be/xXBez5yhn9U)

## Objetivo do projeto

Criar uma tela que simula a transferência de valores da conta do usuário para a conta de um favorecido, sem depender de backend real.

Essa aplicação serve como ambiente controlado para:

- ensinar testes manuais e exploratórios
- demonstrar validações no frontend
- analisar comportamentos esperados e inesperados
- discutir como defeitos acontecem em sistemas aparentemente simples

## O que a aplicação faz

A tela permite:

- informar nome do favorecido
- informar CPF do favorecido
- selecionar banco de destino
- selecionar tipo de conta
- informar agência e conta
- informar valor da transferência
- adicionar uma descrição opcional
- visualizar um resumo da operação em tempo real
- validar os principais campos antes de confirmar
- simular uma transferência bem-sucedida e atualizar o saldo exibido na tela

## Estrutura dos arquivos

- `index.html`: estrutura da página e do formulário
- `styles.css`: aparência visual da interface
- `script.js`: regras de interação, formatação, resumo e validações

## Como rodar a aplicação localmente

Como este projeto não depende de backend, a execução local é simples.

1. Baixe ou clone este projeto para sua máquina.
2. Entre na pasta do projeto.
3. Abra o arquivo `index.html` no navegador.

Em muitos casos isso já é suficiente para testar a tela.

## Como testar a aplicação

Alguns cenários simples para validar o comportamento:

1. Preencha todos os campos com dados válidos e confirme a transferência.
2. Tente transferir um valor maior do que o saldo disponível.
3. Tente enviar o formulário com campos obrigatórios vazios.
4. Digite um CPF incompleto.
5. Informe um valor igual a zero.
6. Observe se o resumo da operação acompanha os dados preenchidos.
7. Verifique se o saldo exibido muda após uma transferência simulada com sucesso.

## Observações importantes

- os dados informados não são enviados para nenhum serviço externo
- ao recarregar a página, o estado volta ao valor inicial
- o comportamento é totalmente simulado no navegador
- a aplicação foi pensada para fins educacionais

## Público-alvo

Este projeto é útil para:

- alunos iniciando em testes de software
- pessoas estudando análise de defeitos
- instrutores que precisam de uma aplicação simples para exercícios
- profissionais que querem praticar testes em uma interface Web pequena e objetiva

## Canal e contexto educacional

Se você chegou a este projeto por meio das aulas, o contexto principal é mostrar que até uma tela aparentemente simples pode esconder falhas de validação, inconsistências de fluxo e problemas de usabilidade.

Mais conteúdo no canal:

[https://youtube.com/juliodelimas](https://www.youtube.com/playlist?list=PLf8x7B3nFTl0DuuWDC11GPvm95Gddxuln)
