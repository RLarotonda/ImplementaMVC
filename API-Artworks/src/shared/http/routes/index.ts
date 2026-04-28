import { Router } from "express";
import artworksRouter from "src/modules/artworks/routes/artworks.routes";

const routes = Router();
routes.use('/artworks', artworksRouter)

export default routes;