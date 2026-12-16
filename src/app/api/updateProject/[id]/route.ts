import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const {
      title,
      description,
      image,
      tags,
      githubUrl,
      demoUrl,
      visible,
    } = await request.json();

    const numberId = Number(id);
    if (!Number.isInteger(numberId) || numberId <= 0) {
      return NextResponse.json(
        { error: 'Valid Project ID is required' },
        { status: 400 }
      );
    }

    if (!title || !description) {
      return NextResponse.json(
        { error: 'Title and description are required' },
        { status: 400 }
      );
    }

    const updatedProject = await prisma.project.update({
      where: { id: numberId },
      data: {
        title,
        description,
        previewImage: image,
        tags,
        githubUrl,
        demoUrl,
        ...(typeof visible === 'boolean' && { isVisible: visible }),
      },
    });

    return NextResponse.json(
      { message: 'Project updated successfully', updatedProject },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update project error:', error);

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}