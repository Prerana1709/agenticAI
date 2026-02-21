import { useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart3, FileText, Settings, UserPlus, Bot, X } from 'lucide-react';
import { motion } from 'framer-motion';

const navigation = [
  { name: 'Agent Dashboard', href: '/agents', icon: Bot },
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Employees', href: '/employees', icon: Users },
  { name: 'Hire Employee', href: '/hire', icon: UserPlus },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Policies', href: '/policies', icon: FileText },
  { name: 'Settings', href: '/settings', icon: Settings },
];

type SidebarProps = {
  onNavigate?: () => void;
  onClose?: () => void;
};

export const Sidebar = ({ onNavigate, onClose }: SidebarProps) => {
  const navItemClasses = useMemo(
    () =>
      ({
        active: 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-transparent shadow-lg shadow-blue-500/25',
        idle: 'bg-white text-slate-700 border-blue-100 hover:border-blue-300 hover:bg-blue-50/50',
      }),
    []
  );

  return (
    <div className="w-72 h-full bg-white/95 backdrop-blur-sm border-r border-blue-100 flex flex-col shadow-lg shadow-blue-50/30">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Next-Gen HR
            </h1>
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-gray-600">TalentFlow</p>
          </div>
          <button
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      <motion.nav
        key="sidebar-menu"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        transition={{ type: 'spring', duration: 0.5, bounce: 0 }}
        className="flex-1 px-5 py-6 space-y-4 overflow-y-auto custom-scrollbar"
      >
        <motion.div
          initial="initial"
          animate="animate"
          variants={{
            initial: { transition: { staggerChildren: 0.035 } },
            animate: { transition: { staggerChildren: 0.05 } },
          }}
          className="space-y-3"
        >
          {navigation.map((item) => (
            <motion.div
              key={item.name}
              variants={{
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
              }}
            >
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  [
                    'group relative flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-300',
                    isActive ? navItemClasses.active : navItemClasses.idle,
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400',
                  ].join(' ')
                }
                onClick={onNavigate}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-100">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold tracking-wide">{item.name}</span>
                    <span className="text-xs text-slate-500 group-hover:text-slate-700 transition-colors duration-300">
                      Explore {item.name.toLowerCase()}
                    </span>
                  </div>
                </div>
                <div className="h-2 w-2 rounded-full bg-blue-200 group-hover:bg-blue-500 transition-colors duration-300" />
              </NavLink>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-4 shadow-sm"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-600 mb-2">
            Productivity Tip
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            Customize your HR workflows and agent automations to unlock the full potential of Next-Gen HR.
          </p>
        </motion.div>
      </motion.nav>
    </div>
  );
};

