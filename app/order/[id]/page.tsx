"use client"; // เพิ่มบรรทัดนี้เพื่อให้ใช้ useState ได้

import { notFound } from "next/navigation";
import { useState } from "react";
// import Image from "next/image"; // หากจะใช้รูปภาพของจริงค่อย uncomment ครับ

const coffeeshop: Record<
string,
{
    title: string;
    price: number;
    total: number;
}
> = {
    "1": 
    {
        title: "Mocha",
        price: 70,
        total: 1,

    },

        "2": 
    {
        title: "Espresso",
        price: 50,
        total: 1,

    }
}


export default async function Home({
    params
}:{
    params:Promise<{id: string}>;
}) {
  // สร้าง State สำหรับควบคุมการแสดง/ซ่อน เมนู
  const [showMenu, setShowMenu] = useState(false);
 const { id } = await params;
 const coffee = coffeeshop[id];
 
if(!coffee) notFound();

  // ข้อมูลเมนูจำลอง
  const menuItems = [
    { name: "Espresso", desc: "เข้มข้นถึงใจ สกัดจากเมล็ดกาแฟคั่วเข้ม", price: "฿60", icon: "☕" },
    { name: "Mocha", desc: "กาแฟผสมช็อกโกแลตพรีเมียม หอมหวานลงตัว", price: "฿75", icon: "🍫" },
    { name: "Matcha Latte", desc: "ชาเขียวมัทฉะแท้จากญี่ปุ่น ตีกับนมนุ่มๆ", price: "฿85", icon: "🍵" },
    { name: "Cappuccino", desc: "กาแฟนม ท็อปด้วยฟองนมนุ่มละมุนลิ้น", price: "฿70", icon: "☁️" },
  ];

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#fdf8f5] font-sans dark:bg-[#1a1311] py-10">
      
      {/* ภาพพื้นหลังจางๆ */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-5 dark:opacity-10 mix-blend-multiply pointer-events-none fixed"></div>

      {/* Main Container */}
      <main className="relative z-10 flex w-full max-w-4xl flex-col items-center justify-between gap-10 rounded-[2rem] bg-white/80 px-8 py-12 shadow-2xl backdrop-blur-md border border-[#ebdccf] dark:border-[#38261f] dark:bg-black/60 sm:px-16 sm:py-16 mx-4 transition-all duration-500">
        
        {/* ส่วน Header / Logo */}
        <div className="flex items-center gap-3">
          <span className="text-4xl">☕</span>
          <span className="text-2xl font-bold tracking-wider text-[#5c3a21] dark:text-[#e8d5c4]">
            NextCafe
          </span>
        </div>

        {/* ส่วนข้อความต้อนรับ */}
        <div className="flex flex-col items-center gap-6 text-center mt-4">
          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#3e2723] dark:text-[#f5ece5] sm:text-5xl">
            เริ่มต้นวันดีๆ ด้วย<br className="hidden sm:block" />กาแฟแก้วโปรดของคุณ
          </h1>
          <p className="max-w-md text-lg leading-8 text-[#795548] dark:text-[#bcaaa4]">
            สัมผัสรสชาติกาแฟอาราบิก้าคั่วบดแท้ 100% พร้อมเบเกอรี่โฮมเมดอบสดใหม่ทุกวัน
          </p>
        </div>

        {/* ส่วนปุ่ม Call to Action (CTA) */}
        <div className="flex w-full flex-col gap-4 text-base font-medium sm:w-auto sm:flex-row mt-2">
          <button
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#5c3a21] px-8 text-white shadow-md transition-all hover:-translate-y-1 hover:bg-[#3e2723] hover:shadow-xl dark:bg-[#d84315] dark:hover:bg-[#bf360c] sm:w-auto"
            onClick={() => alert("ระบบสั่งออเดอร์กำลังพัฒนา!")}
          >
            สั่งออเดอร์เลย 🛵
          </button>
          
          {/* เปลี่ยนจาก <a> เป็น <button> เพื่อใช้ครอบ event onClick */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex h-14 w-full items-center justify-center rounded-full border-2 border-[#5c3a21] bg-transparent px-8 text-[#5c3a21] transition-all hover:bg-[#5c3a21] hover:text-white dark:border-[#ffab91] dark:text-[#ffab91] dark:hover:bg-[#ffab91] dark:hover:text-black sm:w-auto"
          >
            {showMenu ? "ซ่อนเมนู ▲" : "ดูเมนูทั้งหมด ▼"}
          </button>
        </div>

        {/* ส่วนแสดงรายการเมนู (จะแสดงเมื่อ showMenu เป็น true เท่านั้น) */}
        {showMenu && (
          <div className="w-full mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-[#5c3a21] dark:text-[#e8d5c4] mb-6 text-center border-b border-[#ebdccf] dark:border-[#38261f] pb-4">
              เมนูแนะนำของเรา
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {menuItems.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 p-5 rounded-2xl bg-[#fdf8f5] dark:bg-[#2d1b15] border border-[#ebdccf] dark:border-[#4a2e23] hover:shadow-md transition-shadow"
                >
                  <div className="text-4xl bg-white dark:bg-[#1a1311] p-3 rounded-full shadow-sm">
                    {item.icon}
                  </div>
                  <div className="flex flex-col flex-grow">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-bold text-[#3e2723] dark:text-[#f5ece5] text-lg">{item.name}</h3>
                      <span className="font-bold text-[#d84315] dark:text-[#ffab91]">{item.price}</span>
                    </div>
                    <p className="text-sm text-[#795548] dark:text-[#bcaaa4] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}