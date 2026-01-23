import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Heart, 
  Brain, 
  AlertTriangle, 
  Lightbulb, 
  Users, 
  ArrowRight,
  CheckCircle,
  BookOpen
} from "lucide-react";

const transtornos = [
  {
    titulo: "Transtorno de Ansiedade",
    descricao: "Medos excessivos, preocupações constantes, dificuldade para dormir e sintomas físicos como dor de barriga são sinais comuns.",
    sinais: ["Medo intenso de situações cotidianas", "Dificuldade para se separar dos pais", "Preocupação excessiva com o futuro"],
    icon: AlertTriangle,
  },
  {
    titulo: "TDAH",
    descricao: "Dificuldade de concentração, hiperatividade e impulsividade que afetam o desempenho escolar e social.",
    sinais: ["Dificuldade em manter atenção", "Agitação constante", "Impulsividade nas ações"],
    icon: Brain,
  },
  {
    titulo: "Depressão Infantil",
    descricao: "Tristeza persistente, perda de interesse em atividades, alterações no sono e apetite.",
    sinais: ["Tristeza ou irritabilidade prolongada", "Perda de interesse em brincar", "Isolamento social"],
    icon: Heart,
  },
  {
    titulo: "Transtorno do Espectro Autista",
    descricao: "Dificuldades na comunicação social e padrões de comportamento repetitivos.",
    sinais: ["Dificuldade em interações sociais", "Comportamentos repetitivos", "Sensibilidade sensorial"],
    icon: Users,
  },
  {
    titulo: "Transtorno de Aprendizagem",
    descricao: "Dificuldades específicas em leitura, escrita ou matemática que não são explicadas por outros fatores.",
    sinais: ["Dificuldade em ler ou escrever", "Problemas com números", "Frustração com tarefas escolares"],
    icon: BookOpen,
  },
  {
    titulo: "Transtorno de Conduta",
    descricao: "Comportamentos persistentes de agressividade, desobediência e violação de regras.",
    sinais: ["Agressividade frequente", "Dificuldade em seguir regras", "Mentiras e comportamento desafiador"],
    icon: AlertTriangle,
  },
];

const dicasPais = [
  "Mantenha uma comunicação aberta e acolhedora",
  "Observe mudanças de comportamento",
  "Crie uma rotina estável e previsível",
  "Valide os sentimentos da criança",
  "Busque ajuda profissional quando necessário",
  "Cuide também da sua saúde mental",
];

const SaudeMental = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container-width px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6 animate-fade-in">
              Saúde Mental Infantil
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in">
              A Importância de Cuidar da{" "}
              <span className="text-primary">Saúde Mental</span> das Crianças
            </h1>
            <p className="font-body text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in leading-relaxed">
              A infância é uma fase crucial para o desenvolvimento emocional. Identificar e tratar 
              precocemente os transtornos mentais pode transformar a vida de uma criança e prevenir 
              dificuldades na vida adulta.
            </p>
            <Button variant="hero" size="lg" asChild className="animate-fade-in">
              <a href="#transtornos">
                Conhecer os Transtornos
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Por que é importante */}
      <section className="py-20 bg-card">
        <div className="container-width px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                Por que a saúde mental infantil é tão importante?
              </h2>
              <p className="font-body text-muted-foreground mb-6 leading-relaxed">
                Os primeiros anos de vida são fundamentais para o desenvolvimento do cérebro e da 
                personalidade. Cerca de <strong className="text-foreground">50% dos transtornos mentais</strong> têm 
                início antes dos 14 anos, mas muitas vezes não são diagnosticados ou tratados.
              </p>
              <p className="font-body text-muted-foreground mb-6 leading-relaxed">
                O cuidado precoce com a saúde mental ajuda a:
              </p>
              <ul className="space-y-3">
                {[
                  "Desenvolver habilidades emocionais saudáveis",
                  "Melhorar o desempenho escolar",
                  "Fortalecer relacionamentos familiares",
                  "Prevenir problemas na adolescência e vida adulta",
                  "Construir resiliência e autoestima",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="font-body text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-8 md:p-12">
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <Lightbulb className="w-12 h-12 text-accent mb-4" />
                  <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                    Você sabia?
                  </h3>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed">
                    A intervenção precoce em transtornos mentais infantis tem uma taxa de sucesso 
                    significativamente maior do que o tratamento iniciado na idade adulta. Quanto 
                    antes identificarmos e tratarmos, melhores são os resultados.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transtornos */}
      <section id="transtornos" className="py-20 bg-background">
        <div className="container-width px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-secondary/50 text-secondary-foreground rounded-full text-sm font-medium mb-4">
              Conhecimento
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Transtornos Comuns na Infância
            </h2>
            <p className="font-body text-muted-foreground max-w-2xl mx-auto">
              Conhecer os principais transtornos ajuda na identificação precoce e na busca por 
              tratamento adequado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {transtornos.map((transtorno, index) => (
              <Card 
                key={index} 
                className="bg-card border-border hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <transtorno.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-3">
                    {transtorno.titulo}
                  </h3>
                  <p className="font-body text-muted-foreground text-sm mb-4 leading-relaxed">
                    {transtorno.descricao}
                  </p>
                  <div className="space-y-2">
                    <p className="font-body text-xs font-semibold text-foreground uppercase tracking-wide">
                      Sinais de alerta:
                    </p>
                    <ul className="space-y-1">
                      {transtorno.sinais.map((sinal, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                          {sinal}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dicas para pais */}
      <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container-width px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium mb-4">
                Para Pais e Responsáveis
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                Como Cuidar da Saúde Mental do Seu Filho
              </h2>
              <p className="font-body text-muted-foreground">
                Pequenas atitudes no dia a dia fazem uma grande diferença.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {dicasPais.map((dica, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-heading font-bold text-primary">{index + 1}</span>
                  </div>
                  <p className="font-body text-foreground">{dica}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5">
        <div className="container-width px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Heart className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Precisa de Ajuda Profissional?
            </h2>
            <p className="font-body text-muted-foreground mb-8 leading-relaxed">
              Se você identificou alguns desses sinais no seu filho ou tem dúvidas sobre o 
              desenvolvimento emocional dele, estou aqui para ajudar. O primeiro passo é 
              conversar com um profissional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <a href="/#contato">
                  Agendar uma Consulta
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="/">Voltar ao Início</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SaudeMental;
