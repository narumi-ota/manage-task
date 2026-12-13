'use server';

import { redirect } from 'next/navigation';
import { revalidateTag, cacheTag, updateTag } from 'next/cache';
import { AppDataSource, getRepository } from '@/utils/data-source';
import { verifySession } from '@/utils/session';
import { User } from '@/entities/User';
import { Category } from '@/entities/Category';

export async function getCategories() {
    'use cache';
    cacheTag('category');

    const categoryRepository = await getRepository(Category);

    const categories = await categoryRepository.find({
        order: {
        id: 'ASC',
        },
    });

    return categories.map((category) => ({
        id: category.id,
        name: category.name,
    }));
}