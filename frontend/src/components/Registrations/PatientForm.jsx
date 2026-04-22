import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";


const inputStyle = "w-full border rounded-xl px-4 py-3 outline-none focus:border-blue-400";

function PatientForm() {

  const navigate          = useNavigate();
  const { register, loading, error, success } = useAuth();

  const [formData, setFormData] = useState({
    name:             "",
    fatherName:       "",
    motherName:       "",
    gender:           "",
    dob:              "",
    phone:            "",
    password:         "",
    email:            "",
    aadhar:           "",
    bloodGroup:       "",
    address:          "",
    city:             "",
    state:            "",
    pincode:          "",
    emergencyName:    "",
    emergencyPhone:   "",
  });

  // Update any field when user types
  function formHandler(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  // Submit form
  async function submitHandler(e) {
    e.preventDefault();

    // Basic check
    if (!formData.phone || !formData.password || !formData.name) {
      alert("Please fill Name, Phone and Password");
      return;
    }

    
    const result = await register("patient", {
      name:       formData.name,
      fatherName: formData.fatherName,
      motherName: formData.motherName,
      gender:     formData.gender,
      dob:        formData.dob,
      phone:      formData.phone,
      password:   formData.password,
      email:      formData.email,
      aadhar:     formData.aadhar,
      bloodGroup: formData.bloodGroup,
      address:    formData.address,
      city:       formData.city,
      state:      formData.state,
      pincode:    formData.pincode,
      emergencyContact: {
        name:  formData.emergencyName,
        phone: formData.emergencyPhone,
      },
    });

    
    if (result?.success) {
      setTimeout(() => navigate("/login/patient"), 1500);
    }

  }

  return (
    <div className="w-full px-10 pb-10">
      <form className="space-y-8" onSubmit={submitHandler}>

        {}
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl text-sm">
            ⚠️ {error}
          </div>
        )}

        {}
        {success && (
          <div className="bg-green-100 border border-green-300 text-green-700 px-4 py-3 rounded-xl text-sm">
            ✅ {success}
          </div>
        )}

        {}
        <h2 className="text-xl font-bold text-primary border-b pb-2">
          Basic Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-1">
            <label className="font-semibold text-sm">Full Name *</label>
            <input name="name" value={formData.name} onChange={formHandler}
              placeholder="Enter your name" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Gender *</label>
            <select name="gender" value={formData.gender} onChange={formHandler} className={inputStyle}>
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Date of Birth</label>
            <input type="date" name="dob" value={formData.dob}
              onChange={formHandler} className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Blood Group</label>
            <select name="bloodGroup" value={formData.bloodGroup} onChange={formHandler} className={inputStyle}>
              <option value="">Select Blood Group</option>
              {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Father Name</label>
            <input name="fatherName" value={formData.fatherName}
              onChange={formHandler} placeholder="Father's full name" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Mother Name</label>
            <input name="motherName" value={formData.motherName}
              onChange={formHandler} placeholder="Mother's full name" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Aadhar Number</label>
            <input name="aadhar" value={formData.aadhar} onChange={formHandler}
              placeholder="12 digit Aadhar number" maxLength={12} className={inputStyle} />
          </div>

        </div>

        {}
        <h2 className="text-xl font-bold text-primary border-b pb-2">
          Contact & Login
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-1">
            <label className="font-semibold text-sm">Phone Number *</label>
            <input type="tel" name="phone" value={formData.phone}
              onChange={formHandler} placeholder="10 digit number" maxLength={10} className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Password *</label>
            <input type="password" name="password" value={formData.password}
              onChange={formHandler} placeholder="Min 6 characters" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Email</label>
            <input type="email" name="email" value={formData.email}
              onChange={formHandler} placeholder="Enter email" className={inputStyle} />
          </div>

        </div>

        {}
        <h2 className="text-xl font-bold text-primary border-b pb-2">
          Address
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-1 md:col-span-2">
            <label className="font-semibold text-sm">Full Address</label>
            <input name="address" value={formData.address}
              onChange={formHandler} placeholder="Street address" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">City</label>
            <input name="city" value={formData.city}
              onChange={formHandler} placeholder="City" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">State</label>
            <input name="state" value={formData.state}
              onChange={formHandler} placeholder="State" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Pincode</label>
            <input name="pincode" value={formData.pincode}
              onChange={formHandler} placeholder="6 digit pincode" maxLength={6} className={inputStyle} />
          </div>

        </div>

        {}
        <h2 className="text-xl font-bold text-primary border-b pb-2">
          Emergency Contact
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-1">
            <label className="font-semibold text-sm">Contact Name</label>
            <input name="emergencyName" value={formData.emergencyName}
              onChange={formHandler} placeholder="Emergency contact name" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Contact Phone</label>
            <input type="tel" name="emergencyPhone" value={formData.emergencyPhone}
              onChange={formHandler} placeholder="Emergency phone number" maxLength={10} className={inputStyle} />
          </div>

        </div>

        {}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg disabled:opacity-50"
        >
          {loading ? "Registering..." : "Register as Patient"}
        </button>

      </form>
    </div>
  );
}

export default PatientForm;
