import {
  Shield,
  Stethoscope,
  Syringe,
  Globe,
  Heart,
  Activity,
} from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Pediatric Care",
    description:
      "Comprehensive care for children from newborn to 21 years, including routine check-ups and preventive health.",
  },
  {
    icon: Shield,
    title: "Infectious Diseases",
    description:
      "Specialized care for complex infections, including treatment for immunocompromised patients.",
  },
  {
    icon: Globe,
    title: "Travel Medicine",
    description:
      "Expert travel health consultations, vaccinations, and preventive strategies for safe international travel.",
  },
  {
    icon: Syringe,
    title: "Vaccinations",
    description:
      "Complete immunization services following international guidelines and schedules.",
  },
  {
    icon: Activity,
    title: "Specialized Treatment",
    description:
      "Management of post-operative infections, rare infections, and recurrent fevers.",
  },
  {
    icon: Heart,
    title: "Preventive Care",
    description:
      "Proactive health maintenance and behavioral support for optimal child development.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive pediatric care and infectious disease management services
            tailored to your child's needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-100"
            >
              <service.icon
                className="w-12 h-12 text-accent mb-4"
                strokeWidth={1.5}
              />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;