import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="hero-gradient pt-32 pb-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Everyone deserves a healthy and infection-free life
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Welcome to Happy & Healthy, where Dr. Manu Chaudhary provides
              expert pediatric care and infectious disease management with
              compassion and excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-accent text-white hover:bg-accent/90 text-lg px-8 py-6">
                Book an Appointment
              </Button>
              <Button
                variant="outline"
                className="border-accent text-accent hover:bg-accent/10 text-lg px-8 py-6"
              >
                Learn More
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"
              alt="Dr. Manu Chaudhary"
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;