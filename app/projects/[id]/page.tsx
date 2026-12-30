"use client";
import { use } from "react";
import { useRouter } from "next/navigation";
import { underlineHover } from "@/app/ui/css-effects";
import Image from "next/image";
import projects from "@/app/data/projects.json";

export default function ProjectDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const project = projects.find((p) => p.id === id);
  const router = useRouter();

  if (!project)
    return (
      <>
        <main className="flex min-w-0 flex-1 flex-col items-center justify-center gap-4">
          <p className="text-lg font-medium">{`Project '${id}' Was Not Found.`}</p>
          <button className="group cursor-pointer">
            <p onClick={() => router.back()} className={underlineHover}>
              Go Back
            </p>
          </button>
        </main>
      </>
    );

  return (
    <>
      <button
        type="button"
        onClick={() => router.push("/")}
        className="group text-foreground fixed top-0 left-0 z-30 cursor-pointer p-6 text-sm font-bold uppercase mix-blend-difference"
      >
        <span className={underlineHover}>Return</span>
      </button>
      <main className="flex max-w-3xl min-w-0 flex-1 flex-col px-8 py-16">
        <section className="flex flex-col gap-4">
          <div>
            <p className="text-sm">
              {project.startDate} - {project.endDate}
            </p>
            <h1 className="group w-fit cursor-pointer text-5xl font-bold">
              <a href={project.link} target="_blank" className={underlineHover}>
                {project.name}
              </a>
            </h1>
          </div>
          <div className="flex flex-wrap gap-4">
            <p className="bg-foreground text-background w-fit rounded-full px-4 py-2 text-sm font-medium">
              {project.teamSize > 1 ? `Team of ${project.teamSize}` : "Solo"}
            </p>
            <p className="bg-foreground text-background flex w-fit gap-2 rounded-full px-4 py-2 text-sm">
              <span className="font-medium">Role</span>
              <span>{project.role}</span>
            </p>
          </div>
          <Image
            src={`/projects/${id}/cover.png`}
            alt="Cover Image"
            width={768}
            height={432}
            loading="eager"
            className="h-auto w-full rounded-lg"
          />
          <p className="text-lg font-medium">{project.desc}</p>
        </section>
      </main>
    </>
  );
}
