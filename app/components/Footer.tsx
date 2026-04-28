import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-ink py-10 px-5 border-t border-white/8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <Image
          src="/logo-h-white.png"
          alt="Fiper"
          width={2100}
          height={840}
          style={{ height: "30px", width: "auto" }}
        />
        <div className="text-center space-y-1">
          <p className="text-xs text-white/30">
            جميع الحقوق محفوظة © {new Date().getFullYear()} Fiper · تابع لمجموعة الدار القطرية
          </p>
          <p className="text-xs text-white/20">
            التداول ينطوي على مخاطر وقد لا يكون مناسباً لجميع المستثمرين ·
            Fiper FX مرخصة من FSC رقم 23201759GB · Fiper Markets مسجلة في TFIZ رقم TFZ/201223/01
          </p>
        </div>
      </div>
    </footer>
  );
}
