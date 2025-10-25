"use client"

import { useEffect, useRef, useState } from "react"
import { Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NewsSection() {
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

  const news = [
    {
      title: "Перемога на національному чемпіонаті",
      date: "15 Жовтня 2025",
      description: "PHORI здобуває золото на найбільшому турнірі року",
      image: "/esports-victory.png",
    },
    {
      title: "Новий склад команди",
      date: "10 Жовтня 2025",
      description: "Вітаємо нових гравців у складі PHORI",
      image: "/esports-team-announcement.jpg",
    },
    {
      title: "Підготовка до міжнародного турніру",
      date: "5 Жовтня 2025",
      description: "Команда інтенсивно тренується перед важливими змаганнями",
      image: "/esports-training-session.jpg",
    },
  ]

  return (
    <section id="news" ref={sectionRef} className="py-24 bg-gradient-to-b from-secondary to-background">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Останні <span className="text-primary">новини</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">Слідкуйте за нашими досягненнями та подіями</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <div
              key={index}
              className={`group bg-card border border-border rounded-xl overflow-hidden transition-all duration-500 hover:border-primary hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{item.date}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto">
                  Читати далі <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
