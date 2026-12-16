export default function DashboardSkeleton() {
    return (
        <main
            aria-busy="true"
            aria-label="Loading dashboard"
            className="mx-auto max-w-5xl animate-pulse space-y-8 p-6 md:p-10"
        >
            {/* Header */}
            <header className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center">
                <div className="space-y-2.5">
                    <div className="h-8 w-64 rounded-lg bg-zinc-800 sm:h-9 sm:w-80" />
                    <div className="h-4 w-56 rounded-md bg-zinc-800/70" />
                </div>

                <div className="h-10 w-44 rounded-lg bg-zinc-800" />
            </header>

            {/* Stats Grid */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[0, 1, 2].map((item) => (
                    <article
                        key={item}
                        className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6"
                    >
                        <div className="h-4 w-28 rounded bg-zinc-800" />
                        <div className="mt-3 h-9 w-16 rounded-md bg-zinc-800" />
                    </article>
                ))}
            </section>

            {/* Recent Projects */}
            <section className="space-y-4">
                <div className="h-6 w-36 rounded-md bg-zinc-800" />

                <div className="divide-y divide-zinc-800 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60">
                    {[0, 1, 2, 3, 4].map((item) => (
                        <article
                            key={item}
                            className="flex items-center justify-between gap-4 p-4 sm:px-6"
                        >
                            <div className="min-w-0 flex-1 space-y-2">
                                <div className="h-5 w-48 rounded bg-zinc-800" />
                                <div className="h-3.5 w-24 rounded bg-zinc-800/70" />
                            </div>

                            <div className="h-5 w-16 shrink-0 rounded-full bg-zinc-800" />
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}