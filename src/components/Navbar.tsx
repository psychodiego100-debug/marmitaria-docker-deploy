import { useState } from "react";
import { Menu, X } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5500000000000?text=Olá! Gostaria de fazer um pedido!";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-earth/95 backdrop-blur-md border-b border-cream/10">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="text-xl font-display font-bold text-cream">
            🍱 Sabor & Saúde
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#cardapio" className="text-cream/80 hover:text-cream font-body transition-colors">
              Cardápio
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-lg bg-secondary text-secondary-foreground font-body font-semibold hover:opacity-90 transition-opacity"
            >
              Pedir Agora
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-cream"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-6 space-y-4">
            <a
              href="#cardapio"
              onClick={() => setIsOpen(false)}
              className="block text-cream/80 hover:text-cream font-body transition-colors"
            >
              Cardápio
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center px-5 py-3 rounded-lg bg-secondary text-secondary-foreground font-body font-semibold"
            >
              Pedir Agora
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
