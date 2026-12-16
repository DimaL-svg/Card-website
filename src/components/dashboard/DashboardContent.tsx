import { verifySession } from '@/lib/session';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function DashboardContent() {
    const session = await verifySession();

    if (!session) {
        redirect('/login');
    }

    const [totalProjects, visibleProjects, hiddenProjects, recentProjects] =
        await Promise.all([
            prisma.project.count(),
            prisma.project.count({
                where: { isVisible: true }
            }),
            prisma.project.count({
                where: { isVisible: false }
            }),
            prisma.project.findMany({
                orderBy: { createdAt: 'desc' },
                take: 5,
                select: {
                    id: true,
                    title: true,
                    createdAt: true,
                    isVisible: true
                }
            })
        ]);

    return (
        <main className="mx-auto max-w-5xl space-y-8 p-6 md:p-10">
            <header className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
                        Welcome back, {session.userName}!
                    </h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Here&apos;s what&apos;s happening with your portfolio.
                    </p>
                </div>

                <Link
                    href="/dashboard/Projects/create"
                    className="inline-flex items-center justify-center rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-white active:scale-[0.99]"
                >
                    + Create New Project
                </Link>
            </header>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <article className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
                    <h3 className="text-sm font-medium text-zinc-400">
                        Total Projects
                    </h3>
                    <p className="mt-2 text-3xl font-semibold text-zinc-100">
                        {totalProjects}
                    </p>
                </article>

                <article className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
                    <h3 className="text-sm font-medium text-zinc-400">
                        Visible Projects
                    </h3>
                    <p className="mt-2 text-3xl font-semibold text-emerald-400">
                        {visibleProjects}
                    </p>
                </article>

                <article className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
                    <h3 className="text-sm font-medium text-zinc-400">
                        Hidden Projects
                    </h3>
                    <p className="mt-2 text-3xl font-semibold text-zinc-300">
                        {hiddenProjects}
                    </p>
                </article>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold text-zinc-100">
                    Recent Projects
                </h2>

                {recentProjects.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-10 text-center">
                        <p className="text-sm text-zinc-400">
                            You haven&apos;t created any projects yet.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-zinc-800 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60">
                        {recentProjects.map((project) => (
                            <article
                                key={project.id}
                                className="flex items-center justify-between gap-4 p-4 transition hover:bg-zinc-800/50 sm:px-6"
                            >
                                <div className="min-w-0">
                                    <h3 className="truncate font-medium text-zinc-100">
                                        {project.title}
                                    </h3>
                                    <p className="mt-0.5 text-xs text-zinc-400">
                                        {project.createdAt.toLocaleDateString()}
                                    </p>
                                </div>

                                <span
                                    className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
                                        project.isVisible
                                            ? 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20'
                                            : 'bg-zinc-800 text-zinc-400 ring-zinc-700'
                                    }`}
                                >
                                    {project.isVisible ? 'Visible' : 'Hidden'}
                                </span>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}