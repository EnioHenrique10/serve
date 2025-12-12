import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MapPin, Calendar, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function Works() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Limpeza Edifício Comercial",
      category: "comercial",
      location: "Centro, Rio de Janeiro",
      date: "Novembro 2024",
      description:
        "Limpeza completa de edifício comercial de 5 andares com 50 escritórios",
      image: "🏢",
      highlights: [
        "Limpeza de vidros",
        "Sanitização completa",
        "Polimento de pisos",
      ],
    },
    {
      id: 2,
      title: "Limpeza Pós Obra",
      category: "posObra",
      location: "Barra da Tijuca",
      date: "Outubro 2024",
      description:
        "Limpeza detalhada após conclusão de reforma em apartamento 300m²",
      image: "🔨",
      highlights: [
        "Remoção de poeira",
        "Limpeza de reboco",
        "Polimento completo",
      ],
    },
    {
      id: 3,
      title: "Limpeza Residencial Premium",
      category: "residencial",
      location: "Copacabana",
      date: "Setembro 2024",
      description:
        "Serviço mensal de limpeza e organização em residência de luxo",
      image: "🏠",
      highlights: [
        "Organização de ambientes",
        "Limpeza profunda",
        "Cuidado com móveis",
      ],
    },
    {
      id: 4,
      title: "Desinsetização de Condomínio",
      category: "desinsetizacao",
      location: "Leblon",
      date: "Agosto 2024",
      description: "Serviço de desinsetização e controle de pragas em condomínio",
      image: "🛡️",
      highlights: [
        "Inspeção completa",
        "Tratamento preventivo",
        "Monitoramento",
      ],
    },
    {
      id: 5,
      title: "Limpeza de Shopping Center",
      category: "comercial",
      location: "São Gonçalo",
      date: "Julho 2024",
      description: "Limpeza e manutenção diária de área de 8.000m²",
      image: "🛍️",
      highlights: [
        "Limpeza de praças",
        "Higienização de banheiros",
        "Coleta de lixo",
      ],
    },
    {
      id: 6,
      title: "Limpeza Hospital Especializado",
      category: "comercial",
      location: "Niterói",
      date: "Junho 2024",
      description:
        "Limpeza e sanitização de área hospitalar com padrões rigorosos",
      image: "🏥",
      highlights: [
        "Sanitização de sala",
        "Padrão hospitalar",
        "Equipamento especializado",
      ],
    },
  ];

  const categories = [
    { id: "all", label: "Todos os Projetos" },
    { id: "residencial", label: "Residencial" },
    { id: "comercial", label: "Comercial" },
    { id: "posObra", label: "Pós Obra" },
    { id: "desinsetizacao", label: "Desinsetização" },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 max-w-3xl">
            Nossos <span className="text-primary">Trabalhos</span>
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl">
            Conheça os projetos que realizamos com sucesso e qualidade.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 px-4 border-b border-border">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-border text-foreground hover:bg-border/80"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group rounded-2xl border border-border hover:border-primary overflow-hidden transition-all hover:shadow-lg"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform">
                  {project.image}
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {project.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-foreground/60">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/60">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{project.date}</span>
                    </div>
                  </div>

                  <p className="text-foreground/70 mb-6">{project.description}</p>

                  <div className="space-y-2 mb-6">
                    {project.highlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-foreground/80"
                      >
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded-lg font-semibold transition-colors">
                    Ver Detalhes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold text-primary mb-2">150+</p>
              <p className="text-foreground/70">Projetos Completos</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-primary mb-2">25.000+</p>
              <p className="text-foreground/70">M² Limpos</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-primary mb-2">98%</p>
              <p className="text-foreground/70">Satisfação Clientes</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-primary mb-2">24/7</p>
              <p className="text-foreground/70">Suporte Disponível</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Pronto Para Transformar Seu Espaço?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e solicite um orçamento gratuito para seu
            projeto.
          </p>
          <button className="bg-white hover:bg-slate-100 text-primary px-10 py-4 rounded-lg font-bold text-lg transition-colors">
            Solicitar Orçamento
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
