import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Play,
  ArrowUpRight,
  Terminal,
  BookOpen,
  Trophy,
  ChevronRight,
  CalendarDays,
  Clock3,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

const quickLinks = [
  {
    title: "Programming Language",
    path: "/code-studio/Programming Language",
    icon: Terminal,
  },
  {
    title: "Practice Problems",
    path: "/code-studio/Practice Problems",
    icon: BookOpen,
  },
  {
    title: "Video Lectures",
    path: "/code-studio/Video lectures",
    icon: Trophy,
  },
];

const festivals = {
  "01-01": "Happy New Year",
  "01-26": "Happy Republic Day",
  "08-15": "Happy Independence Day",
  "10-02": "Happy Gandhi Jayanti",
  "12-25": "Merry Christmas",
};

export default function WelcomeSection() {
  const { user } = useAuth();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const userName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.user_metadata?.username ||
    user?.email?.split("@")[0] ||
    "Developer";

  const hour = Number(
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      hour12: false,
    }).format(now)
  );

  const greeting =
    hour < 5
      ? "Working late"
      : hour < 12
      ? "Good Morning"
      : hour < 17
      ? "Good Afternoon"
      : hour < 21
      ? "Good Evening"
      : "Good Night";

  const monthDay = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

  // Festival greeting
  const festival = festivals[monthDay];

  // Dynamic emoji
  const greetingEmoji = festival
    ? "🎉"
    : hour < 5
    ? "🌙"
    : hour < 12
    ? "☀️"
    : hour < 17
    ? "🌤️"
    : hour < 21
    ? "🌆"
    : "🌙";

  const date = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(now);

  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(now);

  return (
    <section className="relative mb-5 overflow-hidden rounded-2xl border border-[#303030] bg-[#171717]">

      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#F0440B]/10 blur-[90px]" />

      <div className="relative grid lg:grid-cols-[1fr_270px]">

        {/* Welcome */}
        <div className="flex flex-col justify-center p-5 sm:p-6">

          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F0440B]">
            INVIANTS CODE STUDIO
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
            {festival || greeting},{" "}
            <span className="text-[#F0440B]">{userName}</span>
            <span className="ml-2">{greetingEmoji}</span>
          </h1>

          <p className="mt-2 max-w-md text-xs leading-5 text-[#888]">
            Keep learning, keep coding, and make every line count.
          </p>

          {/* Date & Time */}
          <div className="mt-5 flex flex-wrap items-center gap-4">

            <div className="flex items-center gap-2 text-[#B0B0B0]">
              <CalendarDays size={14} className="text-[#F0440B]" />
              <span className="text-[11px] font-medium">{date}</span>
            </div>

            <div className="flex items-center gap-2 text-[#B0B0B0]">
              <Clock3 size={14} className="text-[#F0440B]" />
              <time className="font-mono text-[11px] font-medium tabular-nums">
                {time}
              </time>
              <span className="text-[9px] text-[#666]">IST</span>
            </div>

          </div>
        </div>

        {/* Quick Access */}
        <div className="border-t border-white/[0.08] p-4 lg:border-l lg:border-t-0">

          

          <div className="space-y-0.5">
            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  to={item.path}
                  className="group flex items-center justify-between rounded-lg px-2.5 py-2 transition-colors hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      size={15}
                      className="text-[#F0440B]"
                      strokeWidth={1.8}
                    />

                    <span className="text-[11px] font-medium text-[#BDBDBD] transition-colors group-hover:text-white">
                      {item.title}
                    </span>
                  </div>

                  <ChevronRight
                    size={13}
                    className="text-[#555] transition-all group-hover:translate-x-1 group-hover:text-[#F0440B]"
                  />
                </Link>
              );
            })}
          </div>

          <Link
            to="/code-studio/problems"
            className="group mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#F0440B] px-3 py-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#D83B09]"
          >
            <Play size={12} fill="currentColor" />
            Start Practicing
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

        </div>
      </div>
    </section>
  );
}