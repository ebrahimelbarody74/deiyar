import { motion } from "framer-motion";
import Title from "../title/Title";

const GuestServices = ({ provide_guest }) => {
  return (
    <section className="py-6 md:py-8">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        {/* لون العنوان أبيض */}
        <Title title="وش نوفر للضيف؟" className="text-white drop-shadow-lg" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8">
          {provide_guest?.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="group bg-white p-4 md:p-5 text-center cursor-pointer transition-all duration-500 rounded-lg md:rounded-xl shadow hover:bg-gradient-to-tr from-[#3E8FB3] to-[#66b8e1]"
            >
              <div className="flex justify-center mb-3 border w-[85%] md:w-[90%] items-center m-auto bg-white rounded-xl transition-all duration-500 group-hover:bg-white/80">
                <div className="floating w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center">
                  <img
                    src={service.image}
                    alt="خدمة"
                    className="h-32 w-32 md:h-40 md:w-40 object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
              <h3 className="text-base md:text-lg font-bold text-gray-800 mb-3 transition-colors duration-500 group-hover:text-white">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuestServices;
