//IMPORTS
import express from "express";
import cors from "cors";
import { config } from "../../contexts/shared/infrastructure/config/configuration";
import { guitarsModule } from "./dependency-injection/guitars.dependencies";

//CREAMOS LA APP
const app = express();

//MIDDLEWARES
app.use(cors());
app.use(express.json());

//ROUTES
app.use(guitarsModule());


//ESCUCHARÁ EN EL PUERTO DE LA CONFIG
app.listen(config.service.port, () => {
    console.log('backend iniciado en el puerto ' + config.service.port);
});

export { app };