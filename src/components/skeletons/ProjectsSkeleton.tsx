export default function ProjectsSkeleton() {
    return (
        <main
            aria-busy="true"
            aria-label="Loading projects"
            className="mx-auto max-w-7xl animate-pulse space-y-6 p-6 md:p-10"
        >
            {/* Header */}
            <header className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center">
                <div className="space-y-2.5">
                    <div className="h-8 w-36 rounded-lg bg-zinc-800 sm:h-9 sm:w-44" />
                    <div className="h-4 w-72 rounded-md bg-zinc-800/70" />
                </div>

                <div className="h-10 w-36 self-start rounded-lg bg-zinc-800 sm:self-auto" />
            </header>

            {/* Search & Counter */}
            <div className="flex items-center justify-between gap-4">
                <div className="h-10 w-full rounded-lg border border-zinc-800 bg-zinc-900/60 sm:max-w-xs" />
                <div className="hidden h-4 w-28 rounded bg-zinc-800/70 sm:block" />
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60">
                <div className="border-b border-zinc-800 bg-zinc-950/60 px-6 py-4">
                    <div className="grid grid-cols-8 gap-4">
                        <div className="h-3 w-8 rounded bg-zinc-800" />
                        <div className="h-3 w-16 rounded bg-zinc-800" />
                        <div className="h-3 w-24 rounded bg-zinc-800" />
                        <div className="h-3 w-14 rounded bg-zinc-800" />
                        <div className="h-3 w-14 rounded bg-zinc-800" />
                        <div className="h-3 w-14 rounded bg-zinc-800" />
                        <div className="h-3 w-16 rounded bg-zinc-800" />
                        <div className="ms-auto h-3 w-16 rounded bg-zinc-800" />
                    </div>
                </div>

                <div className="divide-y divide-zinc-800">
                    {[0, 1, 2, 3, 4].map((row) => (
                        <div
                            key={row}
                            className="flex items-center justify-between gap-6 px-6 py-4"
                        >
                            {/* ID */}
                            <div className="h-4 w-8 shrink-0 rounded bg-zinc-800/70" />

                            {/* Title */}
                            <div className="h-4 w-32 shrink-0 rounded bg-zinc-800" />

                            {/* Description */}
                            <div className="hidden h-4 w-48 rounded bg-zinc-800/70 lg:block" />

                            {/* Tags */}
                            <div className="hidden items-center gap-1.5 md:flex">
                                <div className="h-5 w-14 rounded-md bg-zinc-800" />
                                <div className="h-5 w-16 rounded-md bg-zinc-800" />
                            </div>

                            {/* Status */}
                            <div className="h-5 w-16 shrink-0 rounded-full bg-zinc-800" />

                            {/* Links */}
                            <div className="hidden items-center gap-3 sm:flex">
                                <div className="h-4 w-12 rounded bg-zinc-800/70" />
                                <div className="h-4 w-10 rounded bg-zinc-800/70" />
                            </div>

                            {/* Created */}
                            <div className="hidden h-4 w-20 shrink-0 rounded bg-zinc-800/70 xl:block" />

                            {/* Actions */}
                            <div className="ms-auto flex shrink-0 items-center gap-2">
                                <div className="h-6 w-12 rounded-md bg-zinc-800" />
                                <div className="h-6 w-16 rounded-md bg-zinc-800" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}