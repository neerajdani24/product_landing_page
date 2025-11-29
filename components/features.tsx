import { Brain, Calendar, Zap, BarChart3, Clock, Shield } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Smart Task Prioritization",
    description:
      "AI analyzes your workload and automatically prioritizes tasks based on deadlines, importance, and your work patterns.",
  },
  {
    icon: Calendar,
    title: "Intelligent Scheduling",
    description:
      "Seamlessly integrate with your calendar and let FlowMate find the perfect time slots for focused work and meetings.",
  },
  {
    icon: Zap,
    title: "Automated Workflows",
    description: "Create powerful automation that handles repetitive tasks, so you can focus on what truly matters.",
  },
  {
    icon: BarChart3,
    title: "Productivity Analytics",
    description: "Get detailed insights into your work patterns, peak productivity hours, and areas for improvement.",
  },
  {
    icon: Clock,
    title: "Time Tracking",
    description:
      "Effortlessly track time spent on tasks with automatic detection and smart suggestions for better time management.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and SOC 2 compliance ensure your data remains secure and private at all times.",
  },
]

export function Features() {
  return (
    <section
      id="features"
      className="bg-muted/30 py-20 md:py-32 transition-all duration-500 hover:shadow-[0_0_60px_rgba(99,102,241,0.1)]"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Everything you need to <span className="text-accent">work smarter</span>
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Powerful features designed to help you take control of your day and maximize productivity
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative rounded-lg border border-border bg-card p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.25)] hover:scale-105 hover:-translate-y-1"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-card-foreground">{feature.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
