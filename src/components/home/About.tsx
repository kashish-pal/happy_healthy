import { Award, BookOpen, Users } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-16 bg-primary/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Meet Dr. Manu Chaudhary
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              American Board Certified Pediatric Infectious Diseases Specialist with
              extensive training and expertise in managing complex pediatric cases
              and infectious diseases.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Award className="w-6 h-6 text-accent mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Board Certified Specialist
                  </h3>
                  <p className="text-gray-600">
                    American Board of Pediatrics certified in both General
                    Pediatrics and Pediatric Infectious Diseases
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <BookOpen className="w-6 h-6 text-accent mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Evidence-Based Care
                  </h3>
                  <p className="text-gray-600">
                    Committed to providing the latest and most effective treatments
                    based on current medical research
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Users className="w-6 h-6 text-accent mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Patient-Centered Approach
                  </h3>
                  <p className="text-gray-600">
                    Focused on building lasting relationships with families through
                    compassionate care and clear communication
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"
              alt="Dr. Manu Chaudhary"
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-lg">
              <p className="text-4xl font-bold text-accent">15+</p>
              <p className="text-gray-600">Years of Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;