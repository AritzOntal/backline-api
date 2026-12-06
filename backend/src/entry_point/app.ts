//IMPORTS
import express from "express";
import cors from "cors";
import { guitarsRouter } from "./routes";
import { config } from '../shared/infrastructure/config/configuration';
import { CreateGuitar } from "../contexts/inventory/guitars/application/create/CreateGuitar";
import { PostGuitarController } from "./controllers/guitars/PostGuitarController";
import { InMemoryGuitarRepository } from "../contexts/inventory/guitars/infrastructure/persistence/InMemoryGuitarRepository";
import { GetGuitars } from "../contexts/inventory/guitars/application/search/GetGuitars";
import { GetGuitarsController } from "./controllers/guitars/GetGuitarsController";

//CREAMOS LA APP
const app = express();

//MIDDLEWARES
app.use(cors());
app.use(express.json());

//CABLEADO
const guitarRepository = new InMemoryGuitarRepository();
const createGuitar = new CreateGuitar(guitarRepository);
const getGuitars = new GetGuitars(guitarRepository)
const getGuitarsController = new GetGuitarsController(getGuitars)
const postGuitarController = new PostGuitarController(createGuitar);

//CREAMOS LAS RUTAS Y LAS USAMOS A LA VEZ
app.use(guitarsRouter(postGuitarController, getGuitarsController));


//ESCUCHARÁ EN EL PUERTO DE LA CONFIG
app.listen(config.service.port, () => {
    console.log('backend iniciado en el puerto ' + config.service.port);
});

export { app };