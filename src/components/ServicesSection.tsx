import { Button } from "@/components/ui/button";
import { 
  Heart, 
  Users, 
  Video, 
  Mic, 
  GraduationCap, 
  ArrowRight,
  Sparkles
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Heart,
      title: "Psicoterapia Infantil",
      description: "Atendimento psicológico especializado para crianças, utilizando técnicas lúdicas e acolhedoras para promover o desenvolvimento emocional saudável.",
      features: ["Avaliação inicial", "Sessões semanais", "Acompanhamento personalizado"],
      color: "bg-peach",
      iconColor: "text-peach-foreground",
      borderColor: "border-peach/30",
    },
    {
      icon: Users,
      title: "Orientação Parental",
      description: "Suporte e ferramentas práticas para pais e cuidadores enfrentarem os desafios da educação emocional dos filhos.",
      features: ["Estratégias práticas", "Comunicação efetiva", "Manejo comportamental"],
      color: "bg-lavender",
      iconColor: "text-lavender-foreground",
      borderColor: "border-lavender/30",
    },
    {
      icon: Video,
      title: "Atendimento Online",
      description: "Sessões de psicoterapia à distância com a mesma qualidade e acolhimento do atendimento presencial.",
      features: ["Flexibilidade de horário", "Conforto do lar", "Mesma qualidade"],
      color: "bg-sky",
      iconColor: "text-sky-foreground",
      borderColor: "border-sky/30",
    },
    {
      icon: Mic,
      title: "Conteúdo Educativo",
      description: "Produção de conteúdo para redes sociais sobre desenvolvimento infantil, emoções e orientações para pais.",
      features: ["Vídeos educativos", "Posts informativos", "Lives interativas"],
      color: "bg-secondary",
      iconColor: "text-secondary-foreground",
      borderColor: "border-secondary/30",
    },
    {
      icon: GraduationCap,
      title: "Palestras e Workshops",
      description: "Apresentações educativas para escolas, empresas e grupos sobre temas relacionados à psicologia infantil.",
      features: ["Temas personalizados", "Material didático", "Interação com público"],
      color: "bg-primary/10",
      iconColor: "text-primary",
      borderColor: "border-primary/30",
    },
  ];

  return (
    <section id="servicos" className="section-padding bg-muted/30">
      <div className="container-width">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-secondary-foreground">Serviços</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Como posso te{" "}
            <span className="text-primary">ajudar?</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Ofereço diferentes formas de acolhimento e suporte para cuidar do 
            bem-estar emocional das crianças e suas famílias.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative bg-card rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-2 border-2 ${service.borderColor} ${
                index === 0 ? "lg:col-span-1 lg:row-span-1" : ""
              }`}
            >
              {/* Icon */}
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-5`}>
                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-5 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <a
                href="#contato"
                className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all"
              >
                Saiba mais
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="hero" size="lg" asChild>
            <a href="#contato" className="group">
              Agende sua consulta
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
