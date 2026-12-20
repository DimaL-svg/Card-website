
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { title, description, image, tags, githubUrl, demoUrl, visible } =
      await request.json();

    if (!title || !description) {
      return NextResponse.json(
        { error: 'Title and description are required' },
        { status: 400 }
      );
    }

    const project = await prisma.project.create({
      data: {
        title: title,
        description: description,
        tags: tags || [],
        previewImage: image || null,
        githubUrl: githubUrl || null,
        demoUrl: demoUrl || null,
        isVisible: visible,
      }
    });

    return NextResponse.json(
      { message: 'Project created successfully', project },
      { status: 201 }
    );

  } catch (error) {
    console.error('Create project error:', error);

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
