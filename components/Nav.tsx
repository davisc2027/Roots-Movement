import PrayerModal from "@/components/PrayerModal";

export default function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-[18px]"
      style={{ background: "rgba(26,45,74,0.94)", backdropFilter: "blur(14px)" }}
    >
      <div className="flex items-baseline gap-3.5">
        <span className="text-white text-lg font-extrabold tracking-[5px] uppercase">
          Roots
        </span>
        <span className="text-white/45 text-xs tracking-[1.5px] hidden sm:block">
          Colossians 2:6–7
        </span>
      </div>
      <ul className="flex gap-8 list-none">
        {["About", "Listen", "Connect"].map((item) => (
          <li key={item}>
            <a
              href={`/#${item.toLowerCase()}`}
              className="text-white/75 hover:text-white text-[13px] font-medium tracking-[1.5px] uppercase transition-colors duration-200"
            >
              {item}
            </a>
          </li>
        ))}
        <li>
          <a
            href="/resources"
            className="text-white/75 hover:text-white text-[13px] font-medium tracking-[1.5px] uppercase transition-colors duration-200"
          >
            Resources
          </a>
        </li>
        <li>
          <PrayerModal />
        </li>
      </ul>
    </nav>
  );
}
