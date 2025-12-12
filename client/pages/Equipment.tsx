import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Zap, Award, Leaf } from "lucide-react";

export default function Equipment() {
  const equipment = [
    {
      id: 1,
      name: "Aspiradores de Água e Pó",
      description:
        "Equipamentos profissionais de última geração para limpeza profunda",
      category: "Limpeza Geral",
      icon: "💨",
      features: [
        "Potência de até 2000W",
        "Tanque de 50L",
        "Filtro HEPA",
        "Sem ruído excessivo",
      ],
    },
    {
      id: 2,
      name: "Máquinas de Lavar Pressão",
      description:
        "Limpeza de áreas externas e fachadas com pressão controlada",
      category: "Limpeza Pesada",
      icon: "💧",
      features: [
        "Pressão até 200 bar",
        "Motor de 3KW",
        "Regulador de pressão",
        "Variedade de bicos",
      ],
    },
    {
      id: 3,
      name: "Esfregadoras de Piso",
      description:
        "Máquinas profissionais para polimento e limpeza de pisos",
      category: "Pisos",
      icon: "✨",
      features: [
        "Diâmetro 43cm",
        "Velocidade variável",
        "Discos intercambiáveis",
        "Motor econômico",
      ],
    },
    {
      id: 4,
      name: "Vaporizadores",
      description:
        "Limpeza sanitizante com vapor quente para ambientes hospitalares",
      category: "Sanitização",
      icon: "☁️",
      features: [
        "Vapor até 150°C",
        "Tanque de 10L",
        "Acessórios variados",
        "Consumo baixo de água",
      ],
    },
    {
      id: 5,
      name: "Dosadores Automáticos",
      description:
        "Controle de quantidade de produtos de limpeza com precisão",
      category: "Produtos",
      icon: "⚙️",
      features: [
        "Precisão digital",
        "Capacidade 5L",
        "Economia de produto",
        "Visor digital",
      ],
    },
    {
      id: 6,
      name: "Purificadores de Ar",
      description:
        "Manutenção de qualidade do ar após limpeza profunda",
      category: "Qualidade",
      icon: "🌬️",
      features: [
        "Filtro HEPA H13",
        "Cobertura 100m²",
        "Ionizador integrado",
        "Silencioso",
      ],
    },
    {
      id: 7,
      name: "Produtos Ecológicos",
      description: "Linha completa de produtos biodegradáveis e seguros",
      category: "Produtos",
      icon: "🌱",
      features: [
        "100% biodegradável",
        "Não tóxico",
        "Eficaz",
        "Certificação verde",
      ],
    },
    {
      id: 8,
      name: "Equipamento de Proteção",
      description:
        "Uniformes, luvas, máscaras e equipamentos de segurança profissional",
      category: "Proteção",
      icon: "🛡️",
      features: [
        "Certificação NR",
        "Confortável",
        "Durável",
        "Padrão profissional",
      ],
    },
  ];

  const categories = [...new Set(equipment.map((e) => e.category))];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 max-w-3xl">
            Nossos <span className="text-primary">Equipamentos</span>
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl">
            Tecnologia de ponta para garantir qualidade profissional em cada
            serviço.
          </p>
        </div>
      </section>

      {/* Why Equipment Matters */}
      <section className="py-20 px-4 bg-white border-b border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-2xl p-8">
              <Zap className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Eficiência
              </h3>
              <p className="text-foreground/70">
                Equipamentos modernos reduzem tempo de trabalho mantendo qualidade
              </p>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-2xl p-8">
              <Award className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Qualidade
              </h3>
              <p className="text-foreground/70">
                Resultados profissionais garantem satisfação do cliente
              </p>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-2xl p-8">
              <Leaf className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Sustentabilidade
              </h3>
              <p className="text-foreground/70">
                Produtos ecológicos protegem o meio ambiente
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((item) => (
              <div
                key={item.id}
                className="bg-white border-2 border-border hover:border-primary rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div className="text-5xl mb-4">{item.icon}</div>

                <h3 className="text-lg font-bold text-foreground mb-2">
                  {item.name}
                </h3>

                <p className="text-xs font-semibold text-primary mb-3">
                  {item.category}
                </p>

                <p className="text-sm text-foreground/70 mb-4">
                  {item.description}
                </p>

                <div className="space-y-2">
                  {item.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      <span className="text-xs text-foreground/60">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* By Category */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Equipamentos por Categoria
          </h2>

          <div className="space-y-8">
            {categories.map((category) => {
              const categoryItems = equipment.filter(
                (e) => e.category === category
              );
              return (
                <div key={category}>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    {category}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {categoryItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-xl p-4 border border-border hover:border-primary transition-all"
                      >
                        <div className="flex items-start gap-4">
                          <div className="text-3xl">{item.icon}</div>
                          <div className="flex-1">
                            <h4 className="font-bold text-foreground mb-1">
                              {item.name}
                            </h4>
                            <p className="text-sm text-foreground/60">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Maintenance */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-8 text-center">
              Manutenção e Qualidade
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Manutenção Regular
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-primary">✓</span>
                    <span>Inspeção semanal</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-primary">✓</span>
                    <span>Limpeza profunda</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-primary">✓</span>
                    <span>Peças de reposição</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-primary">✓</span>
                    <span>Calibração técnica</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Certificações
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-primary">✓</span>
                    <span>ISO 9001</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-primary">✓</span>
                    <span>Normas NR (Brasil)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-primary">✓</span>
                    <span>Ecocertificação</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-primary">✓</span>
                    <span>Segurança Ocupacional</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
