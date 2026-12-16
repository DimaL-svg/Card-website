import UpdateProject from "@/components/dashboard/UpdateProject";
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";

export default function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProjectData params={params} />
    </Suspense>
  );
}

async function ProjectData({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const projects = await prisma.project.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!projects) {
    return <div>Project not found</div>;
  }

  return <UpdateProject projects={projects} />;
}