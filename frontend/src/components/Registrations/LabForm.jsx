import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const inputStyle = "w-full bg-surface-container-high border-2 border-outline/10 rounded-xl px-4 py-3 focus:border-primary outline-none";

function LabForm() {

  const navigate = useNavigate();
  const { register, loading, error, success } = useAuth();

  const [formData, setFormData] = useState({
    ownerName:      "",
    labName:        "",
    license:        "",
    phone:          "",
    password:       "",
    email:          "",
    address:        "",
    city:           "",
    state:          "",
    pincode:        "",
    testType:       [],
    homeCollection: "",
    openingTime:    "",
    closingTime:    "",
    role:           "",
    agree:          false,
  });

  function formHandler(e) {
    const { name, value, type, checked } = e.target;

    if (name === "testType") {
      setFormData(prev => ({
        ...prev,
        testType: checked
          ? [...prev.testType, value]
          : prev.testType.filter(item => item !== value),
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  }

  async function submitHandler(e) {
    e.preventDefault();

    if (!formData.agree) {
      alert("Please confirm the information is correct.");
      return;
    }

    if (!formData.phone || !formData.password || !formData.labName) {
      alert("Please fill Lab Name, Phone and Password");
      return;
    }

    const result = await register("lab", {
      ownerName:      formData.ownerName,
      labName:        formData.labName,
      license:        formData.license,
      phone:          formData.phone,
      password:       formData.password,
      email:          formData.email,
      address:        formData.address,
      city:           formData.city,
      state:          formData.state,
      pincode:        formData.pincode,
      testTypes:      formData.testType,
      homeCollection: formData.homeCollection === "Yes",
      openingTime:    formData.openingTime,
      closingTime:    formData.closingTime,
    });

    if (result?.success) {
      setTimeout(() => navigate("/login/lab"), 1500);
    }
  }

  const timeOptions = [
    "06:00 AM","07:00 AM","08:00 AM","09:00 AM","10:00 AM","11:00 AM",
    "12:00 PM","01:00 PM","02:00 PM","03:00 PM","04:00 PM","05:00 PM",
    "06:00 PM","07:00 PM","08:00 PM","09:00 PM",
  ];

  const testTypes = ["Blood Test","X-Ray","MRI","CT Scan","Ultrasound","ECG","Urine Test"];

  return (
    <div className="w-full px-10 pb-10">
      <form onSubmit={submitHandler} className="space-y-8">

        {}
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl text-sm">
            ⚠️ {error}
          </div>
        )}

        {}
        {success && (
          <div className="bg-green-100 border border-green-300 text-green-700 px-4 py-3 rounded-xl text-sm">
            ✅ {success} Redirecting to login...
          </div>
        )}

        {}
        <h2 className="text-2xl underline text-primary font-bold">
          Basic Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">Lab Owner Name *</label>
            <input name="ownerName" placeholder="Enter owner name"
              value={formData.ownerName} onChange={formHandler} className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">Lab Name *</label>
            <input name="labName" placeholder="Enter lab name"
              value={formData.labName} onChange={formHandler} className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">License / Accreditation *</label>
            <input name="license" placeholder="e.g. NABL-12345"
              value={formData.license} onChange={formHandler} className={inputStyle} />
          </div>

        </div>

        {}
        <h2 className="text-2xl underline text-primary font-bold">
          Contact & Login
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">Phone Number *</label>
            <input type="tel" name="phone" placeholder="10 digit number"
              value={formData.phone} onChange={formHandler} maxLength={10} className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">Password *</label>
            <input type="password" name="password" placeholder="Min 6 characters"
              value={formData.password} onChange={formHandler} className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">Email</label>
            <input type="email" name="email" placeholder="Enter email"
              value={formData.email} onChange={formHandler} className={inputStyle} />
          </div>

        </div>

        {}
        <h2 className="text-2xl underline text-primary font-bold">
          Address
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="space-y-2 md:col-span-2">
            <label className="text-md font-semibold ml-1">Full Address</label>
            <input name="address" placeholder="Street address"
              value={formData.address} onChange={formHandler} className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">City *</label>
            <input name="city" placeholder="City"
              value={formData.city} onChange={formHandler} className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">State *</label>
            <input name="state" placeholder="State"
              value={formData.state} onChange={formHandler} className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">Pincode *</label>
            <input name="pincode" placeholder="6 digit pincode"
              value={formData.pincode} onChange={formHandler} maxLength={6} className={inputStyle} />
          </div>

        </div>

        {}
        <h2 className="text-2xl underline text-primary font-bold">
          Services Offered
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">Test Types</label>
            <div className="grid grid-cols-2 gap-3 bg-surface-container-high border-2 border-outline/10 rounded-xl px-4 py-3">
              {testTypes.map(t => (
                <label key={t} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="testType" value={t}
                    checked={formData.testType.includes(t)}
                    onChange={formHandler} className="w-4 h-4 accent-primary" />
                  <span className="text-sm">{t}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">Home Sample Collection</label>
            <select name="homeCollection" value={formData.homeCollection}
              onChange={formHandler} className={inputStyle}>
              <option value="">Select option</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

        </div>

        {}
        <h2 className="text-2xl underline text-primary font-bold">
          Operational Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">Opening Time</label>
            <select name="openingTime" value={formData.openingTime}
              onChange={formHandler} className={inputStyle}>
              <option value="">Select opening time</option>
              {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-md font-semibold ml-1">Closing Time</label>
            <select name="closingTime" value={formData.closingTime}
              onChange={formHandler} className={inputStyle}>
              <option value="">Select closing time</option>
              {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

        </div>

        {/* Agreement */}
        <div className="flex items-center gap-2">
          <input type="checkbox" name="agree" checked={formData.agree}
            onChange={formHandler} className="w-4 h-4 accent-primary" />
          <label className="text-sm text-on-surface-variant">
            All information provided is correct and authentic
          </label>
        </div>

        {}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-on-secondary-container text-white py-5 rounded-full font-bold text-lg shadow-xl disabled:opacity-50"
        >
          {loading ? "Registering Lab..." : "Register Lab"}
        </button>

      </form>
    </div>
  );
}

export default LabForm;
