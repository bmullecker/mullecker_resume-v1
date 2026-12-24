import { Suspense, lazy, useEffect, useRef } from 'react';
import { MemoryRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { AdminNav } from '../components/AdminNav';
import { ReviewNav } from '../components/ReviewNav';
const page = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })));
const Dashboard = page(() => import('../pages/AdminDashboard'), 'AdminDashboard');
const New = page(() => import('../pages/AdminNewEngagement'), 'AdminNewEngagement');
const List = page(() => import('../pages/AdminEngagementsList'), 'AdminEngagementsList');
const Detail = page(() => import('../pages/AdminEngagementDetail'), 'AdminEngagementDetail');
const Disc = page(() => import('../pages/AdminDiscoveryForm'), 'AdminDiscoveryForm');
const Edit = page(() => import('../pages/AdminEditEngagement'), 'AdminEditEngagement');
const Ledger = page(() => import('../pages/AdminInvoiceLedger'), 'AdminInvoiceLedger');
const Leads = page(() => import('../pages/AdminLeads'), 'AdminLeads');
const Review = page(() => import('../pages/ReviewEngagement'), 'ReviewEngagement');
const ReviewDisc = page(() => import('../pages/ReviewDiscoveryForm'), 'ReviewDiscoveryForm');

// The engagement the client view opens on: signed, paid and in progress.
const FEATURED_CLIENT = 1;

// Full screen needs a way out. Inside the portfolio page it doesn't.
const inPage = () => { try { return window.parent !== window && !!window.parent.document.getElementById('demo'); } catch { return false; } };
const fromBuilder = new URLSearchParams(window.location.search).get('from') === 'builder';
const BACK = inPage() ? null : fromBuilder ? { href: '../site-kit/index.html#restore', text: 'Back to the builder' } : { href: '../index.html#decorum', text: 'Back to portfolio' };

function Shell() {
  const nav = useNavigate(); const { pathname } = useLocation();
  const client = /^\/(review|discovery)\//.test(pathname);
  useEffect(() => {
    // Client links open a new tab in the real app. Here they stay in the demo.
    const go = (href) => { const m = String(href).match(/\/(review|discovery|admin)(\/[^?#]*)?/); if (m) { nav(m[0]); return true; } return false; };
    const click = (e) => {
      const a = e.target.closest?.('a[href]'); if (!a) return;
      const href = a.getAttribute('href');
      if (/^(https?:)/.test(href) || href.startsWith('mailto:') || a.target === '_blank') { if (go(href)) { e.preventDefault(); } else if (/example/.test(href)) e.preventDefault(); }
    };
    document.addEventListener('click', click, true);
    const open = window.open; window.open = (u, ...r) => (go(u) ? null : open.call(window, u, ...r));
    window.confirm = () => true; window.alert = (m) => console.log(m);
    return () => { document.removeEventListener('click', click, true); window.open = open; };
  }, [nav]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  // Remember where each side was, so switching views keeps your place.
  const lastAdmin = useRef('/admin');
  useEffect(() => { if (!client) lastAdmin.current = pathname; }, [client, pathname]);
  const showClient = async () => {
    const id = pathname.match(/^\/admin\/engagements\/(\d+)/)?.[1] || FEATURED_CLIENT;
    const data = await fetch(`/api/admin/engagements/${id}`).then((r) => r.json());
    nav(`/review/${(data.engagement || data).review_token}`);
  };
  return (<>
    <div className="demo-bar">
      <div className="demo-switch" role="group" aria-label="Choose a view">
        <button type="button" aria-pressed={!client} onClick={() => client && nav(lastAdmin.current)}>Studio view</button>
        <button type="button" aria-pressed={client} onClick={() => !client && showClient()}>Client view</button>
      </div>
      <span><i>{client ? 'The private page a client opens from their email.' : 'What the studio sees.'} </i>Sample data, resets on reload.</span>
      {BACK && <a className="demo-back" href={BACK.href}>← {BACK.text}</a>}
    </div>
    {client ? <ReviewNav /> : <AdminNav />}
    <div className="app-content"><Suspense fallback={null}><Routes>
      <Route path="/admin" element={<Dashboard />} /><Route path="/admin/new" element={<New />} />
      <Route path="/admin/engagements" element={<List />} /><Route path="/admin/engagements/archived" element={<Navigate to="/admin/engagements" replace />} />
      <Route path="/admin/engagements/:id" element={<Detail />} /><Route path="/admin/engagements/:id/discovery" element={<Disc />} />
      <Route path="/admin/engagements/:id/edit" element={<Edit />} /><Route path="/admin/invoices" element={<Ledger />} /><Route path="/admin/leads" element={<Leads />} />
      <Route path="/review/:token" element={<Review />} /><Route path="/discovery/:token" element={<ReviewDisc />} />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes></Suspense></div></>);
}
export default function DemoApp({ start = '/admin' }) { return <MemoryRouter initialEntries={[start]}><Shell /></MemoryRouter>; }
