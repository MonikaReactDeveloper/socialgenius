"use client";

import { useState } from "react";
import { CreditCard, Calendar, Receipt, Pencil } from "lucide-react";

export default function Billing() {
  const [plan, setPlan] = useState({
    name: "Pro Plan",
    price: "$29/month",
    renewalDate: "Nov 15, 2025",
    features: ["Unlimited caption generation", "Priority support", "Advanced analytics"],
  });

  const billingInfo = {
    name: "Monika Rathore",
    email: "monika@socialgenius.com",
    address: "201, Pearl Residency, Hyderabad, India",
    payment: "**** **** **** 4829",
    method: "Visa",
  };

  const invoices = [
    { id: "INV-001", date: "Sep 15, 2025", amount: "$29.00", status: "Paid" },
    { id: "INV-002", date: "Oct 15, 2025", amount: "$29.00", status: "Paid" },
    { id: "INV-003", date: "Nov 15, 2025", amount: "$29.00", status: "Upcoming" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center px-6 py-10">
      <div className="w-full max-w-5xl">
        <h1 className="text-3xl font-bold text-orange-400 mb-8 text-center">
          Billing & Subscription
        </h1>

        {/* Billing Info Section */}
        <div className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800 shadow-md">
          <div className="flex flex-wrap justify-between items-start gap-6">
            <div className="flex-1 min-w-[250px]">
              <h2 className="text-xl font-semibold text-orange-300 mb-3">
                Billing Information
              </h2>
              <p className="text-sm text-gray-400">{billingInfo.name}</p>
              <p className="text-sm text-gray-400">{billingInfo.email}</p>
              <p className="text-sm text-gray-400">{billingInfo.address}</p>
            </div>
            <div className="flex-1 min-w-[250px]">
              <h2 className="text-xl font-semibold text-orange-300 mb-3">
                Payment Method
              </h2>
              <div className="flex items-center gap-3">
                <CreditCard className="text-orange-400" />
                <p className="text-sm text-gray-400">
                  {billingInfo.method} ending in {billingInfo.payment.slice(-4)}
                </p>
              </div>
            </div>
           <button
  className="w-50 flex items-center justify-center text-center gap-3 px-4 h-14 rounded-lg transition-all font-medium bg-gradient-to-r from-orange-500 to-orange-300 text-white shadow-lg hover:opacity-90"
>
  <Pencil size={18} />
  Edit
</button>

          </div>
        </div>

        {/* Current Plan Section */}
        <div className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800 shadow-md">
          <h2 className="text-xl font-semibold text-orange-300 mb-4 flex items-center gap-2">
            <Calendar className="text-orange-400" /> Current Plan
          </h2>
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              <p className="text-gray-400 mt-1">{plan.price}</p>
              <p className="text-gray-500 text-sm mt-1">
                Next renewal: <span className="text-gray-300">{plan.renewalDate}</span>
              </p>
              <ul className="mt-3 space-y-1 text-gray-400 text-sm">
                {plan.features.map((feature, i) => (
                  <li key={i}>• {feature}</li>
                ))}
              </ul>
            </div>

                   <button
  className="w-50 flex items-center justify-center text-center gap-3 px-4 h-14 rounded-lg transition-all font-medium bg-gradient-to-r from-orange-500 to-orange-300 text-white shadow-lg hover:opacity-90"
>
  Upgrade Plan
</button>
          </div>
        </div>

        {/* Billing History Section */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 shadow-md">
          <h2 className="text-xl font-semibold text-orange-300 mb-4 flex items-center gap-2">
            <Receipt className="text-orange-400" /> Billing History
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-gray-300 border-collapse">
              <thead>
                <tr className="border-b border-gray-700 text-sm text-gray-400">
                  <th className="p-3">Invoice ID</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="border-b border-gray-800 hover:bg-gray-800 transition-all"
                  >
                    <td className="p-3">{invoice.id}</td>
                    <td className="p-3">{invoice.date}</td>
                    <td className="p-3">{invoice.amount}</td>
                    <td
                      className={`p-3 font-semibold ${
                        invoice.status === "Paid"
                          ? "text-green-400"
                          : "text-yellow-400"
                      }`}
                    >
                      {invoice.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
