import { AppDataSource } from "src/shared/typeorm/data-source";
import AppError from "src/shared/errors/AppError";
import Artwork from "../typeorm/entities/Artwork";

interface IRequest {
    title: string;
    description: string;
    year_created: number;
    height: number;
    width: number;
    materials: string;
}

export default class CreateArtworktService {
    public async execute({ title, description, year_created, height, width, materials }: IRequest): Promise<Artwork> {
        const artworksRepository = AppDataSource.getRepository(Artwork);
        const artworkExists = await artworksRepository.findOne({ // Restrição composta
            where: {
                title,
                description,
                year_created
            }
        });

        if (artworkExists) {
            throw new AppError("This artwork appears to already be in the system.");
        }
        
        const artwork = artworksRepository.create({
            title,
            description,
            year_created,
            height, 
            width,
            materials,
        });

        await artworksRepository.save(artwork);
        return artwork;
 }
}