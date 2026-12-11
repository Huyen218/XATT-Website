import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Code2,
  Mail,
  Check,
  Gamepad2,
  Music2,
  MessageCircle,
  Camera,
  Video,
  UsersRound
} from "lucide-react";
import avatar from "./assets/xatt-avatar.png";
import "./App.css";


const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Huyen218",
    type: "github",
    icon: Code2,
    detail: "@Huyen218"
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/Xatt.218",
    type: "facebook",
    icon: UsersRound,
    detail: "Connect with me"
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/toilaai_v/",
    type: "instagram",
    icon: Camera,
    detail: "@toilaai_v"
  },
  {
    label: "CapCut",
    href: "https://mobile.capcutshare.com/sv2/ZSG2ChCad/",
    type: "capcut",
    icon: Video,
    detail: "My edits"
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@xatt_218?is_from_webapp=1&sender_device=pc",
    type: "tiktok",
    icon: Music2,
    detail: "@xatt_218"
  },
  {
    label: "Email",
    href: "mailto:sinbadx2182005@gmail.com",
    type: "email",
    icon: Mail,
    detail: "Say hello"
  },
  {
    label: "Zalo",
    href: "https://zalo.me/0367095121",
    type: "zalo",
    icon: MessageCircle,
    detail: "Chat with me"
  },
  {
    label: "Locket",
    href: "https://locket.cam/xatt",
    type: "locket",
    icon: Camera,
    detail: "Daily moments"
  },
];


const games = [
  { name: "Liên Quân", genre: "MOBA · 5v5", image: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c4/ca/f6/c4caf66c-cd27-efda-fdd5-7f7f87535663/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/1024x1024bb.png", tone: "arena", number: "01" },
  { name: "Geometry Dash", genre: "Rhythm · Platformer", image: "https://cxl-web-prod-uploads.s3.amazonaws.com/public/11a6762e8d7ac05e93963afe9f97306daab422fd.png", tone: "geometry", number: "02" },
  { name: "Dragon City", genre: "Simulation · Collection", image: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cb/b0/1b/cbb01ba9-7096-73db-56db-f45394ea0fdf/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/1024x1024wd.png", tone: "dragon", number: "03" },
  { name: "Clash of Critters", genre: "Strategy · Collection", image: "https://dl.memuplay.com/new_market/img/com.farlightgames.pgame.gp.icon.2026-04-22-00-57-56.png", tone: "critters", number: "04" },
];

function App() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText("xatt_218");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Discord username:", "xatt_218");
    }
  };

  return (
    <main className="site-shell" id="home">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="stars stars-one" />
      <div className="stars stars-two" />

      <header className="topbar">
        <a href="#home" className="wordmark">xatt<span>.</span></a>
        <span className="topbar-note"><i /> PERSONAL SPACE</span>
      </header>

      <section className="hero-section">
        <motion.div className="avatar-stage" initial={{ opacity: 0, scale: .8, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .8, ease: "easeOut" }}>
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <span className="spark spark-a">✦</span>
          <span className="spark spark-b">✧</span>
          <span className="spark spark-c">✦</span>
          <motion.div className="avatar-ring" animate={{ y: [0, -8, 0], rotate: [0, 1.5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <img src={avatar} alt="XATT avatar" />
          </motion.div>
        </motion.div>

        <motion.div className="intro-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .7 }}>
          <div className="availability"><span /> SOFTWARE ENGINEERING STUDENT</div>
          <h1>Hey, I'm <span>XATT</span> <span className="wave">👋</span></h1>
          <h2>Developer <i>•</i> Creator <i>•</i> Explorer</h2>
          <p>Chào mừng đến với góc nhỏ của mình.<br className="desktop-break" /> Nơi lưu giữ những điều mình yêu thích và hành trình mỗi ngày.</p>
          <div className="hero-buttons">
            <button className="pill-button primary" onClick={() => setAboutOpen(true)}><Code2 size={19} /> About me</button>
            <a className="pill-button outline" href="#games"><Gamepad2 size={19} /> My games</a>
            <a className="pill-button outline" href="mailto:sinbadx2182005@gmail.com"><Mail size={19} /> Contact</a>
          </div>
        </motion.div>
      </section>

      <section className="games-section" id="games">
        <div className="section-title">
          <div><span className="section-kicker">OFF THE SCREEN</span><h2>Currently Playing<span>.</span></h2><p>Những tựa game mình đang trải nghiệm</p></div>
          <span className="playing-state"><i /> MY GAME LIST</span>
        </div>
        <div className="game-grid">
          {games.map((game, index) => (
            <motion.article key={game.name} className={`game-card ${game.tone}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: index * .07, duration: .4 }} whileHover={{ y: -6 }}>
              <div className="game-art">
                <img src={game.image} alt={`${game.name} game artwork`} loading="lazy" />
                <span className="game-number">{game.number}</span>
                <span className="game-art-shade" />
              </div>
              <div className="game-info"><div><h3>{game.name}</h3><p>{game.genre}</p></div><span className="game-arrow">↗</span></div>
            </motion.article>
          ))}
        </div>
      </section>

      <footer className="site-footer" id="socials">
        <div className="connect-heading">
          <span className="section-kicker">FIND ME ONLINE</span>
          <h2>Let's connect<span>.</span></h2>
          <p>Mình ở trên những nền tảng này — ghé qua nhé!</p>
        </div>
        <div className="social-grid">
          {socials.map(({ label, href, icon: Icon, type, detail }) => (
            <a key={label} className={`social-card ${type}`} href={href} target="_blank" rel="noopener noreferrer">
              <span className="social-icon"><Icon size={21} strokeWidth={2} /></span>
              <span className="social-copy"><strong>{label}</strong><small>{detail}</small></span>
              <span className="social-arrow">↗</span>
            </a>
          ))}
          <button className="social-card discord" onClick={copyDiscord}>
            <span className="social-icon"><MessageCircle size={21} /></span>
            <span className="social-copy"><strong>Discord</strong><small>{copied ? "Đã sao chép: xatt_218" : "xatt_218 · Click to copy"}</small></span>
            <span className="social-arrow">{copied ? <Check size={17} /> : <span>⧉</span>}</span>
          </button>
        </div>
        <p className="made-by">Made with <span>♡</span> by XATT</p>
      </footer>

      <AnimatePresence>
        {aboutOpen && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAboutOpen(false)}>
            <motion.div className="about-modal" role="dialog" aria-modal="true" aria-labelledby="about-title" initial={{ opacity: 0, y: 18, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .97 }} onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setAboutOpen(false)} aria-label="Close"><X size={20} /></button>
              <img src={avatar} alt="XATT" />
              <span className="eyebrow">A LITTLE ABOUT ME</span>
              <h2 id="about-title">Hey, I'm XATT.</h2>
              <p>Mình là sinh viên Công nghệ phần mềm, yêu thích phát triển web, trải nghiệm 3D và khám phá những ý tưởng sáng tạo.</p>
              <div className="skill-chips"><span>Frontend</span><span>React</span><span>3D Web</span><span>AI</span></div>
              <a href="mailto:sinbadx2182005@gmail.com" className="modal-contact">Say hello <Mail size={16} /></a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
