
'use client';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Leaf,
  Feather,
  Zap,
  Play,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/lib/products';


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#3E2723]">
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1.1, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
      >
        <Image
          src="/tangkuban-perahu.jpg"
          alt="Tangkuban Perahu mountain landscape at dawn"
          fill
          className="w-full h-full object-cover"
          priority
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723] via-transparent to-black/30"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.span 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1, delay: 0.5 }}
             className="text-[#C86B46] font-bold tracking-widest uppercase text-sm md:text-base mb-4 block">
            Sustainable x Culture
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-[#F5F2EA] mb-6"
            style={{ fontFamily: 'serif' }}
          >
            Where Cultures <br /> Are Rewoven.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-[#D7CCC8] text-base sm:text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Menghidupkan kembali legenda Nusantara melalui fesyen sirkular yang
            modern dan multifungsi.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/collection"
              className="px-8 py-4 bg-[#C86B46] text-white font-bold rounded-full hover:bg-[#a65536] transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              Explore Collection
            </Link>
            <Link
              href="/story"
              className="px-8 py-4 border-2 border-[#F5F2EA] text-[#F5F2EA] font-bold rounded-full hover:bg-[#F5F2EA] hover:text-[#3E2723] transition-all flex items-center justify-center gap-2"
            >
              <Play size={18} /> Discover Our Story
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const PhilosophySection = () => {
  const pillars = [
    {
      icon: <Leaf size={32} />,
      title: 'Sustainability',
      desc: 'Bahan preloved & Eco-dyeing dari limbah makanan.',
    },
    {
      icon: <Feather size={32} />,
      title: 'Culture',
      desc: 'Motif terinspirasi legenda & aksara Sunda.',
    },
    { icon: <Zap size={32} />, title: 'Innovation', desc: 'Desain Detachable & Multifungsi.' },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F5F2EA] px-4">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {pillars.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-[#D7CCC8] text-center"
            >
              <div className="text-[#C86B46] mb-4 inline-block">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-[#3E2723] mb-2 font-serif">
                {item.title}
              </h3>
              <p className="text-[#5F6F3A]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};


export default function Home() {
  return (
    <motion.div initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={containerVariants}>
      <HeroSection />
      <PhilosophySection />

      <section className="py-16 sm:py-20 px-4 text-center bg-white">
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-serif mb-4">Latest Collection</motion.h2>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-[#5F6F3A] mb-10 max-w-xl mx-auto">A modern interpretation of the Sangkuriang legend, woven into every thread.</motion.p>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.slice(0, 3).map((p) => (
            <motion.div variants={itemVariants} key={p.id}>
                <Link href={`/collection/${p.id}`} className="cursor-pointer group">
                  <div className="aspect-[3/4] overflow-hidden rounded-lg mb-4 shadow-md">
                    <Image
                      src={p.image}
                      alt={p.name}
                      width={400}
                      height={533}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-serif text-lg text-[#3E2723]">{p.name}</h3>
                  <p className="text-[#5F6F3A]">IDR {p.price.toLocaleString('id-ID')}</p>
                </Link>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.4 }}
        >
            <Link href="/collection" className="mt-12 inline-flex items-center gap-2 text-white bg-[#C86B46] font-bold py-3 px-6 rounded-full hover:bg-[#a65536] transition-colors transform hover:scale-105">
                View All Products <ArrowRight size={18} />
            </Link>
        </motion.div>
      </section>

      <section className="bg-[#3E2723] text-[#F5F2EA] py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
                <motion.circle 
                    id="pattern-circle" cx="20" cy="20" r="2" fill="#C86B46"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5]}}
                    transition={{ duration: 5, repeat: Infinity }}
                ></motion.circle>
                </pattern>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)"></rect>
          </svg>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-[#C86B46]">
            The Legend of Sangkuriang
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Sebuah kisah cinta, amarah, dan asal usul gunung yang melegenda.
            Dituangkan dalam setiap helai kain koleksi perdana kami.
          </p>
          <Link
            href="/story"
            className="bg-[#F5F2EA] text-[#3E2723] px-8 py-3 rounded-full font-bold hover:bg-[#C86B46] hover:text-white transition-all transform hover:scale-105"
          >
            Read The Story
          </Link>
        </motion.div>
      </section>
    </motion.div>
  );
}


