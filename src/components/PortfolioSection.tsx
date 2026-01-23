import { Button } from "@/components/ui/button";
import { Instagram, Youtube, Play, Heart, MessageCircle, ExternalLink } from "lucide-react";
import emotionsImg from "@/assets/emotions-illustration.jpg";

const PortfolioSection = () => {
  const contentCategories = [
    {
      title: "Emoções Infantis",
      description: "Ajudando crianças a identificar e expressar seus sentimentos",
      icon: "🎨",
    },
    {
      title: "Dicas para Pais",
      description: "Orientações práticas para o dia a dia familiar",
      icon: "💡",
    },
    {
      title: "Desenvolvimento",
      description: "Marcos e etapas do crescimento emocional",
      icon: "🌱",
    },
    {
      title: "Comportamento",
      description: "Entendendo e lidando com comportamentos desafiadores",
      icon: "🧩",
    },
  ];

  const socialStats = [
    { platform: "Instagram", followers: "25K+", icon: Instagram },
    { platform: "YouTube", subscribers: "10K+", icon: Youtube },
  ];

  return (
    <section id="portfolio" className="section-padding bg-gradient-to-b from-muted/30 to-background">
      <div className="container-width">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-lavender px-4 py-2 rounded-full mb-6">
            <Play className="w-4 h-4 text-lavender-foreground" />
            <span className="text-sm font-medium text-lavender-foreground">Conteúdo Educativo</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Conhecimento que{" "}
            <span className="text-primary">transforma</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Conteúdo gratuito sobre psicologia infantil, desenvolvimento emocional e 
            orientações práticas para pais e educadores.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Preview */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-card">
              <img
                src={emotionsImg}
                alt="Ilustração sobre emoções infantis"
                className="w-full h-auto object-cover aspect-square"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-glow hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-primary-foreground ml-1" />
                </button>
              </div>

              {/* Engagement Stats */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <Heart className="w-4 h-4 text-destructive" />
                    <span className="text-sm font-medium text-foreground">2.5K</span>
                  </div>
                  <div className="flex items-center gap-2 bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <MessageCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">328</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-peach/50 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-lavender/50 rounded-full blur-3xl" />
          </div>

          {/* Content Categories */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-6">
              Temas que eu abordo
            </h3>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {contentCategories.map((category) => (
                <div
                  key={category.title}
                  className="group p-5 rounded-2xl bg-card shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 border border-border/50"
                >
                  <span className="text-3xl mb-3 block">{category.icon}</span>
                  <h4 className="font-heading font-semibold text-foreground mb-1">
                    {category.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Social Stats */}
            <div className="flex flex-wrap gap-4 mb-8">
              {socialStats.map((stat) => (
                <div
                  key={stat.platform}
                  className="flex items-center gap-3 bg-secondary/50 px-5 py-3 rounded-full"
                >
                  <stat.icon className="w-5 h-5 text-primary" />
                  <div>
                    <span className="font-heading font-bold text-foreground">{stat.followers}</span>
                    <span className="text-muted-foreground text-sm ml-1">seguidores</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-4">
              <Button variant="outline" asChild>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="group">
                  <Instagram className="w-5 h-5 mr-2" />
                  Instagram
                  <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100" />
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="group">
                  <Youtube className="w-5 h-5 mr-2" />
                  YouTube
                  <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
