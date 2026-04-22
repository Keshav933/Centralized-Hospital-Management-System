import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const inputStyle = "w-full border rounded-xl px-4 py-3 outline-none focus:border-primary";

function DoctorForm() {

  const navigate = useNavigate();
  const { register, loading, error, success } = useAuth();

  const [formData, setFormData] = useState({
    name:               "",
    gender:             "",
    dob:                "",
    phone:              "",
    password:           "",
    email:              "",
    qualification:      "",
    specialization:     "",
    registrationNumber: "",
    medicalCouncil:     "",
    experience:         "",
    bio:                "",
    department:         "",
    consultationFee:    "",
    hospitalId:         "",
  });

  function formHandler(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  async function submitHandler(e) {
    e.preventDefault();

    if (!formData.phone || !formData.password || !formData.name) {
      alert("Please fill Name, Phone and Password");
      return;
    }

    const result = await register("doctor", {
      name:               formData.name,
      gender:             formData.gender,
      dob:                formData.dob,
      phone:              formData.phone,
      password:           formData.password,
      email:              formData.email,
      qualification:      formData.qualification,
      specialization:     formData.specialization,
      registrationNumber: formData.registrationNumber,
      medicalCouncil:     formData.medicalCouncil,
      experienceYears:    Number(formData.experience),
      bio:                formData.bio,
      
      hospitalId:         formData.hospitalId,
      department:         formData.department,
      consultationFee:    Number(formData.consultationFee),
    });

    if (result?.success) {
      setTimeout(() => navigate("/login/doctor"), 1500);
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

          <div className="space-y-1">
            <label className="font-semibold text-sm">Full Name *</label>
            <input name="name" value={formData.name} onChange={formHandler}
              placeholder="Doctor's full name" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Gender</label>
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
        <h2 className="text-2xl underline text-primary font-bold">
          Professional Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-1">
            <label className="font-semibold text-sm">Qualification *</label>
            <input name="qualification" value={formData.qualification}
              onChange={formHandler} placeholder="e.g. MBBS, MD" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Specialization *</label>
            <input name="specialization" value={formData.specialization}
              onChange={formHandler} placeholder="e.g. Cardiology" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Registration Number *</label>
            <input name="registrationNumber" value={formData.registrationNumber}
              onChange={formHandler} placeholder="Medical council number" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Medical Council</label>
            <input name="medicalCouncil" value={formData.medicalCouncil}
              onChange={formHandler} placeholder="e.g. MCI, State Council" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Years of Experience</label>
            <input type="number" name="experience" value={formData.experience}
              onChange={formHandler} placeholder="e.g. 5" min="0" className={inputStyle} />
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="font-semibold text-sm">Short Bio</label>
            <textarea name="bio" value={formData.bio} onChange={formHandler}
              placeholder="Brief description about yourself"
              rows={3} className={inputStyle} />
          </div>

        </div>

        {}
        <h2 className="text-2xl underline text-primary font-bold">
          Hospital Association
        </h2>

        <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 text-sm text-blue-700 mb-2">
          ℹ️ Enter the Hospital Unique ID given by the hospital admin.
          Leave blank if not associated with any hospital yet.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-1">
            <label className="font-semibold text-sm">Hospital ID</label>
            <input name="hospitalId" value={formData.hospitalId}
              onChange={formHandler} placeholder="Hospital unique ID" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Department</label>
            <input name="department" value={formData.department}
              onChange={formHandler} placeholder="e.g. Cardiology" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-sm">Consultation Fee (₹)</label>
            <input type="number" name="consultationFee" value={formData.consultationFee}
              onChange={formHandler} placeholder="e.g. 500" min="0" className={inputStyle} />
          </div>

        </div>

        {}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-on-secondary-container text-white py-4 rounded-xl font-bold text-lg disabled:opacity-50"
        >
          {loading ? "Registering..." : "Register Doctor"}
        </button>

      </form>
    </div>
  );
}

export default DoctorForm;
