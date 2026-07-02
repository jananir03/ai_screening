import { useState } from "react";
import {
  BrainCircuit,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export default function Register() {
  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      full_name: "",
      email: "",
      password: "",
      role: "Recruiter",
    });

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

    console.log(formData);

    // Backend Integration Here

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

      {/* BACKGROUND BLOBS */}

      <div className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-fuchsia-400/20 blur-[120px]" />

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

        {/* LEFT SIDE */}

        {/* ================================================= */}

        <div className="hidden lg:block flex-1">

          <div
            className="
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-white/10
              border
              border-white/10
              px-5
              py-3
              backdrop-blur-xl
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

            Build Your

            <br />

            Recruitment Hub.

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

            Create your account to start
            screening resumes, matching
            candidates and hiring smarter
            using AI-powered recruitment.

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
                border
                border-white/10
                bg-white/10
                p-5
                backdrop-blur-xl
              "
            >

              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-violet-500
                  to-fuchsia-500
                "
              >

                <Users
                  size={26}
                  className="text-white"
                />

              </div>

              <div>

                <h3 className="text-lg font-semibold text-white">
                  Candidate Management
                </h3>

                <p className="mt-1 text-pink-100">
                  Organize and manage all
                  candidate profiles from one
                  centralized dashboard.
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
                border
                border-white/10
                bg-white/10
                p-5
                backdrop-blur-xl
              "
            >

              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-pink-500
                  to-fuchsia-500
                "
              >

                <ShieldCheck
                  size={26}
                  className="text-white"
                />

              </div>

              <div>

                <h3 className="text-lg font-semibold text-white">
                  Secure Authentication
                </h3>

                <p className="mt-1 text-pink-100">
                  JWT-based authentication with
                  role-based access for HR and
                  Recruiters.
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
                border
                border-white/10
                bg-white/10
                p-5
                backdrop-blur-xl
              "
            >

              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-violet-500
                  to-pink-500
                "
              >

                <Sparkles
                  size={26}
                  className="text-white"
                />

              </div>

              <div>

                <h3 className="text-lg font-semibold text-white">
                  AI Recruitment
                </h3>

                <p className="mt-1 text-pink-100">
                  Generate interview questions,
                  candidate summaries and resume
                  matching instantly.
                </p>

              </div>

            </div>

          </div>

          {/* STATS */}

          <div className="mt-14 flex gap-10">

            <div>

              <h2 className="text-4xl font-black text-white">
                100+
              </h2>

              <p className="mt-2 text-pink-100">
                Companies
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-black text-white">
                AI
              </h2>

              <p className="mt-2 text-pink-100">
                Recruitment
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-black text-white">
                24/7
              </h2>

              <p className="mt-2 text-pink-100">
                Available
              </p>

            </div>

          </div>

        </div>

        {/* ================================================= */}

        {/* REGISTER CARD */}

        {/* ================================================= */}

        <div className="w-full max-w-md">

          <div
            className="
              rounded-[36px]
              border
              border-white/40
              bg-white/95
              p-10
              shadow-[0_35px_80px_rgba(0,0,0,0.30)]
              backdrop-blur-2xl
            "
          >

            <div className="flex justify-center">

              <div
                className="
                  flex
                  h-20
                  w-20
                  items-center
                  justify-center
                  rounded-3xl
                  bg-gradient-to-br
                  from-violet-600
                  via-fuchsia-500
                  to-pink-500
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

              Create Account

            </h2>

            <p className="mt-3 text-center text-slate-500">

              Create your recruiter account
              and start hiring smarter.

            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-5"
            >
                              {/* FULL NAME */}

              <div className="relative">

                <User
                  size={20}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  name="full_name"
                  placeholder="Full Name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-slate-200
                    bg-slate-50
                    py-4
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
                    bg-slate-50
                    py-4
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
                    bg-slate-50
                    py-4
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

              {/* ROLE */}

              <div>

                <label className="mb-3 block text-sm font-semibold text-slate-700">
                  Select Role
                </label>

                <div className="grid grid-cols-2 gap-4">

                  <label
                    className={`
                      cursor-pointer
                      rounded-2xl
                      border-2
                      p-4
                      text-center
                      font-medium
                      transition-all
                      ${
                        formData.role === "Recruiter"
                          ? "border-fuchsia-500 bg-fuchsia-50 text-fuchsia-700"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-fuchsia-300"
                      }
                    `}
                  >

                    <input
                      type="radio"
                      name="role"
                      value="Recruiter"
                      checked={
                        formData.role ===
                        "Recruiter"
                      }
                      onChange={handleChange}
                      className="hidden"
                    />

                    Recruiter

                  </label>

                  <label
                    className={`
                      cursor-pointer
                      rounded-2xl
                      border-2
                      p-4
                      text-center
                      font-medium
                      transition-all
                      ${
                        formData.role === "HR"
                          ? "border-fuchsia-500 bg-fuchsia-50 text-fuchsia-700"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-fuchsia-300"
                      }
                    `}
                  >

                    <input
                      type="radio"
                      name="role"
                      value="HR"
                      checked={
                        formData.role ===
                        "HR"
                      }
                      onChange={handleChange}
                      className="hidden"
                    />

                    HR

                  </label>

                </div>

              </div>

              {/* REGISTER BUTTON */}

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
                  py-4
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
                  ? "Creating Account..."
                  : "Create Account"}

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

                Already have an account?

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

                  Sign In

                </button>

              </p>

            </div>
                      </div>

          {/* Footer */}

          <div className="mt-8 text-center">

            <p className="text-sm font-medium text-white/90">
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
          