
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Mail, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact the team · Mind Reliever" },
      { name: "description", content: "Contact the Mind Reliever team with wellbeing app questions, support enquiries and feedback." },
      { property: "og:title", content: "Contact the team · Mind Reliever" },
      { property: "og:description", content: "Get in touch with the Mind Reliever support team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="min-h-screen bg-[#fbfcfb] text-slate-900">
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-700 text-white">
              <MessageCircle size={20} />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">
              Mind Reliever
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-teal-700"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </div>
      </header>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-800">
            <Mail size={15} />
            We'd be glad to hear from you
          </div>

          <h1 className="font-display text-4xl font-medium leading-tight tracking-tight text-slate-900 sm:text-6xl">
            Get in touch.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Whether you have a question about Mind Reliever, need help with
            something, or simply want to share some feedback, you can contact
            our team by email.
          </p>

          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Mail size={22} />
            </div>

            <h2 className="mt-6 font-display text-2xl font-medium text-slate-900">
              Email our team
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Send your message to the address below. You can copy it into
              your preferred email app.
            </p>

            <p className="mt-5 select-all break-all text-lg font-semibold text-teal-800">
              support@mindreliever.com
            </p>

            <p className="mt-3 text-xs leading-6 text-slate-500">
              Please allow a little time for us to respond.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              Looking for information about Mind Reliever?
            </p>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 transition hover:text-teal-600"
            >
              Return to the website
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-6 py-7">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mind Reliever.</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy" className="transition hover:text-teal-700">
              Privacy
            </Link>
            <Link to="/terms" className="transition hover:text-teal-700">
              Terms
            </Link>
            <Link to="/disclaimer" className="transition hover:text-teal-700">
              Disclaimer
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
