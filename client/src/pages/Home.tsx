import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { ArrowRight, Heart, TrendingDown, Zap } from "lucide-react";

export default function Home() {
  const [healthScore, setHealthScore] = useState(65);
  const [lifeExpectancy, setLifeExpectancy] = useState(76);
  const [riskReduction, setRiskReduction] = useState(32);

  const handleSliderChange = (value: number[]) => {
    const newScore = value[0];
    setHealthScore(newScore);
    // Simulate health trajectory changes
    setLifeExpectancy(Math.round(76 + (newScore - 65) * 0.15));
    setRiskReduction(Math.round(32 + (newScore - 65) * 0.8));
  };

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#F9F7F4]/80 backdrop-blur-md border-b border-[#E8DDD4]">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <img
              src="/manus-storage/ontomorph-logo_e8258f71.png"
              alt="Ontomorph"
              className="h-8 w-8"
            />
            <span className="text-xl font-bold text-[#2C2420]">Ontomorph</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-[#8B8680] hover:text-[#6B9E7F] transition-colors">
              Features
            </a>
            <a href="#demo" className="text-[#8B8680] hover:text-[#6B9E7F] transition-colors">
              Demo
            </a>
            <a href="#impact" className="text-[#8B8680] hover:text-[#6B9E7F] transition-colors">
              Impact
            </a>
          </nav>
          <Button className="btn-primary">Get Started</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-48">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div className="space-y-6 animate-fade-in-up">
              <div>
                <h1 className="text-5xl md:text-6xl font-bold text-[#2C2420] leading-tight mb-4">
                  See Your 10-Year Health Story
                </h1>
                <p className="text-xl text-[#8B8680] leading-relaxed">
                  The What-If Metabolic Coach transforms abstract health numbers into a visceral, visual experience. Adjust your lifestyle choices and watch your 3D digital twin evolve.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="btn-primary flex items-center gap-2">
                  Explore Your Path <ArrowRight className="w-4 h-4" />
                </Button>
                <Button className="btn-outline">Learn More</Button>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative h-96 md:h-full flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6B9E7F]/10 to-[#E8A89A]/10 rounded-2xl"></div>
              <img
                src="/manus-storage/hero-body-3d_3728a73a.png"
                alt="3D Digital Twin"
                className="relative z-10 w-full h-full object-cover rounded-2xl shadow-2xl animate-fade-in-up"
                style={{ animationDelay: "0.2s" }}
              />
            </div>
          </div>
        </div>

        {/* Decorative wave divider */}
        <svg
          className="absolute bottom-0 left-0 w-full h-24 md:h-32"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
            fill="#FFFFFF"
            opacity="0.8"
          />
        </svg>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C2420] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-[#8B8680] max-w-2xl mx-auto">
              Powered by the Ontomorph platform, our coach leverages digital twins, simulation, and AI to show you what's possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-[#F9F7F4] to-white">
              <div className="w-12 h-12 bg-[#6B9E7F] rounded-lg flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#2C2420] mb-3">Digital Twin</h3>
              <p className="text-[#8B8680] leading-relaxed">
                We create a personalized 3D model of your body based on your health data, labs, and vitals.
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-[#F9F7F4] to-white">
              <div className="w-12 h-12 bg-[#E8A89A] rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#2C2420] mb-3">Simulation Engine</h3>
              <p className="text-[#8B8680] leading-relaxed">
                Our simulation projects your health trajectory 10 years into the future based on your lifestyle choices.
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-[#F9F7F4] to-white">
              <div className="w-12 h-12 bg-[#2C5F5D] rounded-lg flex items-center justify-center mb-6">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#2C2420] mb-3">Risk Reduction</h3>
              <p className="text-[#8B8680] leading-relaxed">
                See exactly how your choices impact key biomarkers and reduce your risk of metabolic disease.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="py-20 md:py-32 bg-gradient-to-b from-white to-[#F9F7F4]">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C2420] mb-4">
              Your Choices, Visualized
            </h2>
            <p className="text-xl text-[#8B8680] max-w-2xl mx-auto">
              Adjust the slider to see how lifestyle changes impact your 10-year health trajectory in real-time.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-[#E8DDD4]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Health Score Card */}
              <Card className="p-6 border-0 bg-gradient-to-br from-[#6B9E7F]/10 to-transparent">
                <p className="text-sm text-[#8B8680] mb-2 font-semibold">HEALTH SCORE</p>
                <p className="text-5xl font-bold text-[#6B9E7F]">{healthScore}</p>
                <p className="text-xs text-[#8B8680] mt-2">Out of 100</p>
              </Card>

              {/* Life Expectancy Card */}
              <Card className="p-6 border-0 bg-gradient-to-br from-[#E8A89A]/10 to-transparent">
                <p className="text-sm text-[#8B8680] mb-2 font-semibold">PROJECTED LIFESPAN</p>
                <p className="text-5xl font-bold text-[#E8A89A]">{lifeExpectancy}</p>
                <p className="text-xs text-[#8B8680] mt-2">Years</p>
              </Card>

              {/* Risk Reduction Card */}
              <Card className="p-6 border-0 bg-gradient-to-br from-[#2C5F5D]/10 to-transparent">
                <p className="text-sm text-[#8B8680] mb-2 font-semibold">RISK REDUCTION</p>
                <p className="text-5xl font-bold text-[#2C5F5D]">{riskReduction}%</p>
                <p className="text-xs text-[#8B8680] mt-2">vs. current path</p>
              </Card>
            </div>

            {/* Slider */}
            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-[#2C2420] block mb-4">
                  Lifestyle Improvement Level
                </label>
                <Slider
                  value={[healthScore]}
                  onValueChange={handleSliderChange}
                  min={30}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>
              <p className="text-sm text-[#8B8680] italic">
                Drag the slider to simulate the impact of better nutrition, regular exercise, medication adherence, and stress management.
              </p>
            </div>
          </div>

          {/* Visualization */}
          <div className="mt-12">
            <img
              src="/manus-storage/risk-reduction-visual_0eb150c4.png"
              alt="Risk Reduction Over Time"
              className="w-full rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 md:py-32 bg-[#2C5F5D]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <div className="relative h-96 md:h-full flex items-center justify-center">
              <img
                src="/manus-storage/lifestyle-adjustment_03e20327.png"
                alt="Lifestyle Changes"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>

            {/* Right: Copy */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Behavioral Change Through Visualization
              </h2>
              <p className="text-lg text-[#E8DDD4] leading-relaxed">
                Traditional health advice feels abstract. Our What-If Coach makes it visceral. By showing patients exactly how their choices manifest on their own 3D digital twin, we unlock unprecedented motivation for lifestyle modification.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8A89A] flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold text-[#2C5F5D]">✓</span>
                  </div>
                  <span className="text-[#E8DDD4]">Clinically validated simulation engine</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8A89A] flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold text-[#2C5F5D]">✓</span>
                  </div>
                  <span className="text-[#E8DDD4]">Personalized to each patient's health data</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8A89A] flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold text-[#2C5F5D]">✓</span>
                  </div>
                  <span className="text-[#E8DDD4]">Integrated into clinical workflows</span>
                </li>
              </ul>
              <Button className="bg-[#E8A89A] text-[#2C5F5D] px-6 py-3 rounded-lg font-semibold hover:bg-[#D99080] transition-colors">
                Learn About Clinical Integration
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C2420] mb-4">
              Built on Ontomorph
            </h2>
            <p className="text-xl text-[#8B8680] max-w-2xl mx-auto">
              The What-If Coach leverages the full power of the Ontomorph ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Digital Twins", desc: "Personalized 3D anatomical models" },
              { title: "Simulation Engine", desc: "10-year health trajectory projection" },
              { title: "HOLON API", desc: "Lab code interpretation & biomarker analysis" },
              { title: "3D Anatomy", desc: "Real-time organ visualization" },
              { title: "AI Narratives", desc: "Plain-language health explanations" },
              { title: "Interactive UI", desc: "What-If slider & real-time feedback" },
            ].map((tech, idx) => (
              <Card key={idx} className="p-6 border-0 bg-gradient-to-br from-[#F9F7F4] to-white">
                <h3 className="font-bold text-[#2C2420] mb-2">{tech.title}</h3>
                <p className="text-sm text-[#8B8680]">{tech.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-[#6B9E7F] to-[#2C5F5D]">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Transform Health Outcomes?
          </h2>
          <p className="text-xl text-[#E8DDD4] mb-8 max-w-2xl mx-auto">
            Join us in reimagining how patients understand and manage their metabolic health.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-[#6B9E7F] px-8 py-3 rounded-lg font-semibold hover:bg-[#F9F7F4] transition-colors">
              Request a Demo
            </Button>
            <Button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2420] text-[#E8DDD4] py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-white mb-4">Ontomorph</h4>
              <p className="text-sm">The What-If Metabolic Coach</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#4A4440] pt-8 text-center text-sm">
            <p>&copy; 2026 Ontomorph. All rights reserved. Hackathon Winning Idea.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
