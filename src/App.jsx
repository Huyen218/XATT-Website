import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2, Mail, Copy, Check, Gamepad2 } from "lucide-react";
import avatar from "./assets/xatt-avatar.png";
import "./App.css";

const socials = [
  { label: "GitHub", href: "https://github.com/Huyen218", type: "github", mark: "⌘" },
  { label: "Facebook", href: "https://www.facebook.com/Xatt.218", type: "facebook", mark: "f" },
  { label: "Instagram", href: "https://www.instagram.com/toilaai_v/", type: "instagram", mark: "◎" },
  { label: "CapCut", href: "https://mobile.capcutshare.com/sv2/ZSG2ChCad/", type: "capcut", mark: "CC" },
  { label: "TikTok", href: "https://www.tiktok.com/@xatt_218?is_from_webapp=1&sender_device=pc", type: "tiktok", mark: "♪" },
  { label: "Email", href: "mailto:sinbadx2182005@gmail.com", type: "email", mark: "@" },
  { label: "Zalo", href: "https://zalo.me/0367095121", type: "zalo", mark: "Zalo" },
  { label: "Locket", href: "https://locket.cam/xatt", type: "locket", mark: "♡" },
];

const games = [
  { name: "Liên Quân", genre: "MOBA · 5v5", image: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c4/ca/f6/c4caf66c-cd27-efda-fdd5-7f7f87535663/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/1024x1024bb.png", tone: "arena" },
  { name: "Geometry Dash", genre: "Rhythm · Platformer", image: "https://cxl-web-prod-uploads.s3.amazonaws.com/public/11a6762e8d7ac05e93963afe9f97306daab422fd.png", tone: "geometry" },
  { name: "Dragon City", genre: "Simulation · Collection", image: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cb/b0/1b/cbb01ba9-7096-73db-56db-f45394ea0fdf/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/1024x1024wd.png", tone: "dragon" },
  { name: "Clash of Critters", genre: "Strategy · Collection", image: "https://dl.memuplay.com/new_market/img/com.farlightgames.pgame.gp.icon.2026-04-22-00-57-56.png", tone: "critters" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeMenu = () => setMenuOpen(false);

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
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="stars stars-one" /><div className="stars stars-two" />

      <header className="topbar">
        <a href="#home" className="wordmark" onClick={closeMenu}>xatt<span>.</span></a>
        <button className={`menu-button ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(v => !v)} aria-label="Open menu" aria-expanded={menuOpen}>
          {menuOpen ? <X size={24} /> : <Menu size={25} />}
        </button>
        <AnimatePresence>
          {menuOpen && <motion.nav className="menu-panel" initial={{ opacity: 0, y: -10, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }}>
            <a href="#home" onClick={closeMenu}>Home</a><a href="#games" onClick={closeMenu}>Games</a><a href="#socials" onClick={closeMenu}>Connect</a>
          </motion.nav>}
        </AnimatePresence>
      </header>

      <section className="hero-section">
        <motion.div className="avatar-stage" initial={{ opacity: 0, scale: .8, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .8, ease: "easeOut" }}>
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <span className="spark spark-a">✦</span><span className="spark spark-b">✧</span><span className="spark spark-c">✦</span>
          <motion.div className="avatar-ring" animate={{ y: [0, -8, 0], rotate: [0, 1.5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <img src={avatar} alt="XATT anime avatar" />
          </motion.div>
        </motion.div>

        <motion.div className="intro-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .7 }}>
          <div className="availability"><span /> SOFTWARE ENGINEERING STUDENT</div>
          <h1>Hey, I'm <span>XATT</span> <span className="wave">👋</span></h1>
          <h2>Developer <i>•</i> Creator <i>•</i> Explorer</h2>
          <p>Chào mừng đến với góc nhỏ của mình.<br className="desktop-break" /> Nơi lưu giữ những điều mình yêu thích và hành trình mỗi ngày.</p>
          <div className="hero-buttons">
            <button className="pill-button primary" onClick={() => setAboutOpen(true)}><Code2 size={20} /> About me</button>
            <a className="pill-button outline" href="#games"><Gamepad2 size={19} /> My games</a>
            <a className="pill-button outline" href="mailto:sinbadx2182005@gmail.com"><Mail size={19} /> Contact</a>
          </div>
        </motion.div>
      </section>

      <section className="games-section" id="games">
        <div className="section-title"><div><h2>Currently Playing</h2><p>My little gaming corner</p></div><span className="playing-state"><i /> PLAYING NOW</span></div>
        <div className="game-grid">
          {games.map((game, index) => <motion.article key={game.name} className={`game-card ${game.tone}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: index * .07, duration: .4 }} whileHover={{ y: -5 }}>
            <div className="game-art"><img src={game.image} alt={`${game.name} game artwork`} loading="lazy" /><span className="game-glow" /></div>
            <div className="game-info"><h3>{game.name}</h3><p>{game.genre}</p></div>
            <span className="game-dot" />
          </motion.article>)}
        </div>
      </section>

      <footer className="site-footer" id="socials">
        <div className="connect-heading"><span>LET'S CONNECT</span><h2>Find me around the web<span> ✦</span></h2></div>
        <div className="social-icons">
          {socials.map(({ label, href, mark, type }) => <a key={label} className={`social-link ${type}`} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer"><span>{mark}</span></a>)}
          <button className="social-link discord" onClick={copyDiscord} aria-label="Copy Discord username" title="Copy Discord username"><span>{copied ? <Check size={22} /> : "◉"}</span></button>
        </div>
        <p className="discord-hint">{copied ? "Copied: xatt_218" : "Discord: xatt_218 · Click icon to copy"}</p>
        <p className="made-by">Made with <span>♡</span> by XATT</p>
      </footer>

      <AnimatePresence>
        {aboutOpen && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAboutOpen(false)}>
          <motion.div className="about-modal" role="dialog" aria-modal="true" aria-labelledby="about-title" initial={{ opacity: 0, y: 18, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .97 }} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setAboutOpen(false)} aria-label="Close"><X size={20} /></button>
            <img src={avatar} alt="XATT" /><span className="eyebrow">A LITTLE ABOUT ME</span><h2 id="about-title">Hey, I'm XATT.</h2>
            <p>Mình là sinh viên Công nghệ phần mềm, yêu thích phát triển web, trải nghiệm 3D và khám phá những ý tưởng sáng tạo.</p>
            <div className="skill-chips"><span>Frontend</span><span>React</span><span>3D Web</span><span>AI</span></div>
            <a href="mailto:sinbadx2182005@gmail.com" className="modal-contact">Say hello <Mail size={16} /></a>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </main>
  );
}

export default App;
