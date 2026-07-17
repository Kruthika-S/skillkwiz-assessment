import Link from "next/link";
import Image from "next/image";

export default function WhyChooseSection() {
  return (
    <section className="py-16 text-white relative overflow-hidden">
      {/* Full-section blue backgrounds */}
      <div className="absolute inset-0">
        <Image
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          fill
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Globe animation spans full section */}
      <div className="absolute inset-0 flex justify-center items-center opacity-50 pointer-events-none">
        <img
          src="/images/homepage/home_globe.gif"
          alt=""
          className="w-full h-full object-contain max-w-3xl"
          aria-hidden="true"
        />
      </div>

      {/* Inject card animation styles */}
      <style>{`
        .why-card-left {
          transform: rotate(-25deg);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .why-card-left:hover {
          transform: rotate(0deg) translateY(-8px) scale(1.05);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
          z-index: 30 !important;
        }
        .why-card-center {
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .why-card-center:hover {
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
          z-index: 30 !important;
        }
        .why-card-right {
          transform: rotate(25deg);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .why-card-right:hover {
          transform: rotate(0deg) translateY(-8px) scale(1.05);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
          z-index: 30 !important;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-12 text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Card container */}
        <div className="relative flex flex-col md:flex-row justify-center items-center gap-4 mb-16 h-auto md:h-[420px]">

          {/* Skill Library Card — Tilted Left */}
          <div
            className="why-card-left bg-white rounded-lg p-6 text-black w-full md:w-64 md:h-[350px] shadow-lg md:absolute md:left-[calc(50%-290px)] md:top-6 relative z-10"
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/books.gif"
                  alt=""
                  className="w-20 h-20 object-cover"
                  aria-hidden="true"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Skill Library
            </h3>
            <p className="text-gray-700 text-center text-sm">
              Access our extensive library of skill assessments covering
              technical, professional, and soft skills for comprehensive
              candidate evaluation.
            </p>
          </div>

          {/* Secure Testing Card — Center */}
          <div className="why-card-center bg-white rounded-lg p-6 text-black w-full md:w-64 md:h-[350px] shadow-xl md:absolute md:left-[calc(50%-130px)] relative z-20">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/guard.gif"
                  alt=""
                  className="w-20 h-20 object-cover"
                  aria-hidden="true"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Secure Testing
            </h3>
            <p className="text-gray-700 text-center text-sm">
              Our testing is done in secure content-aware environments.
              Candidates are authenticated through multiple identification
              layers including biometric verification such as facial
              recognition, security numbers, which are then periodically
              validated throughout the test.
            </p>
          </div>

          {/* Flexible Pricing Card — Tilted Right */}
          <div
            className="why-card-right bg-white rounded-lg p-6 text-black w-full md:w-64 md:h-[350px] shadow-lg md:absolute md:right-[calc(50%-290px)] md:top-6 relative z-10"
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/dollar.gif"
                  alt=""
                  className="w-20 h-20 object-cover"
                  aria-hidden="true"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Flexible Pricing
            </h3>
            <p className="text-gray-700 text-center text-sm">
              Our pricing model is designed to scale with your needs. Pay only
              for what you use with our credit-based system. Larger
              organizations can benefit from our Enterprise plan with unlimited
              testing and custom features.
            </p>
          </div>
        </div>

        <div className="text-center mt-16 md:mt-8 relative z-20">
          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
