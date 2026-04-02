import { useMemo, useState } from "react";
import { CreditCard, Ban, RefreshCcw, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

type SubscriptionStatus = "active" | "past_due" | "canceled";

type PremiumUser = {
  id: number;
  name: string;
  email: string;
  plan: "Premium Monthly" | "Free";
  startedAt: string;
  renewsAt: string;
  status: SubscriptionStatus;
};

type Transaction = {
  id: string;
  user: string;
  plan: string;
  amount: number;
  date: string;
  method: "GCash" | "Card" | "Bank Transfer";
  status: "paid" | "refunded";
};

const statusClasses: Record<SubscriptionStatus, string> = {
  active: "bg-green-100 text-green-700",
  past_due: "bg-amber-100 text-amber-700",
  canceled: "bg-red-100 text-red-700",
};

const seedUsers: PremiumUser[] = [
  {
    id: 1,
    name: "Maria Santos",
    email: "maria.santos@example.com",
    plan: "Premium Monthly",
    startedAt: "2026-01-12",
    renewsAt: "2026-04-12",
    status: "active",
  },
  {
    id: 2,
    name: "Juan Dela Cruz",
    email: "juan.delacruz@example.com",
    plan: "Premium Monthly",
    startedAt: "2025-12-01",
    renewsAt: "2026-03-01",
    status: "past_due",
  },
  {
    id: 3,
    name: "Aira Lim",
    email: "aira.lim@example.com",
    plan: "Premium Monthly",
    startedAt: "2025-10-22",
    renewsAt: "2026-01-22",
    status: "canceled",
  },
  {
    id: 4,
    name: "Paolo Reyes",
    email: "paolo.reyes@example.com",
    plan: "Free",
    startedAt: "2026-02-01",
    renewsAt: "2026-05-01",
    status: "active",
  },
];

const seedTransactions: Transaction[] = [
  {
    id: "TXN-24031",
    user: "Maria Santos",
    plan: "Premium Monthly",
    amount: 199,
    date: "2026-03-12",
    method: "Card",
    status: "paid",
  },
  {
    id: "TXN-24028",
    user: "Juan Dela Cruz",
    plan: "Premium Monthly",
    amount: 199,
    date: "2026-03-01",
    method: "GCash",
    status: "paid",
  },
  {
    id: "TXN-24014",
    user: "Aira Lim",
    plan: "Premium Monthly",
    amount: 199,
    date: "2026-02-22",
    method: "Bank Transfer",
    status: "refunded",
  },
  {
    id: "TXN-24009",
    user: "Paolo Reyes",
    plan: "Premium Monthly",
    amount: 199,
    date: "2026-02-01",
    method: "Card",
    status: "paid",
  },
];

function formatPhp(amount: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function AdminSubscriptionManagement() {
  const [premiumUsers, setPremiumUsers] = useState<PremiumUser[]>(seedUsers);
  const [statusFilter, setStatusFilter] = useState<"all" | SubscriptionStatus>("all");

  const visibleUsers = premiumUsers.filter((user) =>
    statusFilter === "all" ? true : user.status === statusFilter
  );

  const totalRevenue = useMemo(
    () => seedTransactions.filter((txn) => txn.status === "paid").reduce((sum, txn) => sum + txn.amount, 0),
    []
  );

  const activeCount = premiumUsers.filter((u) => u.status === "active").length;

  const cancelSubscription = (id: number) => {
    setPremiumUsers((prev) => prev.map((user) => (user.id === id ? { ...user, status: "canceled" } : user)));
  };

  const reactivateSubscription = (id: number) => {
    setPremiumUsers((prev) => prev.map((user) => (user.id === id ? { ...user, status: "active" } : user)));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Subscription Management</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Plan rules: Free has 3 scans per month, Premium Monthly is PHP 199 with unlimited scans
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Free Plan</p>
          <p className="text-lg font-display font-bold text-gray-900 mt-1">PHP 0</p>
          <p className="text-sm text-gray-500">3 skin scan usages per month</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-magenta-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-magenta-500">Premium Monthly</p>
          <p className="text-lg font-display font-bold text-gray-900 mt-1">PHP 199 / month</p>
          <p className="text-sm text-gray-500">Unlimited skin scans</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center gap-2 text-magenta-600 mb-2">
            <CreditCard className="w-4 h-4" />
            <p className="text-xs font-semibold uppercase tracking-wider">Premium Users</p>
          </div>
          <p className="text-2xl font-display font-bold text-gray-900">{premiumUsers.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center gap-2 text-green-700 mb-2">
            <DollarSign className="w-4 h-4" />
            <p className="text-xs font-semibold uppercase tracking-wider">Revenue</p>
          </div>
          <p className="text-2xl font-display font-bold text-gray-900">{formatPhp(totalRevenue)}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center gap-2 text-blue-700 mb-2">
            <RefreshCcw className="w-4 h-4" />
            <p className="text-xs font-semibold uppercase tracking-wider">Active Plans</p>
          </div>
          <p className="text-2xl font-display font-bold text-gray-900">{activeCount}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-4">
        <div className="flex flex-wrap gap-2">
          {(["all", "active", "past_due", "canceled"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-semibold transition-colors",
                statusFilter === status
                  ? "bg-magenta-500 text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              )}
            >
              {status.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-display font-bold text-gray-900">Premium User Subscriptions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">User</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Plan</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Start Date</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Renewal Date</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Status</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleUsers.map((user) => (
                <tr key={user.id} className="border-t border-gray-50 hover:bg-gray-50/70 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-400">{user.email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{user.plan}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{user.startedAt}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{user.renewsAt}</td>
                  <td className="px-6 py-4">
                    <span className={cn("px-3 py-1 rounded-full text-xs font-semibold capitalize", statusClasses[user.status])}>
                      {user.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {user.status !== "canceled" ? (
                      <button
                        onClick={() => cancelSubscription(user.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-medium hover:bg-red-100 transition-colors"
                      >
                        <Ban className="w-3.5 h-3.5" /> Cancel
                      </button>
                    ) : (
                      <button
                        onClick={() => reactivateSubscription(user.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 text-xs font-medium hover:bg-emerald-100 transition-colors"
                      >
                        <RefreshCcw className="w-3.5 h-3.5" /> Reactivate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-display font-bold text-gray-900">Revenue and Transaction History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Transaction ID</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">User</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Plan</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Amount</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Date</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Method</th>
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {seedTransactions.map((txn) => (
                <tr key={txn.id} className="border-t border-gray-50 hover:bg-gray-50/70 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-700">{txn.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{txn.user}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{txn.plan}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{formatPhp(txn.amount)}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{txn.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{txn.method}</td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "px-3 py-1 rounded-full text-xs font-semibold capitalize",
                        txn.status === "paid" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                      )}
                    >
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
