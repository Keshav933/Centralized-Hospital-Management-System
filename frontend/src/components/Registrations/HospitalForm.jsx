import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const inputStyle = "w-full bg-surface-container-high border-2 border-outline/10 rounded-xl px-4 py-3 outline-none focus:border-primary";

function HospitalForm() {

  const navigate = useNavigate();
  const { register, loading, error, success } = useAuth();

  const [formData, setFormData] = useState({
    hospitalName:       "",
    registrationNumber: "",
    type:               "",
    phone:              "",
    password:           "",
    email:              "",
    website:            "",
    address:            "",
    city:               "",
    state:              "",
    pincode:            "",
    country:            "India",
    beds:               "",
    emergency:          "",
    icu:                "",
    adminName:          "",
  });

  function formHandler(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  async function submitHandler(e) {
    e.preventDefault();

    if (!formData.phone || !formData.password || !formData.hospitalName) {
      alert("Please fill Hospital Name, Phone and Password");
      return;
    }

    const result = await register("hospital", {
      hospitalName:       formData.hospitalName,
      registrationNumber: formData.registrationNumber,
      type:               formData.type,
      phone:              formData.phone,
      password:           formData.password,
      email:              formData.email,
      website:            formData.website,
      adminName:          formData.adminName,
      address: {
        street:  formData.address,
        city:    formData.city,
        state:   formData.state,
        pincode: formData.pincode,
        country: formData.country,
      },
      totalBeds: Number(formData.beds),
      emergency: formData.emergency === "Yes",
      icu:       formData.icu === "Yes",
    });

    if (result?.success) {
      setTimeout(() => navigate("/login/hospital"), 1500);
    }
  }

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
            ✅ {success} Waiting for admin approval.
          </div>
        )}

        {}
        <h2 className="text-2xl underline text-primary font-bold">
          Basic Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Hospital Name *</label>
            <input name="hospitalName" value={formData.hospitalName}
              onChange={formHandler} placeholder="Enter Hospital Name" className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Registration / License No *</label>
            <input name="registrationNumber" value={formData.registrationNumber}
              onChange={formHandler} placeholder="Govt registration number" className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Hospital Type *</label>
            <select name="type" value={formData.type}
              onChange={formHandler} className={inputStyle}>
              <option value="">Select Type</option>
              <option value="private">Private</option>
              <option value="government">Government</option>
              <option value="trust">Trust</option>
              <option value="clinic">Clinic</option>
              <option value="nursing_home">Nursing Home</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Admin Name *</label>
            <input name="adminName" value={formData.adminName}
              onChange={formHandler} placeholder="Hospital admin full name" className={inputStyle} />
          </div>

        </div>

        {}
        <h2 className="text-2xl underline text-primary font-bold">
          Contact & Login
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Phone Number *</label>
            <input type="tel" name="phone" value={formData.phone}
              onChange={formHandler} placeholder="10 digit number" maxLength={10} className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Password *</label>
            <input type="password" name="password" value={formData.password}
              onChange={formHandler} placeholder="Min 6 characters" className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Email</label>
            <input type="email" name="email" value={formData.email}
              onChange={formHandler} placeholder="Hospital email" className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Website</label>
            <input name="website" value={formData.website}
              onChange={formHandler} placeholder="https://hospital.com" className={inputStyle} />
          </div>

        </div>

        {}
        <h2 className="text-2xl underline text-primary font-bold">
          Address
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-2 md:col-span-2">
            <label className="block font-semibold mb-1">Full Address</label>
            <input name="address" value={formData.address}
              onChange={formHandler} placeholder="Street address" className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">City *</label>
            <input name="city" value={formData.city}
              onChange={formHandler} placeholder="City" className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">State *</label>
            <input name="state" value={formData.state}
              onChange={formHandler} placeholder="State" className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Pincode *</label>
            <input name="pincode" value={formData.pincode}
              onChange={formHandler} placeholder="6 digit pincode" maxLength={6} className={inputStyle} />
          </div>

        </div>

        {}
        <h2 className="text-2xl underline text-primary font-bold">
          Operational Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Total Beds</label>
            <input type="number" name="beds" value={formData.beds}
              onChange={formHandler} placeholder="Number of beds" min="0" className={inputStyle} />
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">Emergency Services</label>
            <select name="emergency" value={formData.emergency}
              onChange={formHandler} className={inputStyle}>
              <option value="">Select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block font-semibold mb-1">ICU Available</label>
            <select name="icu" value={formData.icu}
              onChange={formHandler} className={inputStyle}>
              <option value="">Select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

        </div>

        {}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-on-secondary-container text-white py-5 rounded-full font-bold text-lg shadow-xl disabled:opacity-50"
        >
          {loading ? "Registering Hospital..." : "Register Hospital"}
        </button>

      </form>
    </div>
  );
}

export default HospitalForm;
