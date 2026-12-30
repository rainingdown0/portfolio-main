export default function About() {
  return (
    <div className="flex flex-col gap-12 px-8 py-8">
      <section className="flex flex-col gap-4">
        <h2 className="text-sm leading-none font-bold uppercase">About</h2>
        <p>
          I make interactive web experiences with responsive layouts and subtle
          animations. I&apos;ve built and deployed full-stack applications with
          Next.js, Prisma, and Vercel. I also create designs for my projects in
          Figma.
        </p>
      </section>

      {/* <section className="flex flex-col gap-4">
        <h2 className="text-sm leading-none font-bold uppercase">Education</h2>
        <h3 className="text-lg font-medium">
          Gyeongbuk Software Meister High School
        </h3>
        <div>
          <p className="text-xs">Mar 2025 - Dec 2025</p>
          <p className="font-medium">Software Development Course</p>
          <p className="font-light">
            C · HTML · CSS · JavaScript · Java · Python
          </p>
        </div>
        <div>
          <p className="text-xs">Mar 2026 - Dec 2026</p>
          <p className="font-medium">Web Development Course</p>
          <p className="font-light">
            Frontend (React, JavaScript) and Backend (Spring Boot, Java)
          </p>
        </div>
        <div>
          <p className="text-xs">Jan 2028</p>
          <p>Expected graduation</p>
        </div>
      </section> */}

      <section className="flex flex-col gap-4">
        <h2 className="text-sm leading-none font-bold uppercase">Awards</h2>
        <div>
          <p className="text-xs">Jul 2026</p>
          <p className="font-medium">Association President&apos;s Award</p>
          <p className="font-light">
            Gyeongbuk SWgo Hackathon, Gyeongbuk ICT Convergence Industry
            Promotion Association
          </p>
        </div>
        <div>
          <p className="text-xs">Dec 2025</p>
          <p className="font-medium">Bronze Award (동상)</p>
          <p className="font-light">
            Meister SW Mentoring Project (defAPI), Gyeongbuk Meister High School
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm leading-none font-bold uppercase">Languages</h2>
        <p>Korean (Native) · English (C1)</p>
      </section>
    </div>
  );
}
