import { useState } from "react";
// 1. Fixed missing icon imports
import { 
  Printer, 
  Download, 
  Search, 
  Package, 
  ShoppingCart, 
  X, 
  Minus, 
  Plus, 
  Receipt 
} from "lucide-react";

// 2. Fixed missing currency formatting helper
const fmt = (val) => `₹${Number(val).toLocaleString("en-IN")}`;

// Dummy Component to prevent Badge crashes if it doesn't exist globally
function Badge({ label, variant }) {
  const classes = variant === "green" ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-800";
  return <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${classes}`}>{label}</span>;
}

// 3. Fixed missing mock data arrays 
const posProducts = [
  { id: 1, name: "Wireless Mouse", sku: "MS-001", stock: 15, price: 500 },
  { id: 2, name: "Mechanical Keyboard", sku: "KB-002", stock: 5, price: 1500 },
  { id: 3, name: "LED Monitor", sku: "MN-003", stock: 22, price: 8500 }
];

const customers = [
  { id: 1, name: "Rahul Sharma" },
  { id: 2, name: "Amit Patel" },
  { id: 3, name: "Priya Singh" }
];

// 4. Added props destructuring here ({ Card, Select, Input, Btn })
function POSScreen({ Card, Select, Input, Btn }) {
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState("Walk-in Customer");
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [search, setSearch] = useState("");
  const [gstRate] = useState(18);
  const [showInvoice, setShowInvoice] = useState(false);

  const filteredProducts = posProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.includes(search),
  );
  
  const addToCart = (p) => {
    setCart((c) => {
      const ex = c.find((i) => i.product.id === p.id);
      if (ex)
        return c.map((i) =>
          i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i,
        );
      return [...c, { product: p, qty: 1, discount: 0 }];
    });
  };
  
  const updateQty = (id, delta) => {
    setCart((c) =>
      c
        .map((i) =>
          i.product.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i,
        )
        .filter((i) => i.qty > 0),
    );
  };
  
  const removeItem = (id) =>
    setCart((c) => c.filter((i) => i.product.id !== id));

  const subtotal = cart.reduce(
    (s, i) => s + i.product.price * i.qty * (1 - i.discount / 100),
    0,
  );
  const gst = Math.round((subtotal * gstRate) / 100);
  const total = subtotal + gst;

  if (showInvoice) {
    return (
      <div className="max-w-2xl mx-auto">
        <Btn
          variant="ghost"
          size="sm"
          onClick={() => setShowInvoice(false)}
          className="mb-4"
        >
          ← Back to Billing
        </Btn>
        <Card className="p-8">
          <div className="flex items-start justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-red-600">Vyapaar</span>
              </div>
              <p className="text-xs text-slate-500">GSTIN: 27AAPCS0510Q1Z6</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-red-600 font-mono text-lg">
                INV-2024-1043
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Date: {new Date().toLocaleDateString("en-IN")}
              </p>
              <Badge label="Paid" variant="green" />
            </div>
          </div>
          <div className="mb-6">
            <p className="text-xs text-slate-500 mb-1">Bill To:</p>
            <p className="font-semibold text-slate-900">{customer}</p>
          </div>
          <table className="w-full text-sm mb-5">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left pb-2 text-xs text-slate-500">Item</th>
                <th className="text-center pb-2 text-xs text-slate-500">Qty</th>
                <th className="text-right pb-2 text-xs text-slate-500">Rate</th>
                <th className="text-right pb-2 text-xs text-slate-500">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {cart.map((i) => (
                <tr key={i.product.id}>
                  <td className="py-2.5 text-slate-800">{i.product.name}</td>
                  <td className="py-2.5 text-center text-slate-600">{i.qty}</td>
                  <td className="py-2.5 text-right font-mono text-slate-700">
                    {fmt(i.product.price)}
                  </td>
                  <td className="py-2.5 text-right font-mono font-medium text-slate-900">
                    {fmt(i.product.price * i.qty)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-end">
            <div className="w-52 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-mono">{fmt(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>GST ({gstRate}%)</span>
                <span className="font-mono">+{fmt(gst)}</span>
              </div>
              <div className="flex justify-between font-bold text-slate-900 text-base border-t border-slate-200 pt-2 mt-2">
                <span>Total</span>
                <span className="font-mono text-red-600">{fmt(total)}</span>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-5 border-t border-slate-100 flex gap-3">
            <Btn
              variant="primary"
              className="bg-red-600 hover:bg-red-700 text-white"
              icon={<Printer className="w-4 h-4" />}
            >
              Print Invoice
            </Btn>
            <Btn variant="outline" icon={<Download className="w-4 h-4" />}>
              Download PDF
            </Btn>
            <Btn
              variant="ghost"
              onClick={() => {
                setShowInvoice(false);
                setCart([]);
              }}
            >
              New Invoice
            </Btn>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex gap-5 h-[calc(100vh-160px)]">
      {/* Left: Products */}
      <div className="flex-1 flex flex-col gap-4 min-w-0">
        <div className="mb-4">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value || e)}
            placeholder="Search product..."
            icon={<Search className="w-4 h-4" />}
          />
        </div>
        <div className="flex flex-col gap-2 overflow-y-auto">
          {filteredProducts.map((p) => (
            <button
              key={p.id}
              onClick={() => addToCart(p)}
              className="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-4 py-3 hover:border-red-500 hover:bg-slate-50 transition-all"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <Package className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <div className="min-w-0 text-left">
                  <p className="font-medium text-sm truncate text-slate-900">
                    {p.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {p.sku}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 ml-4">
                <span
                  className={`text-xs font-medium px-2 py-1 rounded ${
                    p.stock < 10
                      ? "bg-amber-50 text-amber-600"
                      : "bg-emerald-50 text-emerald-600"
                  }`}
                >
                  {p.stock} left
                </span>
                <span className="font-bold text-slate-900 w-20 text-right">
                  {fmt(p.price)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right: Cart */}
      <Card className="w-80 flex-shrink-0 flex flex-col">
        <div className="p-4 border-b border-slate-100">
          <h3 className="font-semibold text-slate-900 mb-3">Current Bill</h3>
          <Select
            label="Customer"
            value={customer}
            onChange={setCustomer}
            options={["Walk-in Customer", ...customers.map((c) => c.name)]}
          />
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingCart className="w-10 h-10 text-slate-300 mb-3" />
              <p className="text-sm text-slate-500">Cart is empty</p>
              <p className="text-xs text-slate-400">Click products to add</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="bg-slate-50 rounded-xl p-3">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-xs font-semibold text-slate-900 flex-1 leading-snug text-left">
                    {item.product.name}
                  </p>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="text-slate-400 hover:text-red-500 ml-2 flex-shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.product.id, -1)}
                      className="w-6 h-6 bg-white border border-slate-200 rounded-md flex items-center justify-center hover:bg-slate-50"
                    >
                      <Minus className="w-3 h-3 text-slate-600" />
                    </button>
                    <span className="text-sm font-bold text-slate-900 w-6 text-center">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateQty(item.product.id, 1)}
                      className="w-6 h-6 bg-red-600 rounded-md flex items-center justify-center hover:bg-red-700"
                    >
                      <Plus className="w-3 h-3 text-white" />
                    </button>
                  </div>
                  <span className="text-sm font-bold text-slate-900">
                    {fmt(item.product.price * item.qty)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t border-slate-100 space-y-3">
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-mono">{fmt(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>GST ({gstRate}%)</span>
              <span className="font-mono">+{fmt(gst)}</span>
            </div>
            <div className="flex justify-between font-bold text-slate-900 text-base border-t border-slate-200 pt-1.5 mt-1.5">
              <span>Total</span>
              <span className="font-mono text-slate-900">{fmt(total)}</span>
            </div>
          </div>
          <Select
            label="Payment Mode"
            value={paymentMode}
            onChange={setPaymentMode}
            options={["Cash", "UPI", "Card", "Bank Transfer", "Credit"]}
          />
          <Btn
            variant="success"
            onClick={() => cart.length > 0 && setShowInvoice(true)}
            disabled={cart.length === 0}
            className="w-full justify-center"
            icon={<Receipt className="w-4 h-4" />}
          >
            Generate Invoice
          </Btn>
        </div>
      </Card>
    </div>
  );
}

export default POSScreen;