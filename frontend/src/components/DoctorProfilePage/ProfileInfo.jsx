const ProfileInfo = () => {

  const credentials = [
    { title: "Qualifications", value: "MBBS, MS, MD (Otolaryngology)" },
    { title: "Speciality", value: "ENT" },
    { title: "Year of Registration", value: "2010" },
    { title: "Medical Council", value: "Telangana Medical Council" }
  ];

  const tags = ["Sinusitis", "Hearing Loss", "Tonsillectomy", "Snoring"];

  return (
    <div className="md:col-span-7 space-y-8">

      <div className="bg-surface-container-lowest p-8 rounded-[2rem] border-2 border-outline/20 shadow-xl">
        <h2 className="text-2xl font-bold mb-8">Professional Credentials</h2>

        <div className="grid sm:grid-cols-2 gap-10">
          {credentials.map((item, i) => (
            <div key={i}>
              <p className="text-xs font-bold text-outline uppercase">{item.title}</p>
              <p className="text-lg font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface-container-lowest p-8 rounded-[2rem] border-2 border-outline/20 shadow-xl">
        <h2 className="text-2xl font-bold mb-6">About Dr. Gupta</h2>

        <p className="text-on-surface-variant mb-6">
          Dr. Suresh Gupta is a highly distinguished ENT Specialist...
        </p>

        <div className="flex flex-wrap gap-3">
          {tags.map((tag, i) => (
            <span key={i} className="px-4 py-2 bg-surface-container-high rounded-full text-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
};

export default ProfileInfo;