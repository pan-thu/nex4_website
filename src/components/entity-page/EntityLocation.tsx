import { motion } from 'framer-motion';
import { Mail, MapPin, Navigation, Phone } from 'lucide-react';
import type { EntityOffice } from '@/types';

interface Props {
  office: EntityOffice;
}

const iconBoxClass =
  'w-12 h-12 rounded-lg bg-[#00A9E0] flex items-center justify-center flex-shrink-0';

export const EntityLocation = ({ office }: Props) => {
  const { lat, lng } = office.coordinates;
  // Pin by coordinates so the map doesn't show another business's listing
  const mapSrc = `https://www.google.com/maps?q=${lat},${lng}&z=17&hl=en&output=embed`;

  return (
    <section id="location" className="py-20 bg-white">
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
            Our Location
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-5 bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100"
        >
          {/* Office details */}
          <div className="lg:col-span-2 p-8 lg:p-10 flex flex-col">
            <h3 className="text-2xl font-heading font-bold text-[#1e3a4f] mb-8">{office.title}</h3>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className={iconBoxClass}>
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">{office.companyName}</h4>
                  <address className="not-italic text-gray-600 leading-relaxed">
                    {office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              {office.phone && (
                <div className="flex items-start gap-4">
                  <div className={iconBoxClass}>
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Phone Number</h4>
                    <a
                      href={`tel:${office.phone.replace(/[^+\d]/g, '')}`}
                      className="text-[#00A9E0] hover:underline"
                    >
                      {office.phone}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className={iconBoxClass}>
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Email Address</h4>
                  <a href={`mailto:${office.email}`} className="text-[#00A9E0] hover:underline">
                    {office.email}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={office.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00A9E0] to-[#00C4FF] px-6 py-3 font-semibold text-white shadow-lg hover:brightness-110 transition-all duration-300"
            >
              <Navigation size={18} />
              Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="lg:col-span-3 h-[360px] lg:h-auto lg:min-h-[520px] bg-gradient-to-br from-blue-100 to-cyan-100">
            <iframe
              src={mapSrc}
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`NEX4 ${office.title} map`}
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
