"use client"

import { useState } from "react"
import { CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"

export default function LoginSection() {
  const [isLogin, setIsLogin] = useState(true)
  const [showThankYou, setShowThankYou] = useState(false)
  const router = useRouter()

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault()
    setShowThankYou(true)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/services")
  }

  const handleThankYouContinue = () => {
    setShowThankYou(false)
    router.push("/services")
  }

  return (
    <section className="py-16 bg-[#000c2a]">
      {/* Thank You Popup Modal */}
      {showThankYou && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setShowThankYou(false) }}
        >
          <div className="bg-[#1a2b4a] rounded-xl p-10 max-w-md w-full text-center text-white shadow-2xl">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-400" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-3">Thank You!</h2>
            <p className="text-gray-300 mb-8">
              Your account has been created successfully. We will reach out to you soon.
            </p>
            <button
              onClick={handleThankYouContinue}
              className="w-full py-3 rounded-md bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-90 transition-all"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side — Video with actual thumbnail/poster */}
          <div className="w-full md:w-1/2 relative bg-gray-100 flex items-center justify-center min-h-[400px]">
            <video
              className="w-full h-full object-cover absolute inset-0"
              controls
              preload="none"
              poster="/images/homepage/Carousel/Pick - Laptop.jpg"
            >
              <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Right side — Sign In / Sign Up form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex flex-col justify-center">
            <div className="w-full">
              {/* Tabs */}
              <div className="flex mb-6 border-b border-white/20">
                <button
                  className={`flex-1 pb-2 text-center text-lg font-bold transition-colors ${
                    isLogin ? "text-white border-b-2 border-[#f73e5d]" : "text-white/60 hover:text-white"
                  }`}
                  onClick={() => setIsLogin(true)}
                >
                  Sign In
                </button>
                <button
                  className={`flex-1 pb-2 text-center text-lg font-bold transition-colors ${
                    !isLogin ? "text-white border-b-2 border-[#f73e5d]" : "text-white/60 hover:text-white"
                  }`}
                  onClick={() => setIsLogin(false)}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-6">
                {isLogin ? "Sign in to SkillKwiz" : "Create an Account"}
              </h2>

              <form
                className="space-y-4"
                onSubmit={isLogin ? handleLogin : handleSignUp}
              >
                {!isLogin && (
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                    />
                  </div>
                )}

                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    required
                    className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                {isLogin ? (
                  <div className="flex items-center justify-between">
                    <label className="flex items-center text-white text-sm">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <a href="#" onClick={(e) => e.preventDefault()} className="text-blue-300 hover:text-blue-200 text-sm hover:underline">
                      Forgot Password?
                    </a>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <label className="flex items-center text-white text-sm">
                      <input type="checkbox" className="h-4 w-4 mr-2" required />
                      I agree to the{" "}
                      <a href="#" onClick={(e) => e.preventDefault()} className="text-blue-300 hover:text-blue-200 hover:underline ml-1">
                        Terms & Conditions
                      </a>
                    </label>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-semibold hover:bg-opacity-90 transition-all"
                >
                  {isLogin ? "Sign In" : "Sign Up"}
                </button>

                <div className="text-center text-white mt-4">
                  <p className="mb-3 text-sm">
                    — Or {isLogin ? "sign in" : "sign up"} with —
                  </p>
                  <div className="flex justify-center space-x-4">
                    {/* Google */}
                    <button
                      type="button"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow"
                      aria-label="Sign in with Google"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    </button>
                    {/* Apple */}
                    <button
                      type="button"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow"
                      aria-label="Sign in with Apple"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.05 12.53c-.02-2.47 2.01-3.65 2.1-3.71-1.14-1.67-2.92-1.9-3.55-1.93-1.52-.15-2.96.89-3.73.89-.76 0-1.95-.87-3.2-.84-1.65.02-3.17.96-4.02 2.44-1.71 2.97-.44 7.37 1.23 9.78.82 1.18 1.8 2.51 3.08 2.46 1.24-.05 1.71-.8 3.21-.8 1.5 0 1.92.8 3.24.78 1.33-.02 2.17-1.2 2.99-2.39.94-1.37 1.33-2.7 1.35-2.77-.03-.01-2.58-1-2.6-3.91zm-2.44-7.16c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.16.65-2.86 1.47-.63.73-1.18 1.9-1.03 3.02 1.09.08 2.2-.56 2.88-1.36z" fill="#000"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </form>

              <p className="text-center text-white/70 text-sm mt-4">
                {isLogin ? (
                  <>Don&apos;t have an account?{" "}<button className="text-blue-300 hover:underline" onClick={() => setIsLogin(false)}>Sign Up</button></>
                ) : (
                  <>Already have an account?{" "}<button className="text-blue-300 hover:underline" onClick={() => setIsLogin(true)}>Sign In</button></>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
