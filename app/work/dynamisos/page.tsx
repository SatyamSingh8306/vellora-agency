import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import PageShell from "../../components/PageShell";
import EvilLink from "../../components/EvilLink";
import { pageMetadata } from "../../lib/seo";
import { WORK_PROJECTS, projectShots } from "../../lib/works";

export const metadata = pageMetadata("/work/dynamisos");

const project = WORK_PROJECTS.find((p) => p.slug === "dynamisos")!;
const shots = projectShots(project);

export default function DynamisosPage() {
  return (
    <PageShell path="/work/dynamisos">
      <article className="mx-auto max-w-6xl px-6 pb-24 pt-6 lg:px-10">
        <Link href="/work" className="text-sm font-medium text-neutral-600 underline underline-offset-4">Back to selected work</Link>

        <div className="mt-9 grid gap-10 rounded-[2rem] bg-neutral-950 p-7 text-white sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20 lg:p-12">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                Live client project
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                <BadgeCheck className="h-3.5 w-3.5 text-[#8fa2ff]" aria-hidden="true" />
                Product marketing site
              </span>
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-[#aab8ff] underline-offset-4 hover:underline">
                dynamisos.in
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 text-sm font-medium text-[#8fa2ff]">DynamisOS</p>
            <h1 className="font-instrument-serif mt-4 text-5xl leading-[1.04] sm:text-6xl">A marketing site that explains a new way to build software.</h1>
            <p className="mt-6 text-lg leading-relaxed text-white/70">We helped DynamisOS turn its Dynamic Software Interfaces thesis into a clear public story — primitives, Studio, and coding agents — ending in a simple early-access path.</p>
          </div>
          <div className="self-end">
            <dl className="space-y-5 text-sm">
              <div><dt className="text-white/50">Industry</dt><dd className="mt-1 font-medium">AI software infrastructure</dd></div>
              <div><dt className="text-white/50">Our involvement</dt><dd className="mt-1 font-medium">Website development support</dd></div>
              <div><dt className="text-white/50">Business</dt><dd className="mt-1 font-medium">Dynamic Software Interfaces — primitives, Studio, and agents</dd></div>
            </dl>
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-neutral-950">Visit DynamisOS&rsquo;s website <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
        </div>

        <figure className="mt-8 overflow-hidden rounded-[2rem] border border-neutral-200 bg-neutral-100 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
          <Image src={project.hero} alt="DynamisOS hero screenshot" width={1600} height={1000} className="h-auto w-full object-cover object-top" sizes="(max-width: 1150px) 100vw, 1150px" priority />
          <figcaption className="px-3 py-2 text-xs font-medium text-neutral-500">DynamisOS homepage — &ldquo;Software was built for everyone. Now it&rsquo;s built for you.&rdquo;</figcaption>
        </figure>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <aside className="h-fit rounded-[2rem] bg-[#dce4ff] p-6 sm:p-8">
            <h2 className="text-sm font-semibold text-[#3054ff]">The outcome</h2>
            <p className="font-instrument-serif mt-3 text-2xl leading-tight">A complex idea, understood in one scroll.</p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">The live site takes a visitor from the problem — one interface for every user — through the thesis and the stack, to early access, without needing a demo first.</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-neutral-700">
              <li><strong className="font-semibold text-neutral-950">Thesis made readable:</strong> the Dynamic Software Interfaces argument is presented as a structured editorial story.</li>
              <li><strong className="font-semibold text-neutral-950">Stack at a glance:</strong> primitives, Studio, and agents explained before the detailed &ldquo;how it works&rdquo; section.</li>
              <li><strong className="font-semibold text-neutral-950">Clear next step:</strong> Get early access and Login route visitors straight to the product at app.dynamisos.in.</li>
            </ul>
            <p className="mt-4 border-t border-[#3054ff]/15 pt-4 text-xs leading-relaxed text-neutral-600">Project details from the live site at dynamisos.in. No client testimonial has been published for this project.</p>
          </aside>

          <div className="space-y-10 leading-relaxed text-neutral-600">
            <section>
              <h2 className="font-instrument-serif mb-4 text-3xl text-neutral-950">The challenge</h2>
              <p>DynamisOS is not selling a feature — it is proposing that software companies ship shared primitives and let users, or their coding agents, compose interfaces around how each person actually works. Before AI, everyone used the same interface with only light customisation, and most &ldquo;personalisation&rdquo; changed imagery rather than layout or behaviour. Explaining that shift to a first-time visitor, in a way that feels credible rather than like a pitch deck, was the job of the site.</p>
            </section>
            <section>
              <h2 className="font-instrument-serif mb-4 text-3xl text-neutral-950">What visitors can do</h2>
              <p>On the live website, visitors can read the thesis, understand the stack, and follow how the product works step by step.</p>
              <ul className="mt-5 list-disc space-y-3 pl-5">
                <li>Read the <em>Dynamic Software Interfaces</em> thesis — why one-sized-fits-all interfaces fail different users.</li>
                <li>See the stack in three parts: <strong className="font-semibold text-neutral-900">Primitives</strong> your team ships, a <strong className="font-semibold text-neutral-900">Studio</strong> canvas for composing interfaces, and an <strong className="font-semibold text-neutral-900">Agent</strong> that builds on real data and permissions.</li>
                <li>Follow the four-step &ldquo;how it works&rdquo; story, from shipping primitives to interfaces bound to a single source of truth.</li>
                <li>Read the FAQ, contact the team, or get early access to the product.</li>
              </ul>
            </section>
            <section>
              <h2 className="font-instrument-serif mb-4 text-3xl text-neutral-950">Our contribution</h2>
              <p>Vellora helped build the DynamisOS marketing site: a bright, editorial layout with a floating pill navigation, strong product-thesis structure, and marketing polish ready for a high-growth audience. The page moves deliberately from problem, to thesis, to stack, to how it works — so the idea lands before the call to action asks for anything.</p>
            </section>
            <section>
              <h2 className="font-instrument-serif mb-4 text-3xl text-neutral-950">Why it matters</h2>
              <p>For a new category, the website carries the explanation before sales, demos, or docs ever get a chance. A visitor who understands primitives, Studio, and agents in five minutes is ready for a real conversation; a visitor who doesn&rsquo;t is gone. The DynamisOS site is built to earn that first five minutes.</p>
              <p className="mt-4">It sits alongside our other product work — including the <Link href="/work/ecotone" className="font-medium text-[#3054ff] underline underline-offset-4">Ecotone Tours &amp; Travels case study</Link>, a business website built to turn travel interest into client inquiries — and the same approach applies across both: structure the page around the visitor&rsquo;s journey, not the company&rsquo;s feature list. See our <Link href="/services/websites" className="font-medium text-[#3054ff] underline underline-offset-4">website design and development services</Link> for how an engagement is scoped.</p>
            </section>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {shots.slice(1).map((shot) => (
            <figure key={shot.src} className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
              <Image src={shot.src} alt={shot.alt} width={900} height={600} className="h-auto w-full object-cover object-top" sizes="(max-width: 640px) 100vw, 50vw" />
              {shot.label ? <figcaption className="px-3 py-2 text-xs font-medium text-neutral-500">{shot.label}</figcaption> : null}
            </figure>
          ))}
        </div>

        <div className="mt-16 rounded-[2rem] bg-[#dce4ff] p-7 sm:p-10"><h2 className="font-instrument-serif text-4xl">Have a product story to tell?</h2><p className="mt-3 text-neutral-600">Tell us what visitors need to understand — and what they should do next.</p><EvilLink href="/contact" className="mt-6">Start a project</EvilLink></div>
      </article>
    </PageShell>
  );
}
