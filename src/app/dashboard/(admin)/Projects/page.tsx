import ClientPage from '@/components/dashboard/ClientPage';
import { prisma } from '@/lib/prisma';
export default async function ProjectsPage() {

    const projects = await prisma.project.findMany();
    return (
       <ClientPage projects={projects} />
    )



}