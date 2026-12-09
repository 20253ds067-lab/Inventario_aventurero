import express from "express";
import cors from "cors";
import InventarioRouter from "./routes/inventarioRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API de Inventario de Aventurero");
});

app.use("/inventario", InventarioRouter);

app.use((req, res) => {
    res.status(404).json({ message: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "El JSON enviado no es valido" });
    }
    console.error(err);
    res.status(500).json({ message: "Error interno del servidor" });
});

export default app;
