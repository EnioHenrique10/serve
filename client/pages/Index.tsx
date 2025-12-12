import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Home,
  Building2,
  Hammer,
  Bug,
  CheckCircle,
  ArrowRight,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  const services = [
    {
      icon: Home,
      title: "Limpeza Residencial",
      description:
        "Cuidamos da limpeza de sua casa com atenção aos detalhes e máxima qualidade.",
    },
    {
      icon: Building2,
      title: "Limpeza Comercial",
      description:
        "Ambientes comerciais sempre limpos e organizados para sua clientela.",
    },
    {
      icon: Hammer,
      title: "Limpeza Pós Obra",
      description:
        "Especialistas em limpeza após reformas e construções.",
    },
    {
      icon: Bug,
      title: "Desinsetização",
      description:
        "Controle eficaz de pragas com segurança garantida.",
    },
  ];

  const benefits = [
    "Equipe treinada e qualificada",
    "Produtos de limpeza de alta qualidade",
    "Serviços 24/7 disponíveis",
    "Garantia de satisfação",
    "Atendimento personalizado",
    "Preços competitivos",
  ];

  const whatsappNumber = "5521999999999";
  const whatsappMessage =
    "Olá! Gostaria de mais informações sobre os serviços de limpeza.";

  const handleWhatsApp = () => {
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 sm:top-20 right-5 sm:right-10 w-48 h-48 sm:w-72 sm:h-72 bg-primary rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-10 left-5 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-secondary rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
                Limpeza Profissional de{" "}
                <span className="text-primary">Excelência</span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-foreground/70 mb-6 sm:mb-8 leading-relaxed">
                Transformamos seus ambientes em espaços limpos, saudáveis e
                acolhedores. Com mais de 10 anos de experiência, somos a empresa
                de confiança em Rio de Janeiro.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                <button
                  onClick={handleWhatsApp}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-105 text-sm sm:text-base"
                >
                  Orçamento Gratuito
                  <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                </button>
                <button className="border-2 border-primary text-primary hover:bg-primary/5 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-colors text-sm sm:text-base">
                  Saiba Mais
                </button>
              </div>

              <div className="mt-8 sm:mt-10 md:mt-12 flex flex-wrap gap-6 sm:gap-8">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-primary">500+</p>
                  <p className="text-xs sm:text-sm text-foreground/60">Clientes Satisfeitos</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-primary">10+</p>
                  <p className="text-xs sm:text-sm text-foreground/60">Anos de Experiência</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-primary">24/7</p>
                  <p className="text-xs sm:text-sm text-foreground/60">Disponível para Você</p>
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center justify-center">
              <div className="relative w-full h-64 sm:h-80 md:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-3xl opacity-10"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-gradient-to-br from-primary/20 to-secondary/20 w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-3xl flex items-center justify-center">
                    <div className="text-5xl sm:text-6xl">🧹</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
              Nossos Serviços
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-foreground/60 max-w-2xl mx-auto px-2">
              Oferecemos uma ampla gama de serviços de limpeza adaptados às suas
              necessidades específicas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white border-2 border-border hover:border-primary rounded-2xl p-4 sm:p-5 md:p-6 transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base text-foreground/60">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Preview Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-white border-t border-border">
        <div className="container mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
              Nossa Equipe
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-foreground/60 max-w-2xl mx-auto px-2">
              Profissionais treinados e comprometidos com a excelência
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-8 mb-10 md:mb-12">
            {[1, 2, 3].map((member) => (
              <div
                key={member}
                className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-4xl sm:text-5xl md:text-6xl">
                  👨‍💼
                </div>
                <div className="p-4 sm:p-5 md:p-6">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-foreground mb-2">
                    Profissional {member}
                  </h3>
                  <p className="text-foreground/60 text-xs sm:text-sm mb-3 sm:mb-4">
                    Especialista em limpeza com 8+ anos de experiência
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-primary/10 text-primary px-2 sm:px-3 py-1 rounded-full text-xs font-semibold">
                      Limpeza
                    </span>
                    <span className="bg-secondary/10 text-secondary-foreground px-2 sm:px-3 py-1 rounded-full text-xs font-semibold">
                      Organização
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/sobre"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold transition-colors text-sm sm:text-base"
            >
              Ver Equipe Completa
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
              Nossos Trabalhos
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-foreground/60 max-w-2xl mx-auto px-2">
              Conheça alguns dos projetos que realizamos com sucesso
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-10 md:mb-12">
            {[1, 2, 3].map((project) => (
              <div
                key={project}
                className="group rounded-2xl overflow-hidden bg-white border border-border hover:border-primary transition-all"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-4xl sm:text-5xl md:text-6xl group-hover:scale-110 transition-transform">
                  🏢
                </div>
                <div className="p-4 sm:p-5 md:p-6">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-foreground mb-2">
                    Projeto {project}
                  </h3>
                  <p className="text-foreground/60 text-xs sm:text-sm mb-3 sm:mb-4">
                    Limpeza completa de edifício comercial
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-primary">
                      Comercial
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/trabalhos"
              className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold transition-colors text-sm sm:text-base"
            >
              Ver Todos os Trabalhos
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 md:mb-8">
                Por Que Escolher a <span className="text-primary">Elite Solutions</span>
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 sm:gap-4">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0 mt-0.5 sm:mt-1" />
                    <p className="text-sm sm:text-base md:text-lg text-foreground">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-border p-4 sm:p-6 md:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 md:mb-6">
                Avaliações de Clientes
              </h3>
              <div className="space-y-4 sm:space-y-6">
                {[1, 2, 3].map((_, index) => (
                  <div key={index} className="border-b border-border pb-4 sm:pb-6 last:border-0">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 sm:w-5 sm:h-5 fill-secondary text-secondary"
                        />
                      ))}
                    </div>
                    <p className="text-foreground font-semibold mb-1 text-sm sm:text-base">
                      Serviço Excelente
                    </p>
                    <p className="text-foreground/60 text-xs sm:text-sm">
                      Equipe muito profissional e atenciosa. Recomendo!
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl h-64 sm:h-80 md:h-96 flex items-center justify-center order-2 md:order-1">
              <div className="text-5xl sm:text-6xl md:text-7xl">👥</div>
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6">
                Sobre Nós
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-foreground/70 mb-3 sm:mb-4">
                A Elite Solutions é uma empresa especializada em soluções de limpeza
                com mais de 10 anos de atuação no mercado. Nosso compromisso é
                oferecer serviços de excelência com preços acessíveis.
              </p>
              <p className="text-sm sm:text-base md:text-lg text-foreground/70 mb-6 md:mb-8">
                Contamos com uma equipe treinada, produtos de qualidade e
                sistemas modernos para garantir a satisfação de nossos clientes.
                Confie em quem entende o assunto!
              </p>
              <button
                onClick={handleWhatsApp}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold flex items-center gap-2 transition-colors text-sm sm:text-base"
              >
                Entre em Contato
                <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="contact"
        className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-r from-primary to-primary/80"
      >
        <div className="container mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-4 sm:mb-6">
            Pronto Para Transformar Seus Ambientes?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
            Entre em contato agora mesmo e receba um orçamento gratuito. Nossa
            equipe está pronta para ajudar!
          </p>
          <button
            onClick={handleWhatsApp}
            className="bg-white hover:bg-slate-100 text-primary px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-lg font-bold text-sm sm:text-base md:text-lg flex items-center gap-2 mx-auto transition-colors"
          >
            Solicitar Orçamento via WhatsApp
            <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
