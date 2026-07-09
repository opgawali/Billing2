import { useState } from "react";
import { customers } from "../../data/customersData";


function Customers() {
  const [selectedCustomer, setSelectedCustomer] = useState(customers[0]);
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [balance, setBalance] = useState("");
  const [gstin, setGstin] = useState("");
  const [email, setEmail] = useState("");
  const [pan, setPan] = useState("");
  const [creditLimit, setCreditLimit] = useState("");
  const [contactPerson, setContactPerson] = useState("");

  const [customerList, setCustomerList] = useState(customers);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState("gst");

  const [customerSettings, setCustomerSettings] = useState({
  email: true,
  pan: true,
  creditLimit: true,
  contactPerson: true,
  });

  const [address, setAddress] = useState("");
  const [state, setState] = useState(""); 

  const [searchTerm, setSearchTerm] = useState("");

  const filteredCustomers = customerList.filter((customer) =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSaveCustomer = () => {
    if (!customerName || !mobile || !balance) {
      alert("Please fill all fields");
      return;
    }

    if (editingId !== null) {
      const updatedCustomers = customerList.map((customer) =>
        customer.id === editingId
          ? {
              ...customer,
              name: customerName,
              mobile: mobile,
              gstin: gstin,
              balance: balance,
              address: address,
              state: state, 
              email: email,
              pan: pan,
              creditLimit: creditLimit,
              contactPerson: contactPerson,
            }
          : customer
      );

      setCustomerList(updatedCustomers);
      const updatedCustomer = updatedCustomers.find(
      (customer) => customer.id === editingId
    );

      setSelectedCustomer(updatedCustomer);
      setEditingId(null);
    } else {
      const newCustomer = {
      id: Date.now(),
      name: customerName,
      mobile: mobile,
      gstin: gstin,
      balance: balance,
      address: address,
      state: state,
      email: email,
      pan: pan,
      creditLimit: creditLimit,
      contactPerson: contactPerson,
     };

      setCustomerList([...customerList, newCustomer]);
    }

    setCustomerName("");
    setMobile("");
    setGstin("");
    setBalance("");
    setAddress("");
    setState("");
    setEmail("");
    setPan("");
    setCreditLimit("");
    setContactPerson("");

    setShowForm(false);
  };

  const handleSaveAndNew = () => {
  if (!customerName || !mobile || !balance) {
    alert("Please fill all fields");
    return;
  }

  const newCustomer = {
    id: Date.now(),
    name: customerName,
    mobile: mobile,
    gstin: gstin,
    balance: balance,
    address: address,
    state: state,
  };

  setCustomerList([...customerList, newCustomer]);

  setCustomerName("");
  setMobile("");
  setGstin("");
  setBalance("");
  setAddress("");
  setState("");
};

  const handleDelete = (id) => {
  const updatedList = customerList.filter(
    (customer) => customer.id !== id
  );

  setCustomerList(updatedList);

  if (selectedCustomer?.id === id) {
    setSelectedCustomer(updatedList[0] || null);
   }
 };

  const handleEdit = (customer) => {
  setCustomerName(customer.name);
  setMobile(customer.mobile);
  setGstin(customer.gstin);
  setBalance(customer.balance);

  setAddress(customer.address || "");
  setState(customer.state || "");

  setEditingId(customer.id);
  setShowForm(true);
};

  return (
  <div className="min-h-screen bg-gray-100 p-6">
   <div className="flex items-center justify-between mb-8">
  <h1 className="text-4xl font-semibold text-gray-800">
    Customers
  </h1>

  <div className="flex items-center gap-3">
    <button
      className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-semibold shadow-sm transition"
      onClick={() => {
        setEditingId(null);
        setCustomerName("");
        setMobile("");
        setGstin("");
        setBalance("");
        setAddress("");
        setState("");
        setActiveTab("gst");
        setShowForm(true);
      }}
    >
      + Add Customers
    </button>

    <button
      className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow hover:bg-gray-50"
      onClick={() => setShowSettings(true)}
    >
      ⚙️
    </button>
  </div>
</div>


    {showForm && (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

    <div className="bg-white w-[720px] max-w-[90vw] max-h-[88vh] rounded-xl shadow-2xl flex flex-col overflow-hidden">

      <div className="flex justify-between items-center px-8 py-5 bg-gray-50 border-b border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800">
          {editingId ? "Edit Customers" : "Add Customers"}
        </h2>

        <button
          className="text-2xl cursor-pointer bg-transparent border-none hover:text-red-500"
          onClick={() => setShowForm(false)}
        >
          ✕
        </button>
      </div>

      <div className="flex-1 px-8 py-6">

      <div className="grid grid-cols-3 gap-5 mt-6">
  <input
    className="flex-1 border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
    type="text"
    placeholder="Customer Name"
    value={customerName}
    onChange={(e) => setCustomerName(e.target.value)}
  />

  <input
    className="flex-1 border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
    type="text"
    placeholder="GSTIN"
    value={gstin}
    onChange={(e) => setGstin(e.target.value)}
  />

  <input
    className="flex-1 border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
    type="text"
    placeholder="Phone Number"
    value={mobile}
    onChange={(e) => setMobile(e.target.value)}
  />
  </div>


<div className="flex gap-8 px-2 border-b border-gray-200 mt-8">

  <button
className={`pb-4 text-sm font-medium tracking-wide ${
activeTab==="gst"
? "text-blue-600 border-b-2 border-blue-600 font-semibold"
: "text-gray-400 hover:text-gray-600"
}`}
    onClick={() => setActiveTab("gst")}
  >
    GST & Address
  </button>

  <button
className={`pb-4 text-sm font-medium tracking-wide ${
activeTab==="credit"
? "text-blue-600 border-b-2 border-blue-600 font-semibold"
: "text-gray-400 hover:text-gray-600"
}`}
    onClick={() => setActiveTab("credit")}
  >
    Credit & Balance
  </button>

  <button
className={`pb-4 text-sm font-medium tracking-wide ${
activeTab==="additional"
? "text-blue-600 border-b-2 border-blue-600 font-semibold"
: "text-gray-400 hover:text-gray-600"
}`}
    onClick={() => setActiveTab("additional")}
  >
    Additional Fields
  </button>

  
</div>
 
  {activeTab === "credit" && (
  <>
    <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-4">
  Credit & Balance
</h3>

    <input
      className="w-full border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      type="number"
      placeholder="Opening Balance"
      value={balance}
      onChange={(e) =>
        setBalance(e.target.value)
      }
    />
  </>
)}

  {activeTab === "gst" && (
  <div className="grid grid-cols-2 gap-8 mt-6">

    {/* LEFT SIDE */}
    <div className="space-y-4">

      <select className="w-full border rounded-md px-3 py-3">
        <option>Unregistered / Consumer</option>
        <option>Registered Business</option>
      </select>

      <input
        className="w-full border rounded-md px-3 py-3"
        placeholder="State"
        value={state}
        onChange={(e) => setState(e.target.value)}
      />

      <input
        className="w-full border rounded-md px-3 py-3"
        placeholder="Email ID"
      />

    </div>

    {/* RIGHT SIDE */}
    <div className="space-y-4">

      <textarea
        className="w-full border rounded-md px-3 py-3 h-28 resize-none"
        placeholder="Billing Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button className="text-blue-600 text-sm font-medium">
        + Enable Shipping Address
      </button>

    </div>

  </div>
)}

      {activeTab === "additional" && (
      <>
  <h3 className="text-lg font-semibold text-gray-700 mb-5">
    Additional Fields
  </h3>

  <div className="grid grid-cols-2 gap-4">

    {customerSettings.email && (
  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e)=>setEmail(e.target.value)}
    className="border border-gray-300 rounded-md px-3 py-3"
  />
)}
     {customerSettings.creditLimit && (
    <input
      type="text"
      placeholder="PAN Number"
      value={pan}
      onChange={(e)=>setPan(e.target.value)}
      className="border border-gray-300 rounded-md px-3 py-3"
    />
)}
      {customerSettings.creditLimit && (
    <input
      type="number"
      placeholder="Credit Limit"
      value={creditLimit}
      onChange={(e)=>setCreditLimit(e.target.value)}
      className="border border-gray-300 rounded-md px-3 py-3"
    />
)}
     {customerSettings.contactPerson && (
    <input
      type="text"
      placeholder="Contact Person"
      value={contactPerson}
      onChange={(e)=>setContactPerson(e.target.value)}
      className="border border-gray-300 rounded-md px-3 py-3"
    />
)}

  </div>
</>
      )}

    </div>

      <div className="border-t border-gray-200 bg-gray-50 px-8 py-4 flex justify-end gap-3">
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition"
          onClick={handleSaveCustomer}
        >
          {editingId ? "Update Customer" : "Save Customer"}
        </button>

        <button
         className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition"
         onClick={handleSaveAndNew}
        >
          Save & New
        </button>

        <button
          className="px-6 py-3 rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200 transition"
          onClick={() => setShowForm(false)}
         
        >
          Cancel
        </button>
      </div>

    </div>

  </div>
)}

    <div className="grid grid-cols-[360px_1fr] gap-0 rounded-xl border border-gray-200 bg-white overflow-hidden mt-4 shadow-sm">

      <div className="border-r border-gray-200 bg-white h-[650px] flex flex-col">

        <div className="p-4 border-b border-gray-200">
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-full px-4 py-3 shadow-sm">

    <span className="text-gray-400 mr-2">🔍</span>

    <input
  type="text"
  placeholder="Search Customer Name"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="w-full bg-transparent outline-none text-[15px] placeholder:text-gray-400"
/>

  </div>
</div>

        <div className="flex justify-between px-4 py-3 font-bold border-b border-gray-200 bg-gray-50">
  <span>Customer Name</span>
  <span>Amount</span>
</div>
       
       <div className="overflow-y-auto flex-1">
     {filteredCustomers.map((customer) => (
  <div
    key={customer.id}
    onClick={() => setSelectedCustomer(customer)}
    className={`px-5 py-4 border-b border-gray-100 cursor-pointer transition-all duration-200
      ${
        selectedCustomer?.id === customer.id
          ? "bg-blue-50 border-l-4 border-blue-600"
          : "hover:bg-gray-50"
      }`}
  >
    <div className="flex justify-between items-start">

      <div>
        <h3 className="font-medium text-gray-800">
          {customer.name}
        </h3>

      </div>

      <span className="text-green-600 font-bold text-lg">
        ₹ {customer.balance}
      </span>

    </div>
  </div>
))}
     </div>
      </div>

      <div className="min-h-[650px] bg-white p-8">

        {selectedCustomer ? (
          <>
          <div className="flex justify-between items-start border-b border-gray-200 pb-6">

  <div>

    <h2 className="text-3xl font-semibold text-gray-800">
      {selectedCustomer.name}
    </h2>

    <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">

      <span>{selectedCustomer.mobile}</span>


    </div>

  </div>

  <div className="flex gap-2">

    <button
      onClick={() => handleEdit(selectedCustomer)}
      className="h-10 w-10 rounded-full hover:bg-gray-100 transition"
    >
      ✏️
    </button>

    <button
      onClick={() => {
        const confirmDelete = window.confirm("Delete this customer?");
        if (confirmDelete) {
          handleDelete(selectedCustomer.id);
          setSelectedCustomer(null);
        }
      }}
      className="h-10 w-10 rounded-full hover:bg-red-50 text-red-500 transition"
    >
      🗑️
    </button>

  </div>

</div>

            <div className="mt-8 space-y-5">

  <div className="grid grid-cols-2 gap-y-5 gap-x-16">

    <div>
      <p className="text-xs uppercase tracking-wide text-gray-400">
        Mobile Number
      </p>
      <p className="mt-1 text-gray-800 font-medium">
        {selectedCustomer.mobile}
      </p>
    </div>

    <div>
      <p className="text-xs uppercase tracking-wide text-gray-400">
        GSTIN
      </p>
      <p className="mt-1 text-gray-800">
        {selectedCustomer.gstin || "-"}
      </p>
    </div>

    <div>
      <p className="text-xs uppercase tracking-wide text-gray-400">
        Balance
      </p>
      <p className="mt-1 text-lg font-semibold text-green-600">
        ₹ {selectedCustomer.balance}
      </p>
    </div>

    <div>
      <p className="text-xs uppercase tracking-wide text-gray-400">
        State
      </p>
      <p className="mt-1 text-gray-800">
        {selectedCustomer.state || "-"}
      </p>
    </div>

    <div className="col-span-2">
      <p className="text-xs uppercase tracking-wide text-gray-400">
        Address
      </p>
      <p className="mt-1 text-gray-800">
        {selectedCustomer.address || "-"}
      </p>
    </div>

    <div>
      <p className="text-xs uppercase tracking-wide text-gray-400">
        Email
      </p>
      <p className="mt-1 text-gray-800">
        {selectedCustomer.email || "-"}
      </p>
    </div>

    <div>
      <p className="text-xs uppercase tracking-wide text-gray-400">
        Contact Person
      </p>
      <p className="mt-1 text-gray-800">
        {selectedCustomer.contactPerson || "-"}
      </p>
    </div>

    <div>
      <p className="text-xs uppercase tracking-wide text-gray-400">
        PAN Number
      </p>
      <p className="mt-1 text-gray-800">
        {selectedCustomer.pan || "-"}
      </p>
    </div>

    <div>
      <p className="text-xs uppercase tracking-wide text-gray-400">
        Credit Limit
      </p>
      <p className="mt-1 text-gray-800">
        {selectedCustomer.creditLimit || "-"}
      </p>
    </div>

  </div>

</div>
            <br />


            <hr className="my-8 border-gray-200" />


          </>
        ) : (
          <>
            <h2>Customer Details</h2>

            <p>
              Select a customer to view
              details
            </p>
          </>
        )}

      </div>

    </div>

    {showSettings && (
    <div
className="fixed inset-0 bg-black/40 flex justify-end z-50"
onClick={() => setShowSettings(false)}
>
    <div
className="w-[390px] h-screen bg-white shadow-2xl flex flex-col pt-6"
onClick={(e)=>e.stopPropagation()}
>

      <div className="flex justify-between items-center px-5 pb-5 border-b border-gray-200">
        <h2 className="text-2xl font-semibold">
          Customer Settings
        </h2>

        <button
          className="text-2xl text-gray-500 hover:text-red-500 cursor-pointer"
          onClick={() => setShowSettings(false)}
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6">

  <div className="bg-gray-100 rounded-lg px-4 py-2 mb-5">
  <h3 className="font-semibold text-gray-700">
    General
  </h3>
  </div>

  <label className="flex items-center gap-3 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 px-2 rounded-md">
  <input
    type="checkbox"
    className="w-5 h-5 rounded"
  />
  Customer Grouping
</label>

  <label className="flex items-center gap-3 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 px-2 rounded-md">
  <input
    type="checkbox"
    className="w-5 h-5 rounded"
  />
  Shipping Address
</label>

 <label className="flex items-center gap-3 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 px-2 rounded-md">
  <input
    type="checkbox"
    className="w-5 h-5 rounded"
  />
  Manage Customer Status
</label>

 <hr className="my-4 border-gray-200" />

  <label className="flex items-center gap-3 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 px-2 rounded-md">
  <input
  type="checkbox"
  checked={customerSettings.email}
  onChange={() =>
    setCustomerSettings({
      ...customerSettings,
      email: !customerSettings.email,
    })
  }
  className="w-5 h-5 rounded"
/>
  Email
</label>

  <label className="flex items-center gap-3 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 px-2 rounded-md">
  <input
  type="checkbox"
  checked={customerSettings.pan}
  onChange={() =>
    setCustomerSettings({
      ...customerSettings,
      pan: !customerSettings.pan,
    })
  }
  className="w-5 h-5 rounded"
/>
  PAN Number
</label>

  <label className="flex items-center gap-3 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 px-2 rounded-md">
  <input
  type="checkbox"
  checked={customerSettings.creditLimit}
  onChange={() =>
    setCustomerSettings({
      ...customerSettings,
      creditLimit: !customerSettings.creditLimit,
    })
  }
  className="w-5 h-5 rounded"
/>
  Credit Limit
</label>

  <label className="flex items-center gap-3 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 px-2 rounded-md">
  <input
  type="checkbox"
  checked={customerSettings.contactPerson}
  onChange={() =>
    setCustomerSettings({
      ...customerSettings,
      contactPerson: !customerSettings.contactPerson,
    })
  }
  className="w-5 h-5 rounded"
/>
  Contact Person
</label>

 <hr className="my-4 border-gray-200" />

  <div className="bg-gray-100 rounded-lg px-4 py-2 mt-8 mb-5">
  <h3 className="font-semibold text-gray-700">
    Additional Fields
  </h3>
</div>

  <button
className="w-full mt-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
>
More Settings
</button>

  </div>

    </div>

  </div>
)}
  </div>
);
}

export default Customers;