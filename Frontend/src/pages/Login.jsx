import { useState } from "react";
import {
  BrainCircuit,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  ScanSearch,
} from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    // Backend Integration

    console.log(formData);

    setTimeout(() => {
      setLoading(false);
    }, 1200);
  };

  return (
    <div
      className="
        min-h-screen
        relative
        overflow-hidden
        bg-gradient-to-br
        from-[#40115E]
        via-[#7A1FA2]
        to-[#EC4899]
      "
    >

      {/* BACKGROUND GLOWS */}

      <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-fuchsia-400/20 blur-[120px]" />

      <div className="absolute top-0 right-0 h-[380px] w-[380px] rounded-full bg-pink-300/20 blur-[120px]" />

      <div className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-violet-300/20 blur-[120px]" />

      {/* CONTENT */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-screen
          max-w-7xl
          items-center
          justify-between
          gap-20
          px-8
        "
      >

        {/* ================================================= */}

        {/* LEFT */}

        {/* ================================================= */}

        <div className="hidden lg:block flex-1">

          <div
            className="
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-white/10
              px-5
              py-3
              backdrop-blur-xl
              border
              border-white/10
            "
          >

            <BrainCircuit
              size={18}
              className="text-pink-200"
            />

            <span className="text-sm font-semibold text-white">

              AI Resume Screening Platform

            </span>

          </div>

          <h1
            className="
              mt-10
              text-6xl
              font-black
              leading-tight
              text-white
            "
          >

            Hire Better.

            <br />

            Hire Faster.

          </h1>

          <p
            className="
              mt-8
              max-w-xl
              text-lg
              leading-8
              text-pink-100
            "
          >

            Upload resumes, evaluate candidates,
            generate interview questions and
            discover the best talent using
            AI-powered recruitment intelligence.

          </p>

          {/* FEATURES */}

          <div className="mt-12 space-y-5">
                        {/* Feature 1 */}

            <div
              className="
                flex
                items-center
                gap-4
                rounded-3xl
                bg-white/10
                border
                border-white/10
                backdrop-blur-xl
                p-5
              "
            >

              <div
                className="
                  h-14
                  w-14
                  rounded-2xl
                  bg-gradient-to-br
                  from-violet-500
                  to-fuchsia-500
                  flex
                  items-center
                  justify-center
                "
              >

                <ScanSearch
                  size={26}
                  className="text-white"
                />

              </div>

              <div>

                <h3 className="font-semibold text-white text-lg">
                  AI Resume Matching
                </h3>

                <p className="mt-1 text-pink-100">
                  Instantly compare resumes against
                  job descriptions using Gemini AI.
                </p>

              </div>

            </div>

            {/* Feature 2 */}

            <div
              className="
                flex
                items-center
                gap-4
                rounded-3xl
                bg-white/10
                border
                border-white/10
                backdrop-blur-xl
                p-5
              "
            >

              <div
                className="
                  h-14
                  w-14
                  rounded-2xl
                  bg-gradient-to-br
                  from-pink-500
                  to-fuchsia-500
                  flex
                  items-center
                  justify-center
                "
              >

                <ShieldCheck
                  size={26}
                  className="text-white"
                />

              </div>

              <div>

                <h3 className="font-semibold text-white text-lg">
                  Smart Candidate Evaluation
                </h3>

                <p className="mt-1 text-pink-100">
                  AI-generated summaries,
                  interview questions and
                  hiring recommendations.
                </p>

              </div>

            </div>

            {/* Feature 3 */}

            <div
              className="
                flex
                items-center
                gap-4
                rounded-3xl
                bg-white/10
                border
                border-white/10
                backdrop-blur-xl
                p-5
              "
            >

              <div
                className="
                  h-14
                  w-14
                  rounded-2xl
                  bg-gradient-to-br
                  from-violet-500
                  to-pink-500
                  flex
                  items-center
                  justify-center
                "
              >

                <Sparkles
                  size={26}
                  className="text-white"
                />

              </div>

              <div>

                <h3 className="font-semibold text-white text-lg">
                  Faster Hiring Decisions
                </h3>

                <p className="mt-1 text-pink-100">
                  Reduce manual screening and
                  identify top candidates in
                  minutes instead of hours.
                </p>

              </div>

            </div>

          </div>

          {/* STATS */}

          <div className="mt-14 flex gap-10">

            <div>

              <h2 className="text-4xl font-black text-white">
                95%
              </h2>

              <p className="mt-2 text-pink-100">
                Match Accuracy
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-black text-white">
                10x
              </h2>

              <p className="mt-2 text-pink-100">
                Faster Screening
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-black text-white">
                AI
              </h2>

              <p className="mt-2 text-pink-100">
                Powered Workflow
              </p>

            </div>

          </div>

        </div>

        {/* ================================================= */}

        {/* LOGIN CARD */}

        {/* ================================================= */}

        <div className="w-full max-w-lg">

          <div
            className="
              rounded-[36px]
              bg-white/90 backdrop-blur-3xl
              backdrop-blur-2xl
              shadow-[0_35px_80px_rgba(0,0,0,0.30)]
              border
              border-white/40
              p-10
            "
          >

            {/* LOGO */}

            <div className="flex justify-center">

              <div
                className="
                  h-20
                  w-20
                  rounded-3xl
                  bg-gradient-to-br
                  from-violet-600
                  via-fuchsia-500
                  to-pink-500
                  flex
                  items-center
                  justify-center
                  shadow-xl
                "
              >

                <BrainCircuit
                  size={40}
                  className="text-white"
                />

              </div>

            </div>

            <h2 className="mt-8 text-center text-4xl font-black text-slate-900">

              Welcome Back

            </h2>

            <p className="mt-3 text-center text-slate-500">

              Sign in to continue to your
              recruitment workspace.

            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-6"
            >

                          {/* EMAIL */}

              <div className="relative">

                <Mail
                  size={20}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    py-4.5
                    pl-14
                    pr-4
                    outline-none
                    transition-all
                    duration-300
                    focus:border-fuchsia-400
                    focus:bg-white
                    focus:ring-4
                    focus:ring-fuchsia-100
                  "
                />

              </div>

              {/* PASSWORD */}

              <div className="relative">

                <Lock
                  size={20}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    py-4.5
                    pl-14
                    pr-14
                    outline-none
                    transition-all
                    duration-300
                    focus:border-fuchsia-400
                    focus:bg-white
                    focus:ring-4
                    focus:ring-fuchsia-100
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="
                    absolute
                    right-5
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                    hover:text-fuchsia-500
                    transition
                  "
                >

                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}

                </button>

              </div>

              {/* OPTIONS */}

              <div className="flex items-center justify-between">

                <label className="flex items-center gap-2 text-sm text-slate-600">

                  <input
                    type="checkbox"
                    className="rounded border-slate-300 accent-fuchsia-600"
                  />

                  Remember me

                </label>

                <button
                  type="button"
                  className="
                    text-sm
                    font-medium
                    text-fuchsia-600
                    hover:text-pink-600
                    transition
                  "
                >

                  Forgot Password?

                </button>

              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="
                  group
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  bg-gradient-to-r
                  from-violet-600
                  via-fuchsia-500
                  to-pink-500
                  py-4.5
                  text-lg
                  font-semibold
                  text-white
                  shadow-xl
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                  hover:shadow-2xl
                  disabled:cursor-not-allowed
                  disabled:opacity-70
                "
              >

                {loading
                  ? "Signing In..."
                  : "Sign In"}

                {!loading && (

                  <ArrowRight
                    size={20}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  />

                )}

              </button>

            </form>

            <div className="mt-8 border-t border-slate-200 pt-6 text-center">

              <p className="text-sm text-slate-500">

                Don't have an account?

                <button
                  type="button"
                  className="
                    ml-2
                    font-semibold
                    text-fuchsia-600
                    hover:text-pink-600
                    transition
                  "
                >

                  Create Account

                </button>

              </p>

            </div>
                 </div>

          {/* Footer */}

          <div className="mt-8 text-center">

            <p className="text-sm text-white/90 font-medium">
              AI Resume Screening & Candidate Evaluation System
            </p>

            <p className="mt-2 text-xs tracking-wide text-pink-100">
              Powered by Gemini AI • FastAPI • React • Tailwind CSS
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}
          