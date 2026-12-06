//IMPORTS
import express from "express";
import cors from "cors";
import { guitarsRouter } from "./guitars/infrastructure/GuitarsRouter";
import { config } from './config/configuration';
import { CreateGuitar } from "./guitars/application/CreateGuitar";
import { PostGuitarController } from "./guitars/infrastructure/PostGuitarController";
import { InMemoryGuitarRepository } from "./guitars/infrastructure/InMemoryGuitarRepository";
import { GetGuitars } from "./guitars/application/GetGuitars";
import { GetGuitarsController } from "./guitars/infrastructure/GetGuitarsController";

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