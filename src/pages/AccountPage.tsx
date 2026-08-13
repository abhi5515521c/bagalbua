import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, MapPin, User, LogOut, Plus, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dbService } from '../lib/supabase';
import type { Order, Address } from '../types';

export const AccountPage: React.FC = () => {
  const { user, isAuthenticated, signOut, openAuthModal, savedAddresses, addAddress } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'details'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(true);

  // New address form
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [line1, setLine1] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [pincode, setPincode] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      openAuthModal();
    }
  }, [isAuthenticated, openAuthModal]);

  useEffect(() => {
    if (user?.email) {
      setIsLoadingOrders(true);
      dbService.getCustomerOrders(user.email).then((res) => {
        setOrders(res);
        setIsLoadingOrders(false);
      });
    } else {
      setIsLoadingOrders(false);
    }
  }, [user]);

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!line1 || !city || !pincode) return;

    const newAddr: Address = {
      id: `addr_${Date.now()}`,
      line1,
      city,
      state,
      pincode,
      is_default: savedAddresses.length === 0
    };

    addAddress(newAddr);
    setShowAddressForm(false);
    setLine1('');
    setCity('');
    setPincode('');
  };

  if (!isAuthenticated) {
    return (
      <div className="pt-32 pb-20 bg-[#0a0a0a] min-h-screen text-center max-w-md mx-auto px-4 space-y-6">
        <User className="w-16 h-16 text-[#b91c1c] mx-auto animate-pulse" />
        <h2 className="font-heading text-4xl text-white uppercase tracking-wider">MEMBER ACCESS REQUIRED</h2>
        <p className="text-xs text-[#a3a3a3] font-sans">
          Please sign in to view your drop order history and saved delivery addresses.
        </p>
        <button
          onClick={openAuthModal}
          className="px-8 py-3.5 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded hover:bg-red-700 shadow-lg"
        >
          Sign In / Register Pass
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Profile Banner */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-[#b91c1c]/10 border border-[#b91c1c]/40 text-[#b91c1c] font-heading text-3xl rounded-full flex items-center justify-center">
              {user?.name?.[0] || 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-heading text-3xl text-white uppercase tracking-wider">{user?.name}</h1>
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#b91c1c] text-white rounded">VIP MEMBER</span>
              </div>
              <p className="text-xs font-mono text-[#a3a3a3] mt-0.5">{user?.email}</p>
            </div>
          </div>

          <button
            onClick={() => {
              signOut();
              navigate('/');
            }}
            className="px-4 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] text-[#a3a3a3] hover:text-white hover:border-[#b91c1c] font-mono text-xs uppercase tracking-widest rounded flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#2a2a2a] mb-8 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 font-mono text-xs uppercase tracking-widest border-b-2 font-bold whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'border-[#b91c1c] text-white bg-[#141414]'
                : 'border-transparent text-[#a3a3a3] hover:text-white'
            }`}
          >
            <Package className="w-4 h-4 text-[#b91c1c]" /> Order History ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('addresses')}
            className={`px-6 py-3 font-mono text-xs uppercase tracking-widest border-b-2 font-bold whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'addresses'
                ? 'border-[#b91c1c] text-white bg-[#141414]'
                : 'border-transparent text-[#a3a3a3] hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4 text-[#b91c1c]" /> Saved Addresses ({savedAddresses.length})
          </button>
          <button
            onClick={() => setActiveTab('details')}
            className={`px-6 py-3 font-mono text-xs uppercase tracking-widest border-b-2 font-bold whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'details'
                ? 'border-[#b91c1c] text-white bg-[#141414]'
                : 'border-transparent text-[#a3a3a3] hover:text-white'
            }`}
          >
            <User className="w-4 h-4 text-[#b91c1c]" /> Account Details
          </button>
        </div>

        {/* Tab 1: Order History */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {isLoadingOrders ? (
              <div className="text-center py-12 text-xs font-mono text-[#a3a3a3]">Loading order history...</div>
            ) : orders.length > 0 ? (
              orders.map((ord) => (
                <div key={ord.id} className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2a2a2a] pb-4 text-xs font-mono">
                    <div>
                      <span className="text-[#a3a3a3]">ORDER ID: </span>
                      <span className="text-white font-bold">#{ord.id}</span>
                    </div>
                    <div>
                      <span className="text-[#a3a3a3]">DATE: </span>
                      <span className="text-white">{new Date(ord.created_at).toLocaleDateString('en-IN')}</span>
                    </div>
                    <div>
                      <span className="px-2.5 py-1 text-[10px] uppercase font-bold rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                        {ord.status.toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <span className="text-white font-heading text-2xl">₹{ord.total_inr.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-3">
                    {ord.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs font-mono">
                        <div className="flex items-center gap-3">
                          <img src={item.product_image} alt={item.product_name} className="w-12 h-14 object-cover rounded bg-black border border-[#2a2a2a]" />
                          <div>
                            <div className="font-heading text-lg text-white uppercase">{item.product_name}</div>
                            <div className="text-[#a3a3a3]">Size: {item.size} • Qty: {item.quantity}</div>
                          </div>
                        </div>
                        <div className="text-white font-bold">
                          ₹{(item.price_at_purchase * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-12 text-center text-[#a3a3a3] font-mono text-sm space-y-3">
                <p>No past drop orders found for this account.</p>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Saved Addresses */}
        {activeTab === 'addresses' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-heading text-2xl text-white uppercase">SHIPPING ADDRESS BOOK</h3>
              <button
                onClick={() => setShowAddressForm(!showAddressForm)}
                className="px-4 py-2 bg-[#b91c1c] text-white text-xs font-mono uppercase font-bold rounded flex items-center gap-1.5 hover:bg-red-700"
              >
                <Plus className="w-4 h-4" /> Add New Address
              </button>
            </div>

            {showAddressForm && (
              <form onSubmit={handleAddAddress} className="bg-[#141414] border border-[#2a2a2a] p-6 rounded-xl space-y-4">
                <h4 className="font-heading text-xl text-white uppercase">NEW ADDRESS FORM</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">Street Address Line 1</label>
                    <input
                      type="text"
                      required
                      value={line1}
                      onChange={(e) => setLine1(e.target.value)}
                      placeholder="e.g. 102 Park Avenue"
                      className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] text-xs font-mono text-white rounded"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Mumbai"
                        className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] text-xs font-mono text-white rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">State</label>
                      <input
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] text-xs font-mono text-white rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">Pincode</label>
                      <input
                        type="text"
                        required
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="400001"
                        className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] text-xs font-mono text-white rounded"
                      />
                    </div>
                  </div>
                </div>
                <button type="submit" className="px-6 py-2.5 bg-[#b91c1c] text-white text-xs font-mono uppercase font-bold rounded">
                  Save Address
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {savedAddresses.map((addr, idx) => (
                <div key={idx} className="bg-[#141414] border border-[#2a2a2a] p-6 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-heading text-xl text-white">{addr.city}, {addr.pincode}</span>
                    {addr.is_default && (
                      <span className="px-2 py-0.5 text-[10px] font-mono bg-[#b91c1c] text-white rounded">DEFAULT</span>
                    )}
                  </div>
                  <p className="text-xs font-mono text-[#a3a3a3]">{addr.line1}</p>
                  <p className="text-xs font-mono text-[#a3a3a3]">{addr.state} - India</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Account Details */}
        {activeTab === 'details' && (
          <div className="bg-[#141414] border border-[#2a2a2a] p-8 rounded-xl space-y-6 max-w-xl">
            <h3 className="font-heading text-2xl text-white uppercase">STUDIO VIP ACCESS CREDENTIALS</h3>
            <div className="space-y-4 text-xs font-mono">
              <div className="p-4 bg-[#0a0a0a] border border-[#2a2a2a] rounded">
                <span className="text-[#a3a3a3] block text-[10px] uppercase">Registered Name</span>
                <span className="text-white font-bold text-sm">{user?.name}</span>
              </div>
              <div className="p-4 bg-[#0a0a0a] border border-[#2a2a2a] rounded">
                <span className="text-[#a3a3a3] block text-[10px] uppercase">Email Identifier</span>
                <span className="text-white font-bold text-sm">{user?.email}</span>
              </div>
              <div className="p-4 bg-[#0a0a0a] border border-[#2a2a2a] rounded">
                <span className="text-[#a3a3a3] block text-[10px] uppercase">Authentication Security</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1.5 mt-0.5">
                  <ShieldCheck className="w-4 h-4" /> Supabase Secured OTP / Password Pass
                </span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
