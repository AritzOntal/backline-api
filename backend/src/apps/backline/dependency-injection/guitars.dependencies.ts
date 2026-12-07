import { Router } from "express";
import { InMemoryGuitarRepository } from "../../../contexts/inventory/guitars/infrastructure/persistence/InMemoryGuitarRepository";
import { CreateGuitar } from "../../../contexts/inventory/guitars/application/create/CreateGuitar";
import { GetGuitars } from "../../../contexts/inventory/guitars/application/search/GetGuitars";
import { PostGuitarController } from "../controllers/guitars/PostGuitarController";
import { GetGuitarsController } from "../controllers/guitars/GetGuitarsController";
import { guitarsRouter } from "../routes/guitars.routes";

export function guitarsModule(): Router {
    const repository = new InMemoryGuitarRepository();

    const createGuitar = new CreateGuitar(repository);
    const getGuitars = new GetGuitars(repository);

    const postGuitarController = new PostGuitarController(createGuitar);
    const getGuitarsController = new GetGuitarsController(getGuitars);

    return guitarsRouter(postGuitarController, getGuitarsController);
}