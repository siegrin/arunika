
'use client';
import { motion } from 'framer-motion';
import { products } from '@/lib/products';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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


export default function CollectionPage() {

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-[#F5F2EA] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center mb-12 md:mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-[#3E2723] mb-4">
            Collection 2025
          </h1>
          <p className="text-[#5F6F3A] max-w-2xl mx-auto text-base md:text-lg">"The Legend of Sangkuriang" — where timeless stories are rewoven into modern, sustainable fashion.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <Link href={`/collection/${product.id}`} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group block">
                <div className="aspect-[3/4] overflow-hidden relative">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <motion.div 
                    initial={{x: "-100%"}}
                    animate={{x: 0}}
                    transition={{delay: 0.5, duration: 0.5}}
                    className="absolute top-3 left-3 bg-[#F5F2EA] px-3 py-1 text-xs font-bold rounded-full text-[#3E2723]">
                    Eco-Dyed
                  </motion.div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-serif text-[#3E2723] pr-2">
                      {product.name}
                    </h3>
                    <motion.div
                        initial={{ x: -10, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-[#C86B46] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1"
                    >
                        <ArrowRight size={20} />
                    </motion.div>
                  </div>
                  <p className="text-[#5F6F3A] font-medium">
                    IDR {product.price.toLocaleString('id-ID')}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

