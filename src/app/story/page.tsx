
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, X, Info, ArrowRight, ShoppingBag, Heart, Mountain, CloudRain, Sun, UserX } from 'lucide-react';

// --- DATA CERITA & GAMBAR ---
const storyData = [
  {
    id: 1,
    title: "Masa Kecil Sangkuriang",
    text: "Dayang Sumbi dan Tumang di hutan. Lahirlah Sangkuriang, putra tanpa tahu siapa ayahnya.",
    secretTitle: "Mengapa Dayang Sumbi Dikutuk?",
    secretText: "Dayang Sumbi adalah bidadari yang dikutuk menjadi manusia. Ia bersumpah menikahi siapapun yang mengambilkan alat tenunnya, yang ternyata adalah Tumang, dewa yang dikutuk menjadi anjing.",
    image: "/chapter1.png",
    alt: "Dayang Sumbi dan Sangkuriang Kecil",
    layout: "image-left",
    caption: "Ilustrasi: Dayang Sumbi & Sangkuriang Kecil"
  },
  {
    id: 2,
    title: "Kesalahan dan Kepergian",
    text: "Sangkuriang membunuh Tumang. Dayang Sumbi murka dan memukul kepala anaknya. Sangkuriang pun pergi mengembara.",
    secretTitle: "Apa Sebenarnya Kutukan Dayang Sumbi?",
    secretText: "Menyesal telah melukai anaknya, Dayang Sumbi memohon umur panjang dan awet muda agar kelak bisa bertemu dan meminta maaf pada Sangkuriang.",
    image: null, 
    hasCustomVisual: true,
    customType: "separation",
    layout: "centered"
  },
  {
    id: 3,
    title: "Pertemuan Kembali",
    text: "Bertahun-tahun berlalu. Sangkuriang bertemu wanita cantik. Cinta bersemi, namun Dayang Sumbi mengenali bekas luka di kepalanya.",
    secretTitle: "Rahasia Awet Muda?",
    secretText: "Para Dewa memberinya karunia kecantikan abadi. Ia tidak menua, membuat Sangkuriang tidak sadar bahwa wanita itu adalah ibunya.",
    image: "/chapter3.png",
    alt: "Pertemuan Sangkuriang dan Dayang Sumbi",
    layout: "image-right",
    caption: "Ilustrasi: Pertemuan Kembali"
  },
  {
    id: 4,
    title: "Syarat Mustahil",
    text: "Agar pinangan ditolak, Dayang Sumbi mengajukan syarat: Bendung sungai Citarum dan buat perahu besar dalam satu malam.",
    secretTitle: "Detail Syarat",
    secretText: "Ia meminta danau besar dan perahu untuk menyeberanginya. Syarat ini dianggap mustahil bagi manusia biasa, tapi Sangkuriang menyanggupinya dengan bantuan Jin.",
    image: "/chapter4.png", 
    alt: "Sangkuriang membuat perahu dengan bantuan Jin",
    layout: "image-left",
    caption: "Ilustrasi: Syarat Mustahil"
  },
  {
    id: 5,
    title: "Kegagalan & Kemarahan",
    text: "Fajar tiba terlalu cepat karena tipu daya. Sangkuriang murka, perahu tak jadi, danau pun belum usai.",
    secretTitle: "Tipu Daya Dayang Sumbi",
    secretText: "Dayang Sumbi memukul lesung dan membakar kayu di timur, membuat ayam berkokok mengira pagi telah tiba. Para Jin lari ketakutan meninggalkan Sangkuriang.",
    image: null,
    hasCustomVisual: true,
    customType: "failure",
    layout: "centered"
  },
  {
    id: 6,
    title: "Lahirnya Tangkuban Parahu",
    text: "Perahu ditendang, menelungkup. Lahirlah Gunung Tangkuban Parahu.",
    secretTitle: "Arti Nama",
    secretText: "'Tangkuban' berarti menelungkup, 'Parahu' berarti perahu. Gunung ini menyerupai bentuk perahu yang terbalik.",
    image: "/tangkuban-perahu.jpg",
    alt: "Gunung Tangkuban Parahu",
    layout: "full-width",
    caption: "Ilustrasi: Gunung Tangkuban Parahu"
  }
];

// --- COMPONENTS ---

const RevealModal = ({ isOpen, onClose, title, content }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-[#3D2B1F]/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg p-8 bg-[#FAF9F6] rounded-xl shadow-2xl border border-[#E07A5F]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-[#3D2B1F] hover:text-[#E07A5F] transition-colors"
        >
          <X size={24} />
        </button>
        <h3 className="text-2xl font-serif font-bold text-[#E07A5F] mb-4">{title}</h3>
        <div className="h-1 w-20 bg-[#556B2F] mb-6"></div>
        <p className="text-[#3D2B1F] leading-relaxed font-sans text-base">{content}</p>
      </div>
    </div>
  );
};

const VisualContainer = ({ data, isVisible }) => {
  // Jika ada URL gambar (Chapter 1, 3, 4, 6)
  if (data.image) {
    return (
      <div className={`relative group overflow-hidden rounded-xl shadow-2xl transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="aspect-[4/3] w-full bg-[#EAE0D5] relative">
          <Image 
            src={data.image} 
            alt={data.alt} 
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 sepia-[0.15]"
          />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#3D2B1F]/60 via-transparent to-transparent opacity-60"></div>
        
        <div className="absolute bottom-4 right-4 bg-[#FAF9F6]/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold tracking-wider text-[#3D2B1F] shadow-sm">
          {data.caption}
        </div>
      </div>
    );
  }

  // Visual Khusus Chapter 2: Perpisahan
  if (data.customType === 'separation') {
    return (
      <div className={`w-full aspect-[16/9] bg-[#3D2B1F] rounded-xl flex flex-col items-center justify-center relative overflow-hidden p-8 border-b-4 border-[#E07A5F] transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,_#E07A5F_1px,_transparent_1px)] [background-size:16px_16px]"></div>
        <UserX size={64} className="text-[#E07A5F] mb-4 animate-pulse" />
        <h3 className="text-2xl font-serif text-[#F4F1EA] mb-2 text-center">Diusir dari Rumah</h3>
        <p className="text-[#F4F1EA]/60 text-center text-sm max-w-xs">
          "Pergilah kau dari sini! Jangan pernah kembali!"
        </p>
      </div>
    );
  }

  // Visual Khusus Chapter 5: Kegagalan
  if (data.customType === 'failure') {
    return (
      <div className={`w-full aspect-[16/9] bg-[#E07A5F] rounded-xl flex flex-col items-center justify-center relative overflow-hidden p-8 border-4 border-[#3D2B1F] transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
         <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-[#F4F1EA] rounded-full blur-2xl opacity-40 animate-pulse"></div>
         <Sun size={64} className="text-[#3D2B1F] mb-4 animate-spin-slow" />
         <h3 className="text-4xl font-serif text-[#3D2B1F] font-bold tracking-widest mb-2">GAGAL</h3>
         <p className="text-[#3D2B1F] font-bold text-center text-sm">
           AYAM BERKOKOK.<br/>FAJAR TIBA.
         </p>
      </div>
    );
  }

  return null;
};

const ScrollChapter = ({ data, onReveal }) => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );
    const currentRef = sectionRef.current;
    if (currentRef) observer.observe(currentRef);
    return () => {
        if(currentRef) observer.disconnect()
    };
  }, []);

  const isFullWidth = data.layout === 'full-width';
  const isReversed = data.layout === 'image-right';
  const isCentered = data.layout === 'centered';

  if (isCentered) {
    return (
      <section 
        ref={sectionRef}
        className="min-h-[90vh] flex items-center justify-center py-12 px-4 md:px-8 relative"
      >
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#E07A5F]/20 -z-10 hidden md:block"></div>
        <div className="max-w-6xl w-full grid grid-cols-1 items-center gap-8 text-center">
            <div className="max-w-3xl mx-auto">
                <VisualContainer data={data} isVisible={isVisible} />
            </div>
            <div className="relative bg-[#FAF9F6]/80 backdrop-blur-sm p-6 md:p-0 rounded-xl flex flex-col gap-4 items-center">
              <div className="flex items-center gap-3 text-[#E07A5F] font-bold tracking-widest text-xs uppercase mb-2 justify-center">
                <span className="w-8 h-[2px] bg-[#E07A5F]"></span>
                Chapter 0{data.id}
              </div>
              <h2 className="text-3xl md:text-5xl font-serif text-[#3D2B1F] leading-tight">
                {data.title}
              </h2>
              <p className="text-[#3D2B1F]/80 text-lg leading-relaxed font-sans max-w-prose">
                {data.text}
              </p>
              <button 
                onClick={() => onReveal(data.secretTitle, data.secretText)}
                className="mt-4 group flex items-center gap-3 text-[#556B2F] font-semibold hover:text-[#E07A5F] transition-colors w-fit self-center"
              >
                <div className="w-10 h-10 rounded-full border-2 border-current flex items-center justify-center group-hover:bg-[#E07A5F] group-hover:border-[#E07A5F] group-hover:text-white transition-all shadow-sm">
                  <Info size={18} />
                </div>
                <span className="text-sm uppercase tracking-wide border-b-2 border-transparent group-hover:border-[#E07A5F]">
                   Kisah Lebih Lanjut
                </span>
              </button>
            </div>
        </div>
      </section>
    )
  }

  return (
    <section 
      ref={sectionRef}
      className="min-h-[90vh] flex items-center justify-center py-12 px-4 md:px-8 relative"
    >
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#E07A5F]/20 -z-10 hidden md:block"></div>
      
      <div className={`max-w-6xl w-full grid gap-8 md:gap-16 items-center ${isFullWidth ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        
        <div className={`w-full ${isReversed ? 'md:order-2' : 'md:order-1'}`}>
          <VisualContainer data={data} isVisible={isVisible} />
        </div>

        <div className={`relative bg-[#FAF9F6]/80 backdrop-blur-sm p-6 md:p-0 rounded-xl ${isReversed ? 'md:order-1 md:text-right md:items-end' : 'md:order-2 md:text-left md:items-start'} ${isCentered ? 'md:col-span-1 text-center items-center' : ''} flex flex-col gap-4`}>
          
          <div className={`flex items-center gap-3 text-[#E07A5F] font-bold tracking-widest text-xs uppercase mb-2 ${isReversed ? 'md:justify-end' : ''} ${isCentered ? 'justify-center' : ''}`}>
            <span className="w-8 h-[2px] bg-[#E07A5F]"></span>
            Chapter 0{data.id}
          </div>

          <h2 className="text-3xl md:text-5xl font-serif text-[#3D2B1F] leading-tight">
            {data.title}
          </h2>

          <p className="text-[#3D2B1F]/80 text-lg leading-relaxed font-sans max-w-prose">
            {data.text}
          </p>

          <button 
            onClick={() => onReveal(data.secretTitle, data.secretText)}
            className={`mt-4 group flex items-center gap-3 text-[#556B2F] font-semibold hover:text-[#E07A5F] transition-colors w-fit ${isReversed ? 'md:self-end flex-row-reverse' : ''} ${isCentered ? 'self-center' : ''}`}
          >
            <div className="w-10 h-10 rounded-full border-2 border-current flex items-center justify-center group-hover:bg-[#E07A5F] group-hover:border-[#E07A5F] group-hover:text-white transition-all shadow-sm">
              <Info size={18} />
            </div>
            <span className="text-sm uppercase tracking-wide border-b-2 border-transparent group-hover:border-[#E07A5F]">
               Kisah Lebih Lanjut
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default function StoryPage() {
  const [modalState, setModalState] = useState({ isOpen: false, title: '', content: '' });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    document.body.classList.add('light-scrollbar');
    return () => {
        window.removeEventListener('scroll', handleScroll);
        document.body.classList.remove('light-scrollbar');
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#3D2B1F] font-sans selection:bg-[#E07A5F] selection:text-white overflow-x-hidden">
      
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-gradient-to-b from-[#E07A5F]/10 to-[#FAF9F6]" />
           <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#556B2F] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
           <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#E07A5F] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl animate-in fade-in zoom-in duration-1000">
          <span className="inline-block py-1 px-3 border border-[#556B2F] rounded-full text-[#556B2F] font-bold tracking-[0.2em] uppercase text-xs mb-6 bg-white/50 backdrop-blur-sm">
            Interactive Story
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-[#3D2B1F] mb-6 leading-[0.9]">
            The Legend of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E07A5F] to-[#D35400] italic pr-2">Sangkuriang</span>
          </h1>
          <p className="text-lg md:text-xl text-[#3D2B1F]/70 max-w-xl mx-auto mb-12 font-light leading-relaxed">
            Sebuah perjalanan visual menelusuri kisah cinta terlarang dan asal mula tanah Pasundan.
          </p>
          
          <div className="flex flex-col items-center gap-4 opacity-80">
            <span className="text-[10px] uppercase tracking-widest text-[#3D2B1F]">Scroll Untuk Membaca</span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-[#E07A5F] to-transparent"></div>
          </div>
        </div>
      </header>

      <main className="pb-32">
        {storyData.map((chapter) => (
          <ScrollChapter 
            key={chapter.id} 
            data={chapter} 
            onReveal={(t, c) => setModalState({ isOpen: true, title: t, content: c })} 
          />
        ))}
      </main>

      <section className="relative py-32 px-6 bg-[#3D2B1F] text-[#FAF9F6] text-center overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(#E07A5F 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-10">
          <Mountain className="mx-auto text-[#E07A5F] mb-4" size={48} strokeWidth={1} />
          
          <h2 className="text-3xl md:text-5xl font-serif leading-tight">
            "Kejujuran adalah pondasi. Kecurangan hanya berujung pada penyesalan."
          </h2>
          
          <p className="text-[#FAF9F6]/60 text-lg max-w-2xl mx-auto">
            Gunung Tangkuban Parahu kini berdiri megah, menjadi saksi bisu kemarahan yang tak terbendung dan takdir yang tak terelakkan.
          </p>
          
          <div className="pt-12">
            <Link href="/collection">
                <button className="bg-[#E07A5F] hover:bg-[#c66a50] text-white px-10 py-5 rounded-full font-bold tracking-widest transition-all transform hover:scale-105 hover:shadow-2xl flex items-center gap-4 mx-auto text-sm uppercase">
                    <span>Lihat Koleksi Edisi Sangkuriang</span>
                    <ArrowRight size={18} />
                </button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mt-16 opacity-40 hover:opacity-100 transition-opacity duration-500">
             <div className="aspect-square bg-[#556B2F] rounded-lg cursor-pointer hover:scale-105 transition-transform"></div>
             <div className="aspect-square bg-[#E07A5F] rounded-lg cursor-pointer hover:scale-105 transition-transform"></div>
             <div className="aspect-square bg-[#F4F1EA] rounded-lg cursor-pointer hover:scale-105 transition-transform"></div>
          </div>
          <p className="text-xs uppercase tracking-widest opacity-40 mt-4">Produk Terinspirasi</p>
        </div>
      </section>

      <footer className="bg-[#2A1E15] text-[#FAF9F6]/30 py-12 text-center border-t border-white/5">
        <h3 className="font-serif text-xl text-[#E07A5F] mb-4">ARUNIKA</h3>
        <div className="flex justify-center gap-6 mb-8 text-xs uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">Facebook</a>
        </div>
        <p className="text-[10px] tracking-widest uppercase">&copy; 2025 Arunika Fashion. All Rights Reserved.</p>
      </footer>

      <RevealModal 
        isOpen={modalState.isOpen} 
        onClose={() => setModalState(prev => ({ ...prev, isOpen: false }))} 
        title={modalState.title} 
        content={modalState.content} 
      />

    </div>
  );
};
