import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight, 
  Dumbbell, 
  Users, 
  Award, 
  Clock,
  MessageCircle,
  ArrowRight,
  Star
} from 'lucide-react';

// Navigation Component
const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Programs', id: 'programs' },
    { name: 'Trainers', id: 'trainers' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id) => {
    setCurrentPage(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-red-900/20' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-xl">AFC</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">AFC Fitness</h1>
              <p className="text-xs text-red-500 tracking-widest uppercase">Studio</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-sm font-medium transition-colors duration-300 hover:text-red-500 ${currentPage === link.id ? 'text-red-500' : 'text-gray-300'}`}
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => handleNavClick('contact')}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-red-600/30"
            >
              Join Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`block w-full text-left px-3 py-3 text-base font-medium rounded-lg transition-colors ${currentPage === link.id ? 'text-red-500 bg-red-500/10' : 'text-gray-300 hover:text-white hover:bg-gray-800'}`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// Hero Section
const Hero = ({ setCurrentPage }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80" 
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl animate-fade-in-up">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-sm font-semibold mb-6">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></span>
            Theni's Premier MMA & Strength Training Studio
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Train Like a <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">Fighter.</span>
            <br />
            Transform Like a <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">Champion.</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
            Experience world-class MMA training, state-of-the-art equipment, and expert guidance 
            at Theni's most advanced fitness destination.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => setCurrentPage('contact')}
              className="group bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-600/40 flex items-center justify-center"
            >
              Book Free Trial
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button 
              onClick={() => setCurrentPage('programs')}
              className="border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:bg-white/10"
            >
              View Programs
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
            <div>
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-gray-400 text-sm">Active Members</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">15+</p>
              <p className="text-gray-400 text-sm">Expert Trainers</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">4.9</p>
              <p className="text-gray-400 text-sm">Google Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
};

// Programs Preview Section
const ProgramsPreview = ({ setCurrentPage }) => {
  const programs = [
    {
      title: "MMA Training",
      description: "Master mixed martial arts techniques with our comprehensive combat training program.",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&q=80",
      icon: "🥊"
    },
    {
      title: "Boxing",
      description: "Learn proper boxing form, footwork, and striking from certified professionals.",
      image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&q=80",
      icon: "🥊"
    },
    {
      title: "Strength & Conditioning",
      description: "Build functional strength and explosive power with science-backed training methods.",
      image: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?w=800&q=80",
      icon: "💪"
    },
    {
      title: "Weight Loss Program",
      description: "Transform your body with our intensive fat-burning and metabolic conditioning programs.",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
      icon: "🔥"
    }
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-red-500 font-semibold tracking-widest uppercase mb-4">Our Programs</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Train With Purpose</h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Choose from our specialized training programs designed to push your limits and achieve your fitness goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 hover:border-red-600/50 transition-all duration-500 hover:transform hover:-translate-y-2"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-4xl mb-3">{program.icon}</div>
                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-red-500 transition-colors">{program.title}</h4>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{program.description}</p>
                <button 
                  onClick={() => setCurrentPage('programs')}
                  className="text-red-500 font-semibold text-sm flex items-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Learn More <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Choose Us Section
const WhyChooseUs = () => {
  const features = [
    {
      icon: <Award className="w-8 h-8 text-red-500" />,
      title: "Certified Trainers",
      description: "All our coaches are internationally certified with years of competitive experience."
    },
    {
      icon: <Users className="w-8 h-8 text-red-500" />,
      title: "500+ Happy Clients",
      description: "Join our growing community of fighters and fitness enthusiasts who have transformed their lives."
    },
    {
      icon: <Dumbbell className="w-8 h-8 text-red-500" />,
      title: "Modern Equipment",
      description: "State-of-the-art training facility with premium MMA cages, boxing rings, and strength equipment."
    },
    {
      icon: <Clock className="w-8 h-8 text-red-500" />,
      title: "Flexible Timing",
      description: "Early morning to late evening batches available to fit your busy schedule."
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-red-500 font-semibold tracking-widest uppercase mb-4">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Built for Fighters,<br />Designed for You</h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              At AFC Fitness Studio, we combine the discipline of martial arts with modern strength training 
              science to deliver results that last. Our facility in Theni is equipped with everything you need 
              to become the best version of yourself.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors">
                  <div className="flex-shrink-0 p-3 bg-red-500/10 rounded-lg">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{feature.title}</h4>
                    <p className="text-gray-400 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-red-600 to-red-900 rounded-2xl opacity-30 blur-2xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80" 
              alt="Gym Training" 
              className="relative rounded-2xl shadow-2xl border border-gray-800"
            />
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-black border border-gray-800 p-6 rounded-xl shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                  <Star className="text-white fill-current" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">4.9/5</p>
                  <p className="text-gray-400 text-sm">Google Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const Testimonials = () => {
  const testimonials = [
    {
      name: "Arjun Kumar",
      role: "MMA Enthusiast",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
      content: "AFC Fitness Studio transformed my approach to fitness. The MMA training here is world-class, and the trainers push you to be your best every single day."
    },
    {
      name: "Priya Rajan",
      role: "Weight Loss Journey",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
      content: "Lost 15kg in 4 months with their personalized training program. The atmosphere is motivating and the community here is incredibly supportive."
    },
    {
      name: "Karthik Venkatesh",
      role: "Strength Training",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
      content: "Best gym in Theni for serious strength training. Equipment is top-notch and always well-maintained. The trainers know exactly how to optimize your workouts."
    }
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-red-500 font-semibold tracking-widest uppercase mb-4">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Members Say</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl hover:border-red-500/30 transition-all duration-300">
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-red-500 mr-4"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-red-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-gray-400 italic leading-relaxed">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = ({ setCurrentPage }) => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-red-900 to-red-700"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
        <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto">
          Join AFC Fitness Studio today and get your first week free. Experience the difference of professional training.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => setCurrentPage('contact')}
            className="bg-white text-red-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
          >
            Claim Free Trial
          </button>
          <button 
            onClick={() => setCurrentPage('contact')}
            className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

// About Page
const AboutPage = () => {
  return (
    <div className="pt-20 bg-black min-h-screen">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">About AFC Fitness Studio</h1>
            <p className="text-xl text-gray-400">
              Theni's premier destination for MMA and strength training excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Founded in 2020, AFC Fitness Studio emerged from a passion for combat sports and a vision to bring 
                world-class MMA training to Theni. What started as a small training facility has grown into the 
                region's most respected fitness destination.
              </p>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Our name stands for "Attitude, Focus, Commitment" – the three pillars that define our training 
                philosophy. We believe that fitness is not just about physical strength, but mental resilience 
                and unwavering dedication.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="border-l-4 border-red-600 pl-4">
                  <p className="text-3xl font-bold text-white">500+</p>
                  <p className="text-gray-400">Active Members</p>
                </div>
                <div className="border-l-4 border-red-600 pl-4">
                  <p className="text-3xl font-bold text-white">15+</p>
                  <p className="text-gray-400">Expert Trainers</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80" 
                alt="Gym Interior" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-6">
                <Award className="text-red-500" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To empower individuals through martial arts and strength training, fostering a community of 
                disciplined, confident, and physically capable individuals who inspire others through their 
                dedication and transformation.
              </p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-6">
                <Star className="text-red-500" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To become South India's leading MMA and fitness training center, producing champion athletes 
                while making combat sports training accessible to everyone seeking personal growth and physical excellence.
              </p>
            </div>
          </div>

          {/* Certified Trainers Highlight */}
          <div className="bg-gradient-to-r from-red-900/20 to-black border border-red-900/30 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">Certified Professional Trainers</h3>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Our team consists of internationally certified trainers with competitive experience in MMA, 
              Boxing, and Strength & Conditioning. Each trainer brings specialized expertise to help you 
              achieve your specific fitness goals safely and effectively.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-red-600/20 text-red-400 rounded-full text-sm font-semibold">NSCA Certified</span>
              <span className="px-4 py-2 bg-red-600/20 text-red-400 rounded-full text-sm font-semibold">ACE Personal Training</span>
              <span className="px-4 py-2 bg-red-600/20 text-red-400 rounded-full text-sm font-semibold">IMMAF Certified Coaches</span>
              <span className="px-4 py-2 bg-red-600/20 text-red-400 rounded-full text-sm font-semibold">CrossFit L2 Trainers</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Programs Page
const ProgramsPage = ({ setCurrentPage }) => {
  const programs = [
    {
      title: "MMA Training",
      subtitle: "Mixed Martial Arts",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=1200&q=80",
      description: "Our comprehensive MMA program combines striking, grappling, and wrestling techniques into a complete combat system. Suitable for beginners to advanced practitioners.",
      benefits: [
        "Learn striking (Boxing, Muay Thai, Kickboxing)",
        "Master grappling (BJJ, Wrestling, Judo)",
        "Full-body conditioning and functional strength",
        "Self-defense skills and confidence building",
        "Competition preparation available"
      ],
      duration: "60-90 minutes per session",
      level: "All Levels"
    },
    {
      title: "Boxing",
      subtitle: "The Sweet Science",
      image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=1200&q=80",
      description: "Traditional boxing training focusing on technique, footwork, defense, and conditioning. Perfect for fitness enthusiasts and aspiring competitors alike.",
      benefits: [
        "Proper punching technique and combinations",
        "Footwork and movement patterns",
        "Defensive skills and head movement",
        "High-intensity cardio workout",
        "Stress relief and mental focus"
      ],
      duration: "60 minutes per session",
      level: "Beginner to Advanced"
    },
    {
      title: "Strength Training",
      subtitle: "Power & Conditioning",
      image: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?w=1200&q=80",
      description: "Science-based strength and conditioning program designed to build functional muscle, increase power output, and improve athletic performance.",
      benefits: [
        "Personalized workout programming",
        "Compound movement mastery",
        "Powerlifting and Olympic lifting techniques",
        "Injury prevention and mobility work",
        "Nutritional guidance included"
      ],
      duration: "60-75 minutes per session",
      level: "All Levels"
    }
  ];

  return (
    <div className="pt-20 bg-black min-h-screen">
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Our Programs</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Specialized training programs designed to transform your body and mind.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {programs.map((program, index) => (
            <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="relative rounded-2xl overflow-hidden">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <span className="text-red-500 font-semibold text-sm uppercase tracking-wider">{program.subtitle}</span>
                    <h3 className="text-3xl font-bold text-white mt-2">{program.title}</h3>
                  </div>
                </div>
              </div>
              
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <h3 className="text-3xl font-bold text-white mb-4">{program.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed text-lg">{program.description}</p>
                
                <div className="space-y-3 mb-8">
                  {program.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center text-gray-300">
                      <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                      {benefit}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 mb-8 text-sm">
                  <span className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full">
                    <Clock className="inline w-4 h-4 mr-2" />
                    {program.duration}
                  </span>
                  <span className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full">
                    <Award className="inline w-4 h-4 mr-2" />
                    {program.level}
                  </span>
                </div>

                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold transition-all hover:shadow-lg hover:shadow-red-600/30"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Weight Loss Program Highlight */}
      <section className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-red-900/20 to-black border border-red-900/30 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">Weight Loss Program</h3>
                <p className="text-gray-400 mb-6">
                  Our intensive weight loss program combines HIIT, strength training, and nutritional guidance 
                  to help you shed fat and build lean muscle. Proven results with over 200+ successful transformations.
                </p>
                <ul className="space-y-2 mb-8 text-gray-300">
                  <li className="flex items-center"><ChevronRight className="text-red-500 mr-2" size={20} /> Customized meal plans</li>
                  <li className="flex items-center"><ChevronRight className="text-red-500 mr-2" size={20} /> 3x weekly personal training</li>
                  <li className="flex items-center"><ChevronRight className="text-red-500 mr-2" size={20} /> Progress tracking & body composition analysis</li>
                  <li className="flex items-center"><ChevronRight className="text-red-500 mr-2" size={20} /> Group motivation sessions</li>
                </ul>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold transition-all"
                >
                  Start Transformation
                </button>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80" 
                  alt="Weight Loss Training" 
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Trainers Page
const TrainersPage = () => {
  const trainers = [
    {
      name: "Coach Vijay",
      role: "Head MMA Coach",
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&q=80",
      certifications: ["IMMAF Certified", "Black Belt BJJ", "Muay Thai Kru"],
      experience: "12+ Years",
      specialty: "MMA & Grappling",
      bio: "Former professional MMA fighter with over 20 professional bouts. Specializes in ground game and fight strategy."
    },
    {
      name: "Coach Arun",
      role: "Strength & Conditioning",
      image: "https://images.unsplash.com/photo-1597347343908-2937e7dcc560?w=600&q=80",
      certifications: ["NSCA-CSCS", "CrossFit L3", "Precision Nutrition"],
      experience: "8+ Years",
      specialty: "Strength Training",
      bio: "Expert in athletic performance enhancement and injury prevention. Has trained national level athletes."
    },
    {
      name: "Coach Meera",
      role: "Boxing & Fitness",
      image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80",
      certifications: ["AIBA Certified", "ACE Personal Trainer", "TRX Qualified"],
      experience: "6+ Years",
      specialty: "Boxing & HIIT",
      bio: "National level boxer turned coach. Known for high-energy classes and attention to technical detail."
    }
  ];

  return (
    <div className="pt-20 bg-black min-h-screen">
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Meet Our Trainers</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Learn from the best. Our certified professionals bring years of competitive and coaching experience.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <div key={index} className="group bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white">{trainer.name}</h3>
                    <p className="text-red-500 font-semibold">{trainer.role}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-400 mb-6 text-sm leading-relaxed">{trainer.bio}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-300">
                      <Award className="w-4 h-4 text-red-500 mr-2" />
                      <span className="font-semibold mr-2">Experience:</span> {trainer.experience}
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <Star className="w-4 h-4 text-red-500 mr-2" />
                      <span className="font-semibold mr-2">Specialty:</span> {trainer.specialty}
                    </div>
                  </div>

                  <div className="border-t border-gray-800 pt-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Certifications</p>
                    <div className="flex flex-wrap gap-2">
                      {trainer.certifications.map((cert, i) => (
                        <span key={i} className="px-3 py-1 bg-red-600/10 text-red-400 text-xs rounded-full border border-red-600/20">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// Gallery Page
const GalleryPage = () => {
  const images = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=800&q=80",
    "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80",
    "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=800&q=80",
    "https://images.unsplash.com/photo-1550345332-09e3ac987658?w=800&q=80",
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80"
  ];

  return (
    <div className="pt-20 bg-black min-h-screen">
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Gallery</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Glimpses of training sessions, transformations, and the AFC community.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div key={index} className="group relative aspect-square overflow-hidden rounded-xl bg-gray-900 cursor-pointer">
                <img 
                  src={image} 
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/20 transition-colors duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
                    <ChevronRight className="text-white" size={32} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// Contact Page
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will contact you soon.');
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <div className="pt-20 bg-black min-h-screen">
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Contact Us</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to start your fitness journey? Get in touch with us today.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-400 mb-2 text-sm">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2 text-sm">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2 text-sm">Message</label>
                  <textarea 
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your fitness goals..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg font-bold text-lg transition-all hover:shadow-lg hover:shadow-red-600/30"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info & Map */}
            <div className="space-y-8">
              <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl">
                <h2 className="text-2xl font-bold text-white mb-6">Visit Our Studio</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-red-500" size={24} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">Address</h3>
                      <p className="text-gray-400">Near New Bus Stand,<br />Theni, Tamil Nadu 625531</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="text-red-500" size={24} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">Phone</h3>
                      <p className="text-gray-400">+91 98765 43210</p>
                      <p className="text-gray-400">+91 98765 43211</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="text-red-500" size={24} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">Working Hours</h3>
                      <p className="text-gray-400">Mon - Sat: 5:00 AM - 10:00 PM</p>
                      <p className="text-gray-400">Sunday: 6:00 AM - 2:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden h-80 relative">
                <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="text-red-500 mx-auto mb-4" size={48} />
                    <p className="text-white font-semibold">AFC Fitness Studio</p>
                    <p className="text-gray-400 text-sm">Near New Bus Stand, Theni</p>
                    <p className="text-gray-500 text-xs mt-4">[Google Map Embed Placeholder]</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Footer Component
const Footer = ({ setCurrentPage }) => {
  const handleNavClick = (id) => {
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">AFC</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">AFC Fitness</h3>
                <p className="text-xs text-red-500 tracking-widest uppercase">Studio</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Theni's premier destination for MMA and strength training. Transform your body, master your mind.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-gray-400 hover:bg-red-600 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-gray-400 hover:bg-red-600 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-gray-400 hover:bg-red-600 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Programs', 'Trainers', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => handleNavClick(item.toLowerCase())}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-bold mb-6">Programs</h4>
            <ul className="space-y-3">
              <li><span className="text-gray-400">MMA Training</span></li>
              <li><span className="text-gray-400">Boxing</span></li>
              <li><span className="text-gray-400">Strength Training</span></li>
              <li><span className="text-gray-400">Weight Loss</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                Near New Bus Stand, Theni, Tamil Nadu
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" />
                +91 98765 43210
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2024 AFC Fitness Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// WhatsApp Floating Button
const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/919876543210" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center"
    >
      <MessageCircle size={28} fill="currentColor" />
    </a>
  );
};

// Home Page Component
const HomePage = ({ setCurrentPage }) => {
  return (
    <>
      <Hero setCurrentPage={setCurrentPage} />
      <ProgramsPreview setCurrentPage={setCurrentPage} />
      <WhyChooseUs />
      <Testimonials />
      <CTASection setCurrentPage={setCurrentPage} />
    </>
  );
};

// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutPage />;
      case 'programs':
        return <ProgramsPage setCurrentPage={setCurrentPage} />;
      case 'trainers':
        return <TrainersPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-red-500 selection:text-white">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
      <WhatsAppButton />
      
      {/* Global Styles for Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;