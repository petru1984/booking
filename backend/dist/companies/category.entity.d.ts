import { Service } from './service.entity';
export declare class Category {
    id: number;
    name: string;
    description: string;
    isActive: boolean;
    createdAt: Date;
    children: Category[];
    parent: Category;
    parentId: number;
    services: Service[];
}
