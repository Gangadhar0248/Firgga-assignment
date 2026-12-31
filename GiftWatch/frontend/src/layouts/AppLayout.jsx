import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Gift, PlusCircle, CheckCircle2, Menu, X, Bell, User } from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/gifts', label: 'All Gift Cards', icon: Gift },
  { to: '/gifts/add', label: 'Add Gift Card', icon: PlusCircle },
  { to: '/used', label: 'Used Cards', icon: CheckCircle2 }
];

const titles = { '/': 'Dashboard', '/gifts': 'All Gift Cards', '/gifts/add': 'Add Gift Card', '/used': 'Used Cards' };

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const title = location.pathname.startsWith('/gifts/edit') ? 'Edit Gift Card' : titles[location.pathname] || 'GiftWatch';

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      {open && <button aria-label="Close navigation" className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed z-50 h-screen w-64 bg-[#101827] text-white transition-transform lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-20 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500"><Gift size={21} /></div>
            <span className="text-xl font-bold">GiftWatch</span>
          </div>
          <button className="lg:hidden" onClick={() => setOpen(false)}><X size={22} /></button>
        </div>
        <nav className="mt-5 space-y-2 px-4">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-950/20' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
              <Icon size={19} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 lg:px-8">
          <div className="flex items-center gap-3">
            <button className="rounded-lg border p-2 lg:hidden" onClick={() => setOpen(true)}><Menu size={20} /></button>
            <h1 className="text-lg font-bold text-slate-900 lg:text-xl">{title}</h1>
          </div>
          <div className="flex items-center gap-3 text-slate-500">
            <span className="hidden text-sm md:block">{new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date())}</span>
            <button className="rounded-full p-2 hover:bg-slate-100"><Bell size={19} /></button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-indigo-700"><User size={18} /></div>
          </div>
        </header>
        <div className="p-5 lg:p-8"><Outlet /></div>
      </main>
    </div>
  );
}
