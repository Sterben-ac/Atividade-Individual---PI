<div align="center">

<img src="docs/imagens/banner.svg" alt="Minha Jornada no Roblox" width="100%"/>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1200&color=E2231A&center=true&vCenter=true&width=620&lines=Jogando+desde+2017+%F0%9F%8E%AE;Cada+emblema+conta+uma+hist%C3%B3ria;Transformando+anos+de+jogo+em+dados+%F0%9F%93%8A" alt="Texto animado"/>

<br/>

![Status](https://img.shields.io/badge/status-conclu%C3%ADdo-E2231A?style=for-the-badge)
![SPTech](https://img.shields.io/badge/SPTech-2026-16181d?style=for-the-badge)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=flat-square&logo=linux&logoColor=black)

</div>

---

## 🟥 Sobre o projeto

O **Roblox** é uma plataforma on-line em que os próprios usuários criam e publicam suas experiências (jogos). Além de jogar, as pessoas conversam, formam grupos e fazem amizades. Muitos jogadores passam anos construindo uma história ali, mas essa trajetória fica espalhada e se perde com o tempo.

O **Minha Jornada no Roblox** é um website que, a partir do ID de um jogador, busca dados públicos da plataforma (emblemas, jogos e histórico) e os transforma em uma **linha do tempo** e em **indicadores visuais**.

> 💭 Não é um produto comercial. É um estudo pessoal com utilidade real: ajudar um jogador a revisitar a própria jornada, descobrir quais jogos marcaram cada fase e entender como os seus gostos mudaram ao longo dos anos.

## 🟥 Motivação

Jogo Roblox desde **2017**. O jogo foi uma das partes mais aguardadas do meu dia, um lugar onde fiz amizades on-line e onde aprendi muito mais do que parece: o inglês, conversando com jogadores de outros países, além da criatividade e do raciocínio lógico. Escolhi o tema por representar uma parte importante da minha história.

## 🟥 Duas versões, qual usar?

| Pasta | Para quem | Banco de dados |
|:--|:--|:--|
| 🟢 **[`versao-facil/`](versao-facil)** | **Quem quer baixar e usar.** É esta que você deve usar. | **SQLite**: um arquivo criado sozinho. Não precisa instalar banco nem máquina virtual. |
| 📦 [`versao-original/`](versao-original) | Registro do projeto como foi apresentado na SPTech | MySQL numa máquina virtual Linux (como pedido na disciplina) |

As duas têm o mesmo site e as mesmas funcionalidades. A diferença está só no banco de dados: a versão fácil guarda os dados num arquivo (`banco/sterben.db`), e a original precisa de um MySQL rodando.

## 🚀 Como rodar (versão fácil)

### O que você precisa
- **[Node.js](https://nodejs.org/) 22.13 ou mais novo** (baixe a versão **LTS** no site). Para conferir, rode `node -v` no terminal.
- **Internet**, para o site buscar os dados do Roblox.
- **Opcional:** uma chave da API do Roblox, para ver emblemas e inventário (veja abaixo).

### Passo a passo
**1. Baixe o projeto.** No GitHub, clique em **Code → Download ZIP** e extraia a pasta. Ou, se tiver o Git:
```
git clone https://github.com/Sterben-ac/Atividade-Individual---PI.git
```

**2. Abra um terminal na pasta `versao-facil/api`.** No Windows, abra a pasta no Explorador de Arquivos, clique na barra de endereço, digite `powershell` e aperte Enter. Ou, no terminal:
```
cd Atividade-Individual---PI/versao-facil/api
```

**3. Instale as dependências** (só na primeira vez). O `npm` já vem junto com o Node.js:
```
npm install
```

**4. Crie o arquivo de configuração.** Ainda na pasta `api`, copie o `.env.exemplo` com o nome `.env`:
```
copy .env.exemplo .env
```
(No Linux ou no Mac: `cp .env.exemplo .env`.) Se tiver a chave do Roblox, abra o `.env` e cole a chave depois de `ROBLOX_API_KEY=`. Sem a chave, o site funciona do mesmo jeito, só que emblemas e inventário mostram dados de exemplo.

**5. Ligue o servidor:**
```
npm start
```
Na primeira vez, aparece `Banco de dados criado: banco/sterben.db`. O servidor cria sozinho o banco, as tabelas e as perguntas do quiz.

**6. Abra o site** em **http://localhost:3000**, crie uma conta e use. Para desligar, aperte `Ctrl + C` no terminal. Da próxima vez, só os passos 2, 5 e 6.

> [!NOTE]
> Pode aparecer um aviso amarelo `ExperimentalWarning: SQLite is an experimental feature`. É normal: o SQLite vem embutido no Node.js e ainda é marcado como "experimental". Não atrapalha em nada.

### Chave da API do Roblox (para emblemas e inventário)

Desde março de 2026, o Roblox só entrega a lista de emblemas e o inventário de um jogador para quem usa a API oficial (**Open Cloud**) com uma chave. Cada pessoa cria a **própria** chave, de graça:

1. Entre em [create.roblox.com/dashboard/credentials](https://create.roblox.com/dashboard/credentials) com a sua conta do Roblox e crie uma **API Key**.
2. Em **Access Permissions**, adicione o sistema **Inventory** (`inventory-item`) com permissão de **leitura**.
3. Em **Accepted IP Addresses**, coloque o IP do seu computador (ou `0.0.0.0/0` para aceitar qualquer um).
4. Salve, copie a chave e cole no arquivo `api/.env`, na linha `ROBLOX_API_KEY=`.
5. Reinicie o servidor (`Ctrl + C` e `npm start` de novo).

> [!WARNING]
> A chave é secreta, como uma senha: ela é ligada à sua conta do Roblox. Não envie para ninguém nem para o GitHub. O arquivo `.env` já está no `.gitignore`.

> [!NOTE]
> Para ver emblemas e inventário de **outros** jogadores, o inventário deles precisa estar público (Configurações > Privacidade > Quem pode ver meu inventário: Todos).

### Problemas comuns

| Mensagem | O que fazer |
|:--|:--|
| `'node' não é reconhecido` ou `'npm' não é reconhecido` | O Node.js não está instalado. Instale pelo [nodejs.org](https://nodejs.org/) e abra um terminal novo. |
| `o modo SQLite precisa do Node.js 22.13 ou mais novo` | Atualize o Node.js para a versão LTS. |
| `Cannot find module 'express'` | Faltou o `npm install` dentro da pasta `versao-facil/api`. |
| `EADDRINUSE ... 3000` | A porta 3000 já está em uso (outro servidor aberto). Feche o outro terminal ou troque `APP_PORT=3000` por outra porta no `.env`. |
| Emblemas e inventário com "dados de exemplo" | Falta a chave do Roblox no `.env`, ou a internet bloqueia o Roblox (algumas redes de escola e empresa bloqueiam). |

### Quero usar MySQL em vez do SQLite
A versão fácil também aceita MySQL: rode o `banco/script.sql` no seu MySQL e, no `api/.env`, troque para `DB_TIPO=mysql` e preencha `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` e `DB_DATABASE`. A versão original, com o MySQL na máquina virtual, tem o próprio passo a passo no [README dela](versao-original/README.md).

## 🟥 Funcionalidades

- [x] 🏠 Página inicial apresentando o projeto
- [x] 🔐 Cadastro e login, com validação dos formulários em JavaScript e usuários salvos no banco
- [x] 🆔 Vínculo do usuário a um ID do Roblox
- [x] 🏅 Consulta de dados públicos do jogador (emblemas e jogos)
- [x] 🕹️ Linha do tempo da trajetória na plataforma
- [x] ❓ Quiz sobre o Roblox, com as tentativas salvas no banco
- [x] 👥 Amigos salvos no banco (adicionar e remover em Buscar jogador)
- [x] 📊 Dashboard com duas abas: conta Roblox (emblemas por ano, emblemas acumulados e jogos com mais emblemas) e desempenho no quiz

## 🟥 Tecnologias

| Camada | Tecnologia |
|:--|:--|
| 🎨 Front-end | HTML, CSS e JavaScript |
| ⚙️ Back-end | Node.js com Express (API) |
| 🗄️ Banco de dados | MySQL numa máquina virtual Linux (versão original) · SQLite (versão fácil) |
| 📈 Gráficos | Chart.js |
| 🗂️ Organização | Trello e Git/GitHub |

<details>
<summary><b>📚 Disciplinas aplicadas</b> (clique para abrir)</summary>
<br/>

| Disciplina | Aplicação no projeto |
|:--|:--|
| Tecnologia da Informação | Documentação, Trello e versionamento com Git |
| Banco de Dados | Modelo lógico, relacionamentos e comandos SQL |
| Algoritmos | Variáveis, funções, condicionais, repetições e vetores |
| Arq. de Computadores e Matemática | Cálculos dos indicadores |
| Introdução aos Sistemas Operacionais | VM Linux hospedando o banco de dados (versão original) |
| Pesquisa e Inovação | Contexto, planejamento, dashboard e indicadores |
| Socioemocional | Apresentação final do projeto |

</details>

### Estrutura

```
versao-facil/       a versão para baixar e usar
  api/              servidor Node.js com Express: app.js liga o servidor;
                    src/routes, src/controllers e src/models cuidam de usuários, quiz, amigos e Roblox;
                    src/database/config.js conecta no SQLite (padrão) ou no MySQL
  banco/            script-sqlite.sql (criado sozinho) e script.sql (para MySQL)
  site/             páginas (HTML), estilos (css/), scripts (js/) e imagens (img/)
versao-original/    o projeto como foi apresentado (MySQL na máquina virtual)
docs/               documentação e diário de prompts
```

### Páginas

| Página | O que mostra |
|:--|:--|
| `index.html` | Cadastro e login |
| `inicio.html` | Saudação, amigos salvos, jogados recentemente (pelos emblemas) e favoritos |
| `historia.html` | Minha história no Roblox |
| `jogos.html` | Jogos que me marcaram |
| `perfil.html` | Perfil do Roblox (o meu ou de outro jogador com `?id=`) |
| `jogador.html` | Buscar jogador, comparar contas e salvar amigos |
| `emblemas.html` | Linha do tempo, emblemas por jogo e os mais raros |
| `inventario.html` | Resumo do inventário, visual atual, roupas salvas e últimos itens |
| `dashboard.html` | Indicadores da conta Roblox e do quiz (Chart.js) |
| `quiz.html` | Quiz sobre Roblox |

## 🟥 Cronograma

| Semana | Entrega | Status |
|:--:|:--|:--:|
| 1 | Início do projeto individual | ✅ |
| 2 | Tema definido, documentação e Git | ✅ |
| 3 | Início do site (página Home) | ✅ |
| 4 | Cadastro, login e for/vetor | ✅ |
| 5 | Dashboard | ✅ |
| 6 | Apresentação | ✅ |

## 🟥 Documentação e uso de Inteligência Artificial

📄 [Documentação do projeto](docs/Documentacao_Roblox_final.docx)

Assistentes de IA foram usados como apoio para tirar dúvidas, organizar ideias e revisar textos. Registrado no 📓 [Diário de Prompts](docs/diario-de-prompts.md) o que é de relevância significativa.

---

<div align="center">

**Alexandre Estiven Pari Villarroel**

São Paulo Tech School · 2026

<sub>Projeto acadêmico sem vínculo com a Roblox Corporation. "Roblox" é uma marca registrada da Roblox Corporation.</sub>

</div>
