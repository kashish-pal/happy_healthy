import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're here to help. Contact us for appointments or any questions about
            our services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start">
              <MapPin className="w-6 h-6 text-accent mr-4 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
                <p className="text-gray-600">
                  1st Floor, 10 Rajpath Row House,
                  <br />
                  Judges Bunglow Rd, Bodakdev,
                  <br />
                  Ahmedabad, Gujarat 380054
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <Clock className="w-6 h-6 text-accent mr-4 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Working Hours
                </h3>
                <p className="text-gray-600">
                  Monday - Saturday: 9:00 AM - 7:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <Phone className="w-6 h-6 text-accent mr-4 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
                <a
                  href="tel:+917435030082"
                  className="text-gray-600 hover:text-accent"
                >
                  +91 7435030082
                </a>
              </div>
            </div>

            <div className="flex items-start">
              <Mail className="w-6 h-6 text-accent mr-4 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                <a
                  href="mailto:drmanu.happyandhealthy@gmail.com"
                  className="text-gray-600 hover:text-accent"
                >
                  drmanu.happyandhealthy@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Book an Appointment
            </h3>
            <p className="text-gray-600 mb-6">
              Ready to schedule your visit? Click below to book an appointment or
              call us directly.
            </p>
            <Button className="w-full bg-accent text-white hover:bg-accent/90">
              Schedule Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;