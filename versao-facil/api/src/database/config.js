let path = require(`path`);
let fs = require(`fs`);

let tipoBanco = String(process.env.DB_TIPO || `sqlite`).toLowerCase();
let executar;

if (tipoBanco == `mysql`) {
    let mysql = require(`mysql2`);

    let mySqlConfig = {
        host: process.env.DB_HOST,
        database: process.env.DB_DATABASE,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT
    };

    executar = function (instrucao) {
        return new Promise(function (resolve, reject) {
            let conexao = mysql.createConnection(mySqlConfig);
            conexao.query(instrucao, function (erro, resultados) {
                conexao.end();
                if (erro) {
                    reject(erro);
                    return;
                }
                resolve(resultados);
            });
        });
    };

    console.log(`Banco de dados: MySQL em ${mySqlConfig.host}:${mySqlConfig.port}`);
} else {
    let sqlite;
    try {
        sqlite = require(`node:sqlite`);
    } catch (erro) {
        console.log(`ERRO: o modo SQLite precisa do Node.js 22.13 ou mais novo. Sua versão é ${process.version}.`);
        console.log(`Atualize o Node.js (nodejs.org) ou use DB_TIPO=mysql no arquivo api/.env.`);
        process.exit(1);
    }

    let pastaBanco = path.join(__dirname, `..`, `..`, `..`, `banco`);
    let arquivoBanco = path.join(pastaBanco, `sterben.db`);
    let banco = new sqlite.DatabaseSync(arquivoBanco);
    banco.exec(`PRAGMA foreign_keys = ON;`);

    let tabela = banco.prepare(`SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'usuario'`).all();
    if (tabela.length == 0) {
        banco.exec(fs.readFileSync(path.join(pastaBanco, `script-sqlite.sql`), `utf8`));
        console.log(`Banco de dados criado: banco/sterben.db`);
    }

    executar = function (instrucao) {
        return new Promise(function (resolve, reject) {
            try {
                let comando = instrucao.trim();
                if (comando.toUpperCase().startsWith(`SELECT`)) {
                    resolve(banco.prepare(comando).all());
                } else {
                    let resultado = banco.prepare(comando).run();
                    resolve({ insertId: Number(resultado.lastInsertRowid), affectedRows: Number(resultado.changes) });
                }
            } catch (erro) {
                if (String(erro.message).includes(`UNIQUE constraint failed`)) {
                    erro.code = `ER_DUP_ENTRY`;
                }
                reject(erro);
            }
        });
    };

    console.log(`Banco de dados: SQLite (arquivo banco/sterben.db)`);
}

module.exports = {
    executar
};
