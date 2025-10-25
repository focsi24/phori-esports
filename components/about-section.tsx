"use client"

import { useEffect, useRef, useState } from "react"
import { Target, Zap } from "lucide-react"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: Target,
      title: "Професійний підхід",
      description: "Систематичні тренування та аналіз кожної гри",
    },
    {
      icon: Zap,
      title: "Інновації",
      description: "Використання найсучасніших стратегій та тактик",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Про <span className="text-cyan-600">нас</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            PHORI - це професійна кіберспортивна команда, яка прагне досконалості в кожній грі. Ми об'єднуємо
            талановитих гравців, які разом досягають неймовірних результатів.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-white border-2 border-gray-200 rounded-xl p-6 transition-all duration-500 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-7 h-7 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
