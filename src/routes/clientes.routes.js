const express = require("express");
const router = express.Router();

const ClientesControllers = require("../controllers/clientes.controllers");

router.get("/clientes", ClientesControllers.listar);
router.get("/clientes/:cpf", ClientesControllers.buscar);
router.post("/clientes", ClientesControllers.cadastrar);

module.exports = router;