import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

export function Header() {
  const whatsappNumber = "5521999999999"; // Replace with actual WhatsApp number
  const whatsappMessage = "Olá! Gostaria de mais informações sobre os serviços de limpeza.";

  const handleWhatsApp = () => {
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      "_blank"
    );
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">E</span>
          </div>
          <span className="text-xl font-bold text-foreground hidden sm:inline">
            Elite Solutions
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Início
          </Link>
          <Link
            to="/sobre"
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Sobre nós
          </Link>
          <Link
            to="/trabalhos"
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Trabalhos
          </Link>
          <Link
            to="/equipamentos"
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Equipamentos
          </Link>
          <Link
            to="/contato"
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Contato
          </Link>
        </nav>

        <button
          onClick={handleWhatsApp}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </button>
      </div>
    </header>
  );
}
