import React, { useState, useEffect } from "react";
import { FileText, LayoutTemplate, GitBranch, Layers, Mail } from "lucide-react";

// White (duotone) version of the NeuralNotes mark: a document with a folded
// corner and a small neural-network graph on it. Sits on the gold badge
// below — the document body and fold are translucent white, the network
// nodes/lines are full-opacity white, which keeps the linework readable
// on top of the solid gold fill.
function Logo({ className }) {
  return (
    <svg viewBox="0 0 24 30" fill="none" className={className}>
      <rect x="1" y="1" width="22" height="28" rx="5" fill="white" fillOpacity="0.22" />
      <path d="M15 1H22V8Z" fill="white" fillOpacity="0.4" />
      <g stroke="white" strokeOpacity="0.85" strokeWidth="1.3">
        <line x1="12" y1="16" x2="6" y2="10" />
        <line x1="12" y1="16" x2="18" y2="11" />
        <line x1="12" y1="16" x2="6" y2="20" />
        <line x1="12" y1="16" x2="17" y2="21" />
        <line x1="18" y1="11" x2="17" y2="21" />
      </g>
      <circle cx="12" cy="16" r="2.6" fill="white" />
      <circle cx="6" cy="10" r="1.8" fill="white" />
      <circle cx="18" cy="11" r="1.8" fill="white" />
      <circle cx="6" cy="20" r="1.8" fill="white" />
      <circle cx="17" cy="21" r="1.8" fill="white" />
      <rect x="4" y="24.5" width="14" height="1.6" rx="0.8" fill="white" fillOpacity="0.6" />
      <rect x="4" y="27" width="9" height="1.6" rx="0.8" fill="white" fillOpacity="0.45" />
    </svg>
  );
}

// NeuralNotes — Auth screen
// Palette: Ink Navy #0B1220 (bg) · Deep Slate #141B2E (surface)
// Parchment #F4EFE6 (text) · Scholar Gold #C9A44C (accent) · Slate Blue #8B95AB (muted)
//
// Requires: Tailwind CSS already configured in the project, and `lucide-react`
// installed (npm i lucide-react). Everything below is Tailwind classes; the
// small <style> block only holds a few @keyframes Tailwind doesn't ship by
// default (floating blobs, staggered fade-in, glow pulse) — it travels with
// this file, so there's still nothing to add to a separate .css file.

const FEATURES = [
  {
    icon: FileText,
    title: "PDF extraction",
    desc: "Drop in any lecture PDF and pull out the exam-relevant text in seconds.",
  },
  {
    icon: LayoutTemplate,
    title: "Visual notes",
    desc: "Dense chapters become clean, skimmable notes with the structure kept intact.",
  },
  {
    icon: GitBranch,
    title: "Mind maps",
    desc: "See how topics connect, so revision goes by relationship, not by page order.",
  },
  {
    icon: Layers,
    title: "Flashcards & quizzes",
    desc: "Auto-built from your notes, ready for a last-minute self-test before the exam.",
  },
];

const STATS = [
  { value: "10k+", label: "notes generated" },
  { value: "4.9★", label: "average rating" },
  { value: "<30s", label: "per PDF" },
];

function AuthSkeleton() {
  return (
    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden bg-[#0B1220] shadow-2xl shadow-black/50">
      <div className="px-8 py-10 sm:px-10 sm:py-12 space-y-6">
        <div className="h-8 w-32 rounded bg-[#C9A44C]/10 animate-pulse" />
        <div className="space-y-3">
          <div className="h-8 w-full rounded bg-[#C9A44C]/10 animate-pulse" />
          <div className="h-8 w-3/4 rounded bg-[#C9A44C]/10 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-xl bg-[#141B2E] animate-pulse" />
          ))}
        </div>
      </div>
      <div className="bg-[#141B2E] px-8 py-10 sm:px-10 sm:py-12 flex flex-col justify-center gap-4">
        <div className="h-4 w-20 rounded bg-[#C9A44C]/10 animate-pulse" />
        <div className="h-7 w-48 rounded bg-[#C9A44C]/10 animate-pulse" />
        <div className="h-12 w-full rounded-lg bg-[#C9A44C]/10 animate-pulse mt-4" />
        <div className="h-12 w-full rounded-lg bg-white/5 animate-pulse" />
      </div>
    </div>
  );
}

export default function Auth() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Replace with your real "is there an existing session?" check
    // (e.g. supabase.auth.getSession(), firebase.auth().currentUser, a /me call).
    const t = setTimeout(() => setCheckingSession(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const handleGoogleAuth = () => {
    setIsLoading(true);
    // Wire this up to your real OAuth flow, e.g. signInWithGoogle() or a redirect
    // to your backend's /auth/google route.
    setTimeout(() => setIsLoading(false), 1800);
  };

  return (
    <div className="min-h-screen w-full bg-[#0B1220] flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatBlob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(18px, -14px) scale(1.08); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(201,164,76,0.35); }
          50% { box-shadow: 0 0 0 10px rgba(201,164,76,0); }
        }
        .fade-in-up { animation: fadeInUp 0.6s ease-out both; }
        .blob-a { animation: floatBlob 9s ease-in-out infinite; }
        .blob-b { animation: floatBlob 11s ease-in-out infinite reverse; }
        .glow-ring { animation: glowPulse 2.4s ease-out infinite; }
      `}</style>

      {/* animated gradient border wrapper */}
      <div className="relative w-full max-w-5xl rounded-2xl p-[1.5px] overflow-hidden">
        <div
          className="absolute inset-[-60%] animate-spin [animation-duration:7s]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0%, #C9A44C 8%, transparent 22%, transparent 70%, #8B95AB 82%, transparent 96%)",
          }}
        />

        {checkingSession ? (
          <AuthSkeleton />
        ) : (
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden bg-[#0B1220] shadow-2xl shadow-black/50">

            {/* Left panel — brand + features */}
            <div className="relative px-8 py-10 sm:px-10 sm:py-12 overflow-hidden">
              {/* floating depth blobs */}
              <div className="blob-a absolute -top-10 -left-10 h-40 w-40 rounded-full bg-[#C9A44C]/10 blur-3xl pointer-events-none" />
              <div className="blob-b absolute bottom-0 right-0 h-52 w-52 rounded-full bg-[#8B95AB]/10 blur-3xl pointer-events-none" />

              {/* signature element: neural-network mesh */}
              <svg
                className="absolute inset-0 h-full w-full opacity-[0.08] pointer-events-none"
                viewBox="0 0 400 500"
                fill="none"
              >
                <circle cx="40" cy="60" r="3" fill="#C9A44C" />
                <circle cx="140" cy="30" r="3" fill="#C9A44C" />
                <circle cx="90" cy="150" r="3" fill="#C9A44C" />
                <circle cx="220" cy="90" r="3" fill="#C9A44C" />
                <circle cx="300" cy="180" r="3" fill="#C9A44C" />
                <circle cx="60" cy="320" r="3" fill="#C9A44C" />
                <circle cx="200" cy="380" r="3" fill="#C9A44C" />
                <circle cx="330" cy="420" r="3" fill="#C9A44C" />
                <circle cx="150" cy="470" r="3" fill="#C9A44C" />
                <line x1="40" y1="60" x2="140" y2="30" stroke="#C9A44C" strokeWidth="1" />
                <line x1="40" y1="60" x2="90" y2="150" stroke="#C9A44C" strokeWidth="1" />
                <line x1="140" y1="30" x2="220" y2="90" stroke="#C9A44C" strokeWidth="1" />
                <line x1="90" y1="150" x2="220" y2="90" stroke="#C9A44C" strokeWidth="1" />
                <line x1="220" y1="90" x2="300" y2="180" stroke="#C9A44C" strokeWidth="1" />
                <line x1="90" y1="150" x2="60" y2="320" stroke="#C9A44C" strokeWidth="1" />
                <line x1="60" y1="320" x2="200" y2="380" stroke="#C9A44C" strokeWidth="1" />
                <line x1="200" y1="380" x2="330" y2="420" stroke="#C9A44C" strokeWidth="1" />
                <line x1="200" y1="380" x2="150" y2="470" stroke="#C9A44C" strokeWidth="1" />
                <line x1="300" y1="180" x2="330" y2="420" stroke="#C9A44C" strokeWidth="1" />
              </svg>

              <div className="relative z-10 flex h-full flex-col justify-between gap-10">
                <div className="fade-in-up" style={{ animationDelay: "0ms" }}>
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded-md bg-[#C9A44C] flex items-center justify-center">
                      <Logo className="h-6 w-5" />
                    </div>
                    <span className="text-[#F4EFE6] font-semibold tracking-wide text-sm">
                      NeuralNotes
                    </span>
                  </div>

                  <h1 className="mt-8 text-3xl sm:text-4xl font-semibold text-[#F4EFE6] leading-tight">
                    Turn any syllabus into notes you can actually revise from.
                  </h1>
                  <p className="mt-4 text-[#8B95AB] text-sm sm:text-base leading-relaxed max-w-md">
                    Upload your material once. NeuralNotes structures it, maps it,
                    and turns it into revision-ready study assets.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FEATURES.map(({ icon: Icon, title, desc }, i) => (
                    <div
                      key={title}
                      className="fade-in-up group rounded-xl bg-[#141B2E] border border-[#C9A44C]/15 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A44C]/50 hover:shadow-[0_8px_24px_-8px_rgba(201,164,76,0.35)]"
                      style={{ animationDelay: `${120 + i * 90}ms` }}
                    >
                      <Icon className="h-5 w-5 text-[#C9A44C] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                      <p className="mt-3 text-[#F4EFE6] text-sm font-medium">{title}</p>
                      <p className="mt-1 text-[#8B95AB] text-xs leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right panel — auth card */}
            <div className="bg-[#141B2E] px-8 py-10 sm:px-10 sm:py-12 flex flex-col justify-center">
              <div className="max-w-sm w-full mx-auto fade-in-up" style={{ animationDelay: "200ms" }}>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8B95AB]">Welcome</p>
                <h2 className="mt-2 text-2xl font-semibold text-[#F4EFE6]">
                  Sign in to NeuralNotes
                </h2>
                <p className="mt-2 text-sm text-[#8B95AB] leading-relaxed">
                  One account. Every note, mind map, and flashcard set saved and
                  synced across your devices.
                </p>

                <div className="glow-ring mt-8 rounded-lg">
                  <button
                    onClick={handleGoogleAuth}
                    disabled={isLoading}
                    className="group relative w-full overflow-hidden flex items-center justify-center gap-3 rounded-lg bg-[#F4EFE6] px-5 py-3 text-sm font-medium text-[#0B1220] transition-all duration-200 hover:shadow-lg hover:shadow-[#C9A44C]/25 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A44C] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#C9A44C]/30 to-transparent" />

                    {isLoading ? (
                      <span className="relative z-10 h-4 w-4 rounded-full border-2 border-[#0B1220]/30 border-t-[#0B1220] animate-spin" />
                    ) : (
                      <svg className="relative z-10 h-4 w-4" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M23.52 12.27c0-.82-.07-1.6-.2-2.36H12v4.47h6.47c-.28 1.5-1.13 2.77-2.4 3.62v3.01h3.86c2.26-2.08 3.6-5.16 3.6-8.74z" />
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.86-3c-1.07.72-2.44 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.24v3.1C3.2 21.3 7.26 24 12 24z" />
                        <path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.24a11.98 11.98 0 0 0 0 10.78l4.03-3.1z" />
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.94 1.19 15.24 0 12 0 7.26 0 3.2 2.7 1.24 6.61l4.03 3.1C6.22 6.86 8.87 4.75 12 4.75z" />
                      </svg>
                    )}
                    <span className="relative z-10">
                      {isLoading ? "Connecting..." : "Continue with Google"}
                    </span>
                  </button>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <span className="h-px flex-1 bg-[#8B95AB]/20" />
                  <span className="text-xs text-[#8B95AB]">or</span>
                  <span className="h-px flex-1 bg-[#8B95AB]/20" />
                </div>

                <button className="mt-5 w-full flex items-center justify-center gap-2 rounded-lg border border-[#8B95AB]/30 px-5 py-3 text-sm font-medium text-[#F4EFE6] transition-all duration-200 hover:border-[#C9A44C]/50 hover:bg-[#0B1220]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A44C]">
                  <Mail className="h-4 w-4 text-[#8B95AB]" />
                  Continue with email
                </button>

                <div className="mt-8 grid grid-cols-3 gap-2">
                  {STATS.map((s) => (
                    <div key={s.label} className="text-center rounded-lg bg-[#0B1220]/50 py-3">
                      <p className="text-sm font-semibold text-[#C9A44C]">{s.value}</p>
                      <p className="mt-0.5 text-[10px] text-[#8B95AB] leading-tight">{s.label}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-center text-xs text-[#8B95AB] leading-relaxed">
                  By continuing you agree to NeuralNotes'{" "}
                  <a href="#" className="text-[#C9A44C] hover:underline">Terms</a> and{" "}
                  <a href="#" className="text-[#C9A44C] hover:underline">Privacy Policy</a>.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}