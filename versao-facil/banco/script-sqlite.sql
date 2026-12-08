-- Mesmas tabelas do script.sql (MySQL), no formato do SQLite.
-- O servidor roda este arquivo sozinho na primeira vez, criando o banco/sterben.db.
-- Diferenças em relação ao MySQL: INTEGER PRIMARY KEY AUTOINCREMENT no lugar de auto_increment,
-- as datas guardadas como texto no formato ISO (ex.: 2026-12-07T21:30:00Z),
-- e nome e e-mail com "collate nocase", para não diferenciar maiúsculas (como no MySQL).

create table usuario (
idUsuario integer primary key autoincrement,
nome varchar (20) not null unique collate nocase,
email varchar (100) not null unique collate nocase,
senha varchar (50) not null,
dtCadastro text default (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

-- 1:1 → o fkUsuario é unique: cada usuário tem no máximo uma conta Roblox
create table contaRoblox (
idContaRoblox integer primary key autoincrement,
robloxId varchar (20) not null,
dtVinculo text default (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
fkUsuario int unique,
constraint fkContaUsuario foreign key (fkUsuario) references usuario (idUsuario)
);

create table pergunta (
idPergunta int primary key,
texto varchar (200)
);

-- 1:N → um usuário faz várias tentativas
create table tentativa (
idTentativa integer primary key autoincrement,
acertos int,
total int,
dtTentativa text default (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
fkUsuario int,
constraint fkTentativaUsuario foreign key (fkUsuario) references usuario (idUsuario),
constraint chkAcertos check (acertos between 0 and total)
);

-- 1:N → um usuário salva vários amigos do Roblox
create table amigo (
idAmigo integer primary key autoincrement,
robloxId varchar (20) not null,
nome varchar (50),
foto varchar (300),
dtAdicionado text default (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
fkUsuario int,
constraint fkAmigoUsuario foreign key (fkUsuario) references usuario (idUsuario),
constraint unAmigo unique (fkUsuario, robloxId)
);

-- N:N → tentativa x pergunta (tabela associativa)
create table resposta (
fkTentativa int,
fkPergunta int,
acertou tinyint,
constraint chkAcertou check (acertou in (0, 1)),
constraint fkRespostaTentativa foreign key (fkTentativa) references tentativa (idTentativa),
constraint fkRespostaPergunta foreign key (fkPergunta) references pergunta (idPergunta),
constraint pkComposta primary key (fkTentativa, fkPergunta)
);

insert into pergunta values
(1, 'Em que ano o Roblox foi lançado oficialmente?'),
(2, 'Quem fundou o Roblox?'),
(3, 'Além do Robux, qual moeda existia no Roblox até 2016?'),
(4, 'Como eram chamados os jogadores que entravam sem ter conta?'),
(5, 'Em que ano o modo convidado saiu do Roblox no PC?'),
(6, 'Qual programa os criadores usam para fazer jogos no Roblox?'),
(7, 'De onde vem o nome "Roblox"?'),
(8, 'Qual cabelo padrão virou apelido para jogadores iniciantes?'),
(9, 'Em que ano o som clássico de "oof" foi substituído?'),
(10, 'Qual jogo do Roblox, lançado em 2025, bateu o recorde mundial de jogadores simultâneos e passou o Fortnite?');
