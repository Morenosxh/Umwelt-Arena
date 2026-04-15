/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplets, 
  Wind, 
  Leaf, 
  Zap, 
  Map as MapIcon, 
  QrCode, 
  Trophy, 
  Home, 
  ChevronRight,
  Info,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  User as UserIcon,
  Mail,
  MessageSquare,
  Bell,
  Coffee,
  Star,
  Send,
  Languages
} from 'lucide-react';
import { HeroType, UserState, Hero, Exhibit, SustainabilityMessage } from './types';
import { HEROES, EXHIBITS, SUSTAINABILITY_MESSAGES } from './constants';

// --- Translations ---

const TRANSLATIONS = {
  de: {
    welcome: "Willkommen",
    chooseHero: "WÄHLE DEINEN HELDEN",
    heroSubtitle: "Deine Wahl bestimmt, wie du die Arena erlebst. Welcher Typ bist du?",
    startHeldentat: "Heldentat starten",
    nextStop: "Nächster Halt",
    allHeldentaten: "Deine Heldentaten",
    news: "News",
    map: "Karte",
    scan: "Scan",
    progress: "Erfolg",
    feedback: "Feedback-Belohnung",
    reward: "Gratis Getränk sichern!",
    home: "Home",
    profileName: "Dein Name",
    profileEmail: "Deine E-Mail (optional)",
    profileStart: "Heldentat starten",
    scanTitle: "Exponat scannen",
    scanDesc: "Richte deine Kamera auf den QR-Code neben einem Exponat, um deine Helden-Inhalte freizuschalten.",
    scanButton: "Kamera öffnen",
  },
  fr: {
    welcome: "Bienvenue",
    chooseHero: "CHOISISSEZ VOTRE HÉROS",
    heroSubtitle: "Votre choix détermine la façon dont vous vivez l'arène. Quel type êtes-vous ?",
    startHeldentat: "Démarrer l'acte héroïque",
    nextStop: "Prochain arrêt",
    allHeldentaten: "Vos actes héroïques",
    news: "Infos",
    map: "Carte",
    scan: "Scan",
    progress: "Succès",
    feedback: "Récompense de feedback",
    reward: "Obtenez une boisson gratuite !",
    home: "Accueil",
    profileName: "Votre nom",
    profileEmail: "Votre e-mail (optionnel)",
    profileStart: "Démarrer l'aventure",
    scanTitle: "Scanner l'exposition",
    scanDesc: "Pointez votre caméra vers le code QR à côté d'une exposition pour débloquer votre contenu de héros.",
    scanButton: "Ouvrir la caméra",
  },
  it: {
    welcome: "Benvenuto",
    chooseHero: "SCEGLI IL TUO EROE",
    heroSubtitle: "La tua scelta determina come vivi l'arena. Che tipo sei?",
    startHeldentat: "Inizia l'atto eroico",
    nextStop: "Prossima fermata",
    allHeldentaten: "I tuoi atti eroici",
    news: "News",
    map: "Mappa",
    scan: "Scan",
    progress: "Successi",
    feedback: "Premio per il feedback",
    reward: "Ricevi una bevanda gratis!",
    home: "Home",
    profileName: "Il tuo nome",
    profileEmail: "La tua email (opzionale)",
    profileStart: "Inizia l'avventura",
    scanTitle: "Scansiona l'esposizione",
    scanDesc: "Punta la tua fotocamera verso il codice QR accanto a un'esposizione per sbloccare i tuoi contenuti eroici.",
    scanButton: "Apri fotocamera",
  },
  en: {
    welcome: "Welcome",
    chooseHero: "CHOOSE YOUR HERO",
    heroSubtitle: "Your choice determines how you experience the arena. What type are you?",
    startHeldentat: "Start Heroic Deed",
    nextStop: "Next Stop",
    allHeldentaten: "Your Heroic Deeds",
    news: "News",
    map: "Map",
    scan: "Scan",
    progress: "Success",
    feedback: "Feedback Reward",
    reward: "Get a free drink!",
    home: "Home",
    profileName: "Your Name",
    profileEmail: "Your Email (optional)",
    profileStart: "Start Adventure",
    scanTitle: "Scan Exhibit",
    scanDesc: "Point your camera at the QR code next to an exhibit to unlock your hero content.",
    scanButton: "Open Camera",
  }
};

// --- Components ---

interface HeroCardProps {
  hero: Hero;
  onSelect: (id: HeroType) => void;
  key?: React.Key;
}

const HeroBackground = ({ heroId }: { heroId: HeroType | null }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence mode="wait">
        {!heroId && (
          <motion.div
            key="neutral-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -100, 0],
                  opacity: [0, 0.3, 0],
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
                  repeat: Infinity,
                  delay: Math.random() * 5,
                }}
                className="absolute w-1 h-1 bg-brand-primary rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </motion.div>
        )}
        {heroId === 'water' && (
          <motion.div
            key="water-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  x: [0, 30, 0],
                  y: [0, 50, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 8 + i * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute rounded-full bg-water-primary/5 blur-3xl"
                style={{
                  width: `${200 + i * 100}px`,
                  height: `${200 + i * 100}px`,
                  left: `${i * 20}%`,
                  top: `${i * 15}%`,
                }}
              />
            ))}
          </motion.div>
        )}
        {heroId === 'air' && (
          <motion.div
            key="air-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  x: [-100, 500],
                  opacity: [0, 0.2, 0],
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.5,
                }}
                className="absolute h-px bg-gradient-to-r from-transparent via-air-primary to-transparent"
                style={{
                  width: '200px',
                  top: `${i * 10}%`,
                  left: '-200px',
                  transform: 'rotate(-15deg)',
                }}
              />
            ))}
          </motion.div>
        )}
        {heroId === 'earth' && (
          <motion.div
            key="earth-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 10 + i * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute border border-brand-primary/10 rounded-full"
                style={{
                  width: `${400 + i * 200}px`,
                  height: `${400 + i * 200}px`,
                  left: '-10%',
                  bottom: '-10%',
                }}
              />
            ))}
          </motion.div>
        )}
        {heroId === 'light' && (
          <motion.div
            key="light-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-light-bg-dark"
          >
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0 swiss-grid opacity-10" />
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: Math.random() * 5,
                  }}
                  className="absolute w-1 h-1 bg-light-primary rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LanguageSelector = ({ currentLang, onLangChange, heroId }: { currentLang: string; onLangChange: (lang: any) => void; heroId: HeroType | null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const languages = [
    { id: 'de', label: 'DE' },
    { id: 'fr', label: 'FR' },
    { id: 'it', label: 'IT' },
    { id: 'en', label: 'EN' },
  ];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black transition-colors ${
          heroId === 'light' ? 'bg-white/10 text-white' : 'bg-white/50 text-brand-text-dark'
        }`}
      >
        <Languages size={14} />
        {currentLang.toUpperCase()}
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className={`absolute right-0 mt-2 py-2 shadow-xl border z-50 min-w-[60px] ${
              heroId === 'light' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-100'
            } rounded-xl`}
          >
            {languages.map((lang) => (
              <button
                key={lang.id}
                onClick={() => {
                  onLangChange(lang.id);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-2 text-left text-[10px] font-bold hover:bg-slate-50 transition-colors ${
                  currentLang === lang.id ? (heroId === 'light' ? 'text-light-primary' : 'text-brand-primary') : (heroId === 'light' ? 'text-white/60' : 'text-slate-400')
                }`}
              >
                {lang.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const HeroCard = ({ hero, onSelect }: HeroCardProps) => {
  const Icon = {
    water: Droplets,
    air: Wind,
    earth: Leaf,
    light: Zap,
  }[hero.id];

  const styles = {
    water: 'bg-water-accent text-water-highlight rounded-[40px] border-2 border-water-primary/20',
    air: 'bg-gradient-to-br from-air-primary to-air-secondary text-white rounded-2xl shadow-air glow-air',
    earth: 'bg-white text-brand-text-dark rounded-xl border border-brand-bg shadow-sm',
    light: 'bg-light-bg-dark text-light-primary rounded-none border-l-4 border-light-primary glow-light',
  }[hero.id];

  // Personality-driven animations
  const iconAnimation = {
    water: { y: [0, -5, 0], rotate: [0, 5, -5, 0] },
    air: { x: [0, 10, 0], y: [0, -10, 0] },
    earth: { scale: [1, 1.05, 1] },
    light: { opacity: [0.5, 1, 0.5], scale: [0.9, 1.1, 0.9] },
  }[hero.id];

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -5 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(hero.id)}
      className={`relative w-full overflow-hidden p-6 text-left shadow-lg mb-4 transition-all duration-300 ${styles}`}
    >
      {/* Background Decorative Elements */}
      {hero.id === 'water' && (
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -right-10 -top-10 w-32 h-32 bg-water-primary/10 rounded-full blur-2xl"
        />
      )}
      {hero.id === 'air' && (
        <motion.div 
          animate={{ x: [-20, 20, -20] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 skew-x-12"
        />
      )}
      {hero.id === 'light' && (
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0, 0.3, 0], x: [0, 100, 200] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
              className="absolute top-0 bottom-0 w-px bg-light-primary/50"
              style={{ left: `${i * 30}%` }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[10px] font-black uppercase tracking-[0.2em] opacity-80 ${hero.id === 'earth' ? 'text-brand-primary' : ''}`}>{hero.audience}</span>
          <motion.div
            animate={iconAnimation}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon size={24} />
          </motion.div>
        </div>
        <h3 className={`text-2xl font-black font-display mb-1 ${hero.id === 'light' ? 'tracking-tighter' : ''}`}>{hero.name}</h3>
        <p className="text-sm opacity-90 leading-tight font-medium">{hero.concept}</p>
      </div>

      {hero.id !== 'light' && (
        <motion.div 
          className="absolute -right-4 -bottom-4 opacity-10"
          animate={hero.id === 'air' ? { x: [0, 10, 0], y: [0, -10, 0] } : {}}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Icon size={120} />
        </motion.div>
      )}
    </motion.button>
  );
};

const ProfileSetup = ({ hero, onComplete, t }: { hero: Hero; onComplete: (name: string, email?: string) => void; t: any }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const heroMessage = {
    water: {
      de: "Hallo! Ich bin Wasser. Wie heisst du? Wenn du magst, verrate mir auch deine Mail, dann schicke ich dir deine Heldentat-Fotos!",
      fr: "Salut ! Je suis l'Eau. Comment t'appelles-tu ? Si tu veux, donne-moi aussi ton mail, et je t'enverrai tes photos d'exploits !",
      it: "Ciao! Io sono l'Acqua. Come ti chiami? Se ti va, lasciami anche la tua mail, così ti manderò le foto delle tue imprese!",
      en: "Hi! I'm Water. What's your name? If you like, tell me your email too, and I'll send you your heroic deed photos!"
    },
    air: {
      de: "Hey! Ich bin Luft. Cool, dass du dabei bist! Verrate mir deinen Namen, damit wir loslegen können. Mail ist optional, aber nützlich für Updates.",
      fr: "Hé ! Je suis l'Air. Cool que tu sois là ! Dis-moi ton nom pour qu'on puisse commencer. Le mail est facultatif, mais utile pour les mises à jour.",
      it: "Ehi! Io sono l'Aria. Bello averti qui! Dimmi il tuo nome così possiamo iniziare. La mail è facoltativa, ma utile per gli aggiornamenti.",
      en: "Hey! I'm Air. Cool to have you with us! Tell me your name so we can get started. Email is optional, but useful for updates."
    },
    earth: {
      de: "Guten Tag. Ich bin Boden. Um deine Fortschritte korrekt zu erfassen, benötige ich deinen Namen. Deine E-Mail-Adresse ist für weiterführende Informationen hilfreich.",
      fr: "Bonjour. Je suis le Sol. Pour enregistrer correctement tes progrès, j'ai besoin de ton nom. Ton adresse e-mail est utile pour des informations complémentaires.",
      it: "Buongiorno. Io sono il Suolo. Per registrare correttamente i tuoi progressi, ho bisogno del tuo nome. Il tuo indirizzo e-mail è utile per ulteriori informazioni.",
      en: "Good day. I'm Earth. To correctly record your progress, I need your name. Your email address is helpful for further information."
    },
    light: {
      de: "System bereit. Ich bin Licht. Identifikation erforderlich. Bitte geben Sie Ihren Namen an. E-Mail-Eingabe optional für Datenexporte.",
      fr: "Système prêt. Je suis la Lumière. Identification requise. Veuillez indiquer votre nom. Saisie de l'e-mail facultative pour l'exportation de données.",
      it: "Sistema pronto. Io sono la Luce. Identificazione richiesta. Si prega di indicare il proprio nome. Inserimento e-mail facoltativo per l'esportazione dei dati.",
      en: "System ready. I'm Light. Identification required. Please provide your name. Email entry optional for data exports."
    }
  }[hero.id][t.language || 'de'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] bg-brand-bg flex flex-col p-6 overflow-y-auto"
    >
      <HeroBackground heroId={hero.id} />
      
      <div className="relative z-10 max-w-sm mx-auto w-full pt-12">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`p-8 mb-8 shadow-xl ${
            hero.id === 'water' ? 'bg-white rounded-[40px] border-2 border-water-primary/10' :
            hero.id === 'air' ? 'bg-white rounded-3xl border-air-primary/10' :
            hero.id === 'earth' ? 'bg-white rounded-xl border-slate-100' : 'bg-white/5 rounded-none border-white/10 text-white'
          }`}
        >
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto ${
            hero.id === 'water' ? 'bg-water-accent text-water-primary' :
            hero.id === 'air' ? 'bg-air-accent text-air-primary' :
            hero.id === 'earth' ? 'bg-brand-bg text-brand-primary' : 'bg-light-primary text-light-bg-dark'
          }`}>
            {hero.id === 'water' && <Droplets size={32} />}
            {hero.id === 'air' && <Wind size={32} />}
            {hero.id === 'earth' && <Leaf size={32} />}
            {hero.id === 'light' && <Zap size={32} />}
          </div>
          <p className={`text-center leading-relaxed font-medium ${hero.id === 'light' ? 'text-white' : 'text-brand-text-dark'}`}>
            "{heroMessage}"
          </p>
        </motion.div>

        <div className="space-y-4">
          <div className="relative">
            <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-light" size={20} />
            <input 
              type="text"
              placeholder={t.profileName}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all ${
                hero.id === 'light' ? 'bg-white/10 border-white/20 text-white placeholder:text-white/40' : ''
              }`}
            />
          </div>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-light" size={20} />
            <input 
              type="email"
              placeholder={t.profileEmail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all ${
                hero.id === 'light' ? 'bg-white/10 border-white/20 text-white placeholder:text-white/40' : ''
              }`}
            />
          </div>
          <button 
            disabled={!name.trim()}
            onClick={() => onComplete(name, email)}
            className={`w-full py-4 font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:grayscale ${
              hero.id === 'water' ? 'bg-water-primary text-white rounded-full' :
              hero.id === 'air' ? 'bg-air-primary text-white rounded-2xl' :
              hero.id === 'earth' ? 'bg-brand-primary text-white rounded-xl' : 'bg-light-primary text-light-bg-dark rounded-none'
            }`}
          >
            {t.profileStart}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Navigation = ({ activeTab, onTabChange, selectedHero, hasNewMessages, t }: { activeTab: string; onTabChange: (tab: string) => void; selectedHero: HeroType | null; hasNewMessages?: boolean; t: any }) => {
  const tabs = [
    { id: 'home', icon: Home, label: t.home },
    { id: 'map', icon: MapIcon, label: t.map },
    { id: 'scan', icon: QrCode, label: t.scan },
    { id: 'messages', icon: MessageSquare, label: t.news },
    { id: 'progress', icon: Trophy, label: t.progress },
  ];

  const activeColor = {
    water: 'text-water-primary',
    air: 'text-air-primary',
    earth: 'text-brand-primary',
    light: 'text-light-primary',
  }[selectedHero || 'earth'];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 backdrop-blur-lg border-t px-6 py-3 flex justify-between items-center z-50 ${
      selectedHero === 'light' ? 'bg-light-bg-dark/90 border-white/10' : 'bg-white/80 border-slate-200'
    }`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex flex-col items-center gap-1 transition-colors relative ${
            activeTab === tab.id ? activeColor : (selectedHero === 'light' ? 'text-white/40' : 'text-slate-400')
          }`}
        >
          <tab.icon size={24} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
          {tab.id === 'messages' && hasNewMessages && (
            <span className="absolute -top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
          )}
          <span className="text-[10px] font-bold uppercase tracking-tighter">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

const SustainabilityMessages = ({ messages, heroId }: { messages: SustainabilityMessage[]; heroId: HeroType | null }) => {
  return (
    <div className="space-y-4">
      <header className="mb-6">
        <h3 className={`text-2xl font-black font-display ${heroId === 'light' ? 'text-white' : 'text-brand-text-dark'}`}>Nachhaltigkeits-News</h3>
        <p className={`text-sm ${heroId === 'light' ? 'text-white/60' : 'text-brand-text-light'}`}>Deine tägliche Dosis Inspiration für eine bessere Zukunft.</p>
      </header>
      {messages.map((msg) => (
        <motion.div
          key={msg.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`p-5 shadow-sm border ${
            heroId === 'water' ? 'bg-white rounded-[30px] border-water-primary/10' :
            heroId === 'air' ? 'bg-white rounded-2xl border-air-primary/10' :
            heroId === 'earth' ? 'bg-white rounded-xl border-slate-100' : 'bg-white/5 rounded-none border-white/10 text-white'
          }`}
        >
          <div className="flex justify-between items-start mb-2">
            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
              heroId === 'water' ? 'bg-water-accent text-water-primary' :
              heroId === 'air' ? 'bg-air-accent text-air-primary' :
              heroId === 'earth' ? 'bg-brand-bg text-brand-primary' : 'bg-light-primary/20 text-light-primary'
            }`}>
              {msg.category}
            </span>
            <span className="text-[10px] opacity-50 font-bold">{msg.date}</span>
          </div>
          <h4 className="font-bold text-lg mb-2">{msg.title}</h4>
          <p className={`text-sm leading-relaxed ${heroId === 'light' ? 'text-white/70' : 'text-slate-600'}`}>{msg.content}</p>
        </motion.div>
      ))}
    </div>
  );
};

const CourseFinished = ({ hero, onContinue }: { hero: Hero; onContinue: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] bg-brand-bg flex flex-col p-6 overflow-y-auto"
    >
      <HeroBackground heroId={hero.id} />
      <div className="relative z-10 max-w-sm mx-auto w-full pt-12 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 12 }}
          className={`w-24 h-24 rounded-3xl flex items-center justify-center mb-8 mx-auto ${
            hero.id === 'water' ? 'bg-water-primary text-white' :
            hero.id === 'air' ? 'bg-air-primary text-white' :
            hero.id === 'earth' ? 'bg-brand-primary text-white' : 'bg-light-primary text-light-bg-dark'
          }`}
        >
          <Trophy size={48} />
        </motion.div>
        
        <h2 className={`text-3xl font-black font-display mb-4 ${hero.id === 'light' ? 'text-white' : 'text-brand-text-dark'}`}>
          Gratulation, Held!
        </h2>
        
        <p className={`mb-8 leading-relaxed font-medium ${hero.id === 'light' ? 'text-white/80' : 'text-brand-text-light'}`}>
          Du hast alle Stationen der Umwelt Arena erfolgreich absolviert. Deine Reise endet hier aber nicht – bleib dran für weitere Heldentaten im Alltag!
        </p>

        <div className={`p-6 mb-8 ${
          hero.id === 'water' ? 'bg-white rounded-[40px] border-2 border-water-primary/10' :
          hero.id === 'air' ? 'bg-white rounded-3xl border-air-primary/10' :
          hero.id === 'earth' ? 'bg-white rounded-xl border-slate-100' : 'bg-white/5 rounded-none border-white/10 text-white'
        }`}>
          <div className="flex items-center gap-4 text-left">
            <div className={`p-3 rounded-xl ${
              hero.id === 'water' ? 'bg-water-accent text-water-primary' :
              hero.id === 'air' ? 'bg-air-accent text-air-primary' :
              hero.id === 'earth' ? 'bg-brand-bg text-brand-primary' : 'bg-light-primary/20 text-light-primary'
            }`}>
              <Bell size={24} />
            </div>
            <div>
              <h4 className="font-bold">Bleib informiert</h4>
              <p className="text-xs opacity-70">Wir senden dir ab jetzt regelmässig neue Heldentaten und News direkt in die App.</p>
            </div>
          </div>
        </div>

        <button
          onClick={onContinue}
          className={`w-full py-4 font-bold shadow-lg transition-all active:scale-95 ${
            hero.id === 'water' ? 'bg-water-primary text-white rounded-full' :
            hero.id === 'air' ? 'bg-air-primary text-white rounded-2xl' :
            hero.id === 'earth' ? 'bg-brand-primary text-white rounded-xl' : 'bg-light-primary text-light-bg-dark rounded-none'
          }`}
        >
          Zurück zur App
        </button>
      </div>
    </motion.div>
  );
};

const FeedbackModal = ({ hero, onSubmit, onClose }: { hero: Hero; onSubmit: (rating: number, comment: string) => void; onClose: () => void }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className={`w-full max-w-sm p-8 shadow-2xl relative ${
          hero.id === 'water' ? 'bg-white rounded-[40px]' :
          hero.id === 'air' ? 'bg-white rounded-3xl' :
          hero.id === 'earth' ? 'bg-white rounded-xl' : 'bg-slate-900 text-white border border-white/10'
        }`}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">×</button>
        
        <div className="text-center mb-6">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto ${
            hero.id === 'water' ? 'bg-water-accent text-water-primary' :
            hero.id === 'air' ? 'bg-air-accent text-air-primary' :
            hero.id === 'earth' ? 'bg-brand-bg text-brand-primary' : 'bg-light-primary/20 text-light-primary'
          }`}>
            <MessageSquare size={32} />
          </div>
          <h3 className="text-2xl font-black font-display mb-2">Dein Feedback</h3>
          <p className="text-sm opacity-70">Wie hat dir deine Heldentat heute gefallen? Gib uns Feedback und erhalte ein gratis Getränk!</p>
        </div>

        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className={`transition-transform active:scale-125 ${rating >= star ? 'text-yellow-400' : 'text-slate-200'}`}
            >
              <Star size={32} fill={rating >= star ? 'currentColor' : 'none'} />
            </button>
          ))}
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Was können wir verbessern?"
          className={`w-full p-4 border rounded-2xl mb-6 text-sm focus:ring-2 focus:outline-none transition-all ${
            hero.id === 'light' ? 'bg-white/5 border-white/10 text-white focus:ring-light-primary/50' : 'bg-slate-50 border-slate-100 focus:ring-brand-primary/20'
          }`}
          rows={3}
        />

        <button
          disabled={rating === 0}
          onClick={() => onSubmit(rating, comment)}
          className={`w-full py-4 font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 ${
            hero.id === 'water' ? 'bg-water-primary text-white rounded-full' :
            hero.id === 'air' ? 'bg-air-primary text-white rounded-2xl' :
            hero.id === 'earth' ? 'bg-brand-primary text-white rounded-xl' : 'bg-light-primary text-light-bg-dark rounded-none'
          }`}
        >
          <Send size={18} />
          Feedback senden
        </button>
      </motion.div>
    </motion.div>
  );
};

const DrinkReward = ({ hero, onClaim, onClose }: { hero: Hero; onClaim: () => void; onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className={`w-full max-w-sm p-8 shadow-2xl relative text-center overflow-hidden ${
          hero.id === 'water' ? 'bg-white rounded-[40px]' :
          hero.id === 'air' ? 'bg-white rounded-3xl' :
          hero.id === 'earth' ? 'bg-white rounded-xl' : 'bg-slate-900 text-white border border-white/10'
        }`}
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-primary via-yellow-400 to-brand-primary" />
        
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto ${
          hero.id === 'water' ? 'bg-water-accent text-water-primary' :
          hero.id === 'air' ? 'bg-air-accent text-air-primary' :
          hero.id === 'earth' ? 'bg-brand-bg text-brand-primary' : 'bg-light-primary/20 text-light-primary'
        }`}>
          <Coffee size={40} />
        </div>

        <h3 className="text-3xl font-black font-display mb-2">Danke!</h3>
        <p className="text-sm opacity-70 mb-6">Hier ist dein Gutschein für ein gratis Getränk im Arena-Bistro. Zeige diesen Screen an der Kasse vor.</p>

        <div className={`p-6 border-2 border-dashed mb-8 rounded-2xl ${
          hero.id === 'light' ? 'border-white/20 bg-white/5' : 'border-slate-200 bg-slate-50'
        }`}>
          <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-2">Gutschein-Code</div>
          <div className="text-3xl font-black font-mono tracking-tighter">HERO-DRINK-2026</div>
        </div>

        <button
          onClick={onClaim}
          className={`w-full py-4 font-bold shadow-lg transition-all active:scale-95 ${
            hero.id === 'water' ? 'bg-water-primary text-white rounded-full' :
            hero.id === 'air' ? 'bg-air-primary text-white rounded-2xl' :
            hero.id === 'earth' ? 'bg-brand-primary text-white rounded-xl' : 'bg-light-primary text-light-bg-dark rounded-none'
          }`}
        >
          Gutschein einlösen
        </button>
        
        <button onClick={onClose} className="mt-4 text-xs font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Später einlösen</button>
      </motion.div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<UserState>({
    selectedHero: null,
    progress: 0,
    visitedExhibits: [],
    completedChallenges: [],
    currentFloor: 0,
    isFinished: false,
    messages: SUSTAINABILITY_MESSAGES,
    hasGivenFeedback: false,
    rewardClaimed: false,
    language: 'de',
  });

  const t = TRANSLATIONS[user.language];

  const [activeTab, setActiveTab] = useState('home');
  const [currentExhibit, setCurrentExhibit] = useState<Exhibit | null>(null);
  const [showChallenge, setShowChallenge] = useState(false);
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const [showFinishedScreen, setShowFinishedScreen] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showRewardModal, setShowRewardModal] = useState(false);

  const handleHeroSelect = (id: HeroType) => {
    setUser(prev => ({ ...prev, selectedHero: id }));
    setShowProfileSetup(true);
  };

  const handleProfileComplete = (name: string, email?: string) => {
    setUser(prev => ({ ...prev, name, email }));
    setShowProfileSetup(false);
  };

  const handleFeedbackSubmit = (rating: number, comment: string) => {
    console.log('Feedback submitted:', { rating, comment });
    setUser(prev => ({ ...prev, hasGivenFeedback: true }));
    setShowFeedbackModal(false);
    setShowRewardModal(true);
  };

  const handleRewardClaim = () => {
    setUser(prev => ({ ...prev, rewardClaimed: true }));
    setShowRewardModal(false);
  };

  const handleScan = () => {
    // Simulate scanning the first exhibit
    setCurrentExhibit(EXHIBITS[0]);
    setActiveTab('exhibit');
  };

  const completeChallenge = (exhibitId: string, points: number) => {
    if (!user.completedChallenges.includes(exhibitId)) {
      const newCompleted = [...user.completedChallenges, exhibitId];
      const isNowFinished = newCompleted.length === EXHIBITS.length;
      
      setUser(prev => ({
        ...prev,
        progress: prev.progress + points,
        completedChallenges: newCompleted,
        isFinished: prev.isFinished || isNowFinished,
      }));

      if (isNowFinished && !user.isFinished) {
        setShowFinishedScreen(true);
      }
    }
    setShowChallenge(false);
  };

  const currentHero = HEROES.find(h => h.id === user.selectedHero);

  if (!user.selectedHero) {
    return (
      <div className="min-h-screen bg-brand-bg swiss-grid p-6 flex flex-col overflow-hidden relative">
        <HeroBackground heroId={null} />
        
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8 mt-4 relative z-10"
        >
          <div className="flex items-center gap-2 mb-2">
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold shadow-sm"
            >
              U
            </motion.div>
            <span className="font-bold tracking-tighter text-xl text-brand-text-dark">UMWELT ARENA</span>
            <div className="ml-auto">
              <LanguageSelector 
                currentLang={user.language} 
                onLangChange={(lang) => setUser(prev => ({ ...prev, language: lang }))} 
                heroId={null} 
              />
            </div>
          </div>
          <h1 className="text-4xl font-black font-display leading-none tracking-tight mb-2 text-brand-text-dark">
            {t.chooseHero}
          </h1>
          <p className="text-brand-text-light font-medium leading-tight">
            {t.heroSubtitle}
          </p>
        </motion.header>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="flex-1 overflow-y-auto pb-12 relative z-10"
        >
          {HEROES.map((hero) => (
            <motion.div
              key={hero.id}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 }
              }}
            >
              <HeroCard hero={hero} onSelect={handleHeroSelect} />
            </motion.div>
          ))}
        </motion.div>

        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-[10px] text-brand-text-light font-bold uppercase tracking-widest py-4"
        >
          Stiftung Umwelt Arena Schweiz
        </motion.footer>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 relative overflow-hidden ${
      user.selectedHero === 'water' ? 'bg-water-accent' :
      user.selectedHero === 'air' ? 'bg-air-accent' :
      user.selectedHero === 'earth' ? 'bg-brand-bg' : 'bg-light-bg-dark'
    }`}>
      <HeroBackground heroId={user.selectedHero} />
      
      {/* Header */}
      <header className={`p-6 flex justify-between items-center sticky top-0 z-40 backdrop-blur-sm relative ${
        user.selectedHero === 'light' ? 'bg-light-bg-dark/80 text-white' : 'bg-inherit/80 text-brand-text-dark'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 flex items-center justify-center shadow-lg transition-all duration-500 ${
            user.selectedHero === 'water' ? 'bg-water-primary rounded-full text-white' :
            user.selectedHero === 'air' ? 'bg-gradient-to-br from-air-primary to-air-secondary rounded-2xl text-white glow-air' :
            user.selectedHero === 'earth' ? 'bg-brand-primary rounded-xl text-white' : 'bg-light-primary rounded-none text-light-bg-dark glow-light'
          }`}>
            {user.selectedHero === 'water' && <Droplets size={20} />}
            {user.selectedHero === 'air' && <Wind size={20} />}
            {user.selectedHero === 'earth' && <Leaf size={20} />}
            {user.selectedHero === 'light' && <Zap size={20} />}
          </div>
          <div>
            <h2 className={`text-[10px] font-black uppercase tracking-widest opacity-50 ${user.selectedHero === 'light' ? 'text-light-primary' : 'text-brand-text-dark'}`}>
              {user.name ? `${user.name} • ` : ''}{currentHero?.name}-Guide
            </h2>
            <div className="flex items-center gap-2">
              <div className={`h-1.5 w-24 rounded-full overflow-hidden ${user.selectedHero === 'light' ? 'bg-white/10' : 'bg-slate-200'}`}>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(user.progress, 100)}%` }}
                  className={`h-full ${
                    user.selectedHero === 'water' ? 'bg-water-primary' :
                    user.selectedHero === 'air' ? 'bg-air-primary' :
                    user.selectedHero === 'earth' ? 'bg-brand-primary' : 'bg-light-primary'
                  }`}
                />
              </div>
              <span className="text-[10px] font-bold">{user.progress} XP</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector 
            currentLang={user.language} 
            onLangChange={(lang) => setUser(prev => ({ ...prev, language: lang }))} 
            heroId={user.selectedHero} 
          />
          <button 
            onClick={() => setUser(prev => ({ ...prev, selectedHero: null }))}
            className={`p-2 rounded-full transition-colors ${
              user.selectedHero === 'light' ? 'bg-white/10 text-white/60 hover:text-white' : 'bg-white/50 text-brand-text-light hover:text-brand-text-dark'
            }`}
          >
            <ArrowLeft size={20} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 pb-24 relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-2xl font-black font-display ${user.selectedHero === 'light' ? 'text-white' : ''}`}>
                    {t.welcome}, {user.name || 'Entdecker'}!
                  </h3>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    user.selectedHero === 'light' ? 'bg-light-primary text-light-bg-dark' : 'bg-brand-primary text-white'
                  }`}>
                    Level 1
                  </div>
                </div>
                <div className={`p-6 shadow-sm border ${
                  user.selectedHero === 'water' ? 'bg-white rounded-[40px] border-water-primary/10' :
                  user.selectedHero === 'air' ? 'bg-white rounded-3xl border-air-primary/10' :
                  user.selectedHero === 'earth' ? 'bg-white rounded-xl border-slate-100' : 'bg-white/5 rounded-none border-white/10'
                }`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className={`font-bold text-lg ${user.selectedHero === 'light' ? 'text-white' : 'text-brand-text-dark'}`}>{t.nextStop}</h4>
                      <p className={`text-sm ${user.selectedHero === 'light' ? 'text-white/60' : 'text-slate-500'}`}>Etage 3: Solar-Dach</p>
                    </div>
                    <div className={`p-2 rounded-xl ${
                      user.selectedHero === 'water' ? 'bg-water-accent text-water-primary' :
                      user.selectedHero === 'air' ? 'bg-air-accent text-air-primary' :
                      user.selectedHero === 'earth' ? 'bg-brand-bg text-brand-primary' : 'bg-light-primary/20 text-light-primary'
                    }`}>
                      <MapIcon size={24} />
                    </div>
                  </div>
                  <button 
                    onClick={() => { setCurrentExhibit(EXHIBITS[0]); setActiveTab('exhibit'); }}
                    className={`w-full py-4 font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 ${
                      user.selectedHero === 'water' ? 'bg-water-primary text-white rounded-full' :
                      user.selectedHero === 'air' ? 'bg-air-primary text-white rounded-2xl glow-air' :
                      user.selectedHero === 'earth' ? 'bg-slate-900 text-white rounded-xl' : 'bg-light-primary text-light-bg-dark rounded-none glow-light'
                    }`}
                  >
                    Route starten <ChevronRight size={18} />
                  </button>
                </div>
              </section>

              {!user.hasGivenFeedback && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={() => setShowFeedbackModal(true)}
                  className={`w-full p-4 flex items-center justify-between shadow-lg relative overflow-hidden group ${
                    user.selectedHero === 'water' ? 'bg-water-primary text-white rounded-[30px]' :
                    user.selectedHero === 'air' ? 'bg-air-primary text-white rounded-2xl' :
                    user.selectedHero === 'earth' ? 'bg-brand-primary text-white rounded-xl' : 'bg-light-primary text-light-bg-dark rounded-none'
                  }`}
                >
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="bg-white/20 p-2 rounded-lg">
                      <Star size={20} fill="white" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-black uppercase tracking-widest opacity-80">{t.feedback}</div>
                      <div className="font-bold">{t.reward}</div>
                    </div>
                  </div>
                  <ChevronRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                </motion.button>
              )}

              {user.hasGivenFeedback && !user.rewardClaimed && (
                <motion.button
                  onClick={() => setShowRewardModal(true)}
                  className={`w-full p-4 flex items-center justify-between shadow-lg border-2 border-dashed ${
                    user.selectedHero === 'water' ? 'bg-white text-water-primary border-water-primary/30 rounded-[30px]' :
                    user.selectedHero === 'air' ? 'bg-white text-air-primary border-air-primary/30 rounded-2xl' :
                    user.selectedHero === 'earth' ? 'bg-white text-brand-primary border-brand-primary/30 rounded-xl' : 'bg-white/5 text-light-primary border-light-primary/30 rounded-none'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Coffee size={24} />
                    <div className="text-left">
                      <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Dein Gutschein</div>
                      <div className="font-bold">Gratis Getränk einlösen</div>
                    </div>
                  </div>
                  <ChevronRight size={20} />
                </motion.button>
              )}

              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-xl font-black font-display ${user.selectedHero === 'light' ? 'text-white' : ''}`}>
                    {t.allHeldentaten}
                  </h3>
                  <span className={`text-xs font-bold ${user.selectedHero === 'light' ? 'text-light-primary' : 'text-brand-primary'}`}>Alle ansehen</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className={`p-4 shadow-sm border ${
                    user.selectedHero === 'water' ? 'bg-white rounded-[30px] border-water-primary/10' :
                    user.selectedHero === 'air' ? 'bg-white rounded-2xl border-air-primary/10' :
                    user.selectedHero === 'earth' ? 'bg-white rounded-lg border-slate-100' : 'bg-white/5 rounded-none border-white/10'
                  }`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${
                      user.selectedHero === 'water' ? 'bg-water-accent text-water-primary' :
                      user.selectedHero === 'air' ? 'bg-air-accent text-air-primary' :
                      user.selectedHero === 'earth' ? 'bg-brand-bg text-brand-primary' : 'bg-light-primary/20 text-light-primary'
                    }`}>
                      <Droplets size={16} />
                    </div>
                    <h5 className={`font-bold text-sm mb-1 ${user.selectedHero === 'light' ? 'text-white' : ''}`}>Wasser-Sparer</h5>
                    <p className={`text-[10px] leading-tight ${user.selectedHero === 'light' ? 'text-white/40' : 'text-slate-400'}`}>Finde 3 Wasser-Spartipps in der Arena.</p>
                  </div>
                  <div className={`p-4 shadow-sm border ${
                    user.selectedHero === 'water' ? 'bg-white rounded-[30px] border-water-primary/10' :
                    user.selectedHero === 'air' ? 'bg-white rounded-2xl border-air-primary/10' :
                    user.selectedHero === 'earth' ? 'bg-white rounded-lg border-slate-100' : 'bg-white/5 rounded-none border-white/10'
                  }`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${
                      user.selectedHero === 'water' ? 'bg-water-accent text-water-primary' :
                      user.selectedHero === 'air' ? 'bg-air-accent text-air-primary' :
                      user.selectedHero === 'earth' ? 'bg-brand-bg text-brand-primary' : 'bg-light-primary/20 text-light-primary'
                    }`}>
                      <Leaf size={16} />
                    </div>
                    <h5 className={`font-bold text-sm mb-1 ${user.selectedHero === 'light' ? 'text-white' : ''}`}>Grünes Pendeln</h5>
                    <p className={`text-[10px] leading-tight ${user.selectedHero === 'light' ? 'text-white/40' : 'text-slate-400'}`}>Teste den E-Bike Parcours.</p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-black font-display">Arena-Karte</h3>
                <div className="flex gap-2">
                  {[0, 1, 2, 3].map(f => (
                    <button 
                      key={f}
                      onClick={() => {
                        setUser(prev => ({ ...prev, currentFloor: f }));
                        setCurrentExhibit(null); // Clear pop-up when switching floors
                      }}
                      className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center transition-colors ${
                        user.currentFloor === f ? 'bg-slate-900 text-white' : 'bg-white text-slate-400'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1 bg-white rounded-3xl shadow-inner border border-slate-200 relative overflow-hidden min-h-[450px]">
                {/* Visual Floor Plan Background */}
                <div className="absolute inset-0 bg-slate-50/50">
                  <div className="absolute inset-0 swiss-grid opacity-20" />
                  
                  {/* Floor Plan Shapes (Simulated) */}
                  <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 600">
                    <rect x="20" y="20" width="360" height="560" rx="20" fill="none" stroke="currentColor" strokeWidth="2" />
                    <line x1="200" y1="20" x2="200" y2="580" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                    <rect x="40" y="40" width="140" height="120" rx="10" fill="currentColor" />
                    <rect x="220" y="180" width="140" height="150" rx="10" fill="currentColor" />
                    <rect x="40" y="350" width="140" height="210" rx="10" fill="currentColor" />
                    <circle cx="300" cy="80" r="40" fill="currentColor" />
                  </svg>

                  {/* Zone Labels */}
                  <div className="absolute top-12 left-10 text-[10px] font-black uppercase tracking-widest text-slate-300 rotate-90 origin-left">
                    {user.currentFloor === 0 ? 'Technik-Keller' : 
                     user.currentFloor === 1 ? 'Natur-Ebene' : 
                     user.currentFloor === 2 ? 'Wohn-Galerie' : 'Energie-Dach'}
                  </div>
                  <div className="absolute bottom-12 right-10 text-[10px] font-black uppercase tracking-widest text-slate-300 -rotate-90 origin-right">
                    Besucher-Zone
                  </div>
                </div>
                
                {/* Exhibit Markers */}
                <div className="absolute inset-0 p-8">
                  {EXHIBITS.filter(e => e.floor === user.currentFloor).map((e, index) => {
                    // Predefined positions for a more "mapped" feel
                    const positions = [
                      { left: '25%', top: '20%' },
                      { left: '70%', top: '15%' },
                      { left: '45%', top: '50%' },
                      { left: '20%', top: '75%' },
                      { left: '75%', top: '80%' },
                    ];
                    const pos = positions[index % positions.length];

                    return (
                      <motion.button
                        key={e.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ 
                          type: "spring",
                          stiffness: 260,
                          damping: 20,
                          delay: index * 0.1 
                        }}
                        onClick={() => setCurrentExhibit(e)}
                        className={`absolute w-12 h-12 shadow-xl flex flex-col items-center justify-center border-4 border-white transition-all active:scale-90 z-20 ${
                          user.selectedHero === 'water' ? 'bg-water-primary text-white rounded-full' :
                          user.selectedHero === 'air' ? 'bg-air-primary text-white rounded-2xl glow-air' :
                          user.selectedHero === 'earth' ? 'bg-brand-primary text-white rounded-xl' : 'bg-light-primary text-light-bg-dark rounded-none glow-light'
                        }`}
                        style={pos}
                      >
                        <MapIcon size={20} />
                        {user.completedChallenges.includes(e.id) && (
                          <div className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full p-0.5 border-2 border-white">
                            <CheckCircle2 size={10} />
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="absolute top-4 left-4 flex flex-col gap-1 pointer-events-none">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      user.selectedHero === 'water' ? 'bg-water-primary' :
                      user.selectedHero === 'air' ? 'bg-air-primary' :
                      user.selectedHero === 'earth' ? 'bg-brand-primary' : 'bg-light-primary'
                    }`} />
                    <span className="text-[8px] font-bold uppercase tracking-tighter text-slate-400">Heldentat verfügbar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-[8px] font-bold uppercase tracking-tighter text-slate-400">Abgeschlossen</span>
                  </div>
                </div>

                {/* Exhibit Pop-up */}
                <AnimatePresence>
                  {currentExhibit && currentExhibit.floor === user.currentFloor && (
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 20, scale: 0.95 }}
                      className={`absolute bottom-6 left-6 right-6 backdrop-blur-md rounded-2xl p-4 shadow-xl border z-30 ${
                        user.selectedHero === 'light' ? 'bg-light-bg-dark/90 border-white/10 text-white' : 'bg-white/90 border-white/50 text-brand-text-dark'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <span className={`text-[10px] font-black uppercase tracking-widest mb-1 block ${
                            user.selectedHero === 'light' ? 'text-light-primary' : 'text-brand-primary'
                          }`}>
                            {currentExhibit.category}
                          </span>
                          <h4 className="font-bold leading-tight mb-1">{currentExhibit.title}</h4>
                          <p className={`text-xs line-clamp-1 ${user.selectedHero === 'light' ? 'text-white/60' : 'text-slate-500'}`}>{currentExhibit.description}</p>
                        </div>
                        <button 
                          onClick={() => setActiveTab('exhibit')}
                          className={`p-3 shadow-md transition-transform active:scale-90 ${
                            user.selectedHero === 'water' ? 'bg-water-primary text-white rounded-full' :
                            user.selectedHero === 'air' ? 'bg-air-primary text-white rounded-2xl glow-air' :
                            user.selectedHero === 'earth' ? 'bg-brand-primary text-white rounded-xl' : 'bg-light-primary text-light-bg-dark rounded-none glow-light'
                          }`}
                        >
                          <ChevronRight size={20} />
                        </button>
                      </div>
                      
                      {user.completedChallenges.includes(currentExhibit.id) ? (
                        <div className="mt-3 flex items-center gap-2 text-green-500">
                          <CheckCircle2 size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Heldentat abgeschlossen</span>
                        </div>
                      ) : (
                        <div className={`mt-3 flex items-center gap-2 ${user.selectedHero === 'light' ? 'text-light-primary' : 'text-brand-primary'}`}>
                          <Sparkles size={14} className="animate-pulse" />
                          <span className="text-[10px] font-black uppercase tracking-widest">Heldentat verfügbar</span>
                        </div>
                      )}

                      <button 
                        onClick={() => setCurrentExhibit(null)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-slate-200 text-slate-500 rounded-full flex items-center justify-center text-xs font-bold shadow-sm"
                      >
                        ×
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {EXHIBITS.filter(e => e.floor === user.currentFloor).length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                    <div>
                      <MapIcon size={48} className="mx-auto mb-4 text-slate-200" />
                      <p className="text-slate-400 font-medium tracking-tight">Keine Exponate auf dieser Etage.</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'scan' && (
            <motion.div
              key="scan"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="h-full flex flex-col items-center justify-center text-center py-12"
            >
              <div className="w-64 h-64 border-2 border-dashed border-slate-300 rounded-3xl flex items-center justify-center mb-8 relative">
                <QrCode size={120} className="text-slate-200" />
                <motion.div 
                  animate={{ y: [0, 200, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute top-0 left-0 right-0 h-0.5 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                />
              </div>
              <h3 className={`text-2xl font-black font-display mb-2 ${user.selectedHero === 'light' ? 'text-white' : ''}`}>{t.scanTitle}</h3>
              <p className={`text-slate-500 mb-8 max-w-xs ${user.selectedHero === 'light' ? 'text-white/60' : ''}`}>{t.scanDesc}</p>
              <button 
                onClick={handleScan}
                className={`px-8 py-4 font-bold shadow-lg transition-transform active:scale-95 ${
                  user.selectedHero === 'water' ? 'bg-water-primary text-white rounded-full' :
                  user.selectedHero === 'air' ? 'bg-air-primary text-white rounded-2xl' :
                  user.selectedHero === 'earth' ? 'bg-brand-primary text-white rounded-xl' : 'bg-light-primary text-light-bg-dark rounded-none'
                }`}
              >
                {t.scanButton}
              </button>
            </motion.div>
          )}

          {activeTab === 'messages' && (
            <motion.div
              key="messages"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <SustainabilityMessages messages={user.messages} heroId={user.selectedHero} />
            </motion.div>
          )}

          {activeTab === 'progress' && (
            <motion.div
              key="progress"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className={`p-8 text-center shadow-sm border border-slate-100 relative overflow-hidden ${
                user.selectedHero === 'water' ? 'bg-white rounded-[40px]' :
                user.selectedHero === 'air' ? 'bg-white rounded-3xl' :
                user.selectedHero === 'earth' ? 'bg-white rounded-xl' : 'bg-white/5 rounded-none border-white/10'
              }`}>
                <div className="relative z-10">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner ${
                    user.selectedHero === 'light' ? 'bg-light-primary/20 text-light-primary' : 'bg-yellow-100 text-yellow-500'
                  }`}>
                    <Trophy size={40} />
                  </div>
                  <h3 className={`text-3xl font-black font-display mb-1 ${user.selectedHero === 'light' ? 'text-white' : ''}`}>{user.progress} XP</h3>
                  <p className={`font-bold uppercase tracking-widest text-[10px] ${user.selectedHero === 'light' ? 'text-light-primary' : 'text-slate-400'}`}>Nachhaltigkeits-Meister</p>
                </div>
                <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                  <Sparkles size={200} className="absolute -top-20 -left-20" />
                </div>
              </div>

              <section>
                <h4 className="text-xl font-black font-display mb-4">Verdiente Badges</h4>
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="aspect-square bg-white rounded-2xl flex flex-col items-center justify-center p-2 shadow-sm border border-slate-100">
                      <div className={`w-10 h-10 rounded-full mb-2 flex items-center justify-center ${i <= user.completedChallenges.length ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-300'}`}>
                        <CheckCircle2 size={20} />
                      </div>
                      <span className="text-[8px] font-bold uppercase text-center">Badge {i}</span>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'exhibit' && currentExhibit && (
            <motion.div
              key="exhibit"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-video mb-4 shadow-lg">
                <img 
                  src={`https://picsum.photos/seed/${currentExhibit.id}/800/450`} 
                  alt={currentExhibit.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-end p-6 items-end">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/80 mb-1 block">Etage {currentExhibit.floor} • {currentExhibit.category}</span>
                    <h3 className="text-2xl font-bold text-white font-display leading-tight">{currentExhibit.title}</h3>
                  </div>
                </div>
              </div>

              <div className={`bg-white p-6 shadow-sm border border-slate-100 ${
                user.selectedHero === 'water' ? 'rounded-[40px]' :
                user.selectedHero === 'air' ? 'rounded-3xl' :
                user.selectedHero === 'earth' ? 'rounded-xl' : 'rounded-none'
              }`}>
                <div className="flex items-center gap-2 mb-4">
                  <div className={`p-2 ${
                    user.selectedHero === 'water' ? 'bg-water-accent text-water-primary rounded-full' :
                    user.selectedHero === 'air' ? 'bg-air-accent text-air-primary rounded-xl' :
                    user.selectedHero === 'earth' ? 'bg-brand-bg text-brand-primary rounded-lg' : 'bg-light-primary/10 text-light-primary rounded-none'
                  }`}>
                    <Info size={18} />
                  </div>
                  <h4 className={`font-bold ${user.selectedHero === 'light' ? 'text-brand-text-dark' : ''}`}>Helden-Einblick</h4>
                </div>
                <p className={`leading-relaxed italic ${user.selectedHero === 'light' ? 'text-brand-text-dark' : 'text-slate-600'}`}>
                  "{currentExhibit.heroContent[user.selectedHero]}"
                </p>
              </div>

              {!user.completedChallenges.includes(currentExhibit.id) ? (
                <button 
                  onClick={() => setShowChallenge(true)}
                  className={`w-full py-6 shadow-xl flex flex-col items-center gap-2 transition-transform active:scale-95 ${
                    user.selectedHero === 'water' ? 'bg-water-primary text-white rounded-[40px]' :
                    user.selectedHero === 'air' ? 'bg-air-primary text-white rounded-3xl glow-air' :
                    user.selectedHero === 'earth' ? 'bg-brand-primary text-white rounded-xl' : 'bg-light-primary text-light-bg-dark rounded-none glow-light'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Challenge freischalten</span>
                  <span className="text-xl font-black font-display">Spielen & {currentExhibit.challenge[user.selectedHero].points} XP verdienen</span>
                </button>
              ) : (
                <div className={`w-full py-6 bg-green-50 border-2 border-green-100 flex flex-col items-center gap-1 ${
                  user.selectedHero === 'water' ? 'rounded-[40px]' :
                  user.selectedHero === 'air' ? 'rounded-3xl' :
                  user.selectedHero === 'earth' ? 'rounded-xl' : 'rounded-none'
                }`}>
                  <CheckCircle2 className="text-green-500 mb-1" size={32} />
                  <span className="text-green-600 font-bold">Challenge abgeschlossen!</span>
                  <span className="text-green-400 text-xs font-bold">+{currentExhibit.challenge[user.selectedHero].points} XP erhalten</span>
                </div>
              )}

              <button 
                onClick={() => setActiveTab('map')}
                className="w-full py-4 text-slate-400 font-bold text-sm flex items-center justify-center gap-2"
              >
                <ArrowLeft size={16} /> Zurück zur Karte
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Profile Setup Modal */}
      <AnimatePresence>
        {showProfileSetup && currentHero && (
          <ProfileSetup 
            hero={currentHero} 
            onComplete={handleProfileComplete} 
            t={{ ...t, language: user.language }}
          />
        )}
      </AnimatePresence>

      {/* Course Finished Modal */}
      <AnimatePresence>
        {showFinishedScreen && currentHero && (
          <CourseFinished hero={currentHero} onContinue={() => setShowFinishedScreen(false)} />
        )}
      </AnimatePresence>

      {/* Feedback Modal */}
      <AnimatePresence>
        {showFeedbackModal && currentHero && (
          <FeedbackModal 
            hero={currentHero} 
            onSubmit={handleFeedbackSubmit} 
            onClose={() => setShowFeedbackModal(false)} 
          />
        )}
      </AnimatePresence>

      {/* Reward Modal */}
      <AnimatePresence>
        {showRewardModal && currentHero && (
          <DrinkReward 
            hero={currentHero} 
            onClaim={handleRewardClaim} 
            onClose={() => setShowRewardModal(false)} 
          />
        )}
      </AnimatePresence>

      {/* Challenge Modal */}
      <AnimatePresence>
        {showChallenge && currentExhibit && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className={`bg-white w-full max-w-sm overflow-hidden shadow-2xl ${
                user.selectedHero === 'water' ? 'rounded-[40px]' :
                user.selectedHero === 'air' ? 'rounded-3xl' :
                user.selectedHero === 'earth' ? 'rounded-xl' : 'rounded-none'
              }`}
            >
              <div className={`p-8 text-center ${
                user.selectedHero === 'water' ? 'bg-water-primary text-white' :
                user.selectedHero === 'air' ? 'bg-air-primary text-white' :
                user.selectedHero === 'earth' ? 'bg-brand-primary text-white' : 'bg-light-primary text-light-bg-dark'
              }`}>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles size={32} />
                </div>
                <h3 className="text-2xl font-black font-display mb-2">{currentExhibit.challenge[user.selectedHero].title}</h3>
                <p className="opacity-90 text-sm">{currentExhibit.challenge[user.selectedHero].description}</p>
              </div>
              <div className="p-8 space-y-4">
                <div className={`bg-slate-50 p-6 text-center border border-slate-100 ${
                  user.selectedHero === 'water' ? 'rounded-[30px]' :
                  user.selectedHero === 'air' ? 'rounded-2xl' :
                  user.selectedHero === 'earth' ? 'rounded-lg' : 'rounded-none'
                }`}>
                  <p className="text-slate-500 text-sm font-medium mb-4">Interaktive Heldentat-Simulation</p>
                  <div className="flex justify-center gap-4">
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center"
                    >
                      👆
                    </motion.div>
                  </div>
                </div>
                <button 
                  onClick={() => completeChallenge(currentExhibit.id, currentExhibit.challenge[user.selectedHero].points)}
                  className={`w-full py-4 font-bold shadow-lg transition-transform active:scale-95 ${
                    user.selectedHero === 'water' ? 'bg-water-primary text-white shadow-water-primary/20 rounded-[30px]' :
                    user.selectedHero === 'air' ? 'bg-air-primary text-white shadow-air-primary/20 rounded-2xl glow-air' :
                    user.selectedHero === 'earth' ? 'bg-brand-primary text-white shadow-brand-primary/20 rounded-lg' : 'bg-light-primary text-light-bg-dark shadow-light-primary/20 rounded-none glow-light'
                  }`}
                >
                  Heldentat abschliessen
                </button>
                <button 
                  onClick={() => setShowChallenge(false)}
                  className="w-full py-2 text-slate-400 font-bold text-sm"
                >
                  Vielleicht später
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      {activeTab !== 'exhibit' && (
        <Navigation 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
          selectedHero={user.selectedHero} 
          hasNewMessages={user.isFinished}
          t={t}
        />
      )}
    </div>
  );
}

