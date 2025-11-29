export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-6 text-balance">
            About FlowMate
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
            FlowMate was born from a simple observation: professionals spend too much time managing their work instead
            of doing it. Our AI-powered platform learns your work patterns, understands your priorities, and
            intelligently orchestrates your day to maximize productivity and minimize stress.
          </p>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Built by a team of productivity experts and AI researchers, FlowMate combines cutting-edge machine learning
            with intuitive design to create a truly intelligent assistant that adapts to your unique workflow.
          </p>
        </div>
      </div>
    </section>
  )
}
