import { MapPin, Phone, Instagram } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5500000000000";

const Footer = () => {
  return (
    <footer className="bg-earth text-cream py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold text-cream mb-4">
              🍱 Marmitaria Sabor & Saúde
            </h3>
            <p className="text-cream/70 font-body leading-relaxed">
              Alimentação saudável, saborosa e prática para o seu dia a dia. Feita com carinho e ingredientes de qualidade.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-display font-semibold text-cream mb-4">Navegação</h4>
            <ul className="space-y-3 font-body">
              <li>
                <a href="#cardapio" className="text-cream/70 hover:text-secondary transition-colors">
                  Cardápio
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-cream/70 hover:text-secondary transition-colors">
                  Fazer Pedido
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-display font-semibold text-cream mb-4">Contato</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-center gap-3 text-cream/70">
                <Phone className="w-4 h-4 text-secondary" />
                (00) 00000-0000
              </li>
              <li className="flex items-center gap-3 text-cream/70">
                <MapPin className="w-4 h-4 text-secondary" />
                Sua Cidade - Estado
              </li>
              <li className="flex items-center gap-3 text-cream/70">
                <Instagram className="w-4 h-4 text-secondary" />
                @marmitariasaboresaude
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-12 pt-8 text-center text-cream/50 font-body text-sm">
          © {new Date().getFullYear()} Marmitaria Sabor & Saúde. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
