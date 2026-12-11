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
  UsersRound,
  Sparkles,
  ArrowDownRight,
} from "lucide-react";
import avatar from "./assets/xatt-avatar.png";
import "./App.css";

const socials = [
  { label: "GitHub", href: "https://github.com/Huyen218", type: "github", icon: Code2, detail: "@Huyen218" },
  { label: "Facebook", href: "https://www.facebook.com/Xatt.218", type: "facebook", icon: UsersRound, detail: "Connect with me" },
  { label: "Instagram", href: "https://www.instagram.com/toilaai_v/", type: "instagram", icon: Camera, detail: "@toilaai_v" },
  { label: "CapCut", href: "https://mobile.capcutshare.com/sv2/ZSG2ChCad/", type: "capcut", icon: Video, detail: "My edits" },
  { label: "TikTok", href: "https://www.tiktok.com/@xatt_218?is_from_webapp=1&sender_device=pc", type: "tiktok", icon: Music2, detail: "@xatt_218" },
  { label: "Email", href: "mailto:sinbadx2182005@gmail.com", type: "email", icon: Mail, detail: "Say hello" },
  { label: "Zalo", href: "https://zalo.me/0367095121", type: "zalo", icon: MessageCircle, detail: "Chat with me" },
  { label: "Locket", href: "https://locket.cam/xatt", type: "locket", icon: Camera, detail: "Daily moments" },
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
      <div className="space-noise" aria-hidden="true" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <div className="stars stars-one" />
      <div className="stars stars-two" />
      <div className="shooting-star shooting-star-one" />
      <div className="shooting-star shooting-star-two" />

      <header className="topbar">
        <a href="#home" className="wordmark">xatt<span>.</span></a>
        <span className="topbar-note"><i /> PERSONAL SPACE</span>
      </header>

      <section className="hero-section">
        <div className="hero-grid-glow" aria-hidden="true" />
        <motion.div
          className="avatar-stage"
          initial={{ opacity: 0, scale: .88, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: .85, ease: "easeOut" }}
        >
          <div className="orbit orbit-a"><span className="orbit-satellite satellite-a" /></div>
          <div className="orbit orbit-b"><span className="orbit-satellite satellite-b" /></div>
          <div className="orbit orbit-c" />
          <span className="spark spark-a">✦</span>
          <span className="spark spark-b">✧</span>
          <span className="spark spark-c">✦</span>
          <motion.div
            className="avatar-ring"
            animate={{ y: [0, -8, 0], rotate: [0, 1.2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="avatar-inner-glow" />
            <img src={avatar} alt="XATT avatar" />
          </motion.div>
          <span className="orbit-label orbit-label-left">ONLINE / 24</span>
          <span className="orbit-label orbit-label-right">EST. 2005</span>
        </motion.div>

        <motion.div
          className="intro-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .2, duration: .7 }}
        >
          <div className="availability"><span /> SOFTWARE ENGINEERING STUDENT</div>
          <h1>Hey, I'm <span>XATT</span><span className="wave">✦</span></h1>
          <h2>Developer <i>•</i> Creator <i>•</i> Explorer</h2>
          <p>Chào mừng đến với góc không gian của mình.<br className="desktop-break" /> Một chút công nghệ, sáng tạo và những điều mình yêu thích.</p>
          <div className="hero-actions">
            <button className="pill-button primary" onClick={() => setAboutOpen(true)}>
              <Sparkles size={17} /> About me
            </button>
            <a className="pill-button outline" href="#games">
              <Gamepad2 size={17} /> Explore games <ArrowDownRight size={15} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="social-dock-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .42, duration: .65 }}
        >
          <div className="social-dock-heading"><span /> FIND ME IN THE UNIVERSE <span /></div>
          <nav className="social-dock" aria-label="Social media links">
            {socials.map(({ label, href, icon: Icon, type, detail }, index) => (
              <motion.a
                key={label}
                className={`social-orb ${type}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} — ${detail}`}
                title={`${label} · ${detail}`}
                initial={{ opacity: 0, scale: .7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: .48 + index * .055, type: "spring", stiffness: 230, damping: 17 }}
                whileHover={{ y: -6, scale: 1.08 }}
                whileTap={{ scale: .94 }}
              >
                <Icon size={20} strokeWidth={1.8} />
                <span className="social-tooltip">{label}</span>
              </motion.a>
            ))}
            <motion.button
              className="social-orb discord"
              onClick={copyDiscord}
              aria-label="Copy Discord username"
              title="Copy Discord username"
              whileHover={{ y: -6, scale: 1.08 }}
              whileTap={{ scale: .94 }}
            >
              {copied ? <Check size={20} /> : <MessageCircle size={20} strokeWidth={1.8} />}
              <span className="social-tooltip">{copied ? "Copied!" : "Discord · xatt_218"}</span>
            </motion.button>
          </nav>
          <p className="discord-status">{copied ? "Đã sao chép Discord: xatt_218" : "Chạm vào biểu tượng để kết nối · Discord: xatt_218"}</p>
        </motion.div>
        <a className="scroll-cue" href="#games"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="games-section" id="games">
        <div className="section-title">
          <div>
            <span className="section-kicker">TRANSMISSION / 002</span>
            <h2>My little universe<span>.</span></h2>
            <p>Những thế giới mình đang khám phá</p>
          </div>
          <span className="playing-state"><i /> CURRENTLY PLAYING</span>
        </div>
        <div className="game-grid">
          {games.map((game, index) => (
            <motion.article
              key={game.name}
              className={`game-card ${game.tone}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .15 }}
              transition={{ delay: index * .08, duration: .45 }}
              whileHover={{ y: -7, rotateX: 2, rotateY: -2 }}
            >
              <div className="game-art">
                <img src={game.image} alt={`${game.name} game artwork`} loading="lazy" />
                <span className="game-number">{game.number}</span>
                <span className="game-art-shade" />
                <span className="game-art-glint" />
              </div>
              <div className="game-info">
                <div><h3>{game.name}</h3><p>{game.genre}</p></div>
                <span className="game-arrow">↗</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-star">✦</div>
        <span className="section-kicker">END OF TRANSMISSION</span>
        <h2>See you out there<span>.</span></h2>
        <p>Made with <span>♡</span> by XATT</p>
      </footer>

      <AnimatePresence>
        {aboutOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAboutOpen(false)}
          >
            <motion.div
              className="about-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="about-title"
              initial={{ opacity: 0, y: 18, scale: .96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: .97 }}
              onClick={e => e.stopPropagation()}
            >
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
