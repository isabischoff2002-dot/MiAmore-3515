import { useState, useEffect, useRef } from "react";

const letterParagraphs = [
  "Oiii minha princesinha, tudo bem? Queria te lembrar o quanto você é importante pra mim e o quanto eu te amo. Não tem data especial, não tem motivo além da enorme saudade que eu tô de oc, e espero muito que você goste.",
  "Meu amor, já são 26 dias sem te ver. Tempo pra kel, neh? Ainda mais pra quem estava acostumada a se ver todo dia, mesmo que fosse só por um pouquinho. E sem dúvida nenhuma, esse pouquinho era a melhor parte do meu dia.",
  "Era o momento em que eu te via, te abraçava, te beijava, ria com você, e às vezes até chorava ksksks. Mas o mais importante nunca foi o que a gente fazia, e sim o tempo que a gnt passava juntas. E olha… o quanto isso tá me fazendo falta nem precisa de muita explicação. Tá tudo escrito aqui.(Não posso usar meus dons de escrita só pra sacanagem neh)",
  "Às vezes me sinto meio perdida sem você do lado, sem você me contando alguma coisa, sem me fazer rir das coisas mais bestas possíveis aí Deuso como eu sinto falta disso tudo. Tô morrendo de saudade do seu sorriso, do seu olhar brilhando, dos seus looks impecáveis, do seu cheiro, de te ter pertinho de mim.",
  "Ai, Deuso… só de lembrar já me dá um aperto no coração. Mas eu sei que logo a gente vai se ver pra matar essa saudade gigantesca. Não posso prometer que vai ser rápido, infelizmente, mas prometo fazer o impossível pra ir te ver, nem que seja por dois minutinhos, minha princesa.",
  "Amor, sabe uma coisa que eu estava pensando esses dias? O quanto você mudou coisas na minha vida, principalmente nos meus costumes. Com você eu aprendi a gostar de passar horas em ligação, às vezes sem fazer nada, só ficando ali, se olhando ksksks.",
  "Outra coisa que até hoje eu fico de cara, mandar áudios. Algo que era uma raridade virou recorrente, mas só com você(ninguém mais merece ter esse privilégio). E as fotinhas então… nossa. Nunca imaginei isso. Sempre odiei, e a senhorita simplesmente me fez enxergar como é bom mostrar partes bobas do meu dia, do que eu tô fazendo, dessas coisinhas simples.",
  "Não sei se eu já tinha te falado isso, mas tô falando agora, obrigada por isso. Obrigada por cada coisinha, mesmo as que parecem pequenas. Pra mim, foram passos enormes ksksks.",
  "Ai, amore mio… eu queria tanto estar ao seu lado agora. Fazendo carinho, chameguinho, bem fofinhas mesmo, sabe? Claro, com Nelso no meio, não posso deixar meu fi de lado. Tenho sonhado com momentos assim direto e espero, de verdade, que não demore pra se tornar realidade.",
  "E por último, mas nunca menos importante, quero deixar bem claro o quanto você é importante pra mim. Minha vida, minha princesa, meu docinho, meu xuxuzinho, meu amor, meu mundo, meu tudão, minha calanguinha do deserto, minha belíssima mulher…",
  "Minha vida hoje já não faz mais sentido sem você fazendo parte dela. Eu te quero ao meu lado agora, amanhã e pra sempre, mi amore. Eu te amo mais do que tudo mulher. Nada nem ninguém vai fazer esse sentimento mudar. Pelo contrário, a cada dia que passa, meu amor por você só cresce, e vai continuar crescendo até meu último suspiro nessa terra.",
  "E, independente de qualquer coisa, conte comigo. Sempre.",
  "Eu te amo, Layla. Amo como nunca achei que seria capaz de amar. E quero poder te mostrar isso todos os dias das nossas vidas.",
];

const signature = "Com todo amor e carinho, Isabelly";

function Index() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [visibleParagraphs, setVisibleParagraphs] = useState<number[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const paragraphRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    // Create and configure audio element
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    // Attempt autoplay
    const tryAutoplay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        // Autoplay blocked, user needs to interact
      }
    };
    
    tryAutoplay();
    
    // Show content after a brief moment
    setTimeout(() => setShowContent(true), 500);

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute("data-index") || "0");
            setVisibleParagraphs((prev) => {
              if (!prev.includes(index)) {
                return [...prev, index];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.3, rootMargin: "0px 0px -10% 0px" }
    );

    paragraphRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [showContent]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-coal text-bone font-body relative overflow-x-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-coal via-coal to-black opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-wine/20 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-burnt/10 to-transparent" />
        {/* Subtle grain texture */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Audio Control */}
      <button
        onClick={toggleAudio}
        className="fixed top-6 right-6 z-50 w-12 h-12 rounded-full bg-wine/30 backdrop-blur-sm border border-bone/10 flex items-center justify-center transition-all duration-300 hover:bg-wine/50 hover:scale-105 group"
        aria-label={isPlaying ? "Pausar música" : "Tocar música"}
      >
        {isPlaying ? (
          <div className="flex items-center gap-[3px]">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-[3px] bg-bone rounded-full animate-equalizer"
                style={{ 
                  height: "12px",
                  animationDelay: `${i * 0.15}s`
                }}
              />
            ))}
          </div>
        ) : (
          <svg className="w-5 h-5 text-bone ml-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      {/* Main Content */}
      <main className={`relative z-10 transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        {/* Opening */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
          <div className="text-center space-y-6">
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl tracking-tight text-bone animate-fade-in-up">
              Para Layla
            </h1>
            <p className="text-bone/50 text-sm tracking-[0.3em] uppercase animate-fade-in-up animation-delay-300">
              Uma carta de amor
            </p>
            <div className="pt-12 animate-fade-in-up animation-delay-600">
              <svg 
                className="w-6 h-6 text-wine mx-auto animate-bounce-slow" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </section>

        {/* Letter Section */}
        <section className="max-w-2xl mx-auto px-6 py-20 space-y-16">
          {letterParagraphs.map((paragraph, index) => (
            <p
              key={index}
              ref={(el) => { paragraphRefs.current[index] = el; }}
              data-index={index}
              className={`text-lg md:text-xl leading-relaxed tracking-wide transition-all duration-700 ${
                visibleParagraphs.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {paragraph}
            </p>
          ))}
          
          {/* Signature */}
          <div 
            className={`pt-12 border-t border-wine/30 transition-all duration-700 ${
              visibleParagraphs.includes(letterParagraphs.length - 1)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <p className="font-display text-2xl md:text-3xl text-wine italic">
              {signature}
            </p>
          </div>
        </section>

        {/* Gallery Section - Placeholder for photos */}
        <section className="py-20 overflow-hidden">
          <div className="px-6 mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-center text-bone/80">
              Nossos momentos
            </h2>
          </div>
          
          <div className="flex gap-6 px-6 overflow-x-auto pb-6 scrollbar-hide">
            {/* Photo placeholders - will be replaced with actual images */}
            {[
              "O início de tudo",
              "Nosso primeiro abraço",
              "Aquele dia especial",
              "Só nós duas",
              "Pra sempre"
            ].map((caption, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-72 md:w-96 group"
              >
                <div className="aspect-[4/5] bg-gradient-to-br from-wine/20 to-burnt/10 rounded-sm overflow-hidden border border-bone/5 flex items-center justify-center">
                  <span className="text-bone/20 text-sm">Foto {index + 1}</span>
                </div>
                <p className="mt-4 text-bone/50 text-sm italic text-center">
                  {caption}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Section */}
        <section className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-32">
          <div className="text-center space-y-8 max-w-lg">
            <p className="font-display text-4xl md:text-5xl lg:text-6xl text-wine leading-tight">
              Este amor é pra sempre.
            </p>
            <div className="w-12 h-px bg-bone/20 mx-auto" />
            <p className="text-bone/40 text-sm tracking-wider">
              ∞
            </p>
          </div>
        </section>
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Crimson+Text:ital@0;1&display=swap');

        :root {
          --coal: #0a0a0a;
          --wine: #722F37;
          --burnt: #8B2500;
          --bone: #F5F0EB;
        }

        .bg-coal { background-color: var(--coal); }
        .bg-wine { background-color: var(--wine); }
        .bg-burnt { background-color: var(--burnt); }
        .text-coal { color: var(--coal); }
        .text-wine { color: var(--wine); }
        .text-burnt { color: var(--burnt); }
        .text-bone { color: var(--bone); }
        .border-wine { border-color: var(--wine); }
        .from-wine { --tw-gradient-from: var(--wine); }
        .to-burnt { --tw-gradient-to: var(--burnt); }

        .font-display {
          font-family: 'Playfair Display', Georgia, serif;
        }

        .font-body {
          font-family: 'Crimson Text', Georgia, serif;
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animation-delay-300 {
          animation-delay: 300ms;
          opacity: 0;
        }

        .animation-delay-600 {
          animation-delay: 600ms;
          opacity: 0;
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(8px);
          }
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        @keyframes equalizer {
          0%, 100% {
            height: 4px;
          }
          50% {
            height: 14px;
          }
        }

        .animate-equalizer {
          animation: equalizer 0.8s ease-in-out infinite;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        /* Selection color */
        ::selection {
          background-color: var(--wine);
          color: var(--bone);
        }
      `}</style>
    </div>
  );
}

export default Index;
