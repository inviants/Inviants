import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

import {
  Code2,
  LayoutDashboard,
  BookOpen,
  FileCode2,
  Trophy,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  HelpCircle,
} from "lucide-react";

import Navbar from "../components/navbar/Navbar";
import { useProblems } from "../hooks/useProblems";

const navigation = [
  {
    title: "Workspace",
    links: [
      {
        name: "Dashboard",
        path: "/code-studio",
        icon: LayoutDashboard,
        end: true,
      },
      {
        name: "DSA Problems",
        path: "/code-studio/problems",
        icon: BookOpen,
      },
      {
        name: "Submissions",
        path: "/code-studio/submissions",
        icon: FileCode2,
      },
      {
        name: "Leaderboard",
        path: "/code-studio/leaderboard",
        icon: Trophy,
      },
    ],
  },
];

const preferences = [
  { name: "Settings", icon: Settings },
  { name: "Help & Support", icon: HelpCircle },
];

function DSALayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const { problems } = useProblems();

  // Extract unique topics
  const topics = [
    ...new Map(
      problems
        .filter((problem) => problem.topic)
        .flatMap((problem) =>
          problem.topic.split(",").map((name) => name.trim())
        )
        .filter(Boolean)
        .map((name) => [name.toLowerCase(), { name }])
    ).values(),
  ];

  const sidebarWidth = collapsed ? "lg:w-[76px]" : "lg:w-[260px]";
  const mainPadding = collapsed ? "lg:pl-[76px]" : "lg:pl-[260px]";

  const closeMobile = () => setMobileMenu(false);

  const navLinkClass = ({ isActive }) =>
    `group relative flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all duration-200 ${
      isActive
        ? "bg-[#101010] text-[#F2F0E6] dark:bg-white dark:text-[#101010]"
        : "text-[#77766F] hover:bg-black/5 hover:text-[#101010] dark:text-white/60 dark:hover:bg-white/5 dark:hover:text-white"
    } ${collapsed ? "lg:justify-center lg:px-0" : ""}`;

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#101010] transition-colors dark:bg-[#111111] dark:text-white">

      {/* NAVBAR */}
      <Navbar
        mobileMenu={mobileMenu}
        setMobileMenu={setMobileMenu}
      />

      {/* SIDEBAR */}
      <aside
        className={`
          fixed bottom-0 left-0 top-16 z-40
          flex w-[260px] flex-col
          border-r border-black/10
          bg-[#F7F7F5] p-3
          transition-all duration-300
          dark:border-white/10 dark:bg-[#171717]
          ${sidebarWidth}
          ${
            mobileMenu
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >

        {/* Sidebar Header */}
        <div
          className={`mb-6 flex items-center ${
            collapsed ? "justify-center" : "justify-between px-2"
          }`}
        >
          {!collapsed && (
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#85847E]">
              Navigation
            </span>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-lg p-2 text-[#85847E] transition hover:bg-black/5 hover:text-[#101010] dark:hover:bg-white/10 dark:hover:text-white lg:block"
          >
            {collapsed ? (
              <PanelLeftOpen size={17} />
            ) : (
              <PanelLeftClose size={17} />
            )}
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 space-y-7 overflow-y-auto overflow-x-hidden">

          {navigation.map((group) => (
            <div key={group.title}>

              {!collapsed && (
                <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#85847E]">
                  {group.title}
                </p>
              )}

              <div className="space-y-1">
                {group.links.map((link) => {
                  const Icon = link.icon;

                  return (
                    <div key={link.name} className="group relative">

                      <NavLink
                        to={link.path}
                        end={link.end}
                        onClick={closeMobile}
                        title={collapsed ? link.name : undefined}
                        className={navLinkClass}
                      >
                        <Icon size={18} strokeWidth={1.8} />

                        {!collapsed && (
                          <>
                            <span>{link.name}</span>

                            {link.name === "Problems" && (
                              <span className="ml-auto text-[#F0440B]">
                                →
                              </span>
                            )}
                          </>
                        )}
                      </NavLink>

                      {collapsed && (
                        <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#101010] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-xl transition group-hover:opacity-100">
                          {link.name}
                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Preferences */}
          <div>

            {!collapsed && (
              <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#85847E]">
                Preferences
              </p>
            )}

            <div className="space-y-1">
              {preferences.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.name} className="group relative">

                    <button
                      title={collapsed ? item.name : undefined}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-[#77766F] transition hover:bg-black/5 hover:text-[#101010] dark:text-white/60 dark:hover:bg-white/5 dark:hover:text-white ${
                        collapsed ? "justify-center px-0" : ""
                      }`}
                    >
                      <Icon size={18} strokeWidth={1.8} />

                      {!collapsed && <span>{item.name}</span>}
                    </button>

                    {collapsed && (
                      <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#101010] px-3 py-2 text-xs text-white opacity-0 shadow-xl transition group-hover:opacity-100">
                        {item.name}
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Card */}
        {!collapsed ? (
          <div className="mt-4 rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#202020]">

            <div className="mb-3 flex items-center gap-2">

              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F0440B] text-white">
                <Code2 size={16} />
              </div>

              <p className="text-xs font-bold text-[#101010] dark:text-white">
                Keep Improving.
              </p>

            </div>

            <p className="text-[11px] leading-5 text-[#85847E]">
              Every problem solved makes you a better developer.
            </p>

            <div className="mt-4 h-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
              <div className="h-full w-1/4 rounded-full bg-[#F0440B]" />
            </div>

          </div>
        ) : (
          <div className="mt-4 flex justify-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#101010] text-white dark:bg-white dark:text-black">
              <Code2 size={19} />
            </div>
          </div>
        )}

      </aside>

      {/* MOBILE OVERLAY */}
      {mobileMenu && (
        <button
          aria-label="Close sidebar"
          onClick={closeMobile}
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* MAIN CONTENT */}
      <main
        className={`min-h-screen pt-16 transition-all duration-300 ${mainPadding}`}
      >
        <div className="min-h-[calc(100vh-64px)]">
          <Outlet
            context={{
              topics,
              totalTopics: topics.length,
            }}
          />
        </div>
      </main>

    </div>
  );
}

export default DSALayout;