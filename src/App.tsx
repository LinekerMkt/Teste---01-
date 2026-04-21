/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  CheckCircle2, 
  Instagram, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Clock, 
  Heart,
  X,
  MapPin,
  Sparkles
} from 'lucide-react';

// --- DATA ---

const WHATSAPP_LINK = "https://api.whatsapp.com/send?phone=5516997741304&text=Olá%2C%20vim%20do%20Instagram%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%2C%20por%20favor!";
const INSTAGRAM_LINK = "https://www.instagram.com/luisapierri_/";

const EXPERT_HERO = "https://i.imgur.com/mypQGn0.png";
const EXPERT_SECONDARY = "https://i.imgur.com/4UTvUUq.png";

const RESULTS_IMAGES = [
  "https://i.imgur.com/CblKxgC.png",
  "https://i.imgur.com/JUHl4Be.png",
  "https://i.imgur.com/ZcW3Wnm.png",
  "https://i.imgur.com/yRLoy61.png",
  "https://i.imgur.com/JG3DEek.png",
  "https://i.imgur.com/gfvRu6y.png",
  "https://i.imgur.com/40NkMtY.png",
  "https://i.imgur.com/hLAcij5.png",
  "https://i.imgur.com/D1N4D2M.png",
  "https://i.imgur.com/x6lPUob.png",
  "https://i.imgur.com/LfuTtBc.png",
  "https://i.imgur.com/myEcEQ2.png",
  "https://i.imgur.com/hu49xnU.png",
  "https://i.imgur.com/s4G5he8.png",
  "https://i.imgur.com/gLS3dDO.png",
];

const TRUST_FACTORS = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Avaliação Honesta",
    desc: "Não indico o que você não precisa. Meu foco é na sua saúde e autoestima real."
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Atendimento Comigo",
    desc: "Você não será atendido por assistentes. Eu acompanho cada etapa do seu tratamento."
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Clareza Total",
    desc: "Explico cada detalhe técnica e financeiramente antes de começarmos."
  },
  {
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: "Materiais Premium",
    desc: "Utilizo as melhores resinas e tecnologias para garantir naturalidade e durabilidade."
  }
];

// --- COMPONENTS ---

const WhatsAppButton = ({ className = "", children = "Agendar primeira consulta gratuita", variant = "primary" }: { className?: string, children?: string, variant?: 'primary' | 'outline' }) => (
  <a 
    href={WHATSAPP_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium transition-all duration-300 w-full md:w-auto active:scale-95 ${
      variant === 'primary' 
        ? "bg-[#25D366] text-white shadow-lg shadow-green-200/50 hover:bg-[#20ba5a]" 
        : "border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white"
    } ${className}`}
  >
    <MessageCircle className="w-6 h-6" />
    <span className="text-lg">{children}</span>
  </a>
);

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO */}
      <section className="relative min-h-[90vh] flex flex-col justify-end bg-brand-cream overflow-hidden">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src={EXPERT_HERO} 
            alt="Dra. Luisa Pierri" 
            className="w-full h-full object-cover object-[65%_20%] md:object-center"
            referrerPolicy="no-referrer"
          />
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-paper via-brand-paper/20 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-12 md:pb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold text-xs font-semibold tracking-wider uppercase mb-4">
              Estética & Reabilitação Oral
            </span>
            <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-6 text-balance">
              Oi, eu sou a Dra. <br/>
              <span className="text-brand-gold italic">Luisa Pierri</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-600 mb-8 max-w-md font-light leading-relaxed">
              Transformo sorrisos em Araraquara através de Facetas e Lentes em Resina, devolvendo sua segurança ao sorrir.
            </p>
            
            <div className="flex flex-col gap-4">
              <WhatsAppButton />
              <p className="flex items-center gap-2 text-sm text-stone-500 ml-2">
                <Clock className="w-4 h-4" />
                Resposta rápida • Sem compromisso
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. QUEM SOU EU */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={itemVariants}
          >
            <div className="relative inline-block">
               <img 
                src={EXPERT_SECONDARY} 
                alt="Dra. Luisa Pierri em atendimento" 
                className="rounded-2xl luxury-shadow w-full max-w-md"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-brand-gold p-6 rounded-2xl hidden md:block">
                <p className="text-white font-serif text-2xl italic">Atendimento <br/>Humanizado</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="space-y-6"
          >
            <h2 className="text-4xl font-serif">Acredito na odontologia que preserva sua essência.</h2>
            <div className="space-y-4 text-stone-600 text-lg leading-relaxed">
              <p>
                Meu trabalho vai além de "consertar dentes". É sobre devolver a vontade de sorrir em uma foto, a confiança de falar em público e a autoestima de se olhar no espelho.
              </p>
              <p>
                Especialista em Reabilitação Oral e Estética, foco em resultados naturais que não pareçam artificiais.
              </p>
              
              <ul className="space-y-4 pt-4">
                {[
                  "Foco total em preservação do dente natural",
                  "Planejamento digital personalizado",
                  "Materiais de alta performance",
                  "Ambiente acolhedor e exclusivo"
                ].map((item, i) => (
                  <motion.li key={i} variants={itemVariants} className="flex items-center gap-3">
                    <CheckCircle2 className="text-brand-gold w-5 h-5 flex-shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. RESULTADOS REAIS */}
      <section className="py-24 px-6 bg-brand-paper">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Resultados Reais</h2>
          <p className="text-stone-500 font-light">Clique para ampliar a imagem</p>
        </div>
        
        <div className="max-w-7xl mx-auto gallery-grid grid grid-cols-2 lg:grid-cols-3 gap-4">
          {RESULTS_IMAGES.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedImage(img)}
              className="aspect-square bg-stone-100 overflow-hidden rounded-xl border border-stone-200"
            >
              <img 
                src={img} 
                alt={`Resultado ${idx + 1}`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
        
        <p className="text-center mt-12 text-sm text-stone-400 italic">
          * Resultados podem variar de pessoa para pessoa em virtude da complexidade biológica individual.
        </p>
      </section>

      {/* 4. POR QUE CONFIAR */}
      <section className="py-24 px-6 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-4 italic">Por que confiar em mim?</h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto" />
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_FACTORS.map((fact, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 border border-white/10 rounded-2xl hover:bg-white/5 transition-colors"
              >
                <div className="text-brand-gold mb-6">{fact.icon}</div>
                <h3 className="text-xl font-serif mb-4">{fact.title}</h3>
                <p className="text-stone-400 font-light leading-relaxed">{fact.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA INTERMEDIÁRIO */}
      <section className="py-20 px-6 bg-brand-paper border-y border-brand-cream">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-8 text-balance">
            Dúvida sobre o valor ou procedimento? <br className="hidden md:block"/>
            <span className="text-stone-500 italic">Converse diretamente comigo agora.</span>
          </h2>
          <WhatsAppButton />
        </div>
      </section>

      {/* 6. COMO FUNCIONA */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif italic mb-6">Sua jornada para um novo sorriso</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">Fizemos o processo ser o mais simples e acolhedor possível, sem burocracias.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connection Line Desktop */}
            <div className="hidden md:block absolute top-[2.5rem] left-[20%] right-[20%] h-px bg-brand-gold/30 -z-0" />
            
            {[
              {
                step: "01",
                title: "Toque no Botão",
                desc: "Você será direcionado para o meu WhatsApp pessoal onde agendaremos seu horário."
              },
              {
                step: "02",
                title: "Avaliação Gratuita",
                desc: "No consultório, farei uma análise clínica detalhada e te explicarei todas as possibilidades."
              },
              {
                step: "03",
                title: "Sorriso Renovado",
                desc: "Após o planejamento, iniciamos o seu tratamento focado em naturalidade e durabilidade."
              }
            ].map((s, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative z-10 text-center flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-brand-cream border-2 border-brand-gold text-brand-gold rounded-full flex items-center justify-center text-2xl font-serif font-bold mb-6">
                  {s.step}
                </div>
                <h3 className="text-xl font-bold mb-4">{s.title}</h3>
                <p className="text-stone-500 leading-relaxed max-w-xs">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-brand-gold font-medium flex items-center justify-center gap-2">
              <Star className="w-5 h-5 fill-current" />
              1ª Consulta Especializada e Gratuita
            </p>
          </div>
        </div>
      </section>

      {/* 7. MAIS PROVAS - BASTIDORES (Gallery Slider Simple) */}
      <section className="py-24 bg-brand-cream">
         <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-serif italic">Bastidores</h2>
              <p className="text-stone-500 mt-2">Um pouco do meu cuidado no dia a dia</p>
            </div>
            <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-brand-gold hover:underline">
              Ver mais no Instagram <ArrowRight className="w-4 h-4" />
            </a>
         </div>

         {/* Scrolling Row */}
         <div className="flex gap-4 overflow-x-auto px-6 pb-8 snap-x no-scrollbar">
            {[EXPERT_HERO, EXPERT_SECONDARY, ...RESULTS_IMAGES.slice(0, 3)].map((img, i) => (
              <div key={i} className="flex-shrink-0 w-72 h-96 rounded-2xl overflow-hidden snap-center luxury-shadow border border-white/20">
                <img 
                  src={img} 
                  alt="Bastidores" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 right-4 glass p-3 rounded-lg">
                  <p className="text-xs font-medium text-brand-dark opacity-80 uppercase tracking-widest">Atendimento Personalizado</p>
                </div>
              </div>
            ))}
         </div>
      </section>

      {/* 8. CTA FINAL */}
      <section className="py-32 px-6 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full opacity-5 pointer-events-none">
           <img 
            src={EXPERT_HERO} 
            alt="Dra. Luisa Pierri Background" 
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-serif mb-8 text-balance italic">
              Não esconda o seu sorriso. <br/>Permita que ele brilhe.
            </h2>
            <p className="text-xl text-stone-500 mb-12 max-w-2xl mx-auto font-light">
              Restam apenas alguns horários disponíveis para este mês. Garanta sua avaliação gratuita agora mesmo.
            </p>
            
            <WhatsAppButton className="transform hover:scale-105 transition-transform" />
            
            <div className="mt-12 flex items-center justify-center gap-8 border-t border-brand-cream pt-12">
               <div className="text-center">
                 <p className="text-2xl font-serif font-bold text-brand-gold">100%</p>
                 <p className="text-xs text-stone-400 uppercase tracking-widest">Seguro</p>
               </div>
               <div className="text-center">
                 <p className="text-2xl font-serif font-bold text-brand-gold">Grátis</p>
                 <p className="text-xs text-stone-400 uppercase tracking-widest">Avaliação</p>
               </div>
               <div className="text-center">
                 <p className="text-2xl font-serif font-bold text-brand-gold">Online</p>
                 <p className="text-xs text-stone-400 uppercase tracking-widest">Suporte</p>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 9. RODAPÉ */}
      <footer className="py-12 px-6 bg-brand-cream border-t border-stone-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif">Dra. Luisa Pierri</h3>
            <p className="text-stone-500 text-sm">CRO/SP: 000.000 (MOCKED)</p>
            <p className="mt-4 flex items-center gap-2 text-stone-600 justify-center md:justify-start">
              <MapPin className="w-4 h-4 text-brand-gold" />
              Rua Tupi, 783 - Vila Jose Bonifacio, Araraquara - SP
            </p>
          </div>
          
          <div className="flex gap-6">
            <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all">
              <Instagram className="w-6 h-6" />
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all">
              <MessageCircle className="w-6 h-6" />
            </a>
          </div>
          
          <div className="text-center md:text-right">
             <p className="text-xs text-stone-400 uppercase tracking-widest">© 2026 Dra. Luisa Pierri</p>
             <p className="text-[10px] text-stone-300 mt-2">Design Premium para Odontologia Estética</p>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-dark/95 flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:rotate-90 transition-transform"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage} 
              alt="Ampliada" 
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
