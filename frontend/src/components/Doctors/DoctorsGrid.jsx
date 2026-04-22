import DoctorCard from "./DoctorCard";

const DoctorsGrid = () => {
  const doctors = [
  {
    name: "Dr. Alexander Thorne",
    role: "Senior Cardiologist",
    rating: "4.9",
    hospital: "Metropolitan General Hospital",
    status: "Available Today",
    statusColor: "bg-secondary/5 text-secondary",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCzooJ4avFQfFEJPT1SQcxOEeQ4tmTBvmEYvEG_D8gRgcWwWt0_nXmqtnak56BkSnKR5SAlzcG8VZKB8I_aRJtSYFLfJVnq99Bhh0DKHXMEEl7nmHrq7qJMwW64u1SBSjS_Nc-lD-aA2eqqTZTIMngHRWPKTsaA60Hzolf1qmgOIzjeBjSjY4gQuU9fh_GKHYoOOqkW5DCg1z1U5HobV5KceKzL8dARVN6L-7jDkx_YfQ-5zWvV9tf4Jy7IsxobaS2QApXFpQu-yIo"
  },
  {
    name: "Dr. Sarah Jenkins",
    role: "Neurosurgeon",
    rating: "5.0",
    hospital: "MediVerse Research Hospital",
    status: "Next: Tuesday",
    statusColor: "bg-amber-500/10 text-amber-600",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkErZbWlOlGLSy5eYRrqoTcHEG480nnVVX0UiQ8R4SLmT1A4BeZ5B1NpoomY2HbRPeEkgVMKDv3LzKgeHbwApQWcmcleudgoVMin4n7B4KK3unbLcchNuCvtAldJ_wYbARLVHYvpEVIkS39IJ4wKSU1mi2yftVOJzo6LTSlbeR1X38Q3Hrc2ua2duD-ffrhCCBI70E1qMOJT6grxIoilmILg_XmJ4cjXVYJ7tnX95lazk_ETq3xC9ekP3ANVxeARVt3YmcXNeo0BoZ"
  },
  {
    name: "Dr. Michael Chen",
    role: "Pediatrician",
    rating: "4.8",
    hospital: "City Children's Center",
    status: "Available Today",
    statusColor: "bg-secondary/5 text-secondary",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUxNywkKFnqBkmDycXlywo0UAlr27-sYFSCFt5KcCgdLjyFwwc_A58tqQBrqxDDxAPslUZcx3wG5PzJEV4imaNvgh_Gm4k98-gHoj3uL7FyisDLplSy0f4LosMq4fTC4f7J72ZHlY9urTEv91yHV-cPzdsJ3EXiJ2_bgxfiaOJZCNZFX9OkKidIMEaAQXnu5Lx4mUY9T8Y8NOeNG_zOlpFXsVLiOi_Gy1qk72lurNa2aOh8l_ejoYNfg7xa4gODt5qzpuljAJ4ZBi_"
  },
  {
    name: "Dr. Elena Rodriguez",
    role: "Oncologist",
    rating: "4.9",
    hospital: "Spine & Joint Institute",
    status: "Available Today",
    statusColor: "bg-secondary/5 text-secondary",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAO1O2gOaVIHISfGCa6YshKsu4CPhhLlSPYBPihBAo7nzVO11UDcgIutgFQCnKQmgobLZZiHptNDz9ayLqn9MoP36JKsDstmuDQjJgsqgNJ4mZdBBvnqoV1mGdE4H9jskAVGBhlC6QR1qqjPmYviCgQNtBR-r8T1O-qXW8HytHnkv5-XKiCruYtJEBfyu_pa2agUNjxmqZnST9_4zksCGvONjJqnGYfM8Zs8liUF0WsUx-OXNSOIKf9U4tA_RUIhEqRwrXX_OcUm0Rt"
  },
  {
    name: "Dr. Sofia Rossi",
    role: "Senior Gynecologist",
    rating: "4.9",
    hospital: "MediVerse Women's Health",
    status: "Available Today",
    statusColor: "bg-secondary/5 text-secondary",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCzooJ4avFQfFEJPT1SQcxOEeQ4tmTBvmEYvEG_D8gRgcWwWt0_nXmqtnak56BkSnKR5SAlzcG8VZKB8I_aRJtSYFLfJVnq99Bhh0DKHXMEEl7nmHrq7qJMwW64u1SBSjS_Nc-lD-aA2eqqTZTIMngHRWPKTsaA60Hzolf1qmgOIzjeBjSjY4gQuU9fh_GKHYoOOqkW5DCg1z1U5HobV5KceKzL8dARVN6L-7jDkx_YfQ-5zWvV9tf4Jy7IsxobaS2QApXFpQu-yIo"
  },
  {
    name: "Dr. James Wilson",
    role: "Orthopedic Surgeon",
    rating: "4.7",
    hospital: "Spine & Joint Institute",
    status: "Available Today",
    statusColor: "bg-secondary/5 text-secondary",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUxNywkKFnqBkmDycXlywo0UAlr27-sYFSCFt5KcCgdLjyFwwc_A58tqQBrqxDDxAPslUZcx3wG5PzJEV4imaNvgh_Gm4k98-gHoj3uL7FyisDLplSy0f4LosMq4fTC4f7J72ZHlY9urTEv91yHV-cPzdsJ3EXiJ2_bgxfiaOJZCNZFX9OkKidIMEaAQXnu5Lx4mUY9T8Y8NOeNG_zOlpFXsVLiOi_Gy1qk72lurNa2aOh8l_ejoYNfg7xa4gODt5qzpuljAJ4ZBi_"
  }
];

  return (
    <div className=" pt-5 bg-amber-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
      {doctors.map((doc, i) => (
        <DoctorCard key={i} {...doc} />
      ))}
    </div>
  );
};

export default DoctorsGrid;