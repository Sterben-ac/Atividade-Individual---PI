let express = require(`express`);
let router = express.Router();

let amigoController = require(`../controllers/amigoController`);

router.get(`/:idUsuario`, function (req, res) {
    amigoController.listar(req, res);
});

router.post(`/:idUsuario`, function (req, res) {
    amigoController.adicionar(req, res);
});

router.delete(`/:idUsuario/:robloxId`, function (req, res) {
    amigoController.remover(req, res);
});

module.exports = router;
