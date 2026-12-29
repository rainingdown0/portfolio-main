import DraggableImage from "@/app/ui/draggable-image";
import Contacts from "@/app/ui/contacts";
import Skills from "@/app/ui/skills";
import About from "@/app/ui/about";

export default function Home() {
  return (
    <main className="flex max-w-3xl min-w-0 flex-1 flex-col">
      <div className="flex min-h-screen flex-col gap-12 px-8 py-16">
        <section className="flex flex-col gap-4">
          <DraggableImage
            src="/didi-camel.png"
            alt="didi camel"
            title="A didi camel"
            width={64}
            height={64}
          />
          <h1 className="text-5xl font-bold uppercase">Dongeun Kim</h1>
          <Contacts />
        </section>
        <p className="text-xl font-medium">
          Web development student currently studying frontend, UI/UX design, and
          web animation.
        </p>
        <Skills />
      </div>
      <About />
      <div className="flex min-h-screen flex-col px-8 py-16">main project</div>
    </main>
  );
}
