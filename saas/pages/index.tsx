"use client";

import Link from "next/link";
import { SignInButton, Show, UserButton, PricingTable } from "@clerk/nextjs";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* NAVIGATION */}
      <nav className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
              M
            </div>

            <div>
              <div className="font-semibold leading-none">MediNotes Pro</div>

              <div className="text-[11px] text-slate-500 mt-1">
                Clinical documentation
              </div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#workflow"
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              How it works
            </a>

            <a
              href="#features"
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Features
            </a>

            <a
              href="#pricing"
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Pricing
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="text-sm font-medium text-slate-700 hover:text-slate-900 px-3 py-2">
                  Sign in
                </button>
              </SignInButton>

              <SignInButton mode="modal">
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg">
                  Get started
                </button>
              </SignInButton>
            </Show>

            <Show when="signed-in">
              <Link
                href="/product"
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg"
              >
                Open app
              </Link>

              <UserButton />
            </Show>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-medium mb-6">
                Clinical documentation assistant
              </div>

              <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.08] text-slate-950">
                Turn consultation notes into
                <span className="block text-blue-600">
                  clear documentation.
                </span>
              </h1>

              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
                MediNotes Pro helps doctors turn their consultation notes into a
                structured visit summary, follow-up considerations, and a
                patient-friendly email draft.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Show when="signed-out">
                  <SignInButton mode="modal">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium">
                      Get started
                    </button>
                  </SignInButton>
                </Show>

                <Show when="signed-in">
                  <Link
                    href="/product"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium text-center"
                  >
                    Start a consultation
                  </Link>
                </Show>

                <a
                  href="#workflow"
                  className="bg-white border border-slate-300 hover:bg-slate-50 px-6 py-3 rounded-lg font-medium text-center"
                >
                  See how it works
                </a>
              </div>

              <p className="mt-5 text-xs text-slate-500 max-w-lg">
                AI-generated content is intended as a drafting aid and should be
                reviewed by a qualified healthcare professional before use.
              </p>
            </div>

            {/* PRODUCT PREVIEW */}
            <div className="relative">
              <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
                {/* Window header */}
                <div className="border-b border-slate-200 px-5 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-slate-400">
                      Consultation
                    </p>

                    <p className="font-semibold text-slate-900 mt-1">
                      Sarah Johnson
                    </p>
                  </div>

                  <span className="text-xs text-slate-500">Nov 29, 2026</span>
                </div>

                {/* Patient info */}
                <div className="px-5 py-4 border-b border-slate-100">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-400">Patient</p>

                      <p className="text-sm font-medium mt-1">Sarah Johnson</p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Visit date</p>

                      <p className="text-sm font-medium mt-1">29 Nov 2026</p>
                    </div>
                  </div>
                </div>

                {/* Generated content */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold">
                      Generated documentation
                    </h3>

                    <span className="text-xs text-blue-600 font-medium">
                      Draft
                    </span>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-semibold text-slate-700 mb-2">
                        Summary of visit
                      </p>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        Patient reports intermittent headaches over the past
                        three days. No reported fever or visual changes.
                        Relevant symptoms and history documented during
                        consultation.
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-700 mb-2">
                        Next steps
                      </p>

                      <div className="space-y-2 text-sm text-slate-600">
                        <p>• Continue monitoring symptoms.</p>
                        <p>• Follow up if symptoms persist or worsen.</p>
                        <p>• Review response at the next visit.</p>
                      </div>
                    </div>

                    <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                      <p className="text-xs font-semibold text-slate-700 mb-2">
                        Patient email draft
                      </p>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        Hello Sarah, thank you for attending your consultation
                        today. Please continue to monitor your symptoms and
                        follow the recommendations discussed during your
                        visit...
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-blue-600 mb-3">
              SIMPLE WORKFLOW
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              From consultation notes to a usable draft.
            </h2>

            <p className="mt-4 text-slate-600 leading-relaxed">
              Keep the workflow simple. Enter the information from the visit,
              generate the documentation, then review it before using it.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-slate-200 rounded-xl p-7">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-semibold mb-6">
                1
              </div>

              <h3 className="text-lg font-semibold">Enter the consultation</h3>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Enter the patient's name, visit date, and the notes from the
                consultation.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-7">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-semibold mb-6">
                2
              </div>

              <h3 className="text-lg font-semibold">Generate documentation</h3>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                MediNotes organizes the provided information into a structured
                consultation summary and follow-up section.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-7">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-semibold mb-6">
                3
              </div>

              <h3 className="text-lg font-semibold">Review and use</h3>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Review the generated content and use the patient-friendly draft
                when appropriate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="py-20 md:py-24 bg-slate-50 border-y border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-sm font-semibold text-blue-600 mb-3">
              BUILT FOR THE WORKFLOW
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Focused tools for consultation documentation.
            </h2>

            <p className="mt-4 text-slate-600">
              MediNotes Pro keeps the product focused on the parts of
              documentation that happen after a consultation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-semibold">Structured summaries</h3>

              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Turn free-form consultation notes into a clearer summary that is
                easier to review.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-semibold">Follow-up considerations</h3>

              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Generate a separate section for follow-up items based on the
                information provided.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-semibold">Patient communication</h3>

              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Create a patient-friendly email draft that can be reviewed
                before sending.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-semibold">Secure sign-in</h3>

              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                User authentication and account access are handled through
                Clerk.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-semibold">Subscription access</h3>

              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Access to the consultation workflow is controlled by your active
                subscription.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-semibold">Doctor review</h3>

              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Generated content is presented as a draft for professional
                review rather than a final medical record.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-sm font-semibold text-blue-600 mb-3">
                KEEP THE DOCTOR IN CONTROL
              </p>

              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                AI creates the draft.
                <span className="block text-slate-500">
                  The doctor makes the final decision.
                </span>
              </h2>

              <p className="mt-5 text-slate-600 leading-relaxed">
                MediNotes Pro is designed to assist with documentation, not
                replace professional judgment. The generated content should be
                reviewed and edited before it is used.
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold">
                    ✓
                  </div>

                  <p className="text-sm text-slate-600">
                    Review the generated consultation summary.
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold">
                    ✓
                  </div>

                  <p className="text-sm text-slate-600">
                    Check follow-up considerations before use.
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold">
                    ✓
                  </div>

                  <p className="text-sm text-slate-600">
                    Edit patient communication as needed.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 md:p-8 shadow-xl">
              <div className="bg-white rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200">
                  <p className="text-xs text-slate-400">
                    GENERATED DOCUMENTATION
                  </p>

                  <p className="font-semibold mt-1">Consultation Summary</p>
                </div>

                <div className="p-5">
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-slate-500 uppercase">
                      Summary
                    </p>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Patient presented for evaluation of intermittent symptoms.
                      Relevant history and symptoms were documented during the
                      consultation.
                    </p>
                  </div>

                  <div className="mb-6">
                    <p className="text-xs font-semibold text-slate-500 uppercase">
                      Next steps
                    </p>

                    <div className="mt-2 space-y-2 text-sm text-slate-600">
                      <p>• Continue monitoring symptoms.</p>
                      <p>• Follow up as clinically appropriate.</p>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                    <p className="text-xs font-semibold text-blue-700">
                      REVIEW REQUIRED
                    </p>

                    <p className="mt-1 text-xs text-blue-700/80">
                      Review the generated content before using it in clinical
                      documentation or patient communication.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        className="py-20 md:py-24 bg-slate-50 border-y border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-sm font-semibold text-blue-600 mb-3">PRICING</p>

            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Choose the plan that fits your practice.
            </h2>

            <p className="mt-4 text-slate-600">
              Start with the plan that matches how often you use consultation
              documentation.
            </p>
          </div>

          {/* REAL CLERK PRICING TABLE */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-6">
            <PricingTable />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-white">
            Start with your next consultation.
          </h2>

          <p className="mt-4 text-slate-400 leading-relaxed">
            Organize consultation notes, generate documentation, and review the
            result in one place.
          </p>

          <div className="mt-8">
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-7 py-3 rounded-lg font-medium">
                  Get started
                </button>
              </SignInButton>
            </Show>

            <Show when="signed-in">
              <Link
                href="/product"
                className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-7 py-3 rounded-lg font-medium"
              >
                Open MediNotes Pro
              </Link>
            </Show>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">MediNotes Pro</p>

              <p className="text-xs mt-1">Clinical documentation assistant</p>
            </div>

            <div className="flex items-center gap-6 text-xs">
              <a href="#features" className="hover:text-white">
                Features
              </a>

              <a href="#pricing" className="hover:text-white">
                Pricing
              </a>

              <a href="#workflow" className="hover:text-white">
                How it works
              </a>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800 text-xs text-slate-600">
            © 2026 MediNotes Pro. AI-generated content should be reviewed by a
            qualified healthcare professional before use.
          </div>
        </div>
      </footer>
    </main>
  );
}
