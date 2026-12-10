import React, { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { Check, Coins, Loader2, ShieldCheck } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { CREDIT_PACKAGES } from '../utils/mockData';
import {
  createOrderApi,
  verifyPaymentApi,
  fetchPaymentHistoryApi,
} from '../services/paymentApi';

export default function Pricing() {
  const {
    isAuthenticated,
    user,
    refreshUser,
    refreshStats,
    setAuthModalOpen,
  } = useAuth();

  const [loadingPkg, setLoadingPkg] = useState(null);
  const [payments, setPayments] = useState([]);

  const loadHistory = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await fetchPaymentHistoryApi();
      if (data?.success && Array.isArray(data.payments)) {
        setPayments(data.payments);
      }
    } catch {
      // Ignore
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleBuy = async (pkg) => {
    if (!isAuthenticated) {
      setAuthModalOpen(true);
      return;
    }
    if (loadingPkg) return;

    if (!window.Razorpay) {
      toast.error('Razorpay Checkout failed to load. Please refresh the page.');
      return;
    }

    setLoadingPkg(pkg.id);
    try {
      const orderRes = await createOrderApi(pkg.id);
      if (!orderRes?.success || !orderRes.order) {
        throw new Error('Could not create payment order.');
      }

      const { id: orderId, amount, currency, keyId, packageName, credits } =
        orderRes.order;

      const options = {
        key: keyId,
        amount,
        currency,
        name: 'PixelAI',
        description: `${packageName} — ${credits} Credits`,
        order_id: orderId,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
        },
        theme: {
          color: '#5B21B6',
        },
        handler: async (response) => {
          try {
            const verifyRes = await verifyPaymentApi({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            if (verifyRes?.success) {
              await Promise.all([refreshUser(), refreshStats(), loadHistory()]);
              toast.success(`Payment verified! Added ${credits} credits.`);
            } else {
              toast.error('Payment verification failed.');
            }
          } catch (err) {
            toast.error(
              err.response?.data?.message || 'Payment verification failed.'
            );
          } finally {
            setLoadingPkg(null);
          }
        },
        modal: {
          ondismiss: () => {
            setLoadingPkg(null);
            toast('Checkout cancelled.');
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp) => {
        setLoadingPkg(null);
        toast.error(resp.error?.description || 'Payment failed.');
      });
      rzp.open();
    } catch (err) {
      setLoadingPkg(null);
      toast.error(err.response?.data?.message || err.message || 'Order creation failed.');
    }
  };

  const content = (
    <div className="mx-auto max-w-6xl space-y-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#111827]">
            Buy PixelAI Credits
          </h2>
          <p className="mt-1 text-sm text-[#4B5563]">
            AI Background Removal = 2 credits · Resize, Compress, Filters, Convert = 1 credit
          </p>
        </div>
        {isAuthenticated && (
          <div className="flex items-center gap-2 rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] px-4 py-2.5">
            <Coins className="h-5 w-5 text-[#5B21B6]" />
            <div>
              <p className="text-[11px] font-medium text-[#4B5563]">Current Balance</p>
              <p className="font-mono text-lg font-bold text-[#5B21B6] tabular-nums">
                {user?.credits ?? 0} Credits
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Packages */}
      <div className="grid gap-6 lg:grid-cols-3">
        {CREDIT_PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            className={`flex flex-col justify-between rounded-2xl border p-6 ${
              pkg.popular
                ? 'border-[#5B21B6] bg-white shadow-md ring-1 ring-[#5B21B6]/20'
                : 'border-[#E5E7EB] bg-white'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-[#111827]">
                  {pkg.name}
                </h3>
                {pkg.popular && (
                  <span className="rounded-full bg-[#5B21B6] px-2.5 py-0.5 text-xs font-semibold text-white">
                    Best Value
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold text-[#111827] tabular-nums">
                  ₹{pkg.price}
                </span>
                <span className="text-sm font-medium text-[#4B5563]">
                  for {pkg.credits} credits
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-[#5B21B6]">{pkg.perCredit}</p>
              <p className="mt-3 text-sm text-[#4B5563]">{pkg.description}</p>

              <ul className="mt-5 space-y-2.5">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#111827]">
                    <Check className="h-4 w-4 shrink-0 text-[#047857]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <button
                onClick={() => handleBuy(pkg)}
                disabled={loadingPkg === pkg.id}
                className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition ${
                  pkg.popular
                    ? 'bg-[#5B21B6] text-white hover:bg-[#6D28D9]'
                    : 'border border-[#E5E7EB] bg-[#F8FAFC] text-[#111827] hover:bg-[#F1F5F9]'
                } disabled:opacity-60`}
              >
                {loadingPkg === pkg.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                <span>Buy {pkg.credits} Credits</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-[#4B5563]">
        <ShieldCheck className="h-4 w-4 text-[#047857]" />
        <span>Secured by Razorpay (Test Mode) · One-time credit purchase</span>
      </div>

      {/* Payment History */}
      {isAuthenticated && (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h3 className="font-display text-lg font-bold text-[#111827]">
            Payment History
          </h3>
          {payments.length === 0 ? (
            <p className="mt-3 text-sm text-[#4B5563]">No payments yet.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] text-xs font-semibold uppercase text-[#4B5563]">
                    <th className="py-3 pr-4">Order ID</th>
                    <th className="py-3 pr-4">Package</th>
                    <th className="py-3 pr-4">Amount</th>
                    <th className="py-3 pr-4">Credits</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {payments.map((p) => (
                    <tr key={p._id}>
                      <td className="py-3 pr-4 font-mono text-xs text-[#4B5563]">
                        {p.razorpayOrderId}
                      </td>
                      <td className="py-3 pr-4 font-medium text-[#111827]">
                        {p.packageName}
                      </td>
                      <td className="py-3 pr-4 font-mono tabular-nums">
                        ₹{Math.round((p.amount || 0) / 100)}
                      </td>
                      <td className="py-3 pr-4 font-mono text-[#5B21B6] tabular-nums">
                        +{p.credits}
                      </td>
                      <td className="py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            p.status === 'paid'
                              ? 'bg-emerald-50 text-[#047857]'
                              : p.status === 'failed'
                              ? 'bg-red-50 text-[#DC2626]'
                              : 'bg-amber-50 text-[#B45309]'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (isAuthenticated) {
    return <DashboardLayout title="Pricing & Credits">{content}</DashboardLayout>;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <main className="px-4 py-12 sm:px-6 lg:px-8">{content}</main>
      <Footer />
    </div>
  );
}
