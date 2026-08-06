import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./auth";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=80";

const WALK_IMAGE =
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80";

export default function Landing() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-wide text-white mix-blend-difference md:text-xl"
          >
            SHORE
          </a>
          <nav className="flex items-center gap-6 text-sm text-white/90 mix-blend-difference md:gap-8">
            <a
              href="#walks"
              className="hidden transition-opacity hover:opacity-70 md:inline"
            >
              Walks
            </a>
            <a
              href="#about"
              className="hidden transition-opacity hover:opacity-70 md:inline"
            >
              About
            </a>
            <a
              href="#join"
              className="hidden border-b border-white/50 pb-0.5 transition-opacity hover:opacity-70 md:inline"
            >
              Join a walk
            </a>
            {user ? (
              <div className="flex items-center gap-4">
                <span className="hidden max-w-[10rem] truncate text-white/70 sm:inline">
                  {user.email}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="transition-opacity hover:opacity-70"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="transition-opacity hover:opacity-70"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative flex min-h-[100svh] items-end overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={HERO_IMAGE}
              alt="잔잔한 해안선과 파도"
              className="animate-ken-burns h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/25 to-ink/10" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_transparent_40%,_rgba(11,58,66,0.35)_100%)]" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-32 md:px-8 md:pb-24">
            <p className="animate-fade-up font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-8xl">
              SHORE
            </p>
            <div className="animate-line-grow mt-4 h-px w-24 bg-coral md:w-32" />
            <h1 className="animate-fade-up delay-1 mt-8 max-w-xl font-display text-2xl font-semibold leading-snug text-white sm:text-3xl md:text-4xl">
              바다가 가까운 날,
              <br />
              천천히 걸어보세요.
            </h1>
            <p className="animate-fade-up delay-2 mt-5 max-w-md text-base leading-relaxed text-white/85 md:text-lg">
              해안선을 따라가는 가이드 워크. 소규모로, 조용히, 계절의 빛과
              바람 속에서.
            </p>
            <div className="animate-fade-up delay-3 mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#join"
                className="inline-flex items-center justify-center bg-coral px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-coral-deep"
              >
                다음 워크 신청
              </a>
              <a
                href="#walks"
                className="inline-flex items-center justify-center border border-white/40 px-7 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
              >
                코스 살펴보기
              </a>
            </div>
          </div>

          <div
            aria-hidden
            className="animate-drift pointer-events-none absolute bottom-8 right-6 hidden text-xs tracking-[0.25em] text-white/50 uppercase md:block"
          >
            East Coast · Korea
          </div>
        </section>

        <section
          id="walks"
          className="relative bg-foam px-6 py-24 md:px-8 md:py-32"
        >
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,_#e6eef0_0%,_transparent_45%,_#d9cfc333_100%)]" />
          <div className="relative mx-auto max-w-6xl">
            <p className="text-sm font-medium tracking-[0.2em] text-sea uppercase">
              Walks
            </p>
            <h2 className="mt-3 max-w-lg font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              세 가지 해안 루트
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink-soft/80">
              짧은 일몰부터 하루 종일 이어지는 해안 트레일까지. 속도는 바다에
              맡깁니다.
            </p>

            <ul className="mt-16 grid gap-12 border-t border-ink/10 pt-12 md:grid-cols-3 md:gap-10">
              {[
                {
                  name: "Twilight Edge",
                  time: "2시간 · 일몰",
                  desc: "노을이 지기 전, 물결이 잔잔해지는 해안선을 따라갑니다.",
                },
                {
                  name: "Salt Path",
                  time: "4시간 · 오전",
                  desc: "바위와 풀이 섞인 길. 바다 내음이 짙어지는 구간입니다.",
                },
                {
                  name: "Full Tide",
                  time: "하루 · 주말",
                  desc: "만조와 간조 사이를 따라, 하루 종일 해안을 가로지릅니다.",
                },
              ].map((walk) => (
                <li key={walk.name} className="group">
                  <p className="text-xs tracking-[0.18em] text-coral uppercase">
                    {walk.time}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-ink transition-colors group-hover:text-sea">
                    {walk.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">
                    {walk.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="grid min-h-[70vh] md:grid-cols-2">
          <div className="relative min-h-[40vh] overflow-hidden md:min-h-0">
            <img
              src={WALK_IMAGE}
              alt="안개 낀 해안 산책로"
              className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col justify-center bg-ink px-8 py-16 text-foam md:px-16 md:py-24">
            <p className="text-sm font-medium tracking-[0.2em] text-coral uppercase">
              About
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
              목적지는 없습니다.
              <br />
              해안이 있을 뿐입니다.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foam/75">
              SHORE는 동해와 남해의 조용한 해안선을 따라 소규모 가이드 워크를
              엽니다. 사진보다 발걸음, 이야기보다 바람. 함께 걷고, 각자의
              속도로 바다를 마주합니다.
            </p>
          </div>
        </section>

        <section
          id="join"
          className="relative overflow-hidden px-6 py-28 md:px-8 md:py-36"
        >
          <div className="absolute inset-0 bg-[linear-gradient(160deg,_#e6eef0_0%,_#f3f7f8_40%,_#d9cfc3_100%)]" />
          <div
            aria-hidden
            className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-sea/10 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-coral/15 blur-3xl"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              다음 만조에 만나요
            </h2>
            <p className="mx-auto mt-5 max-w-md leading-relaxed text-ink-soft/80">
              월 2회, 8명 이하의 소규모로 진행합니다. 일정과 장소는 신청 후
              안내드립니다.
            </p>
            <a
              href="mailto:hello@shore.walk"
              className="mt-10 inline-flex items-center justify-center bg-ink px-8 py-4 text-sm font-semibold text-foam transition-transform duration-300 hover:-translate-y-0.5 hover:bg-ink-soft"
            >
              hello@shore.walk
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10 bg-foam px-6 py-8 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 text-sm text-ink-soft/60 sm:flex-row sm:items-center">
          <span className="font-display font-bold tracking-wide text-ink">
            SHORE
          </span>
          <p>© {new Date().getFullYear()} Shore Walks. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
