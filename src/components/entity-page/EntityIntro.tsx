import { motion } from 'framer-motion';
import type { EntityPageData } from '@/types';

interface Props {
  data: EntityPageData;
}

export const EntityIntro = ({ data }: Props) => {
  return (
    <section className="py-16 md:py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-1 bg-[#00A9E0] mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#1e3a4f] mb-6 leading-tight">
              {data.tagline} <span className="text-[#00A9E0]">{data.taglineHighlight}</span>
            </h2>
            {data.description.map((paragraph) => (
              <p key={paragraph} className="text-gray-600 text-lg leading-relaxed mb-4 last:mb-0">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-lg overflow-hidden shadow-xl"
          >
            {/* Decorative stock photo */}
            <img src={data.image} alt="" className="w-full aspect-[3/2] object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
