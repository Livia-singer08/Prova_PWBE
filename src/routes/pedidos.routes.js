const express = require("express");
const router = express.Router();

const PedidosControllers = require("../controllers/pedidos.controllers");

router.get("/pedidos", PedidosControllers.listar);
router.get("/pedidos/:id", PedidosControllers.buscar);
router.post("/pedidos", PedidosControllers.cadastrar);
router.patch("/pedidos/:status", PedidosControllers.atualizar);

module.exports = router;