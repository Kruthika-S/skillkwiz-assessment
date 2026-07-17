"use client";
import Image from "next/image";
import { useState } from "react";

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-64 bg-[#00418d]" : "w-24 bg-[#c3dfff]"
    }`;

  const blogPosts = [
    {
      img: "/images/blogpage/1.png",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters in 2025",
    },
    {
      img: "/images/blogpage/2.png",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
    },
    {
      img: "/images/blogpage/3.png",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
    },
  ];
  return (
    <>
      {/* Hero Section */}
      <section className="w-full bg-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-4">
              Mastering Knowledge & Growth
            </h2>
            <p className="text-center max-w-3xl mx-auto mb-8">
              In a world of constant change, continuous learning is the key to
              success...
            </p>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mb-10">
              {blogPosts.map((_, index) => (
                <div key={index} className={indicatorClasses(index)} />
              ))}
            </div>

            {/* Featured Blog Posts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post, index) => (
                <a
                  key={index}
                  href="/dummy.pdf"
                  download
                  className="flex flex-col group cursor-pointer no-underline"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="relative mb-4 overflow-hidden">
                    <Image
                      src={post.img}
                      alt={post.title}
                      width={380}
                      height={240}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-lg font-bold mb-1 text-gray-800 group-hover:text-[#00418d] transition-colors">{post.title}</h3>
                  <p className="text-sm text-[#00418d] font-medium">
                    {post.subtitle}
                  </p>
                </a>
              ))}
            </div>
          </div>

          {/* Filter Buttons */}
          {/* <div className="flex justify-center gap-4 mb-12">
            <button className="px-8 py-2 bg-[#00418d] text-white rounded-full">
              All Posts
            </button>
            <button className="px-8 py-2 bg-[#c3dfff] text-[#00418d] rounded-full">
              Latest
            </button>
          </div> */}

          {/* Secondary Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Blog Post 4 */}
            <a href="/dummy.pdf" download className="flex flex-col h-full group no-underline">
              <div className="relative h-60 mb-4 overflow-hidden">
                <Image
                  src="/images/blogpage/4.png"
                  alt="Tech skills"
                  width={580}
                  height={240}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-[#00418d] transition-colors">
                Top 10 Tech Skills That Can Land You a High-Paying Job
              </h3>
              <p className="text-sm text-[#00418d] mb-4">
                Why Tech Skills Are Essential in 2025
              </p>
            </a>

            {/* Blog Post 5 */}
            <a href="/dummy.pdf" download className="flex flex-col h-full group no-underline">
              <div className="relative h-60 mb-4 overflow-hidden">
                <Image
                  src="/images/blogpage/5.png"
                  alt="Learning motivation"
                  width={580}
                  height={240}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-[#00418d] transition-colors">
                How to Stay Motivated While Learning New Skills
              </h3>
              <p className="text-sm text-[#00418d] mb-4">
                Why Motivation Is Key to Skill Development
              </p>
            </a>
          </div>

          {/* Knowledge Articles */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6">
              Mastering Knowledge & Growth
            </h2>
            <p className="max-w-4xl mb-12">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and stay inspired with insights that empower you to
              achieve more in both your personal and professional journey.
            </p>

            {/* Knowledge Articles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { img: "/images/blogpage/6.png", alt: "Online learning", title: "The Future of Online Learning" },
                { img: "/images/blogpage/7.png", alt: "Career skills", title: "5 Essential Skills to Boost Your Career in 2025" },
                { img: "/images/blogpage/8.png", alt: "Gamification", title: "How Gamification Enhances Learning & Engagement" },
                { img: "/images/blogpage/1.png", alt: "Career boost", title: "5 Essential Skills to Boost Your Career in 2025" },
                { img: "/images/blogpage/4.png", alt: "Microlearning", title: "The Power of Microlearning" },
                { img: "/images/blogpage/2.png", alt: "Learning revolution", title: "Revolutionizing the Way We Learn" },
              ].map((article, i) => (
                <a key={i} href="/dummy.pdf" download className="flex gap-4 mb-6 group no-underline">
                  <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded">
                    <Image
                      src={article.img}
                      alt={article.alt}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-[#00418d] mb-1">
                      Trends to Watch in 2025
                    </p>
                    <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#00418d] transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
