'use client'

import Image from 'next/image'
import UploadButton from '@/components/ui/UploadButton'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Project } from '@/generated/prisma/client'

interface Prop {
    projects: Project
}

export default function UpdateProject({ projects }: Prop) {
    const router = useRouter()

    const [form, setForm] = useState({
    title: `${projects.title}`,
    description: `${projects.description}`,
    tags: `${projects.tags}`,
    githubUrl: `${projects.githubUrl}`,
    demoUrl: `${projects.demoUrl}`,
    image: `${projects.previewImage}`,
    visible: projects.isVisible 
    })

    const inputClass =
        'block w-full rounded-lg border border-zinc-800 bg-zinc-950/70 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 transition focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500'

    const labelClass = 'mb-1.5 block text-sm font-medium text-zinc-300'

    async function updateProject(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const response = await fetch(`/api/updateProject/${projects.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ...form,
                tags: form.tags
                    .split(',')
                    .map((tag) => tag.trim())
                    .filter(Boolean)
            })
        })

        if (response.ok) {
            router.push('/dashboard/Projects')
        } else {
            alert('Error updating project')
        }
    }

    return (
        <main className="mx-auto w-full max-w-3xl space-y-8 p-6 md:p-10">
            <header className="border-b border-zinc-800 pb-6">
                <h1 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
                    Update project
                </h1>
                <p className="mt-1 text-sm text-zinc-400">
                    Edit project details, links, preview image, and visibility.
                </p>
            </header>

            <form onSubmit={updateProject} className="space-y-6">
                <section className="space-y-5 rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
                    <h2 className="text-lg font-semibold text-zinc-100">
                        Basic information
                    </h2>

                    <div>
                        <label htmlFor="title" className={labelClass}>
                            Project title
                        </label>
                        <input
                            type="text"
                            name="title"
                            id="title"
                            className={inputClass}
                            placeholder="Enter project title"
                            value={form.title}
                            onChange={(e) =>
                                setForm({ ...form, title: e.target.value })
                            }
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="description" className={labelClass}>
                            Description
                        </label>
                        <textarea
                            name="description"
                            id="description"
                            rows={3}
                            className={inputClass}
                            placeholder="Enter project description"
                            value={form.description}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    description: e.target.value
                                })
                            }
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="tags" className={labelClass}>
                            Technologies
                        </label>
                        <input
                            type="text"
                            name="tags"
                            id="tags"
                            className={inputClass}
                            placeholder="React, Next.js, Laravel"
                            value={form.tags}
                            onChange={(e) =>
                                setForm({ ...form, tags: e.target.value })
                            }
                            required
                        />
                        <p className="mt-1.5 text-xs text-zinc-500">
                            Separate technologies with commas.
                        </p>
                    </div>
                </section>

                <section className="space-y-5 rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
                    <h2 className="text-lg font-semibold text-zinc-100">
                        Project links
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label htmlFor="githubUrl" className={labelClass}>
                                GitHub URL
                            </label>
                            <input
                                type="url"
                                name="githubUrl"
                                id="githubUrl"
                                className={inputClass}
                                placeholder="https://github.com/username/repo"
                                value={form.githubUrl}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        githubUrl: e.target.value
                                    })
                                }
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="demoUrl" className={labelClass}>
                                Live demo URL
                            </label>
                            <input
                                type="url"
                                name="demoUrl"
                                id="demoUrl"
                                className={inputClass}
                                placeholder="https://your-project.com"
                                value={form.demoUrl}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        demoUrl: e.target.value
                                    })
                                }
                            />
                        </div>
                    </div>
                </section>

                <section className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
                    <h2 className="text-lg font-semibold text-zinc-100">
                        Project image
                    </h2>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        {form.image ? (
                            <div className="relative h-28 w-44 shrink-0 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
                                <Image
                                    src={form.image}
                                    alt="Project preview"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ) : (
                            <div className="flex h-28 w-44 shrink-0 items-center justify-center rounded-lg border border-dashed border-zinc-700 bg-zinc-950/50 text-xs text-zinc-500">
                                No image uploaded
                            </div>
                        )}

                        <div className="space-y-2">
                            <UploadButton
                                signatureEndpoint="/api/sign-cloudinary-params"
                                onSuccess={(result) => {
                                    if (
                                        !result.info ||
                                        typeof result.info === 'string'
                                    )
                                        return

                                    setForm((prev) => ({
                                        ...prev,
                                        image: result.info.secure_url
                                    }))
                                }}
                            />
                            <p className="text-xs text-zinc-500">
                                Recommended aspect ratio 16:9.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
                    <div>
                        <h3 className="text-sm font-medium text-zinc-100">
                            Project visibility
                        </h3>
                        <p className="mt-0.5 text-xs text-zinc-400">
                            {form.visible
                                ? 'Project is visible in your public portfolio.'
                                : 'Project is hidden from visitors.'}
                        </p>
                    </div>

                    <label className="inline-flex cursor-pointer items-center">
                        <input
                            type="checkbox"
                            className="peer sr-only"
                            checked={form.visible}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    visible: e.target.checked
                                })
                            }
                        />
                        <div className="relative h-6 w-11 rounded-full bg-zinc-700 transition peer-checked:bg-emerald-500 after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full" />
                    </label>
                </section>

                <div className="flex items-center justify-end gap-3 border-t border-zinc-800 pt-6">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-zinc-100"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-white active:scale-[0.99]"
                    >
                        Update project
                    </button>
                </div>
            </form>
        </main>
    )
}