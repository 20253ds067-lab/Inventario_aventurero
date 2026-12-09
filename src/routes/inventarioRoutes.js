import { Router } from "express";

const InventarioRouter = Router();

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

let contadorId = 4;

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

function obtenerIdValido(param) {
    const numero = Number(param);
    if (!Number.isInteger(numero) || numero <= 0) {
        return null;
    }
    return numero;
}

InventarioRouter.get("/", (req, res) => {
    res.json(inventario);
});

InventarioRouter.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body || {};

    if (typeof nombre !== "string" || nombre.trim().length === 0) {
        return res.status(400).json({ message: "El nombre es obligatorio y debe ser un texto no vacío" });
    }

    if (!TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({ message: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
    }

    if (typeof cantidad !== "number" || !Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({ message: "La cantidad debe ser un número entero mayor a cero" });
    }

    if (typeof valor !== "number" || valor < 0) {
        return res.status(400).json({ message: "El valor no puede ser negativo" });
    }

    const nuevoObjeto = {
        id: contadorId++,
        nombre: nombre.trim(),
        tipo,
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);
    res.status(201).json(nuevoObjeto);
});

InventarioRouter.patch("/:id/usar", (req, res) => {
    const id = obtenerIdValido(req.params.id);
    if (!id) {
        return res.status(400).json({ message: "El id debe ser un número entero positivo" });
    }

    const indice = inventario.findIndex((item) => item.id === id);
    if (indice === -1) {
        return res.status(404).json({ message: "Objeto no encontrado en el inventario" });
    }

    const objeto = inventario[indice];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ message: "No se puede utilizar un objeto con cantidad igual a cero" });
    }

    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        inventario.splice(indice, 1);
        return res.json({ message: "Objeto utilizado y eliminado del inventario por llegar a cero", objeto });
    }

    res.json({ message: "Objeto utilizado", objeto });
});

export default InventarioRouter;
