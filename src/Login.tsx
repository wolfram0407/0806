import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

const LOGIN_IMAGE =
  "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1800&q=80";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="grid min-h-[100svh] md:grid-cols-2">
      {/* Visual plane */}
      <aside className="relative hidden overflow-hidden md:block">
        <img
          src={LOGIN_IMAGE}
          alt="해안을 따라 이어진 모래사장"
          className="animate-ken-burns h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-10 lg:p-14">
          <p className="animate-fade-up font-display text-5xl font-extrabold tracking-tight text-white lg:text-6xl">
            SHORE
          </p>
          <div className="animate-line-grow mt-4 h-px w-20 bg-coral" />
          <p className="animate-fade-up delay-1 mt-6 max-w-xs text-base leading-relaxed text-white/80">
            다시 바닷가로. 예약과 코스를 한곳에서 이어가세요.
          </p>
        </div>
      </aside>

      {/* Form */}
      <section className="relative flex flex-col justify-center overflow-hidden bg-foam px-6 py-12 sm:px-10 lg:px-16">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,_#e6eef0_0%,_#f3f7f8_50%,_#d9cfc333_100%)]" />
        <div
          aria-hidden
          className="absolute -right-16 top-20 h-56 w-56 rounded-full bg-sea/10 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -left-20 bottom-16 h-48 w-48 rounded-full bg-coral/10 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-sm">
          <Link
            to="/"
            className="animate-fade-up font-display text-xl font-bold tracking-wide text-ink md:hidden"
          >
            SHORE
          </Link>

          <div className="animate-fade-up delay-1 mt-8 md:mt-0">
            <p className="text-sm font-medium tracking-[0.2em] text-sea uppercase">
              Welcome back
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">
              로그인
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft/70">
              워크 예약과 일정을 확인하려면 계정으로 들어가세요.
            </p>
          </div>

          {submitted ? (
            <div className="animate-fade-up mt-10 border-t border-ink/10 pt-8">
              <p className="font-display text-lg font-semibold text-ink">
                샘플 로그인입니다
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft/70">
                입력값: {email || "(이메일 없음)"}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-medium text-sea underline-offset-4 hover:underline"
              >
                다시 시도
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="animate-fade-up delay-2 mt-10 space-y-6"
              noValidate
            >
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium tracking-[0.12em] text-ink-soft/70 uppercase"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@shore.walk"
                  className="mt-2 w-full border-0 border-b border-ink/20 bg-transparent py-3 text-base text-ink outline-none transition-[border-color] placeholder:text-ink/30 focus:border-sea"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-xs font-medium tracking-[0.12em] text-ink-soft/70 uppercase"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-xs text-ink-soft/60 transition-colors hover:text-sea"
                  >
                    {showPassword ? "숨기기" : "보기"}
                  </button>
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-2 w-full border-0 border-b border-ink/20 bg-transparent py-3 text-base text-ink outline-none transition-[border-color] placeholder:text-ink/30 focus:border-sea"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft/70">
                  <input
                    type="checkbox"
                    className="size-3.5 accent-sea"
                  />
                  로그인 유지
                </label>
                <a
                  href="#"
                  className="text-sm text-sea transition-opacity hover:opacity-70"
                >
                  비밀번호 찾기
                </a>
              </div>

              <button
                type="submit"
                className="mt-2 w-full bg-ink py-3.5 text-sm font-semibold text-foam transition-transform duration-300 hover:-translate-y-0.5 hover:bg-ink-soft"
              >
                들어가기
              </button>
            </form>
          )}

          <p className="animate-fade-up delay-3 mt-10 text-sm text-ink-soft/60">
            아직 계정이 없나요?{" "}
            <a href="#" className="font-medium text-coral hover:text-coral-deep">
              회원가입
            </a>
          </p>

          <Link
            to="/"
            className="animate-fade-up delay-4 mt-8 inline-flex text-sm text-ink-soft/50 transition-colors hover:text-ink"
          >
            ← 홈으로
          </Link>
        </div>
      </section>
    </div>
  );
}
