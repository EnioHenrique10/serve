import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  const whatsappNumber = "5521999999999"; // Replace with actual WhatsApp number
  const phoneNumber = "21 99999-9999";
  const email = "contato@elitesolutions.com";
  const address = "Rio de Janeiro, RJ - Brasil";

  return (
    <footer className="bg-slate-900 text-slate-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Elite Solutions</h3>
            <p className="text-slate-400">
              Serviços profissionais de limpeza com excelência e compromisso.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Páginas</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="/" className="hover:text-primary transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="/sobre" className="hover:text-primary transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="/trabalhos" className="hover:text-primary transition-colors">
                  Trabalhos
                </a>
              </li>
              <li>
                <a href="/equipamentos" className="hover:text-primary transition-colors">
                  Equipamentos
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contato</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{phoneNumber}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{email}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © 2024 Elite Solutions. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-slate-400 hover:text-primary text-sm transition-colors"
              >
                Política de Privacidade
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-primary text-sm transition-colors"
              >
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
