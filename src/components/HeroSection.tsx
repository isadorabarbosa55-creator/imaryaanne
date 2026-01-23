import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Ambiente terapêutico acolhedor"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-lavender/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-sky/30 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-peach/30 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }} />

      <div className="container-width section-padding relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-soft mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Psicologia Infantil com Amor e Dedicação
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6 animate-slide-up">
            Cuidar das emoções na infância é{" "}
            <span className="text-primary">investir em um futuro</span>{" "}
            mais saudável
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Acolhimento, escuta ativa e cuidado emocional especializado para 
            ajudar crianças a desenvolverem todo o seu potencial de forma 
            saudável e feliz.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <Button variant="hero" size="lg" asChild>
              <a href="#sobre" className="group">
                Conheça meu trabalho
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="#contato">Agende uma conversa</a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-border/50 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <div className="flex flex-wrap gap-8 items-center">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-lavender flex items-center justify-center">
                  <span className="text-lavender-foreground font-heading font-bold">10+</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground text-sm">Anos de</p>
                  <p className="text-muted-foreground text-sm">Experiência</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-sky flex items-center justify-center">
                  <span className="text-sky-foreground font-heading font-bold">500+</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground text-sm">Famílias</p>
                  <p className="text-muted-foreground text-sm">Atendidas</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-peach flex items-center justify-center">
                  <span className="text-peach-foreground font-heading font-bold">CRP</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground text-sm">Registro</p>
                  <p className="text-muted-foreground text-sm">Profissional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
