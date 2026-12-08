let database = require(`../database/config`);

function listar(idUsuario) {
    let instrucao = `SELECT robloxId, nome, foto FROM amigo WHERE fkUsuario = ${idUsuario} ORDER BY dtAdicionado DESC;`;
    return database.executar(instrucao);
}

function adicionar(idUsuario, robloxId, nome, foto) {
    let instrucao = `INSERT INTO amigo (robloxId, nome, foto, fkUsuario) VALUES ('${robloxId}', '${nome}', '${foto}', ${idUsuario});`;
    return database.executar(instrucao);
}

function remover(idUsuario, robloxId) {
    let instrucao = `DELETE FROM amigo WHERE fkUsuario = ${idUsuario} AND robloxId = '${robloxId}';`;
    return database.executar(instrucao);
}

module.exports = {
    listar,
    adicionar,
    remover
};
