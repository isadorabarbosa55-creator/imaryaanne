import { Heart, BookOpen, Users, Award } from "lucide-react";
import psychologistImg from "@/assets/psychologist-portrait.jpg";

const AboutSection = () => {
  const highlights = [
    {
      icon: Heart,
      title: "Abordagem Acolhedora",
      description: "Cada criança é única e merece um cuidado personalizado e amoroso.",
      color: "bg-peach",
      iconColor: "text-peach-foreground",
    },
    {
      icon: BookOpen,
      title: "Formação Especializada",
      description: "Psicóloga com especialização em psicoterapia infantil e desenvolvimento.",
      color: "bg-lavender",
      iconColor: "text-lavender-foreground",
    },
    {
      icon: Users,
      title: "Orientação Parental",
      description: "Apoio e ferramentas práticas para pais e cuidadores.",
      color: "bg-sky",
      iconColor: "text-sky-foreground",
    },
    {
      icon: Award,
      title: "Experiência Comprovada",
      description: "Mais de 10 anos dedicados ao bem-estar emocional infantil.",
      color: "bg-secondary",
      iconColor: "text-secondary-foreground",
    },
  ];

  return (
    <section id="sobre" className="section-padding bg-gradient-to-b from-background to-muted/30">
      <div className="container-width">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-card">
                <img
                  src={psychologistImg}
                  alt="Dra. Amanda - Psicóloga Infantil"
                  className="w-full h-auto object-cover aspect-[4/5]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl shadow-card p-5 max-w-[200px]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                    <Heart className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-foreground">CRP Ativo</p>
                    <p className="text-sm text-muted-foreground">06/123456</p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-lavender/50 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-peach/50 rounded-full blur-2xl" />
            </div>
          </div>

          {/* Content Column */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-secondary px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium text-secondary-foreground">Sobre Mim</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Olá, sou a{" "}
              <span className="text-primary">Dra. Amanda</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Sou psicóloga clínica especializada em psicoterapia infantil, com mais de 
              10 anos de experiência no acolhimento e desenvolvimento emocional de crianças.
            </p>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              Minha abordagem é baseada no respeito à individualidade de cada criança, 
              utilizando técnicas lúdicas e acolhedoras que facilitam a expressão emocional 
              e promovem o desenvolvimento saudável. Acredito que cuidar das emoções 
              na infância é fundamental para construir adultos mais equilibrados e felizes.
            </p>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="group p-4 rounded-2xl bg-card shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center mb-3`}>
                    <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
