import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn
} from 'typeorm';

@Entity('artworks')
export default class Artwork {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    @Column()
    title: string;
    @Column()
    description: string;
    @Column('int')
    year_created: number;
    @Column('decimal', { precision: 10, scale: 2 })
    height: number;
    @Column('decimal', { precision: 10, scale: 2 })
    width: number;  
    @Column()
    materials: string;
    @CreateDateColumn()
    created_at: Date;
    @UpdateDateColumn()
    update_at: Date;
}