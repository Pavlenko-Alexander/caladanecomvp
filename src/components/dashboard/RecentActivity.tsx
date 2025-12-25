import React from "react";
import { Transaction } from "../../services/dashboard.service";
import { formatCurrency } from "../../utils/formatters";

interface RecentActivityProps {
  transactions: Transaction[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ transactions }) => {
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="w-full bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-6">
      <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 px-4 text-sm font-medium text-white/70">
                Type
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-white/70">
                Amount
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-white/70">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {recentTransactions.length > 0 ? (
              recentTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      {transaction.icon && (
                        <img
                          src={transaction.icon}
                          alt={transaction.symbol}
                          className="w-5 h-5 object-contain opacity-80"
                        />
                      )}
                      <span className="text-white font-medium text-sm">
                        {transaction.symbol}
                      </span>
                      <span
                        className={`px-2 py-1 rounded text-sm ${
                          transaction.action === "Buy"
                            ? "bg-green-500/20 text-green-500"
                            : "bg-red-500/20 text-red-500"
                        }`}
                      >
                        {transaction.action}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <span className="text-white font-semibold">
                      {transaction.action === "Buy" ? "+" : "-"}
                      {formatCurrency(transaction.total)}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-white/70 text-sm">
                    {transaction.date} {transaction.time}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="text-center py-10 text-white/30">
                  No recent activity found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentActivity;
