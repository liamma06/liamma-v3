import Image from 'next/image';
import { ProjectCard } from '@/components/ProjectCard';
import { FadeIn } from '@/components/FadeIn';

export default function Home() {
  return (
    <div className="pt-3">
      <div className="max-w-2xl">
        <FadeIn>
          <div className="title-grid inline-grid group [&>*]:[grid-area:1/1] [&>*]:self-center [&>*]:transition-opacity [&>*]:duration-150">
            <h1 className="text-5xl font-[700] tracking-tight group-hover:opacity-0 text-foreground">
              Liam Ma
            </h1>
            <Image
              src="/wiggle-name2.gif"
              alt=""
              width={200}
              height={79}
              unoptimized
              className="wiggle-name opacity-0 group-hover:opacity-100 pointer-events-none"
            />
          </div>
          <p className="mt-3 text-base text-muted">Engineering @Western</p>
        </FadeIn>

        <FadeIn step={1} className="mt-5">
          <p className="font-semibold text-base text-muted">
            some things i&apos;ve worked on
          </p>
          <ul className="mt-1 flex flex-col gap-1 text-base text-muted">
            <li>
              &gt; prev at a edtech startup{" "}
              <Image src="/vita-logo.webp" alt="" width={16} height={16} className="rounded-sm inline align-middle" />
              <a href="https://www.vitalearning.ca/" className="wiggle-link">Vita</a>
            </li>
            <li>&gt; helped make a multimodel to predict video virality for{" "}
              <a href="https://github.com/Western-Artificial-Intelligence/video-virality-predictor" className="wiggle-link">Western AI</a>
            </li>
            <li>&gt; building {" "}<a href="https://github.com/liamma06/LLM" className="wiggle-link">LLM</a>  from first principles</li>
          </ul>
        </FadeIn>
      </div>

      <FadeIn step={2} className="mt-20">
        <p className="font-semibold text-base text-muted">Projects</p>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl">
          <ProjectCard
            media="/projects/signal.mp4"
            title="Signal"
            href="https://devpost.com/software/temp-project-0sp3zv"
            date="sept '26"
            description={<>A multi-agent financial research tool that answers questions over RBC&apos;s data via MCP, citing exact sources and tracing logic. <strong>Won at Hack The North 26</strong></>}
          />

          <ProjectCard
            media="/projects/openpod.jpg"
            title="OpenPod"
            href="https://devpost.com/software/pod-81c6ei"
            date="nov '26"
            description={<>Local AI wildlife monitor that tracks animals and forecasts their populations, built on a Pi 5 with QNX RTOS. <strong>Won at Hack Western 26</strong></>}
          />

          <ProjectCard
            media="/projects/makeitshorts.mp4"
            title="Make It Shorts"
            href="/writing/makeitshorts"
            date="june '26"
            description="Turns any topic into an explainer short with animated characters, voiceover, and captions."
          />

          <ProjectCard
            media="/projects/Clipfarm.jpg"
            title="Video Virality Predictor"
            href="/writing/clipfarm"
            date="april '26"
            description={<>Multimodal model that predicts the virality of a video. <strong>Presented at CUCAI 26 </strong></>}
          />

          <ProjectCard
            media="/projects/Spark-1-image.jpg"
            title="Care Bridge"
            href="https://github.com/liamma06/Spark"
            date="jan '26"
            description={<>A full-stack healthcare platform that transforms unstructured patient conversations into clinical timelines to streamline rural care coordination. <strong>Won at Spark Hacks 2026.</strong></>}
          />
        </div>
      </FadeIn>
    </div>
  );
}
