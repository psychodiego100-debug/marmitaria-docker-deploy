import { motion } from "framer-motion";
import mealsImage from "@/assets/meals-section.jpg";

const WHATSAPP_URL = "https://wa.me/5598981922306?text=Olá! Gostaria de ver o cardápio completo!";

const menuItems = [
  {
    name: "Frango Grelhado Fitness",
    description: "Peito de frango grelhado, arroz integral, feijão, salada verde e legumes refogados.",
    price: "R$ 18,90",
    tag: "Mais pedido",
  },
  {
    name: "Carne de Panela",
    description: "Carne bovina cozida lentamente, arroz, feijão, purê de batata e cenoura.",
    price: "R$ 21,90",
    tag: null,
  },
  {
    name: "Peixe ao Molho",
    description: "Filé de tilápia ao molho de ervas, arroz, legumes na manteiga e salada.",
    price: "R$ 22,90",
    tag: "Novidade",
  },
  {
    name: "Vegano Completo",
    description: "Grão-de-bico temperado, arroz integral, legumes assados, salada colorida e molho tahine.",
    price: "R$ 19,90",
    tag: "Vegano",
  },
];

const Menu = () => {
  return (
    <section id="cardapio" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src={mealsImage}
              alt="Variedade de marmitas saudáveis"
              className="rounded-3xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-6 -right-6 bg-secondary text-secondary-foreground rounded-2xl px-6 py-4 shadow-lg font-body">
              <span className="text-3xl font-bold font-display">4.9</span>
              <span className="text-sm block">⭐ Avaliação dos clientes</span>
            </div>
          </motion.div>

          {/* Menu list */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-secondary font-body font-semibold uppercase tracking-widest text-sm">
                Nosso Cardápio
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3 mb-10">
                Opções para todos os gostos
              </h2>
            </motion.div>

            <div className="space-y-6">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-card hover:bg-muted transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-display font-semibold text-foreground">
                        {item.name}
                      </h3>
                      {item.tag && (
                        <span className="text-xs font-body font-semibold px-2.5 py-0.5 rounded-full bg-accent text-accent-foreground">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-xl font-display font-bold text-secondary whitespace-nowrap">
                    {item.price}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.a
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-body font-semibold text-lg hover:opacity-90 transition-all shadow-lg"
            >
              Ver Cardápio Completo
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
