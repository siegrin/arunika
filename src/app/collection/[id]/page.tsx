
'use client';
import { notFound, useParams } from 'next/navigation';
import { products } from '@/lib/products';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Camera, Smartphone, Feather } from 'lucide-react';
import Link from 'next/link';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

export default function ProductDetailPage() {
  const params = useParams();
  const { id } = params;

  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-[#F5F2EA] min-h-screen">
        <div className="max-w-6xl mx-auto">
            <motion.div variants={itemVariants}>
                <Link href="/collection" className="mb-6 text-[#5F6F3A] flex items-center gap-2 hover:underline transition-colors w-fit">
                    <ArrowLeft size={16} />
                    Back to Collection
                </Link>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                <motion.div variants={itemVariants} className="space-y-4">
                    <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 relative shadow-inner">
                         <Image 
                            src={product.image} 
                            alt={product.name} 
                            fill 
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="w-full h-full object-cover" 
                         />
                         <div className="absolute bottom-4 right-4 flex flex-col sm:flex-row gap-2">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Link href={`/try-on?product=${product.id}`} className="bg-white/80 backdrop-blur-sm text-[#3E2723] px-4 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-[#C86B46] hover:text-white transition-colors">
                                    <Camera size={14} /> AI Try-On
                                </Link>
                             </motion.div>
                             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <button className="bg-white/80 backdrop-blur-sm text-[#3E2723] px-4 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-[#C86B46] hover:text-white transition-colors">
                                    <Smartphone size={14} /> AR Preview
                                </button>
                             </motion.div>
                         </div>
                    </div>
                </motion.div>
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.span variants={itemVariants} className="text-[#C86B46] font-bold tracking-wider uppercase text-sm">{product.type}</motion.span>
                    <motion.h1 variants={itemVariants} className="text-3xl sm:text-4xl font-serif text-[#3E2723] mt-2 mb-4">{product.name}</motion.h1>
                    <motion.p variants={itemVariants} className="text-2xl font-bold text-[#5F6F3A] mb-6">IDR {product.price.toLocaleString('id-ID')}</motion.p>

                    <motion.div variants={itemVariants} className="bg-[#F5F2EA] p-5 rounded-xl mb-8">
                        <h3 className="font-bold text-[#3E2723] mb-2 flex items-center gap-2">
                            <Feather size={18}/> Story Behind
                        </h3>
                        <p className="text-[#5F6F3A] italic">"{product.story}"</p>
                    </motion.div>

                    <motion.div variants={itemVariants} className="mb-8">
                        <h3 className="font-bold text-[#3E2723] mb-3">Key Features (Detachable):</h3>
                        <ul className="space-y-2">
                            {product.features.map((feature, idx) => (
                                <motion.li 
                                    key={idx} 
                                    custom={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={(i) => ({
                                        opacity: 1,
                                        x: 0,
                                        transition: { delay: i * 0.1 + 0.5 },
                                    })}
                                    className="flex items-start gap-3 text-gray-700">
                                    <div className="w-2 h-2 rounded-full bg-[#C86B46] mt-[7px] flex-shrink-0"></div>
                                    <span>{feature}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 bg-[#3E2723] text-white py-3 rounded-xl font-bold hover:bg-[#2d1b18] transition-colors">
                            Add to Cart
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-3 border border-[#3E2723] rounded-xl text-[#3E2723] hover:bg-gray-50 transition-colors">
                            Scan QR
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    </motion.div>
  );
}

