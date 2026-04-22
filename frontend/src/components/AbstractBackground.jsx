import React from "react";

export default function AbstractBackground() {
  return (
    <div className="w-screen h-screen overflow-hidden relative font-sans">

      {}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 85%, rgba(180, 0, 255, 0.35), transparent 28%),
            radial-gradient(circle at 80% 20%, rgba(0, 200, 255, 0.25), transparent 26%),
            linear-gradient(135deg, #6f2cff 0%, #2b4dff 45%, #10a8ff 100%)
          `,
        }}
      />

      {}
      <div className="absolute w-[180px] h-[180px] left-[8%] bottom-[4%] rounded-full blur-[30px] bg-purple-500/40" />
      <div className="absolute w-[220px] h-[220px] right-[5%] top-[8%] rounded-full blur-[30px] bg-cyan-400/30" />
      <div className="absolute w-[120px] h-[120px] left-[42%] top-[28%] rounded-full blur-[30px] bg-blue-400/20" />

      {}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)
          `,
          backgroundSize: "58px 58px",
        }}
      />

      {}
      <div
        className="absolute opacity-35"
        style={{
          inset: "-8% auto -12% 8%",
          width: "44%",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.09), rgba(255,255,255,0.02))",
          clipPath:
            "polygon(10% 0%, 62% 0%, 100% 45%, 45% 100%, 0% 100%, 28% 52%)",
        }}
      />

      {}
      <div
        className="absolute opacity-90"
        style={{
          left: "-2%",
          bottom: "-8%",
          width: "62%",
          height: "92%",
          background:
            "linear-gradient(135deg, rgba(205, 0, 255, 0.95), rgba(123, 52, 255, 0.55))",
          clipPath: "polygon(0 100%, 50% 18%, 76% 18%, 28% 100%)",
        }}
      />

      {}
      <div
        className="absolute opacity-90"
        style={{
          right: "-1%",
          top: "8%",
          width: "48%",
          height: "78%",
          background:
            "linear-gradient(135deg, rgba(113, 233, 255, 0.82), rgba(56, 154, 255, 0.85))",
          borderRadius: "45% 0 0 45% / 48% 0 0 48%",
        }}
      />

      {}
      <div
        className="absolute opacity-95"
        style={{
          right: "31%",
          bottom: "10%",
          width: "18%",
          height: "24%",
          background:
            "linear-gradient(180deg, rgba(131, 102, 255, 0.9), rgba(79, 143, 255, 0.85))",
          clipPath: "polygon(18% 0, 100% 0, 64% 100%, 0 100%)",
        }}
      />

      {}
      <div
        className="absolute rounded-full opacity-50"
        style={{
          right: "19%",
          top: "18%",
          width: "34%",
          height: "50%",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "inset 0 0 60px rgba(255,255,255,0.04)",
        }}
      />

      {}
      <div
        className="absolute rounded-full opacity-50"
        style={{
          width: "260px",
          height: "260px",
          left: "12%",
          top: "18%",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRightColor: "transparent",
          borderBottomColor: "transparent",
          transform: "rotate(-18deg)",
        }}
      />

      <div
        className="absolute rounded-full opacity-50"
        style={{
          width: "180px",
          height: "180px",
          right: "14%",
          bottom: "12%",
          border: "1px solid rgba(255,255,255,0.12)",
          borderLeftColor: "transparent",
          borderTopColor: "transparent",
          transform: "rotate(20deg)",
        }}
      />

      {}
      <div
        className="absolute opacity-30"
        style={{
          left: "56%",
          top: "18%",
          width: "120px",
          height: "80px",
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.55) 1.2px, transparent 1.2px)",
          backgroundSize: "16px 16px",
        }}
      />

      {}
      <div
        className="absolute opacity-50"
        style={{
          left: "18%",
          bottom: "16%",
          width: "34%",
          height: "18%",
          borderTop: "2px solid rgba(255,255,255,0.12)",
          borderRadius: "50% 50% 0 0",
          transform: "rotate(-6deg)",
        }}
      />

      {}
      <div
        className="absolute inset-0 opacity-5 mix-blend-soft-light"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.9) 0.6px, transparent 0.8px)",
          backgroundSize: "12px 12px",
        }}
      />
    </div>
  );
}