let amigoModel = require(`../models/amigoModel`);

function soNumeros(texto) {
    if (texto == ``) {
        return false;
    }
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] < `0` || texto[i] > `9`) {
            return false;
        }
    }
    return true;
}

function listar(req, res) {
    let idUsuario = String(req.params.idUsuario);

    if (!soNumeros(idUsuario)) {
        res.status(400).json({ mensagem: `ID de usuário inválido.` });
        return;
    }
    amigoModel.listar(idUsuario)
        .then(function (amigos) {
            res.json(amigos);
        })
        .catch(function (erro) {
            console.log(`Erro ao listar amigos: ${erro.message}`);
            res.status(500).json({ mensagem: `Erro no banco de dados.` });
        });
}

function adicionar(req, res) {
    let idUsuario = String(req.params.idUsuario);
    let robloxId = String(req.body.robloxId || ``).trim();
    let nome = String(req.body.nome || ``).trim();
    let foto = String(req.body.foto || ``).trim();

    if (!soNumeros(idUsuario) || !soNumeros(robloxId)) {
        res.status(400).json({ mensagem: `O ID tem que ter só números.` });
    } else if (nome.includes(`'`) || foto.includes(`'`)) {
        res.status(400).json({ mensagem: `Dados inválidos.` });
    } else {
        amigoModel.adicionar(idUsuario, robloxId, nome, foto)
            .then(function () {
                res.status(201).json({ robloxId: robloxId });
            })
            .catch(function (erro) {
                if (erro.code == `ER_DUP_ENTRY`) {
                    res.status(409).json({ mensagem: `Esse amigo já foi adicionado.` });
                } else {
                    console.log(`Erro ao adicionar amigo: ${erro.message}`);
                    res.status(500).json({ mensagem: `Erro no banco de dados.` });
                }
            });
    }
}

function remover(req, res) {
    let idUsuario = String(req.params.idUsuario);
    let robloxId = String(req.params.robloxId);

    if (!soNumeros(idUsuario) || !soNumeros(robloxId)) {
        res.status(400).json({ mensagem: `O ID tem que ter só números.` });
        return;
    }
    amigoModel.remover(idUsuario, robloxId)
        .then(function () {
            res.json({ robloxId: robloxId });
        })
        .catch(function (erro) {
            console.log(`Erro ao remover amigo: ${erro.message}`);
            res.status(500).json({ mensagem: `Erro no banco de dados.` });
        });
}

module.exports = {
    listar,
    adicionar,
    remover
};
