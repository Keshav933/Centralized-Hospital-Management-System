import React from "react";
import RoleSelector from "./RoleSelector";
import PatientForm from "./PatientForm";
import DoctorForm from "./DoctorForm";
import HospitalForm from "./HospitalForm";
import LabForm from "./LabForm";
import { useLocation, useNavigate } from "react-router-dom";

function RegistrationFormTemplate() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = useLocation().pathname.split("/").filter(Boolean).pop();

  return (
    <div className="relative">
      <div className=" m-6 flex bg-primary  justify-between items-center mb-4 h-[5rem] w-[10rem] absolute z-20 rounded-full ">
        <button
          onClick={() => navigate("/")}
          className=" m-auto text-white text-3xl font-semibold"
        >
          Home
        </button>
      </div>
      <div className="relative w-screen min-h-screen overflow-hidden bg-surface flex items-center justify-center">
        {}
        <div className="absolute bg-secondary-fixed blur-2xl h-[600px] w-[600px] rounded-full -top-40 -left-40"></div>

        <div className="absolute bg-secondary-fixed blur-2xl h-[600px] w-[600px] rounded-full -bottom-40 -right-40"></div>

        {}
        <div className=" mt-6 mb-6 py-4 relative z-20 rounded-lg bg-surface w-full max-w-4xl shadow-[0px_0px_20px_5px_#a0aec0]">
          {}
          <div className="text-center">
            <h1 className="text-[clamp(1.5rem,5vw,3rem)] font-extrabold text-primary mt-4 tracking-tight">
              Join the MediVerse Network
            </h1>

            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed">
              Select the role for Registration.....
            </p>
          </div>

          {}
          <RoleSelector />

          {}
          {
            {
              patient: <PatientForm />,
              doctor: <DoctorForm />,
              lab: <LabForm />,
              hospital: <HospitalForm />,
            }[role]
          }
        </div>
      </div>
    </div>
  );
}

export default RegistrationFormTemplate;
