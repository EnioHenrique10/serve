import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Obrigado! Entraremos em contato em breve.");
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  };

  const whatsappNumber = "5521999999999";
  const phoneNumber = "21 99999-9999";

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Olá! Gostaria de mais informações sobre os serviços de limpeza."
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  const contactMethods = [
    {
      icon: Phone,
      title: "Telefone",
      value: phoneNumber,
      action: () => (window.location.href = `tel:${phoneNumber}`),
    },
    {
      icon: Mail,
      title: "Email",
      value: "contato@elitesolutions.com",
      action: () =>
        (window.location.href = "mailto:contato@elitesolutions.com"),
    },
    {
      icon: MapPin,
      title: "Localização",
      value: "Rio de Janeiro, RJ - Brasil",
      action: () => {},
    },
    {
      icon: Clock,
      title: "Horário",
      value: "24/7 Disponível",
      action: () => {},
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 max-w-3xl">
            Entre em <span className="text-primary">Contato</span>
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl">
            Estamos aqui para responder suas dúvidas e fornecer um orçamento
            gratuito.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <button
                  key={index}
                  onClick={method.action}
                  className="bg-white border-2 border-border hover:border-primary rounded-2xl p-6 transition-all hover:shadow-lg text-left"
                >
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {method.title}
                  </h3>
                  <p className="text-foreground/70 break-words">
                    {method.value}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Quick Contact Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <button
              onClick={handleWhatsApp}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <span>💬</span>
              WhatsApp
            </button>
            <a
              href="tel:21999999999"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Ligar Agora
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto max-w-2xl">
          <div className="bg-white rounded-2xl border-2 border-border p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Formulário de Contato
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors bg-white"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors bg-white"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors bg-white"
                    placeholder="(21) 99999-9999"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Tipo de Serviço
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors bg-white"
                  >
                    <option value="">Selecione um serviço</option>
                    <option value="residencial">Limpeza Residencial</option>
                    <option value="comercial">Limpeza Comercial</option>
                    <option value="posObra">Limpeza Pós Obra</option>
                    <option value="desinsetizacao">Desinsetização</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Mensagem
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors bg-white resize-none"
                  placeholder="Descreva sua necessidade..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-5 h-5" />
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Áreas de Atendimento
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "Centro",
              "Zona Norte",
              "Zona Sul",
              "Zona Oeste",
              "Barra da Tijuca",
              "Recreio",
              "Niterói",
              "São Gonçalo",
              "Duque de Caxias",
              "Nova Iguaçu",
              "Baixada Fluminense",
              "Região Metropolitana",
            ].map((area, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-6 text-center border border-border hover:border-primary transition-all"
              >
                <MapPin className="w-6 h-6 text-primary mx-auto mb-3" />
                <p className="font-semibold text-foreground">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Perguntas Frequentes
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "Qual é o tempo de resposta para um orçamento?",
                a: "Respondemos orçamentos em até 24 horas.",
              },
              {
                q: "Vocês utilizam produtos ecológicos?",
                a: "Sim, nossa linha completa é biodegradável e segura.",
              },
              {
                q: "Posso agendar um serviço com antecedência?",
                a: "Claro! Oferecemos agendamento para suas datas preferidas.",
              },
              {
                q: "Qual é a garantia de satisfação?",
                a: "Garantimos 100% de satisfação ou refazemos o serviço gratuitamente.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-border hover:border-primary transition-all"
              >
                <h3 className="font-bold text-foreground mb-2">{item.q}</h3>
                <p className="text-foreground/70">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
