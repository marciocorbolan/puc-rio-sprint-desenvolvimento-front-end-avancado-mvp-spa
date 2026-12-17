# PUC RIO - Desenvolvimento Front-end Avançado - MVP - E-Futebol SPA React

Este projeto é o MVP da sprint de Desenvolvimento Front-end Avançado, focado na construção de uma SPA em React.

* Foco desta entrega: Desenvolvimento da camada de interface (Frontend SPA) em React, com componentes reutilizáveis, rotas com React Router, retorno visual das ações e layout responsivo.
* Integração:
  * API - Consome os endpoints da API Flask desenvolvida na sprint de Back-end Avançado (autenticação, perfil do usuário, campeonato, tabela e rodadas).
  * Simulado - Lê arquivos JSON locais (`public/mock`) que imitam as respostas da API, permitindo usar a aplicação sem a API rodando. Este é o modo padrão.

```text
Projeto base: https://github.com/marciocorbolan/puc-rio-sprint-desenvolvimento-back-end-avancado-mvp-spa
API: https://github.com/marciocorbolan/puc-rio-sprint-desenvolvimento-back-end-avancado-mvp-api
```

---

## 📋 Funcionalidades

* **Páginas:** Início, Login, Cadastro, Campeonato (classificação e rodada atual), Rodada, Time, Meu cadastro e página 404.
* **Rotas protegidas:** Sem login, o usuário vai para a tela de login e, depois de entrar, volta à página que tentou abrir.
* **Classificação:** Busca por time (guardada na URL em `?busca=`), faixas coloridas com legenda e tooltips nas colunas.
* **Rodadas:** Setas de anterior e próxima, seleção direta, filtro (todas, encerradas, agendadas) e busca por time.
* **Time:** Estatísticas, aproveitamento, últimos jogos e a partida da rodada atual.
* **Retorno visual:** Indicadores de carregamento, mensagens de sucesso, erro e aviso, "nenhum item encontrado" e confirmação antes de sair, de descartar alterações e de trocar a origem dos dados.
* **Origem dos dados:** Seletor no rodapé para alternar entre API e Simulado.
* **Layout responsivo:** Menu recolhível e colunas da tabela que somem em telas pequenas.

---

## 🛠️ Estrutura do Projeto

```mermaid
graph LR
    subgraph FrontEnd [" Interface (Front-End) "]
        NGINX["Servidor Web Nginx<br/>(Docker Container)"]
        FE["SPA React<br/>(React / React Router / Bootstrap)"]
        MOCK["Dados Simulados<br/>(JSON em public/mock)"]
        NGINX --- FE
        FE -.->|Modo Simulado| MOCK
    end

    subgraph BackEnd [" API (Back-End) "]
        BE["API Flask / Flasgger<br/>(Python - Docker Container)"]
    end

    FE <-->|Modo API - REST / JSON| BE
```

```text
puc-rio-sprint-desenvolvimento-front-end-avancado-mvp-spa/
├── docker/
│   └── nginx.conf         # Configuração do Nginx (fallback das rotas da SPA)
├── public/
│   ├── img/               # Imagens estáticas
│   └── mock/              # JSONs do modo simulado (campeonato, tabela, rodadas, usuários)
├── src/
│   ├── components/        # Componentes reutilizáveis (Cabecalho, CardPartida, TabelaClassificacao, Tooltip...)
│   ├── context/           # AuthContext (sessão) e ModoDadosContext (API ou simulado)
│   ├── hooks/             # useRequisicao (carregamento, erro, sessão expirada) e useTituloPagina
│   ├── pages/             # Uma página por rota
│   ├── services/          # Acesso à API, leitura dos JSONs simulados e sessão
│   ├── styles/            # CSS da aplicação
│   ├── utils/             # Formatação de CPF/CNPJ, datas e regras das partidas
│   ├── App.jsx            # Definição das rotas
│   └── main.jsx           # Ponto de entrada do React
├── .env.example           # Modelo das variáveis de ambiente
├── Dockerfile             # Build com Node e imagem final com Nginx
├── docker-compose.yml     # Orquestração dos containers (produção e desenvolvimento)
├── index.html             # Página HTML que carrega a SPA
├── package.json           # Dependências e scripts
└── vite.config.js         # Configuração do Vite
```

### 📦 Pacotes

* **React (v18):** Biblioteca para a construção da interface em componentes, com `useState`, `useEffect` e props.
* **React Router (v6):** Rotas da SPA, rota 404 e hooks `useNavigate`, `useParams`, `useLocation` e `useSearchParams`.
* **Vite (v5):** Servidor de desenvolvimento e build da aplicação.
* **Bootstrap (v5.x):** Somente o CSS, para o grid responsivo e utilitários de estilização. Modal, menu e tooltip são componentes React.
* **Nginx (Alpine):** Servidor web utilizado no container Docker para servir os arquivos gerados pelo build.

### 🧠 Fluxo de Execução Técnica

A aplicação processa a interação do usuário através de camadas integradas:
* **Infraestrutura:** O navegador carrega o index.html, o `main.jsx` monta a aplicação React e o React Router troca as páginas sem recarregamento.
* **Camada de Interface:** As páginas são compostas por componentes reutilizáveis, e o Bootstrap cuida do layout responsivo.
* **Camada de Autenticação e Dados:** Os serviços em `src/services` decidem a origem dos dados pelo modo escolhido: no modo API fazem requisições `fetch` com o token JWT, e no modo simulado leem os JSONs de `public/mock` com um atraso artificial. A sessão fica no localStorage.

### ⚙️ Ferramentas de Desenvolvimento
* **Visual Studio Code:** `sudo snap install code --classic`
* **Git:** `sudo apt install git -y`
* **Docker:** `sudo apt update && sudo apt install docker.io docker-compose-v2 -y`

**Nota:** Após instalar o Docker, execute os comando abaixo e reinicie a sessão no terminal para poder rodar comandos Docker sem o sudo.

```bash
sudo usermod -aG docker $USER
newgrp docker
```

Node.js não precisa estar instalado na máquina: o build e o servidor de desenvolvimento rodam dentro do Docker.

### 🔁 Origem dos componentes

Cada componente React saiu de um trecho da SPA base (`index.html`, `js/app.js` e `js/api.js`) ou foi criado
nesta versão. O que no original era HTML fixo manipulado pelo DOM virou componente reutilizável.

```text
Projeto base: https://github.com/marciocorbolan/puc-rio-sprint-desenvolvimento-back-end-avancado-mvp-spa
```

#### Componentes derivados do original

| Componente | Origem na SPA base | O que mudou |
|---|---|---|
| `Cabecalho` | `index.html` (navbar, linha 21) e `atualizarNavbarLogado()` em `app.js` | Links com rota ativa, menu recolhível no celular e confirmação antes de sair |
| `Carregando` | `#global-loading` (`index.html`, linha 15), `AppState.startLoading/stopLoading` e o spinner de `carregarRodada()` | Um componente só, usado nas páginas e nos botões |
| `AlertaFeedback` | `#login-feedback`, `#register-feedback`, `#profile-feedback` e `exibirFeedback()` | Botão de fechar e fechamento automático |
| `ErroCarregamento` | `handleApiError()` e o `catch` de `carregarDadosCampeonato()`, que só registrava o erro no console | Mensagem na tela e botão "Tentar novamente" |
| `TabelaClassificacao` | Tabela do campeonato (`index.html`, linhas 106–131) e legenda gerada em `renderTabelaClassificacao()` | Dicas nas colunas e campo de busca |
| `LinhaClassificacao` | Linha montada em `renderTabelaClassificacao()` (faixa colorida, escudo, saldo com "+") | A linha leva à página do time e mostra os últimos jogos |
| `EscudoTime` | As `<img>` de escudo em `renderTabelaClassificacao()` e `carregarRodada()` | Círculo com a sigla quando não há imagem ou ela falha |
| `CardPartida` | Card de partida gerado em `carregarRodada()` (ENCERRADO/AGENDADO, placar ou "vs", data dd/mm hh:mm) | Status "em andamento" e dica com os nomes completos |
| `MensagemVazia` | Textos "Nenhum dado retornado." e "Nenhuma partida encontrada para esta rodada." | Uso em qualquer lista sem resultado |
| `CampoFormulario` | Blocos `mb-3` (label + input) dos modais e do perfil, mais `formatarCpfCnpj()` | Mensagem de validação por campo |
| `BotaoAcao` | `restaurarBotao()`, `desativarFormulario()` e `reativarFormulario()` | Spinner e bloqueio controlados pelo estado do React |
| `ModalConfirmacao` | Estrutura dos modais Bootstrap (`#loginModal`, `#registerModal`) | Nova função: confirmar ações; não depende do JavaScript do Bootstrap |
| `TituloPagina` | Títulos `<h2>` das seções e o hero da home | Também atualiza o título da aba |
| `Layout` | `<main class="container mt-5 pt-5">` com navbar fixa | Cabeçalho, conteúdo da rota e rodapé |
| `RotaProtegida` | Bloqueio de `meu-cadastro` dentro de `navigateTo()` | Guarda o destino e volta a ele depois do login |

#### Páginas

| Página | Origem na SPA base |
|---|---|
| `Inicio` | `<section id="home">` (`index.html`, linha 48) |
| `Login` | Modal `#loginModal` (linha 159) e `executarLogin()` |
| `Cadastro` | Modal `#registerModal` (linha 199) e `executarCadastro()` |
| `MeuCadastro` | `<section id="meu-cadastro">` (linha 58), `carregarDadosPerfil()` e `executarAtualizacaoPerfil()` |
| `Campeonato` | `<section id="campeonato">` (linha 86) e `carregarDadosCampeonato()` |
| `RodadaAtual` e `Rodada` | Coluna de rodadas (botões `<` e `>`, linhas 141–148), `carregarRodada()` e `mudarRodada()` |

A navegação por `?page=`, `navigateTo()` e o evento `popstate` (`getUrlParams()`) deram lugar ao React Router.

#### Serviços, contextos, hooks e utilitários

| Arquivo | Origem na SPA base |
|---|---|
| `services/clienteHttp.js` | `API_URL` e `getHeaders()` de `js/api.js` |
| `services/authService.js`, `usuarioService.js` e `campeonatoService.js` | `login`, `register`, `fetchUserProfile`, `updateUserProfile` e as funções `fetch*` do campeonato em `js/api.js` |
| `services/sessao.js` | `updateAuthState()` e `executarLogout()` (mesmas chaves no localStorage) |
| `services/erroApi.js` | `handleApiError()` (sessão expirada no 401 e leitura de `mensagem`/`message`/`error`/`detail`) |
| `context/AuthContext.jsx` | Estado de login espalhado em `AppState`, `updateAuthState()` e `atualizarNavbarLogado()` |
| `hooks/useRequisicao.js` | `AppState.startLoading/stopLoading` com o tratamento de erro de `handleApiError()` |
| `hooks/useTituloPagina.js` | Sem equivalente: título da aba por página |
| `utils/formatadores.js` | `formatarCpfCnpj()`, a data dd/mm hh:mm e o saldo com "+" de `carregarRodada()` e `renderTabelaClassificacao()` |
| `utils/partidas.js` | Regras de status (ENCERRADO/AGENDADO) e placar de `carregarRodada()` |

#### Criados nesta versão (sem equivalente no original)

| Item | Finalidade |
|---|---|
| `Rodape` e `SeletorModoDados` | Rodapé com a troca entre API e dados simulados |
| `CampoBusca` | Filtro da tabela e da rodada |
| `UltimosJogos` | Pílulas V/E/D a partir do campo `ultimos_jogos` |
| `Tooltip` | Dicas ao passar o mouse ou focar pelo teclado |
| Página `Time` | Desempenho e jogos de um time |
| Página `NaoEncontrada` | Rota 404 |
| `context/ModoDadosContext.jsx` e `services/configuracao.js` | Modo de dados (`VITE_MODO_DADOS`, seletor no rodapé) |
| `services/clienteMock.js`, `services/usuariosSimulados.js` e `public/mock/*.json` | Dados simulados e contas criadas no modo simulado |

---

## 💻 Projeto

### 1. Clonar o repositório
```bash
git clone https://github.com/marciocorbolan/puc-rio-sprint-desenvolvimento-front-end-avancado-mvp-spa.git
cd puc-rio-sprint-desenvolvimento-front-end-avancado-mvp-spa
```

### 2. Variáveis de ambiente

O arquivo `.env` é opcional. Sem ele, a aplicação abre com os dados simulados. Para usar a API real, copie o modelo e defina `VITE_MODO_DADOS=api`:

```bash
cp .env.example .env
```

| Variável          | Valores           | Padrão                  |
|-------------------|-------------------|-------------------------|
| `VITE_MODO_DADOS` | `mock` ou `api`   | `mock`                  |
| `VITE_API_URL`    | URL da API Flask  | `http://localhost:8000` |

* **Modo API:** A API do MVP de back-end deve estar rodando no endereço de `VITE_API_URL`. Ela é iniciada à parte, no próprio projeto (detalhes no README dela: https://github.com/marciocorbolan/puc-rio-sprint-desenvolvimento-back-end-avancado-mvp-api):
    ```bash
    git clone https://github.com/marciocorbolan/puc-rio-sprint-desenvolvimento-back-end-avancado-mvp-api.git
    cd puc-rio-sprint-desenvolvimento-back-end-avancado-mvp-api
    docker build -t puc-rio-sprint-desenvolvimento-back-end-avancado-mvp-api .
    docker run -p 8000:8000 -v $(pwd):/app puc-rio-sprint-desenvolvimento-back-end-avancado-mvp-api
    ```
    A API fica em http://localhost:8000 (documentação em http://localhost:8000/apidocs), o mesmo endereço padrão de `VITE_API_URL`. No modo API, entre com um usuário cadastrado na própria API; o usuário de demonstração existe só no modo simulado.
* **Seletor no rodapé:** O modo escolhido fica salvo no navegador e tem prioridade sobre `VITE_MODO_DADOS`. Ao trocar o modo, a sessão é encerrada, porque o login de um modo não vale no outro.
* **Botão "API" no rodapé:** Usa o endereço de `VITE_API_URL` gravado no build; o botão só troca a origem dos dados, não o endereço.
* **Conexão:** As requisições partem do navegador, então `localhost:8000` é a API rodando na própria máquina (porta publicada pelo Docker da API). Se ela não estiver no ar, as telas mostram "Falha ao se conectar com o servidor." com a opção de tentar de novo.
* **Alterações no `.env`:** As variáveis entram no build, então é preciso rodar `docker compose up -d --build` de novo. No modo dev, basta reiniciar o `spa-dev`.

### 3. Requisitos básicos

* **Docker Compose - Inicialização (Recomendado):**
    * **Imagem Docker - Criação e Inicialização:** Constrói a imagem do projeto com todas as dependências e sobe o container em segundo plano (Ação única).
    ```bash
    docker compose up -d --build
    ```
    * **Ambiente de desenvolvimento:** Sobe o servidor do Vite em http://localhost:5173, que recarrega a página a cada alteração em `src`.
    ```bash
    docker compose --profile dev up spa-dev
    ```
    * **Parar os containers:**
    ```bash
    docker compose down
    ```
* **Docker CLI - Execução Manual (Alternativa):** Caso prefira rodar usando apenas comandos nativos do Docker.
    * **Imagem Docker - Criação:** Constrói a imagem do projeto com todas as dependências. Para usar a API real, acrescente `--build-arg VITE_MODO_DADOS=api`.
    ```bash
    docker build -t puc-rio-sprint-desenvolvimento-front-end-avancado-mvp-spa .
    ```

    * **Contêiner Docker - Inicialização:** Sempre que fechar/abrir o terminal, será necessário iniciar o ambiente.
    ```bash
    docker run -p 8080:80 puc-rio-sprint-desenvolvimento-front-end-avancado-mvp-spa
    ```

### 4. Acesso ao projeto 🚀

Abra o navegador WEB e acesse: http://localhost:8080

* **Usuário de demonstração (modo simulado):** CPF `123.456.789-09` e senha `123456`.
* **Contas no modo simulado:** Também é possível criar contas e editar o perfil. Esses dados ficam só no localStorage do navegador.

---

## 👤 Autor
* Márcio Corbolan - Desenvolvedor Principal

---

## 📄 Licença

Este projeto está sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.
