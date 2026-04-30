import { motion } from "motion/react";
import { 
  Heart, 
  Smartphone, 
  XCircle, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare,
  Smile,
  ShieldCheck,
  Zap,
  RotateCcw
} from "lucide-react";
import { useState, useEffect, MouseEvent } from "react";

// --- Components ---

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-art-cream text-art-ink p-6 font-display">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center"
      >
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.5 }}
          className="text-[10px] uppercase tracking-[0.6em] mb-6 block font-sans font-bold"
        >
          Project: Tactical Peace
        </motion.span>
        <h1 className="text-[100px] md:text-[180px] font-black mb-8 tracking-tighter uppercase italic leading-[0.8] overflow-hidden text-art-maroon">
          <motion.span
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 40, damping: 25 }}
            className="block"
          >
            I Was
          </motion.span>
          <motion.span
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 40, damping: 25 }}
            className="block text-art-red not-italic"
          >
            WRONG.
          </motion.span>
        </h1>
        <p className="text-lg md:text-xl font-medium text-art-ink/60 max-w-xl mx-auto leading-relaxed mt-12 font-sans italic">
          To HemaNova, my friend with the Airtel SIM. For the Xstream Incident and the "Insane" comment. Clearly, I'm the one whose hardware is malfunctioning.
        </p>
      </motion.div>

      {/* Floating Background Icons */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 120 + "%",
              rotate: Math.random() * 360
            }}
            animate={{ 
              y: ["0%", "100%", "0%"],
              rotate: 360
            }}
            transition={{ 
              duration: Math.random() * 40 + 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute text-art-maroon"
          >
            {i % 3 === 0 ? <Smartphone size={24 + Math.random() * 60} /> : i % 3 === 1 ? <MessageSquare size={24 + Math.random() * 60} /> : <AlertCircle size={24 + Math.random() * 60} />}
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-art-red flex flex-col items-center gap-2"
      >
        <p className="text-[10px] uppercase tracking-[0.5em] font-sans font-bold">Scroll to Forgive</p>
        <div className="w-px h-16 bg-gradient-to-b from-art-red to-transparent" />
      </motion.div>
    </section>
  );
};

const TrustCertificate = () => {
  return (
    <section className="py-32 bg-art-cream px-6 relative overflow-hidden">
      <div className="max-w-3xl mx-auto border-t-8 border-art-red p-12 md:p-20 bg-white relative shadow-[40px_40px_0px_0px_rgba(45,45,45,0.05)] transform hover:-translate-y-2 transition-transform duration-500">
        <div className="absolute -top-6 -right-6 bg-art-maroon text-white p-6 rounded-full rotate-12 shadow-2xl">
          <ShieldCheck size={40} />
        </div>
        
        <h2 className="text-xs font-black mb-8 uppercase tracking-[0.3em] text-art-red">Exhibit A: Official Retraction</h2>
        <h3 className="text-5xl font-serif font-black mb-10 italic tracking-tighter text-art-maroon">The Certificate of Absolute Genius & Trust</h3>
        
        <div className="space-y-8 font-sans text-art-ink/70 text-lg leading-relaxed">
          <p>I hereby testify that <span className="font-bold text-art-ink text-xl">HemaNova</span> is 100% trustworthy, especially regarding OTPs, sims, and playful banter.</p>
          <p>My "Exit" from the app was a lapse in judgment, a hardware error, a spiritual failing. It was not you, Hema. It was me.</p>
          <p className="pt-10 border-t border-art-ink/10 italic font-serif text-2xl text-art-maroon">"Infinite faith. Zero suspicion. Endless patience."</p>
        </div>

        <div className="mt-16 flex justify-between items-end border-t-2 border-art-ink/5 pt-8">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-art-ink opacity-40 mb-2">Authored with regret by</p>
            <p className="font-serif font-black text-2xl text-art-ink italic leading-none">Karthik (The Guy Who Exited)</p>
          </div>
          <div className="w-16 h-16 bg-art-red/10 rounded-full flex items-center justify-center">
             <Heart className="text-art-red fill-art-red" size={24} />
          </div>
        </div>
      </div>
    </section>
  );
};

const Timeline = () => {
  const steps = [
    {
      label: "EXHIBIT 01",
      title: "The Xstream Ambition",
      desc: "I just wanted to log in... but my hubris triggered a war.",
      rotation: "rotate-1",
      accent: "bg-art-red"
    },
    {
      label: "EXHIBIT 02",
      title: "The OTP Standoff",
      desc: "You were playfully holding numbers hostage. I was impatient. Mistake #1.",
      rotation: "-rotate-1",
      accent: "bg-art-maroon"
    },
    {
      label: "EXHIBIT 03",
      title: "The Great Exit",
      desc: "Closing the page as you told me the numbers... the ultimate facepalm.",
      rotation: "rotate-2",
      accent: "bg-art-red"
    },
    {
      label: "EXHIBIT 04",
      title: "The 'Insane' Blunder",
      desc: "I used the word 'insane'. I deserve a life sentence in the 'Ok-only' zone.",
      rotation: "-rotate-2",
      accent: "bg-zinc-800"
    }
  ];

  return (
    <section className="py-32 bg-art-cream px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-xs font-black mb-20 text-art-ink uppercase tracking-[0.5em] text-center opacity-40">Mishap Chronology</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 bg-white border-t-8 ${step.rotation} shadow-2xl relative overflow-hidden`}
              style={{ borderTopColor: step.accent === 'bg-art-red' ? '#FF4B4B' : step.accent === 'bg-art-maroon' ? '#800000' : '#2D2D2D' }}
            >
              <span className="text-[10px] font-black uppercase tracking-widest opacity-30 block mb-6">{step.label}</span>
              <h3 className="text-3xl font-serif font-black mb-4 text-art-ink italic leading-none">{step.title}</h3>
              <p className="text-art-ink/60 leading-relaxed font-sans font-medium">{step.desc}</p>
              <div className="mt-8 h-1 w-full bg-art-pink-bg overflow-hidden rounded-full">
                <motion.div 
                   initial={{ x: "-100%" }}
                   whileInView={{ x: 0 }}
                   transition={{ duration: 1, delay: 0.5 }}
                   className="h-full w-full bg-current opacity-20"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TheOkSection = () => {
  return (
    <section className="py-32 bg-art-cream px-6 overflow-hidden relative">
      <div className="max-w-4xl mx-auto text-center p-16 bg-art-ink text-white shadow-2xl relative z-10 transform -rotate-1">
        <div className="inline-flex items-center gap-3 px-4 py-1 bg-art-red text-white text-[10px] uppercase font-black tracking-widest mb-10">
          <MessageSquare size={12} /> Communication Protocol Update
        </div>
        <h2 className="text-5xl md:text-6xl font-serif font-black mb-8 italic tracking-tighter uppercase leading-[0.9]">The "OK" Ban <br /><span className="text-art-red not-italic">Is Official.</span></h2>
        <p className="text-lg text-white/70 mb-12 max-w-xl mx-auto font-sans font-medium">
          I know it feels dismissive. It's my default "safe mode," but from now on, expect real sentences. 
          Expect effort. Expect more than 2 letters of acknowledgment.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6 opacity-20 select-none grayscale underline decoration-art-red decoration-2 underline-offset-4">
          {["Ok", "Okay", "👍", "k", "okii", "cool"].map((text) => (
            <span key={text} className="text-3xl font-mono italic">{text}</span>
          ))}
        </div>
      </div>
      
      {/* Decorative Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 text-art-pink-bg/50 font-black text-[30vw] leading-none -z-0 select-none pointer-events-none uppercase">
        WORDS
      </div>
    </section>
  );
};

const ForgivenessQuest = () => {
  const [stage, setStage] = useState(0);
  const [forgiven, setForgiven] = useState(false);
  const [moves, setMoves] = useState(0);

  const stages = [
    { label: "Forgive me?", button: "Maybe..." },
    { label: "Are you sure?", button: "Yes, I guess" },
    { label: "Really really?", button: "Fine, stop it" },
    { label: "One last promise?", button: "What is it?" },
    { label: "Promise to smile?", button: "Okay! ❤️" }
  ];

  const handleNext = () => {
    if (stage < stages.length - 1) {
      setStage(stage + 1);
    } else {
      setForgiven(true);
    }
  };

  const [buttonPos, setButtonPos] = useState({ x: 0, y: 0 });

  const moveButton = (e: MouseEvent) => {
    if (stage === 0 && moves < 3) {
      const container = e.currentTarget.getBoundingClientRect();
      setButtonPos({
        x: Math.random() * (container.width - 150),
        y: Math.random() * (container.height - 50),
      });
      setMoves(moves + 1);
    }
  };

  return (
    <section className="py-32 bg-art-cream text-art-ink px-6">
      <div className="max-w-xl mx-auto text-center min-h-[450px] flex flex-col items-center justify-center border-4 border-art-ink p-12 bg-white shadow-[20px_20px_0px_0px_#FF4B4B] relative overflow-hidden" onMouseMove={stage === 0 ? moveButton : undefined}>
        {!forgiven ? (
          <>
            <motion.div
              key={stage}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-black mb-4 uppercase italic tracking-tighter text-art-maroon leading-none">{stages[stage].label}</h2>
              <p className="text-art-ink/50 text-xs font-black uppercase tracking-widest">Manual override required</p>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="bg-art-maroon text-white px-10 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-art-red transition-colors shadow-xl"
            >
              {stages[stage].button}
            </motion.button>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center"
          >
            <Smile size={80} className="text-art-red mb-8" />
            <h2 className="text-5xl font-black mb-6 italic uppercase tracking-tighter text-art-maroon leading-none">Treaty Signed!</h2>
            <p className="text-art-ink font-medium">Forgiveness levels: 100%. <br />Initial smiles detected.</p>
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="mt-12"
            >
              <Heart fill="currentColor" className="text-art-red" size={40} />
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

const ListeningGuarantee = () => {
  return (
    <section className="py-32 bg-art-ink px-6 border-b border-art-red/20 shadow-inner">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <div className="flex gap-2 mb-8">
            {[...Array(8)].map((_, i) => (
              <motion.div 
                key={i}
                animate={{ height: [15, 45, 15] }}
                transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.1 }}
                className="w-1.5 bg-art-red rounded-full shadow-[0_0_15px_rgba(255,75,75,0.5)]"
              />
            ))}
          </div>
          <h2 className="text-5xl font-serif font-black text-white italic uppercase tracking-tighter mb-6 leading-none">The Active <br />Listening Oath</h2>
          <p className="text-white/60 text-xl leading-relaxed font-sans">
            I admit to sometimes going into "autopilot" mode. I promise to actually hear every note of the conversation. 
            No more background noise. Full bandwidth engagement.
          </p>
        </div>
        <div className="bg-art-maroon p-10 rounded-sm border-r-8 border-b-8 border-art-red w-full md:w-96 shadow-2xl transform rotate-1">
          <ul className="space-y-6">
            {[
              "Genuine Emotional Resonance",
              "Recalling random facts from 2024",
              "100% Retraction of boring 'Ok's",
              "Active Querying & Curiosity"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-white font-bold uppercase text-xs tracking-widest">
                <CheckCircle2 size={18} className="text-art-red" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <main className="selection:bg-art-red selection:text-white bg-art-cream min-h-screen relative overflow-hidden font-sans text-art-ink">
      
      {/* Background Decorative Text */}
      <div className="absolute -top-16 -left-20 text-[240px] font-black text-art-pink-bg select-none pointer-events-none leading-none tracking-tighter z-0 hidden lg:block">
        SORRY
      </div>

      <div className="relative z-10">
        <Hero />
        
        {/* Top Metadata Style Divider */}
        <div className="max-w-7xl mx-auto px-6 py-12 flex justify-between items-start border-b border-art-ink/10">
          <div className="border-l-4 border-art-red pl-4">
            <p className="text-[10px] uppercase tracking-widest font-black opacity-60">Project: Peace Treaty</p>
            <p className="text-[10px] uppercase tracking-widest font-black opacity-60 italic">Subject: The OTP Incident</p>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-[10px] uppercase tracking-widest font-black opacity-60">Ref: Xstream_Mishap_v2.0</p>
            <p className="text-[10px] uppercase tracking-widest font-black opacity-60">Priority: Critical / Urgent</p>
          </div>
        </div>

        <Timeline />
        <TrustCertificate />
        <ListeningGuarantee />
        <TheOkSection />
        
        {/* The Verdict Section */}
        <section className="py-32 px-6 bg-art-cream">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-7xl md:text-8xl font-serif italic text-art-maroon leading-[0.85] mb-8">
                I Was <br /> <span className="not-italic font-sans font-black text-art-red uppercase tracking-tight">KIND OF AN IDIOT.</span>
              </h2>
              <p className="text-xl leading-relaxed text-art-ink/80 max-w-lg mb-8">
                HemaNova, mistakes were made. Pages were closed too early. OTPs were spoken into the void. And most importantly, words were used that do not reflect your <span className="font-bold italic">actual</span> genius.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-art-maroon text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest">
                  Karthik Retracts "Insane"
                </div>
                <div className="border-2 border-art-maroon text-art-maroon px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest">
                  Acknowledge Hema's Genius
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-5">
               <div className="bg-art-verdict p-10 shadow-2xl rounded-sm border-l-8 border-art-maroon transform rotate-1">
                <h3 className="text-xs font-black uppercase tracking-tighter mb-4 opacity-60">FINAL VERDICT</h3>
                <p className="text-3xl md:text-4xl font-black text-art-maroon leading-[1.1] tracking-tight uppercase italic">
                  HEMA'S NOT INSANE, <br />KARTHIK'S JUST AN IDIOT.
                </p>
              </div>
            </div>
          </div>
        </section>

        <ForgivenessQuest />

        <footer className="py-24 bg-art-cream border-t border-art-ink/10 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-[120px] font-black text-art-red leading-none font-display">
              :)
            </div>
            <div className="max-w-xs text-center md:text-right">
              <p className="text-lg font-serif italic text-art-maroon mb-2">Hema, you're the best. Sorry, Karthik.</p>
              <p className="text-[10px] uppercase font-bold tracking-widest opacity-40 mb-4 leading-relaxed">
                By clicking your eyes on this screen, you agree to accept this apology and smile at least 15% more than you were 3 minutes ago.
              </p>
              <div className="h-0.5 w-32 bg-art-maroon ml-auto"></div>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Shapes */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-art-red rounded-full blur-[180px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 border-2 border-art-red rounded-full opacity-10 pointer-events-none" />
    </main>
  );
}
