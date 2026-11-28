let usandoExemplo = false;

function chamarApi(caminho, nomeExemplo) {
    if (window.location.protocol == `file:`) {
        return Promise.resolve(usarExemplo(nomeExemplo, ``));
    }

    return fetch(`/roblox${caminho}`)
        .then(function (resposta) {
            if (resposta.status == 404) {
                throw new Error(`nao-encontrado`);
            }
            if (resposta.ok) {
                return resposta.json();
            }
            return resposta.json()
                .then(function (json) {
                    return usarExemplo(nomeExemplo, json.detalhe);
                })
                .catch(function () {
                    return usarExemplo(nomeExemplo, ``);
                });
        }, function () {
            return usarExemplo(nomeExemplo, ``);
        });
}

function usarExemplo(nomeExemplo, detalhe) {
    usandoExemplo = true;
    mostrarAvisoExemplo(detalhe);
    return JSON.parse(JSON.stringify(DADOS_EXEMPLO[nomeExemplo]));
}

function mostrarAvisoExemplo(detalhe) {
    let area = document.getElementById(`div_aviso`);
    if (area == null || area.innerHTML != ``) {
        return;
    }
    let texto = ``;
    if (detalhe) {
        texto = `<strong>Dados de exemplo nesta parte.</strong> O servidor está ligado, mas o Roblox recusou o pedido: ` +
            `<code>${escapar(detalhe)}</code>`;
    } else {
        texto = `<strong>Dados de exemplo.</strong> Para ver os dados reais do Roblox, ` +
            `rode o servidor (<code>npm start</code> na pasta <code>api</code>) e abra ` +
            `<code>http://localhost:3000</code>.`;
    }
    area.innerHTML = `<div class="aviso">${texto}</div>`;
}

let roblox = {
    usuario: function (id) {
        return chamarApi(`/perfil/${id}`, `usuario`);
    },
    amigos: function (id) {
        return chamarApi(`/amigos/${id}`, `amigos`);
    },
    favoritos: function (id) {
        return chamarApi(`/favoritos/${id}`, `favoritos`);
    },
    emblemas: function (id, quantidade, inicio) {
        if (quantidade == null) {
            quantidade = 100;
        }
        if (inicio == null) {
            inicio = 0;
        }
        return chamarApi(`/emblemas/${id}?quantidade=${quantidade}&inicio=${inicio}`, `emblemas`);
    },
    inventario: function (id) {
        return chamarApi(`/inventario/${id}`, `inventario`);
    },
    buscar: function (nome) {
        return chamarApi(`/buscar?nome=${encodeURIComponent(nome)}`, `busca`);
    }
};

function atualizarDados(id) {
    btn_atualizar.innerHTML = `Atualizando...`;
    fetch(`/roblox/atualizar/${id}`, { method: `POST` })
        .then(function () {
            window.location.reload();
        })
        .catch(function () {
            btn_atualizar.innerHTML = `Não foi possível atualizar`;
        });
}

function htmlSemId() {
    return `<div class="painel vazio">` +
        `<h2>Vincule sua conta do Roblox</h2>` +
        `<p>Para ver seus dados, informe o ID do seu perfil no Roblox. ` +
        `Ele é o número que aparece no endereço do seu perfil: roblox.com/users/<strong>388413545</strong>/profile</p>` +
        `<form class="form-id" onsubmit="vincularId(); return false">` +
        `<input type="text" id="input_vincular" placeholder="Ex.: 388413545" inputmode="numeric">` +
        `<button type="submit" class="btn btn-grande">Vincular</button>` +
        `</form>` +
        `<p class="erro-campo" id="div_erro_vincular"></p>` +
        `</div>`;
}

function vincularId() {
    let valor = input_vincular.value.trim();
    if (valor == `` || isNaN(valor)) {
        div_erro_vincular.innerHTML = `O ID tem que ter só números.`;
        return;
    }
    if (sessao.idUsuario == null) {
        div_erro_vincular.innerHTML = `Saia e entre de novo na sua conta para vincular o ID.`;
        return;
    }

    fetch(`/usuarios/${sessao.idUsuario}/roblox`, {
        method: `PUT`,
        headers: { 'Content-Type': `application/json` },
        body: JSON.stringify({ robloxId: valor })
    })
        .then(function (resposta) {
            return resposta.json().then(function (json) {
                if (resposta.ok) {
                    sessao.robloxId = valor;
                    salvarSessao();
                    window.location.reload();
                } else {
                    div_erro_vincular.innerHTML = json.mensagem;
                }
            });
        })
        .catch(function () {
            div_erro_vincular.innerHTML = `Não foi possível falar com o servidor. Ele está ligado (npm start)?`;
        });
}

function nivelRaridade(porcentagem) {
    if (porcentagem == null) {
        return { nome: `Desconhecida`, classe: `comum` };
    }
    if (porcentagem < 1) {
        return { nome: `Impossível`, classe: `lendario` };
    }
    if (porcentagem < 5) {
        return { nome: `Insano`, classe: `epico` };
    }
    if (porcentagem < 10) {
        return { nome: `Extremo`, classe: `raro` };
    }
    if (porcentagem < 20) {
        return { nome: `Difícil`, classe: `raro` };
    }
    if (porcentagem < 30) {
        return { nome: `Desafiador`, classe: `comum` };
    }
    if (porcentagem < 50) {
        return { nome: `Moderado`, classe: `comum` };
    }
    if (porcentagem < 80) {
        return { nome: `Fácil`, classe: `comum` };
    }
    if (porcentagem < 90) {
        return { nome: `Moleza`, classe: `comum` };
    }
    return { nome: `Brinde`, classe: `comum` };
}

function formatarPorcentagem(numero) {
    if (numero == null) {
        return `—`;
    }
    return `${numero.toLocaleString(`pt-BR`, { maximumFractionDigits: 2 })}%`;
}

function todosEmblemas(id, aoProgredir) {
    let lista = [];
    let jogos = {};

    function buscarPedaco(inicio) {
        return roblox.emblemas(id, 200, inicio).then(function (dados) {
            lista = lista.concat(dados.emblemas);
            for (let chave in dados.jogos) {
                jogos[chave] = dados.jogos[chave];
            }
            if (aoProgredir) {
                aoProgredir(lista.length, dados.total);
            }

            let acabou = usandoExemplo || !dados.temMais || dados.emblemas.length == 0;
            if (acabou) {
                return { total: dados.total, temMais: false, primeiraData: dados.primeiraData, ultimaData: dados.ultimaData, emblemas: lista, jogos: jogos };
            }
            return buscarPedaco(lista.length);
        });
    }

    return buscarPedaco(0);
}

function htmlProgresso(carregados, total) {
    let porcento = 0;
    if (total) {
        porcento = Math.round(carregados / total * 100);
    }
    return `<div class="painel progresso-carga">` +
        `<p>Carregando emblemas: <strong>${formatarNumero(carregados)}</strong> de <strong>${formatarNumero(total)}</strong></p>` +
        `<div class="barra-progresso-carga"><div style="width: ${porcento}%;"></div></div>` +
        `<p class="texto-cinza">Contas com muitos emblemas demoram alguns minutos na primeira vez. Depois fica guardado por 24 horas.</p>` +
        `</div>`;
}
