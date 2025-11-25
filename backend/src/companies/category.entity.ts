import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany, ManyToOne, Tree, TreeChildren, TreeParent } from 'typeorm';
import { Service } from './service.entity';

@Entity('categories')
@Tree('nested-set')
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Tree relations
  @TreeChildren()
  children: Category[];

  @TreeParent()
  parent: Category;

  @Column({ name: 'parent_id', nullable: true })
  parentId: number;

  // Relations
  @OneToMany(() => Service, service => service.category)
  services: Service[];
}