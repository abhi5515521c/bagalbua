import React, { useState, useEffect } from 'react';
import { dbService } from '../lib/supabase';
import type { OrderRequest, OrderRequestStatus } from '../types';
import { Package, MessageSquare, CheckCircle2, Clock, Phone, ChevronDown, ChevronUp, Lock, RefreshCw } from 'lucide-react';

export const AdminOrdersPage: React.FC = () => {
  const [requests, setRequests] = useState<OrderRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Simple Admin Auth Passcode Protection
  const [passcode, setPasscode] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Check if already authorized in session
    const savedAuth = sessionStorage.getItem('bagalbua_admin_authed');
    if (savedAuth === 'true') {
      setIsAuthorized(true);
    }
  }, []);

  const loadOrderRequests = async () => {
    setLoading(true);
    const data = await dbService.getOrderRequests();
    setRequests(data);
    setLoading(false);
  };

  useEffect(() => {
    if (isAuthorized) {
      loadOrderRequests();
    }
  }, [isAuthorized]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default admin passcode: "bagalbua2026" or "admin"
    if (passcode.trim().toLowerCase() === 'bagalbua2026' || passcode.trim().toLowerCase() === 'admin') {
      setIsAuthorized(true);
      sessionStorage.setItem('bagalbua_admin_authed', 'true');
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleStatusChange = async (id: string, newStatus: OrderRequestStatus) => {
    await dbService.updateOrderRequestStatus(id, newStatus);
    setRequests(prev =>
      prev.map(r => (r.id === id ? { ...r, status: newStatus } : r))
    );
  };

  const filteredRequests = requests.filter(r => {
    if (filterStatus === 'all') return true;
    return r.status.toLowerCase() === filterStatus.toLowerCase();
  });

  const getStatusBadge = (status: OrderRequestStatus) => {
    switch (status) {
      case 'new':
        return 'bg-blue-950/80 text-blue-400 border-blue-700';
      case 'contacted':
        return 'bg-amber-950/80 text-amber-400 border-amber-700';
      case 'confirmed':
        return 'bg-emerald-950/80 text-emerald-400 border-emerald-700';
      case 'paid':
        return 'bg-purple-950/80 text-purple-400 border-purple-700';
      case 'fulfilled':
        return 'bg-[#b91c1c]/20 text-white border-[#b91c1c]';
      case 'cancelled':
        return 'bg-zinc-900 text-zinc-500 border-zinc-700';
      default:
        return 'bg-zinc-900 text-zinc-300 border-zinc-700';
    }
  };

  if (!isAuthorized) {
    return (
      <div className="pt-36 pb-20 bg-[#0a0a0a] min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-[#141414] border border-[#2a2a2a] rounded-2xl p-8 space-y-6 shadow-2xl text-center">
          <div className="w-14 h-14 bg-[#b91c1c]/10 border border-[#b91c1c]/30 rounded-full flex items-center justify-center mx-auto text-[#b91c1c]">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <h1 className="font-heading text-3xl text-white uppercase tracking-wider">TEAM ADMIN ACCESS</h1>
            <p className="text-xs text-[#a3a3a3] font-mono mt-1">Enter team security key to view Order Requests dashboard.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="ENTER TEAM SECURITY KEY"
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono text-center focus:border-[#b91c1c] focus:outline-none"
            />
            {authError && (
              <p className="text-xs font-mono text-red-400">Invalid Security Key. (Default: bagalbua2026)</p>
            )}
            <button
              type="submit"
              className="w-full py-3.5 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded-lg hover:bg-red-700 transition-colors"
            >
              UNLOCK ADMIN DASHBOARD
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-[#2a2a2a] pb-6">
          <div>
            <span className="px-3 py-1 bg-[#b91c1c]/10 text-[#b91c1c] border border-[#b91c1c]/30 rounded-full text-xs font-mono font-bold tracking-widest uppercase inline-block mb-2">
              TEAM MANAGEMENT DASHBOARD
            </span>
            <h1 className="font-heading text-4xl text-white uppercase tracking-wider">
              ORDER <span className="text-[#b91c1c]">REQUESTS</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadOrderRequests}
              className="px-4 py-2 bg-[#141414] border border-[#2a2a2a] text-white font-mono text-xs uppercase rounded hover:border-white transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#b91c1c]" /> REFRESH
            </button>
          </div>
        </div>

        {/* Filter Pills & Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 mb-8">
          {['all', 'new', 'contacted', 'confirmed', 'paid', 'fulfilled'].map(st => {
            const count = st === 'all' ? requests.length : requests.filter(r => r.status === st).length;
            const isActive = filterStatus === st;
            return (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`p-3 rounded-xl border font-mono text-left transition-all ${
                  isActive
                    ? 'bg-[#b91c1c] border-[#b91c1c] text-white shadow-accent-glow'
                    : 'bg-[#141414] border-[#2a2a2a] text-[#a3a3a3] hover:border-white'
                }`}
              >
                <div className="text-[10px] uppercase tracking-wider">{st}</div>
                <div className="text-lg font-bold font-mono text-white mt-1">{count}</div>
              </button>
            );
          })}
        </div>

        {/* Orders Table */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl overflow-hidden shadow-2xl">
          {loading ? (
            <div className="py-20 text-center text-xs font-mono text-[#a3a3a3]">
              LOADING ORDER REQUESTS...
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="py-20 text-center text-xs font-mono text-[#a3a3a3]">
              NO ORDER REQUESTS FOUND FOR THIS STATUS FILTER.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#2a2a2a] bg-[#0a0a0a] text-[11px] font-mono text-[#a3a3a3] uppercase tracking-wider">
                    <th className="p-4">Customer</th>
                    <th className="p-4">Phone / WhatsApp</th>
                    <th className="p-4">Garment</th>
                    <th className="p-4">Variant</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Submitted</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a2a]/60 text-xs font-mono">
                  {filteredRequests.map(r => {
                    const isExpanded = expandedId === r.id;
                    const cleanPhone = r.whatsapp || r.phone;
                    const waLink = `https://wa.me/91${cleanPhone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(r.customer_name)},%20this%20is%20Bagalbua%20team%20confirming%20your%20order%20request%20for%20${encodeURIComponent(r.product_name)}%20(Size%20${r.size}).`;

                    return (
                      <React.Fragment key={r.id}>
                        <tr
                          onClick={() => setExpandedId(isExpanded ? null : r.id)}
                          className="hover:bg-[#1a1a1a] cursor-pointer transition-colors"
                        >
                          <td className="p-4 font-bold text-white uppercase">
                            {r.customer_name}
                          </td>
                          <td className="p-4 text-[#a3a3a3]">
                            {r.phone}
                          </td>
                          <td className="p-4 text-white font-bold">
                            {r.product_name}
                          </td>
                          <td className="p-4 text-[#a3a3a3]">
                            SIZE {r.size} • QTY {r.quantity}
                          </td>
                          <td className="p-4" onClick={(e) => e.stopPropagation()}>
                            <select
                              value={r.status}
                              onChange={(e) => handleStatusChange(r.id, e.target.value as OrderRequestStatus)}
                              className={`px-3 py-1.5 rounded border text-[11px] font-mono font-bold uppercase cursor-pointer focus:outline-none ${getStatusBadge(r.status)}`}
                            >
                              <option value="new">NEW</option>
                              <option value="contacted">CONTACTED</option>
                              <option value="confirmed">CONFIRMED</option>
                              <option value="paid">PAID</option>
                              <option value="fulfilled">FULFILLED</option>
                              <option value="cancelled">CANCELLED</option>
                            </select>
                          </td>
                          <td className="p-4 text-[#a3a3a3]/70">
                            {new Date(r.created_at).toLocaleDateString()}
                          </td>
                          <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                            <a
                              href={waLink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-950/80 border border-emerald-700 text-emerald-400 hover:bg-emerald-800 hover:text-white rounded text-[11px] font-bold uppercase transition-colors"
                            >
                              <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                            </a>
                          </td>
                        </tr>

                        {/* Expanded Drawer Details */}
                        {isExpanded && (
                          <tr className="bg-[#0e0e0e] border-b border-[#2a2a2a]">
                            <td colSpan={7} className="p-6 space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-mono">
                                <div>
                                  <span className="text-[#a3a3a3] uppercase text-[10px]">FULL DELIVERY ADDRESS:</span>
                                  <p className="text-white font-sans mt-1 leading-relaxed">
                                    {r.address_line1} {r.address_line2 && `, ${r.address_line2}`}<br />
                                    {r.city}, {r.state} - <strong>{r.pincode}</strong>
                                  </p>
                                </div>

                                <div>
                                  <span className="text-[#a3a3a3] uppercase text-[10px]">CONTACT DETAILS:</span>
                                  <p className="text-white font-sans mt-1">
                                    Phone: <a href={`tel:${r.phone}`} className="text-[#b91c1c] underline">{r.phone}</a><br />
                                    WhatsApp: {r.whatsapp || r.phone}<br />
                                    Email: {r.email || 'N/A'}
                                  </p>
                                </div>

                                <div>
                                  <span className="text-[#a3a3a3] uppercase text-[10px]">CUSTOMER NOTES:</span>
                                  <p className="text-[#a3a3a3] font-sans mt-1 italic">
                                    {r.notes ? `"${r.notes}"` : 'No special notes provided.'}
                                  </p>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
