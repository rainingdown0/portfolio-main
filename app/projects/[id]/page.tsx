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
          <h1 className="group w-fit cursor-pointer text-5xl font-bold">
            <span className={underlineHover}>{project.name}</span>
          </h1>
          <Image
            src={`/projects/${id}/cover.png`}
            alt="Cover Image"
            width={768}
            height={432}
            loading="eager"
            className="h-auto w-full rounded-lg"
          />
          <p className="text-lg font-medium">{project.intro}</p>
        </section>
      </main>
    </>
  );
}
