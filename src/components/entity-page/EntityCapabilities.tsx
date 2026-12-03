import { motion } from 'framer-motion';
import {
  TbClipboardList,
  TbCloudUp,
  TbCpu,
  TbDatabase,
  TbHeadset,
  TbNetwork,
  TbServer,
  TbShieldLock,
  TbUsers,
} from 'react-icons/tb';
import type { EntityCapability, EntityPageData } from '@/types';

interface Props {
  capabilities: EntityPageData['capabilities'];
}

const iconMap: Record<string, React.ElementType> = {
  'coordination': TbUsers,
  'project-delivery': TbClipboardList,
  'technology-services': TbCpu,
  'cloud': TbCloudUp,
  'network': TbNetwork,
  'data-center': TbServer,
  'cybersecurity': TbShieldLock,
  'storage-backup': TbDatabase,
  'managed-support': TbHeadset,
};

const CapabilityCard = ({ item }: { item: EntityCapability }) => {
  const Icon = iconMap[item.icon] || TbCpu;

  return (
    <div className="relative h-full bg-white rounded-2xl p-6 shadow-lg border border-gray-100 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00A9E0] to-[#00C4FF]" />
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00A9E0] to-[#00C4FF] flex items-center justify-center shadow-lg mb-4">
        <Icon className="text-white" size={28} />
      </div>
      <h3 className="text-xl font-bold text-[#1e3a4f] mb-3">
        {item.title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
    </div>
  );
};

export const EntityCapabilities = ({ capabilities }: Props) => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="w-16 h-1 bg-[#00A9E0] mx-auto mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#1e3a4f] uppercase tracking-wide">
            {capabilities.sectionTitle}
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">{capabilities.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {capabilities.items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <CapabilityCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
