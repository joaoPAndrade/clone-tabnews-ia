# Clone TabNews IA

Clone do [TabNews](https://tabnews.com.br) desenvolvido no curso [curso.dev/ia](https://curso.dev/ia) com foco em engenharia de software profissional e agentes de IA.

---

## ⚡ Ambiente e Execução

- **Node.js**: Versão padronizada via `.nvmrc` (versão 22).
- **Ativação**: Utilize o NVM para ativar o Node do projeto:
  ```bash
  nvm use
  ```
- **Comandos Principais**:
  - Dev: `nvm use && npm run dev` (padrão em `http://localhost:3000`)
  - Build: `nvm use && npm run build`
  - Start: `nvm use && npm start`
  - Instalar pacotes: `nvm use && npm install <pacote>`

---

## 🛠 Stack Tecnológica

- **Framework**: Next.js 16 (App Router com Turbopack)
- **UI**: React 19
- **Estilos**: `app/globals.css`
- **Client Components**: Adicionar a diretiva `'use client'` quando houver hooks do browser ou bibliotecas visuais.

---

## 🌐 API do TabNews

- **Base URL**: `https://www.tabnews.com.br/api/v1`
- **Total de Conteúdos**: `GET /contents?strategy=new&per_page=1`
  - O total vem no cabeçalho HTTP `x-pagination-total-rows`.
  - **Atenção CORS**: Esse cabeçalho não é exposto ao browser; a consulta deve ser feita no servidor (Server Component ou Route Handler).

---

## 🚫 Diretrizes Rápidas

1. Edite os arquivos diretamente; evite comandos de busca redundantes (`find`, `ls`).
2. Mantenha os comandos padronizados com `nvm use`.
3. Toda rota criada deve possuir um teste E2E que acesse o servidor e o banco de dados reais (sem mocks).
4. Siga o GitHub Flow: sempre crie uma branch a partir da `main` atualizada, abra um Pull Request para merge e apague tanto a branch local quanto a remota após o merge.
