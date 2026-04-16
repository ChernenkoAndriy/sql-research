import { Entity, Column } from "typeorm";
import { BaseEntity } from "./BaseEntity.js";

@Entity("research_papers")
export class ResearchPaper extends BaseEntity {
    @Column("varchar")
    title!: string;

    @Column("text")
    content!: string;

    @Column("varchar")
    author!: string;

    @Column("boolean", { name: "is_private", default: false })
    isPrivate!: boolean;
}