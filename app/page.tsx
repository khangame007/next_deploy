import Image from "next/image";

export default function Home() {
  return (
    // เปลี่ยนพื้นหลังเป็นสีครีมอ่อนๆ สำหรับ Light mode และสีน้ำตาลเข้มสำหรับ Dark mode
    <div className="relative flex min-h-screen items-center justify-center bg-[#fdf8f5] font-sans dark:bg-[#1a1311]">
      
      {/* (Optional) เพิ่มภาพพื้นหลังจางๆ เพื่อสร้างบรรยากาศร้านกาแฟ */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-5 dark:opacity-10 mix-blend-multiply pointer-events-none"></div>

      {/* Main Container: ทำเป็น Card โค้งมน มีเงา และฉากหลังเบลอ (Backdrop blur) */}
      <main className="relative z-10 flex w-full max-w-3xl flex-col items-center justify-between gap-10 rounded-[2rem] bg-white/80 px-8 py-16 shadow-2xl backdrop-blur-md border border-[#ebdccf] dark:border-[#38261f] dark:bg-black/60 sm:items-start sm:px-16 sm:py-20 mx-4">
        
        {/* ส่วน Logo ร้านกาแฟ */}
        <div className="flex items-center gap-3">
          <span className="text-4xl">☕</span>
          <span className="text-2xl font-bold tracking-wider text-[#5c3a21] dark:text-[#e8d5c4]">
            NextCafe
          </span>
        </div>

        {/* ส่วนข้อความต้อนรับ */}
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left mt-4">
          <h1 className="max-w-lg text-4xl font-bold leading-tight tracking-tight text-[#3e2723] dark:text-[#f5ece5] sm:text-5xl">
            เริ่มต้นวันดีๆ ด้วย<br className="hidden sm:block" />กาแฟแก้วโปรดของคุณ
          </h1>
          <p className="max-w-md text-lg leading-8 text-[#795548] dark:text-[#bcaaa4]">
            สัมผัสรสชาติกาแฟอาราบิก้าคั่วบดแท้ 100% พร้อมเบเกอรี่โฮมเมดอบสดใหม่ทุกวัน หรือแวะดู{" "}
            <a
              href="#"
              className="font-semibold text-[#d84315] underline decoration-wavy underline-offset-4 transition-colors hover:text-[#bf360c] dark:text-[#ffab91] dark:hover:text-[#ff8a65]"
            >
              โปรโมชั่นพิเศษ
            </a>{" "}
            ประจำเดือนของเรา
          </p>
        </div>

        {/* ส่วนปุ่ม Call to Action (CTA) */}
        <div className="flex w-full flex-col gap-4 text-base font-medium sm:w-auto sm:flex-row mt-6">
          {/* ปุ่ม Primary (สั่งซื้อ) */}
          <a
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#5c3a21] px-8 text-white shadow-md transition-all hover:-translate-y-1 hover:bg-[#3e2723] hover:shadow-xl dark:bg-[#d84315] dark:hover:bg-[#bf360c] sm:w-auto"
            href="#"
          >
            สั่งออเดอร์เลย 🛵
          </a>
          
          {/* ปุ่ม Secondary (ดูเมนู) */}
          <a
            className="flex h-14 w-full items-center justify-center rounded-full border-2 border-[#5c3a21] bg-transparent px-8 text-[#5c3a21] transition-all hover:bg-[#5c3a21] hover:text-white dark:border-[#ffab91] dark:text-[#ffab91] dark:hover:bg-[#ffab91] dark:hover:text-black sm:w-auto"
            href="menuu"
          >
            ดูเมนูทั้งหมด
          </a>
        </div>
      </main>
    </div>
  );
}