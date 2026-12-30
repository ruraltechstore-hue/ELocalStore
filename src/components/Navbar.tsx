import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  ['Home', '/'],
  ['Franchise Models & Plans', '/franchise-models'],
  ['Services', '/services'],
  ['About Us', '/about'],
  ['Careers', '/careers'],
  ['Contact', '/contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const items = links.map(([label, path]) => (
    <NavLink
      key={path}
      to={path}
      onClick={() => setOpen(false)}
      className={({ isActive }) =>
        `text-sm font-bold hover:text-brand-red ${isActive ? 'text-brand-red' : 'text-brand-black'}`
      }
    >
      {label}
    </NavLink>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand-white shadow">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="text-xl font-black text-brand-black">
          <span className="text-brand-red">E</span>LOCALSTORE
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">{items}</nav>
        <div className="flex items-center gap-3">
          <Link to="/apply" className="rounded-full bg-brand-red px-5 py-2 text-sm font-bold text-brand-white">
            APPLY NOW
          </Link>
          <button type="button" className="text-brand-black lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && <nav className="flex flex-col gap-4 bg-brand-white p-4 lg:hidden">{items}</nav>}
    </header>
  );
}