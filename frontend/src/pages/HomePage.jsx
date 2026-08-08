import { Link } from "react-router-dom";

const metrics = [
  { label: "Active events", value: "24" },
  { label: "Registered teams", value: "1.8k" },
  { label: "Reviews submitted", value: "9.4k" }
];

const featureCards = [
  {
    title: "Event operations",
    text: "Create hackathons, manage registration windows, assign judges, and publish results from one control layer."
  },
  {
    title: "Team coordination",
    text: "Participants can form teams, join with invite codes, manage members, and stay aligned through the submission cycle."
  },
  {
    title: "Structured reviews",
    text: "Judges can score submissions with defined criteria, leave feedback, and contribute directly to leaderboard ranking."
  }
];

const secondarySections = [
  {
    title: "Registration flow",
    text: "Handle approvals, rejections, and registration status updates without breaking the event workflow."
  },
  {
    title: "Submission workspace",
    text: "Collect repository links, demo URLs, screenshots, presentation files, and core project details in a consistent format."
  },
  {
    title: "Role-based dashboards",
    text: "Admins, organizers, judges, and participants each get focused tools for the work they need to do."
  },
  {
    title: "Search and filters",
    text: "Make it easier to browse events by mode, theme, registration status, and current event stage."
  }
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-6">
      <section className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01)),linear-gradient(180deg,#181922_0%,#0f1118_100%)] shadow-[0_40px_120px_rgba(0,0,0,0.4)]">
        <div className="grid min-h-[720px] gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative overflow-hidden px-8 py-10 sm:px-12 lg:px-14 lg:py-14">
            <div className="absolute -left-12 top-24 h-48 w-48 rounded-full bg-white/8 blur-3xl" />
            <div className="absolute left-1/3 top-16 h-60 w-60 rounded-full bg-slate-200/8 blur-3xl" />
            <div className="absolute bottom-20 left-16 h-56 w-56 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute bottom-[-3rem] left-[-1rem] h-40 w-40 rounded-full border border-white/10 bg-gradient-to-br from-slate-300 to-slate-700 shadow-[0_30px_80px_rgba(0,0,0,0.45)]" />
            <div className="absolute left-32 top-44 h-32 w-32 rounded-full border border-white/10 bg-gradient-to-br from-slate-200 to-slate-700 shadow-[0_22px_60px_rgba(0,0,0,0.45)]" />
            <div className="absolute left-72 top-60 h-44 w-44 rounded-full border border-white/10 bg-gradient-to-br from-slate-300 to-slate-800 shadow-[0_28px_80px_rgba(0,0,0,0.48)]" />
            <div className="absolute bottom-24 left-80 h-28 w-28 rounded-full border border-white/10 bg-gradient-to-br from-slate-200 to-slate-700 shadow-[0_20px_50px_rgba(0,0,0,0.4)]" />
          </div>

          <div className="flex flex-col justify-center px-8 py-12 sm:px-12 lg:pr-14">
            <div className="inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-slate-300">
              End-to-end event platform
            </div>
            <h1 className="mt-8 max-w-xl text-5xl font-black leading-[0.94] tracking-tight text-white sm:text-6xl">
              Manage every stage of your hackathon from one workspace.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Bring registration, team creation, project submissions, judging, and leaderboard publishing into one polished operating flow.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/signup" className="button-primary min-w-[180px]">
                Get started
              </Link>
              <Link to="/hackathons" className="button-secondary min-w-[180px]">
                Explore events
              </Link>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {metrics.map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-3xl font-black text-white">{item.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-3">
        {featureCards.map((card) => (
          <article key={card.title} className="panel p-7">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{card.title}</p>
            <h2 className="mt-4 text-2xl font-bold text-white">{card.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">{card.text}</p>
          </article>
        ))}
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="panel p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Platform overview</p>
          <h2 className="mt-4 text-3xl font-bold text-white">Built for high-clarity event management.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300">
            Keep registrations organized, manage team structures, centralize project submissions, review entries with score-based criteria, and publish results through a single product flow.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {secondarySections.map((section) => (
              <div key={section.title} className="rounded-3xl border border-white/10 bg-black/20 p-5">
                <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{section.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel flex flex-col justify-between p-8">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Core capabilities</p>
            <h2 className="mt-4 text-3xl font-bold text-white">Everything important stays connected.</h2>
          </div>

          <div className="mt-8 space-y-4">
            {[
              "Secure authentication with role-based access",
              "Organizer controls for events, judges, and results",
              "Participant tools for team management and submissions",
              "Judge workflows with scoring and feedback",
              "Search, filters, dashboards, and leaderboard support"
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-slate-200">
                {item}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[2rem] border border-orange-400/20 bg-orange-500/10 p-6">
            <p className="text-sm text-orange-100">Start faster</p>
            <p className="mt-3 text-lg font-semibold text-white">
              Create an account, browse live hackathons, and move from registration to submission without leaving the platform.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
