import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AUTH_URL } from "../../lib/config";
import { playClickSound } from "./audio";

interface Option {
  label: string;
  state: string;
  points: string[];
}

interface Step {
  number: string;
  title: string;
  intro?: string;
  points?: string[];
  options?: Option[];
}

const STEPS: Step[] = [
  {
    number: "1",
    title: "Set up your Brand Profile",
    points: [
      "Update your Brand Profile once.",
      "Connect your social handles once.",
      "Click \"Save Profile\".",
    ],
  },
  {
    number: "2",
    title: "Content Generation",
    intro: "You have two ways to get your weekly content: automatic or manual.",
    options: [
      {
        label: "Automatic",
        state: "Auto-Generate is ON",
        points: [
          "LOVIZA writes your weekly content ahead of the week.",
          "It stores everything in your weekly Calendar.",
        ],
      },
      {
        label: "Manual",
        state: "Auto-Generate is OFF",
        points: ["You generate your weekly content yourself by clicking the \"Generate Content\" tab."],
      },
    ],
  },
  {
    number: "3",
    title: "Posting",
    intro: "Posting also has two ways: manual review or automatic.",
    options: [
      {
        label: "Manual review",
        state: "Autopost is OFF",
        points: [
          "LOVIZA does not post anything until you review it.",
          "Once you review a content card, it moves to the \"Reviewed - Ready to Post\" tab.",
          "Select the cards you want and click \"POST NOW\".",
          "Every selected card is posted to your connected social handles.",
        ],
      },
      {
        label: "Automatic",
        state: "Autopost is ON",
        points: [
          "You do not review the content first.",
          "LOVIZA takes everything from the \"Generated\" tab.",
          "It posts all of it to your connected social handles.",
        ],
      },
    ],
  },
];

export const HowItWorks: React.FC = () => (
  <section className="py-12 md:py-16 bg-black text-zinc-100">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white [text-wrap:balance]">How it works</h1>
        <p className="mt-4 text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Set up once, then choose how much you want to do yourself: generate and post by hand, or let LOVIZA do it for you.
        </p>
      </div>

      <ol className="space-y-6">
        {STEPS.map((step) => (
          <li key={step.number} className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-black text-black">
                {step.number}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">{step.title}</h2>
            </div>

            {step.intro && <p className="mt-4 text-sm sm:text-base text-zinc-400">{step.intro}</p>}

            {step.points && (
              <ul className="mt-5 space-y-3 text-sm sm:text-base text-zinc-300">
                {step.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            )}

            {step.options && (
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {step.options.map((o) => (
                  <div key={o.label} className="rounded-2xl border border-zinc-800 bg-black p-5">
                    <div className="text-base font-bold text-white">{o.label}</div>
                    <div className="mt-1 inline-block rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-primary">
                      {o.state}
                    </div>
                    <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                      {o.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-10 text-center">
        <a
          href={AUTH_URL}
          onClick={playClickSound}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-xs font-black uppercase tracking-wider text-black shadow-lg shadow-primary/25 transition-all duration-200 hover:bg-primary-light active:scale-95 cursor-pointer"
        >
          <span>Get started</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  </section>
);
