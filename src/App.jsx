import { useEffect, useState } from "react";
import {
  X, Code2, Mail, Check, Gamepad2, Music2, MessageCircle,
  Camera, Video, UsersRound, Sparkles, ArrowDownRight,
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
  const [motionLevel, setMotionLevel] = useState("balanced");

  useEffect(() => {
    const getMotionLevel = () => {
      const nav = window.navigator;
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const saveData = nav.connection?.saveData === true;
      const memory = typeof nav.deviceMemory === "number" ? nav.deviceMemory : null;
      const cores = typeof nav.hardwareConcurrency === "number" ? nav.hardwareConcurrency : null;

      if (reducedMotion || saveData || (memory !== null && memory <= 4) || (cores !== null && cores <= 4)) {
        return "lite";
      }
      if (memory !== null && memory >= 8 && cores !== null && cores >= 8) {
        return "full";
      }
      return "balanced";
    };

    const updateMotion = () => setMotionLevel(getMotionLevel());
    updateMotion();
    const motionPreference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    motionPreference?.addEventListener?.("change", updateMotion);
    window.addEventListener("pageshow", updateMotion);
    return () => {
      motionPreference?.removeEventListener?.("change", updateMotion);
      window.removeEventListener("pageshow", updateMotion);
    };
  }, []);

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
    <main className={`site-shell motion-${motionLevel}`} id="home" data-motion={motionLevel}>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="star-field" aria-hidden="true" />

      <header className="topbar">
        <a href="#home" className="wordmark">xatt<span>.</span></a>
        <span className="topbar-note"><i /> PERSONAL SPACE</span>
      </header>

      <section className="hero-section">
        <div className="avatar-stage" aria-label="XATT avatar">
          <div className="orbit orbit-a" aria-hidden="true" />
          <div className="orbit orbit-b" aria-hidden="true" />
          <span className="orbit-dot" aria-hidden="true" />
          <div className="avatar-ring"><img src={avatar} alt="XATT avatar" fetchPriority="high" /></div>
          <span className="orbit-label orbit-label-left">ONLINE / 24</span>
          <span className="orbit-label orbit-label-right">EST. 2005</span>
        </div>

        <div className="intro-copy">
          <div className="availability"><span /> SOFTWARE ENGINEERING STUDENT</div>
          <h1>Hey, I'm <span>XATT</span><span className="wave">✦</span></h1>
          <h2>Developer <i>•</i> Creator <i>•</i> Explorer</h2>
          <p>Chào mừng đến với góc không gian của mình.<br className="desktop-break" /> Một chút công nghệ, sáng tạo và những điều mình yêu thích.</p>
          <div className="hero-actions">
            <button className="pill-button primary" onClick={() => setAboutOpen(true)}><Sparkles size={17} /> About me</button>
            <a className="pill-button outline" href="#games"><Gamepad2 size={17} /> Explore games <ArrowDownRight size={15} /></a>
          </div>
        </div>

        <div className="social-dock-wrap">
          <div className="social-dock-heading"><span /> FIND ME IN THE UNIVERSE <span /></div>
          <nav className="social-dock" aria-label="Social media links">
            {socials.map(({ label, href, icon: Icon, type, detail }) => (
              <a key={label} className={`social-card ${type}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} — ${detail}`}>
                <span className="social-icon"><Icon size={21} strokeWidth={1.9} /></span>
                <span className="social-name">{label}</span>
              </a>
            ))}
            <button className="social-card discord" onClick={copyDiscord} aria-label="Copy Discord username">
              <span className="social-icon">{copied ? <Check size={21} /> : <MessageCircle size={21} />}</span>
              <span className="social-name">{copied ? "Copied!" : "Discord"}</span>
            </button>
          </nav>
          <p className="discord-status">{copied ? "Đã sao chép Discord: xatt_218" : "Chạm để kết nối · Discord: xatt_218"}</p>
        </div>
        <a className="scroll-cue" href="#games"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="games-section" id="games">
        <div className="section-title">
          <div>
            <span className="section-kicker">TRANSMISSION / 002</span>
            <h2>My game collection<span>.</span></h2>
            <p>Một vài thế giới game mình yêu thích</p>
          </div>
          <span className="playing-state"><i /> GAME LIBRARY</span>
        </div>
        <div className="game-grid">
          {games.map((game) => (
            <article key={game.name} className={`game-card ${game.tone}`}>
              <div className="game-art">
                <img src={game.image} alt={`${game.name} game artwork`} loading="lazy" decoding="async" />
                <span className="game-number">{game.number}</span>
              </div>
              <div className="game-info">
                <div><h3>{game.name}</h3><p>{game.genre}</p></div>
                <span className="game-arrow" aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-star">✦</div>
        <span className="section-kicker">END OF TRANSMISSION</span>
        <h2>See you out there<span>.</span></h2>
        <p>Made with <span>♡</span> by XATT</p>
      </footer>

      {aboutOpen && (
        <div className="modal-backdrop" onClick={() => setAboutOpen(false)}>
          <div className="about-modal" role="dialog" aria-modal="true" aria-labelledby="about-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setAboutOpen(false)} aria-label="Close"><X size={20} /></button>
            <img src={avatar} alt="XATT" />
            <span className="eyebrow">A LITTLE ABOUT ME</span>
            <h2 id="about-title">Hey, I'm XATT.</h2>
            <p>Mình là sinh viên Công nghệ phần mềm, yêu thích phát triển web, trải nghiệm 3D và khám phá những ý tưởng sáng tạo.</p>
            <div className="skill-chips"><span>Frontend</span><span>React</span><span>3D Web</span><span>AI</span></div>
            <a href="mailto:sinbadx2182005@gmail.com" className="modal-contact">Say hello <Mail size={16} /></a>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
