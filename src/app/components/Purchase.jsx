import { useState } from "react";
// Import the missing icons so they don't throw errors next!
import { Trash2, Plus, Check, Search } from "lucide-react";

// Mock data definitions used by the component
const suppliers = [
  { id: 1, name: "TechVision Pvt Ltd" },
  { id: 2, name: "FabWorld Exports" },
  { id: 3, name: "AgriLink Wholesale" }
];

const products = [
  { id: 1, name: "Wireless Mouse", price: 500 },
  { id: 2, name: "Mechanical Keyboard", price: 1500 },
  { id: 3, name: "LED Monitor", price: 8500 }
];

const statusBadge = (status) => {
  const classes = status === "Received" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800";
  return <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${classes}`}>{status}</span>;
};

// Destructure the UI components passed from App.jsx here
function Purchase({ Card, Select, Input, Btn }) {
  const [activeTab, setActiveTab] = useState("entry");
  const [supplier, setSupplier] = useState(suppliers[0].name);
  const [items, setItems] = useState([{ product: "", qty: 1, rate: 0 }]);

  return (
    <div className="space-y-5">
      <div className="flex border-b border-slate-200 gap-6">
        {[
          ["entry", "New Purchase"],
          ["history", "Purchase History"],
        ].map(([k, l]) => (
          <button
            key={k}
            onClick={() => setActiveTab(String(k))}
            className={`pb-3 text-sm font-medium transition-all border-b-2 -mb-px ${activeTab === k ? "border-red-500 text-red-500" : "border-transparent text-slate-500 hover:text-slate-700"}`}
          >
            {l}
          </button>
        ))}
      </div>

      {activeTab === "entry" ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">
            <Card className="p-5">
              <h3 className="font-semibold text-slate-900 mb-4">Purchase Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <Select
                  label="Supplier"
                  value={supplier}
                  onChange={setSupplier}
                  options={suppliers.map((s) => s.name)}
                />
                <Input label="Invoice No." placeholder="SUPP-INV-001" />
                <Input
                  label="Purchase Date"
                  type="date"
                  value={new Date().toISOString().slice(0, 10)}
                />
                <Input label="Due Date" type="date" />
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="font-semibold text-slate-900 mb-4">Products</h3>
              <table className="w-full text-sm mb-3">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left pb-2 text-xs text-slate-500">Product</th>
                    <th className="text-center pb-2 text-xs text-slate-500 w-20">Qty</th>
                    <th className="text-right pb-2 text-xs text-slate-500 w-28">Rate</th>
                    <th className="text-right pb-2 text-xs text-slate-500 w-28">Amount</th>
                    <th className="text-center pb-2 text-xs text-slate-500 w-16">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, i) => (
                    <tr key={i} className="border-b border-slate-50">
                      <td className="py-2">
                        <select
                          value={item.product}
                          onChange={(e) => {
                            const selectedProduct = products.find((p) => p.name === e.target.value);
                            setItems((prev) =>
                              prev.map((row, index) =>
                                index === i
                                  ? {
                                      ...row,
                                      product: e.target.value,
                                      rate: selectedProduct ? selectedProduct.price : 0,
                                    }
                                  : row
                              )
                            );
                          }}
                          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500"
                        >
                          <option value="">Select Product</option>
                          {products.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-2 px-2">
                        <input
                          type="number"
                          min={1}
                          value={item.qty}
                          onChange={(e) =>
                            setItems((prev) =>
                              prev.map((row, index) =>
                                index === i ? { ...row, qty: Number(e.target.value) || 1 } : row
                              )
                            )
                          }
                          className="w-full text-center border border-slate-200 rounded-lg px-2 py-2 text-sm outline-none focus:ring-2 focus:ring-red-500"
                        />
                      </td>
                      <td className="py-2 px-2">
                        <input
                          type="number"
                          value={item.rate}
                          onChange={(e) =>
                            setItems((prev) =>
                              prev.map((row, index) =>
                                index === i ? { ...row, rate: Number(e.target.value) || 0 } : row
                              )
                            )
                          }
                          className="w-full text-right border border-slate-200 rounded-lg px-2 py-2 text-sm outline-none focus:ring-2 focus:ring-red-500"
                        />
                      </td>
                      <td className="py-2 text-right font-medium text-slate-900">
                        ₹{item.qty * item.rate}
                      </td>
                      <td className="py-2 text-center">
                        <button
                          onClick={() => setItems((prev) => prev.filter((_, index) => index !== i))}
                          className="text-red-500 hover:text-red-700 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Btn
                variant="outline"
                size="sm"
                onClick={() => setItems((it) => [...it, { product: "", qty: 1, rate: 0 }])}
                icon={<Plus className="w-3.5 h-3.5" />}
              >
                Add Row
              </Btn>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="font-semibold text-slate-900 mb-4">Payment Summary</h3>
              <div className="space-y-3">
                {[
                  ["Subtotal", "₹0"],
                  ["GST (18%)", "+ ₹0"],
                  ["Discount", "- ₹0"],
                  ["Total", "₹0"],
                ].map(([l, v], i) => (
                  <div
                    key={l}
                    className={`flex justify-between text-sm ${i === 3 ? "font-bold text-slate-900 border-t border-slate-200 pt-3" : "text-slate-600"}`}
                  >
                    <span>{l}</span>
                    <span className="font-mono">{v}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-3">
                <Select
                  label="Payment Status"
                  value="Unpaid"
                  onChange={() => {}}
                  options={["Paid", "Unpaid", "Partial"]}
                />
                <Btn
                  variant="success"
                  className="w-full justify-center"
                  icon={<Check className="w-4 h-4" />}
                >
                  Save Purchase
                </Btn>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <Card>
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <Input placeholder="Search purchases..." icon={<Search className="w-4 h-4" />} />
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                {["PO No.", "Supplier", "Date", "Items", "Total", "Status"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                ["PO-2024-038", "TechVision Pvt Ltd", "2024-08-10", 5, "₹1,24,800", "Received"],
                ["PO-2024-037", "FabWorld Exports", "2024-08-07", 12, "₹48,200", "Received"],
                ["PO-2024-036", "AgriLink Wholesale", "2024-08-03", 8, "₹32,600", "Pending"],
              ].map(([id, sup, date, items, total, status]) => (
                <tr key={id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5 font-mono text-xs text-red-500">{id}</td>
                  <td className="px-5 py-3.5 text-slate-900">{sup}</td>
                  <td className="px-5 py-3.5 text-slate-500 text-xs font-mono">{date}</td>
                  <td className="px-5 py-3.5 text-slate-600">{items}</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">{total}</td>
                  <td className="px-5 py-3.5">{statusBadge(status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}

export default Purchase;