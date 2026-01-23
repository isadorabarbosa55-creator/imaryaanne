import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Maria S.",
      role: "Mãe do Lucas, 7 anos",
      content: "A Dra. Amanda transformou a vida do meu filho. Ele estava tendo dificuldades na escola e em casa, e hoje é uma criança mais segura e feliz. O acolhimento e profissionalismo dela fizeram toda a diferença.",
      rating: 5,
      color: "bg-peach",
    },
    {
      name: "Pedro e Ana",
      role: "Pais da Sofia, 5 anos",
      content: "As sessões de orientação parental nos deram ferramentas práticas para lidar com as crises de birra da nossa filha. Hoje nossa comunicação em família melhorou muito!",
      rating: 5,
      color: "bg-lavender",
    },
    {
      name: "Carla M.",
      role: "Mãe do Theo, 9 anos",
      content: "O atendimento online foi perfeito para nossa rotina. Meu filho se sente muito à vontade nas sessões e já percebemos grandes avanços no controle da ansiedade dele.",
      rating: 5,
      color: "bg-sky",
    },
  ];

  const credentials = [
    {
      title: "CRP Ativo",
      value: "06/123456",
      description: "Conselho Regional de Psicologia",
    },
    {
      title: "Especialização",
      value: "Psicoterapia Infantil",
      description: "Instituição Reconhecida",
    },
    {
      title: "Formação",
      value: "Psicologia Clínica",
      description: "Universidade Federal",
    },
  ];

  return (
    <section id="depoimentos" className="section-padding bg-background">
      <div className="container-width">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-peach px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 text-peach-foreground fill-current" />
            <span className="text-sm font-medium text-peach-foreground">Depoimentos</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            O que as famílias{" "}
            <span className="text-primary">dizem</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Histórias reais de transformação e cuidado. Todos os depoimentos são 
            compartilhados com autorização e preservando a privacidade das crianças.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-card rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              {/* Quote Icon */}
              <div className={`absolute -top-3 -left-3 w-10 h-10 ${testimonial.color} rounded-full flex items-center justify-center shadow-soft`}>
                <Quote className="w-5 h-5 text-foreground/60" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${testimonial.color} rounded-full flex items-center justify-center`}>
                  <span className="font-heading font-bold text-foreground/70">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Credentials */}
        <div className="bg-muted/50 rounded-3xl p-8 md:p-12">
          <h3 className="text-center text-xl md:text-2xl font-heading font-bold text-foreground mb-8">
            Formação e Credenciais
          </h3>
          
          <div className="grid sm:grid-cols-3 gap-6">
            {credentials.map((credential) => (
              <div key={credential.title} className="text-center">
                <p className="text-sm text-muted-foreground mb-1">{credential.title}</p>
                <p className="text-xl font-heading font-bold text-primary mb-1">
                  {credential.value}
                </p>
                <p className="text-sm text-muted-foreground">{credential.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
