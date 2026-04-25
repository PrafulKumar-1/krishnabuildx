"use client";

type HeroSceneProps = {
  mobile: boolean;
};

const desktopTowers = [
  { left: "18%", width: "5rem", height: "22rem", delay: "0.1s" },
  { left: "30%", width: "4.5rem", height: "29rem", delay: "0.24s" },
  { left: "41%", width: "5.6rem", height: "33rem", delay: "0.38s" },
  { left: "55%", width: "5.2rem", height: "27rem", delay: "0.52s" },
  { left: "68%", width: "4.8rem", height: "31rem", delay: "0.66s" },
  { left: "80%", width: "4.2rem", height: "21rem", delay: "0.8s" },
] as const;

const mobileTowers = [
  { left: "20%", width: "3rem", height: "15rem", delay: "0.08s" },
  { left: "38%", width: "3.2rem", height: "19rem", delay: "0.18s" },
  { left: "56%", width: "3rem", height: "17rem", delay: "0.28s" },
  { left: "74%", width: "2.8rem", height: "14rem", delay: "0.38s" },
] as const;

export function HeroScene({ mobile }: HeroSceneProps) {
  const towers = mobile ? mobileTowers : desktopTowers;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_50%_10%,rgba(212,175,55,0.08),transparent_24%),linear-gradient(180deg,#090909_0%,#050505_55%,#020202_100%)] [perspective:1400px]">
      <div className="absolute inset-0 construction-grid opacity-20" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_18%)]" />

      <div className="absolute left-1/2 top-[58%] h-[72vh] w-[140vw] -translate-x-1/2 rotate-x-[78deg] rounded-full border border-[rgba(212,175,55,0.18)]" />
      <div className="absolute left-1/2 top-[59%] h-[72vh] w-[140vw] -translate-x-1/2 rotate-x-[78deg] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1),transparent_42%)]" />
      <div className="absolute left-1/2 top-[60%] h-[74vh] w-[160vw] -translate-x-1/2 rotate-x-[78deg] border border-white/6" />

      <div className="absolute inset-x-0 bottom-[18%] top-[16%]">
        {towers.map((tower) => (
          <div
            key={`${tower.left}-${tower.height}`}
            className="absolute bottom-0"
            style={{ left: tower.left, transform: "translateX(-50%)" }}
          >
            <div
              className="tower-rise relative rounded-t-[0.8rem] border border-[rgba(255,255,255,0.12)] bg-[linear-gradient(180deg,rgba(205,211,222,0.28),rgba(25,25,25,0.92)_35%,rgba(5,5,5,1))] shadow-[0_0_50px_rgba(212,175,55,0.06)]"
              style={{
                width: tower.width,
                height: tower.height,
                animationDelay: tower.delay,
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(212,175,55,0.18),transparent_34%)]" />
              <div className="absolute inset-y-0 left-[18%] w-px bg-white/12" />
              <div className="absolute inset-y-0 right-[20%] w-px bg-white/12" />
              <div className="absolute inset-x-0 top-[22%] h-px bg-white/10" />
              <div className="absolute inset-x-0 top-[46%] h-px bg-white/10" />
              <div className="absolute inset-x-0 top-[72%] h-px bg-white/10" />
            </div>
          </div>
        ))}
      </div>

      <div
        className="crane-swing absolute left-[56%] top-[22%] h-[42vh] w-[24vw] min-w-[12rem] origin-bottom-left"
        style={{ transformOrigin: "8% 84%" }}
      >
        <div className="absolute bottom-0 left-[6%] h-[84%] w-[0.3rem] rounded-full bg-[linear-gradient(180deg,#f3d78a,#878787)] shadow-[0_0_20px_rgba(212,175,55,0.24)]" />
        <div className="absolute left-[6%] top-[8%] h-[0.22rem] w-[74%] rounded-full bg-[linear-gradient(90deg,#f3d78a,#d4af37,#7c6221)]" />
        <div className="absolute left-[74%] top-[8%] h-[26%] w-px bg-[linear-gradient(180deg,#f3d78a,rgba(255,255,255,0.12))]" />
        <div className="load-sway absolute left-[68%] top-[32%] h-[3rem] w-[3rem] rounded-[0.55rem] border border-white/10 bg-[linear-gradient(180deg,rgba(212,175,55,0.26),rgba(20,20,20,0.96))]" />
      </div>

      <div className="absolute left-[12%] top-[22%] h-24 w-24 rounded-full bg-[rgba(212,175,55,0.14)] blur-3xl" />
      <div className="absolute right-[18%] top-[18%] h-28 w-28 rounded-full bg-[rgba(205,211,222,0.1)] blur-3xl" />
    </div>
  );
}
