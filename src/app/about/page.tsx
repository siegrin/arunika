
'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

export default function AboutPage() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="pt-24 px-4 sm:px-6 lg:px-8 bg-[#3E2723] text-[#F5F2EA] min-h-screen"
    >
      <div className="max-w-5xl mx-auto py-12 md:py-20">
        <motion.div variants={itemVariants} className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-[#C86B46] mb-4">
            About Arunika
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-[#D7CCC8]">
            More than just a fashion brand. We are a movement for cultural revitalization and environmental preservation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-16 md:mb-24"
        >
          <div className="relative">
            <motion.div
              initial={{ scale: 0.9, rotate: 5 }}
              whileInView={{ scale: 1, rotate: 3 }}
              transition={{ type: 'spring', stiffness: 100 }}
              className="absolute inset-0 bg-[#C86B46] rounded-2xl"
            ></motion.div>
            <motion.div
              initial={{ rotate: -5 }}
              whileInView={{ rotate: -3 }}
              whileHover={{ rotate: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
            >
              <Image
                src="/Preview-buat-page-about.png"
                alt="Artisan working on fabric"
                width={800}
                height={600}
                className="relative rounded-2xl shadow-xl"
              />
            </motion.div>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:-order-1"
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-serif mb-6 text-[#F5F2EA]">
              Our Impact
            </motion.h2>
            <div className="space-y-4">
              <motion.div variants={itemVariants} className="bg-[#F5F2EA]/10 p-5 rounded-xl">
                <div className="text-3xl font-bold text-[#C86B46] mb-1">500kg+</div>
                <p className="text-sm opacity-80">
                  Textile waste saved and upcycled.
                </p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-[#F5F2EA]/10 p-5 rounded-xl">
                <div className="text-3xl font-bold text-[#C86B46] mb-1">20+</div>
                <p className="text-sm opacity-80">
                  Local artisans (Batik, Embroidery, Sewing) empowered in West Java.
                </p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-[#F5F2EA]/10 p-5 rounded-xl">
                <div className="text-3xl font-bold text-[#C86B46] mb-1">100%</div>
                <p className="text-sm opacity-80">
                  Natural dyes from onion skin & coffee waste.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center bg-[#F5F2EA] text-[#3E2723] p-8 md:p-12 rounded-2xl"
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-serif mb-8">Meet The Team</motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { name: 'Biman Adi Nugroho', role: 'CEO & Founder' },
              { name: 'Muhammad Ardyansyah', role: 'Creative Director' },
              { name: 'Annisah Dzakiyyah', role: 'Head of Storytelling' },
            ].map((member) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                className="p-4 flex flex-col items-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-24 h-24 bg-[#C86B46] rounded-full mb-4 overflow-hidden relative"
                >
                  <Image
                    src={`https://ui-avatars.com/api/?name=${member.name.replace(/ /g, '+')}&background=C86B46&color=fff&size=128`}
                    alt={member.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </motion.div>
                <h4 className="font-bold text-lg text-center">{member.name}</h4>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
