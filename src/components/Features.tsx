import { motion } from "framer-motion";
import { Leaf, Clock, Truck, Heart } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Ingredientes Frescos",
    description: "Selecionamos os melhores ingredientes diariamente para garantir frescor e qualidade.",
  },
  {
    icon: Clock,
    title: "Pronto para Comer",
    description: "Suas marmitas chegam prontas. É só aquecer e aproveitar uma refeição completa.",
  },
  {
    icon: Truck,
    title: "Entrega Rápida",
    description: "Entregamos na sua casa ou trabalho com pontualidade e cuidado.",
  },
  {
    icon: Heart,
    title: "Feito com Carinho",
    description: "Cada refeição é preparada com dedicação por quem entende de nutrição.",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-body font-semibold uppercase tracking-widest text-sm">
            Por que nos escolher
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
            Qualidade em cada detalhe
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mx-auto mb-5">
                <feature.icon className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
