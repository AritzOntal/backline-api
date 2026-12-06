import { Router } from "express";
import { PostGuitarController } from "./PostGuitarController";
import { GetGuitarsController } from "./GetGuitarsController";


//RECIBE UN CONTROLADOR Y DEVUELVE UN ROUTER
    export function guitarsRouter(controller: PostGuitarController, controller2: GetGuitarsController): Router {
        const router = Router();
        router.post('/guitars', controller.run);
        router.get('/guitars', controller2.run);
        return router;
    }