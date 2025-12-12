import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Award, Users, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  const teamMembers = [
    {
      name: "Carlos Silva",
      role: "Gerente de Operações",
      experience: "12+ anos",
      specialties: ["Limpeza Residencial", "Organização"],
    },
    {
      name: "Maria Santos",
      role: "Supervisora de Qualidade",
      experience: "10+ anos",
      specialties: ["Limpeza Comercial", "Controle"],
    },
    {
      name: "João Oliveira",
      role: "Especialista Pós Obra",
      experience: "8+ anos",
      specialties: ["Limpeza Pós Obra", "Técnica"],
    },
    {
      name: "Ana Costa",
      role: "Especialista em Desinsetização",
      experience: "7+ anos",
      specialties: ["Desinsetização", "Saúde"],
    },
  ];

  const achievements = [
    {
      icon: Users,
      number: "500+",
      label: "Clientes Satisfeitos",
    },
    {
      icon: Award,
      number: "10+",
      label: "Anos de Experiência",
    },
    {
      icon: CheckCircle,
      number: "98%",
      label: "Taxa de Satisfação",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 max-w-3xl">
            Sobre a <span className="text-primary">Elite Solutions</span>
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl">
            Conheça a história de uma empresa dedicada à excelência em limpeza e
            satisfação do cliente.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Nossa História
            </h2>
            <p className="text-lg text-foreground/70 mb-4">
              A Elite Solutions foi fundada em 2014 com uma missão simples: fornecer
              serviços de limpeza de excelência com preços acessíveis. O que
              começou como uma pequena operação evoluiu para uma das empresas
              mais confiáveis de limpeza no Rio de Janeiro.
            </p>
            <p className="text-lg text-foreground/70 mb-6">
              Acreditamos que um ambiente limpo é um ambiente saudável. Por isso,
              investimos continuamente em treinamento, equipamentos modernos e
              práticas sustentáveis.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-2">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <p className="text-2xl font-bold text-primary">
                      {achievement.number}
                    </p>
                    <p className="text-sm text-foreground/60">
                      {achievement.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl h-96 flex items-center justify-center">
            <div className="text-7xl">🏢</div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Nossos Valores
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-border hover:border-primary transition-all">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Excelência
              </h3>
              <p className="text-foreground/70">
                Nos esforçamos por padrões mais altos em cada serviço que
                prestamos.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-border hover:border-primary transition-all">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Confiança
              </h3>
              <p className="text-foreground/70">
                Construímos relacionamentos duradouros baseados em integridade e
                responsabilidade.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-border hover:border-primary transition-all">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🌱</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Sustentabilidade
              </h3>
              <p className="text-foreground/70">
                Usamos práticas e produtos ecologicamente responsáveis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Nossa Equipe Especializada
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-5xl">
                  👨‍💼
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary font-semibold mb-2">
                    {member.role}
                  </p>
                  <p className="text-xs text-foreground/60 mb-4">
                    {member.experience}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {member.specialties.map((spec, i) => (
                      <span
                        key={i}
                        className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-semibold"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Quer Trabalhar Conosco?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Estamos sempre procurando profissionais qualificados e dedicados.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contato"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-primary px-8 py-4 rounded-lg font-bold transition-colors"
            >
              Entre em Contato
              <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg font-bold transition-colors">
              Saiba Mais
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
