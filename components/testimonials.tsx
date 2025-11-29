import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Manager at TechCorp",
    content:
      "FlowMate has completely transformed how I manage my day. The AI prioritization is incredibly accurate, and I've increased my productivity by 40%.",
    avatar: "/professional-woman-diverse.png",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Entrepreneur & Founder",
    content:
      "As someone juggling multiple projects, FlowMate is a lifesaver. The automated workflows alone save me 10+ hours every week.",
    avatar: "/professional-man.jpg",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Software Engineer",
    content:
      "The analytics feature helped me identify my peak productivity hours. Now I schedule deep work accordingly and get twice as much done.",
    avatar: "/woman-with-glasses.png",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 transition-all duration-500 hover:shadow-[0_0_60px_rgba(99,102,241,0.1)]"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Loved by professionals <span className="text-accent">worldwide</span>
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Join thousands of users who have transformed their productivity
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-lg border border-border bg-card p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.25)] hover:scale-105 hover:-translate-y-1"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="mb-6 leading-relaxed text-card-foreground">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full"
                />
                <div>
                  <div className="font-semibold text-card-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
