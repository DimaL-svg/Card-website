'use client'

import { useState } from 'react'
import { Project } from '@/generated/prisma/client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Props {
    projects: Project[]
}

export default function ProjectsPage({ projects }: Props) {
    const [search, setSearch] = useState('')
    const router = useRouter()

    const createPage = () => {
        router.push('/dashboard/Projects/create')
    }

    async function deleteProject(id: number) {
        if (!window.confirm('Are you sure?')) {
            return
        }

        const response = await fetch(`/api/deleteProject/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        })

        if (response.ok) {
            router.refresh()
        } else {
            alert('Error deleting project')
        }
    }

    const filteredProjects = search.trim()
        ? projects.filter((project) =>
              project.title.toLowerCase().includes(search.trim().toLowerCase())
          )
        : projects

    return (
        <main className="mx-auto max-w-7xl space-y-6 p-6 md:p-10">
            <header className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
                        Projects
                    </h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Manage your portfolio projects, visibility, and links.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={createPage}
                    className="inline-flex items-center justify-center self-start rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-white active:scale-[0.99] sm:self-auto"
                >
                    + Create Project
                </button>
            </header>

            <div className="flex items-center justify-between gap-4">
                <div className="relative w-full sm:max-w-xs">
                    <label htmlFor="search" className="sr-only">
                        Search
                    </label>
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
                        <svg
                            className="h-4 w-4 text-zinc-500"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeWidth="2"
                                d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                            />
                        </svg>
                    </div>
                    <input
                        type="search"
                        id="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="block w-full rounded-lg border border-zinc-800 bg-zinc-900/60 py-2.5 ps-10 pe-3.5 text-sm text-zinc-100 placeholder-zinc-500 transition focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                        placeholder="Search by title..."
                    />
                </div>

                <span className="hidden text-xs text-zinc-500 sm:inline">
                    Showing {filteredProjects.length} of {projects.length}
                </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/60">
                <table className="w-full border-collapse text-left">
                    <thead className="border-b border-zinc-800 bg-zinc-950/60">
                        <tr>
                            <th
                                scope="col"
                                className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-400"
                            >
                                ID
                            </th>
                            <th
                                scope="col"
                                className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-400"
                            >
                                Title
                            </th>
                            <th
                                scope="col"
                                className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-400"
                            >
                                Description
                            </th>
                            <th
                                scope="col"
                                className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-400"
                            >
                                Tags
                            </th>
                            <th
                                scope="col"
                                className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-400"
                            >
                                Status
                            </th>
                            <th
                                scope="col"
                                className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-400"
                            >
                                Links
                            </th>
                            <th
                                scope="col"
                                className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-400"
                            >
                                Created
                            </th>
                            <th
                                scope="col"
                                className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-zinc-400"
                            >
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-zinc-800">
                        {filteredProjects.length > 0 ? (
                            filteredProjects.map((project) => {
                                const tagList = Array.isArray(project.tags)
                                    ? project.tags
                                    : typeof project.tags === 'string'
                                      ? project.tags
                                            .split(',')
                                            .map((t) => t.trim())
                                            .filter(Boolean)
                                      : []

                                return (
                                    <tr
                                        key={project.id}
                                        className="transition-colors hover:bg-zinc-800/40"
                                    >
                                        <td className="whitespace-nowrap px-6 py-4 text-sm text-zinc-500">
                                            #{project.id}
                                        </td>

                                        <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-zinc-100">
                                            {project.title}
                                        </td>

                                        <td
                                            className="max-w-xs truncate px-6 py-4 text-sm text-zinc-400"
                                            title={project.description || ''}
                                        >
                                            {project.description || '—'}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1.5">
                                                {tagList.length > 0 ? (
                                                    tagList.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="inline-flex items-center rounded-md bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-300 ring-1 ring-inset ring-zinc-700"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span className="text-sm text-zinc-500">
                                                        —
                                                    </span>
                                                )}
                                            </div>
                                        </td>

                                        <td className="whitespace-nowrap px-6 py-4">
                                            <span
                                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
                                                    project.isVisible
                                                        ? 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20'
                                                        : 'bg-zinc-800 text-zinc-400 ring-zinc-700'
                                                }`}
                                            >
                                                {project.isVisible
                                                    ? 'Visible'
                                                    : 'Hidden'}
                                            </span>
                                        </td>

                                        <td className="whitespace-nowrap px-6 py-4 text-sm">
                                            <div className="flex items-center gap-3">
                                                {project.githubUrl && (
                                                    <a
                                                        href={project.githubUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-zinc-300 underline decoration-zinc-600 underline-offset-4 transition hover:text-white hover:decoration-zinc-300"
                                                    >
                                                        GitHub
                                                    </a>
                                                )}
                                                {project.demoUrl && (
                                                    <a
                                                        href={project.demoUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-zinc-300 underline decoration-zinc-600 underline-offset-4 transition hover:text-white hover:decoration-zinc-300"
                                                    >
                                                        Demo
                                                    </a>
                                                )}
                                                {!project.githubUrl &&
                                                    !project.demoUrl && (
                                                        <span className="text-zinc-500">
                                                            —
                                                        </span>
                                                    )}
                                            </div>
                                        </td>

                                        <td className="whitespace-nowrap px-6 py-4 text-sm text-zinc-400">
                                            {new Date(
                                                project.createdAt
                                            ).toLocaleDateString()}
                                        </td>

                                        <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                                            <div className="inline-flex items-center gap-2">
                                                <Link
                                                    href={`/dashboard/Projects/${project.id}`}
                                                    className="rounded-md border border-zinc-700 bg-zinc-800/80 px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:bg-zinc-700 hover:text-white"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    type="button"
                                                    className="rounded-md border border-red-500/20 bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-400 transition hover:bg-red-500/20 hover:text-red-300"
                                                    onClick={() =>
                                                        deleteProject(
                                                            project.id
                                                        )
                                                    }
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })
                        ) : (
                            <tr>
                                <td
                                    colSpan={8}
                                    className="px-6 py-12 text-center text-sm text-zinc-400"
                                >
                                    No projects found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </main>
    )
}