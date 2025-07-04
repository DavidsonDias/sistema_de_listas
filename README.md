### Sistema de criação de listas

## Passos iniciais

1. Fazer o clone do projeto - `git clone https://github.com/PauloScotti/sistema_de_listas`

1. Instalar dependências - `yarn`

1. Rodar o projeto - `yarn dev`

## Telas

1. Login / Cadastro

1. Dashboard de Listas

   - Visualização de listas salvas
   - Botão Criar Nova Lista
   - Nova Lista de Compras
   - Formulário para adicionar itens
   - Campos: Nome, Quantidade, Marca, Características, Data Validade
   - Detalhes da Lista
   - Visualização de itens adicionados
   - Opções de editar ou marcar como comprado

1. Análise de Consumo

   - Gráfico de previsão de consumo
   - Tabela simples com histórico

- Estilo Colorido e Amigável
- Laranja + Teal
- Tipografia clara e moderna
- Layout Desktop Responsivo

## Core Features:

- Sistema de autenticação com login e cadastro
- Dashboard interativo para gerenciar todas as listas
- Criação de listas com campos detalhados (nome, quantidade, marca, características, validade)
- Visualização e edição de itens nas listas
- Sistema de marcação de itens como comprados
- Análise de consumo com gráficos e histórico
- Persistência local dos dados

## Design Elements:

- Esquema de cores laranja (#F97316) e teal (#14B8A6) com gradientes modernos
- Tipografia clara com hierarquia visual bem definida
- Animações suaves e micro-interações
- Layout responsivo otimizado para desktop
- Cards com sombras sutis e cantos arredondados
- Interface intuitiva com navegação clara

## Novas Funcionalidades a serem Implementadas:

1. Compartilhamento de Listas

- Modal de compartilhamento com múltiplas opções
- Convite por email com permissões (visualizar/editar)
- Link de compartilhamento copiável
- Compartilhamento via apps (WhatsApp, Telegram, Email)
- Gestão de usuários compartilhados com controle de permissões

2. Sistema de Preços

- Preço estimado e preço real para cada item
- Histórico de preços automático quando itens são comprados
- Informações da loja onde foi comprado
- Campos de preço no formulário de adição/edição de itens

3. Comparação de Preços

- Modal dedicado para análise de preços por item
- Comparação atual vs anterior com percentual de variação
- Estatísticas de preços (médio, menor, maior)
- Histórico completo de compras com datas e lojas
- Indicadores visuais de aumento/diminuição de preços

4. Analytics Aprimorado

- Estatísticas financeiras (total gasto, orçamento)
- Comparações orçamento vs real com destaques
- Previsões de preços baseadas no histórico
- Top categorias com valores gastos
- Análise de variação de preços por item

5. Melhorias na Interface

- Ícones específicos para preços, lojas e tendências
- Cards informativos com dados financeiros
- Indicadores visuais para listas compartilhadas
- Formatação monetária em Real brasileiro
- Layout responsivo otimizado para os novos dados
