"use client"

import { useEffect, useRef, useState } from "react"
import { Instagram, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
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

  const contacts = [
    {
      name: "Instagram",
      icon: Instagram,
      handle: "@phori_cybersport",
      link: "https://instagram.com/phori_cybersport",
      color: "hover:bg-pink-50 hover:border-pink-500",
    },
    {
      name: "Telegram",
      icon: Send,
      handle: "@berlogarozdumiv",
      link: "https://t.me/berlogarozdumiv",
      color: "hover:bg-blue-50 hover:border-blue-500",
    },
  ]

  return (
    <section id="contacts" ref={sectionRef} className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Зв'яжіться з <span className="text-cyan-600">нами</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Маєте питання або пропозиції? Ми завжди раді спілкуванню!
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contacts.map((contact, index) => (
              <a
                key={index}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group bg-white border-2 border-gray-200 rounded-xl p-8 transition-all duration-300 ${contact.color} hover:shadow-lg hover:-translate-y-2 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                    <contact.icon className="w-8 h-8 text-cyan-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{contact.name}</h3>
                  <p className="text-cyan-600 font-medium">{contact.handle}</p>
                </div>
              </a>
            ))}
          </div>

          <div
            className={`mt-12 text-center transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <p className="text-gray-600 mb-6">Або напишіть нам безпосередньо через наші соціальні мережі</p>
            <Button
              size="lg"
              className="bg-cyan-600 text-white hover:bg-cyan-700 text-lg px-8 py-6 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
              onClick={() => window.open("https://t.me/berlogarozdumiv", "_blank")}
            >
              Написати в Telegram
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
