import { useEffect, useRef, useState } from "react";
import {
  X, Code2, Mail, Check, Music2, MessageCircle, Camera, Video, UsersRound,
  Play, Pause, SkipBack, SkipForward, Volume2, Music, ListMusic,
} from "lucide-react";
import avatar from "./assets/xatt-avatar.webp";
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
  { name: "Liên Quân", genre: "MOBA · 5v5", image: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c4/ca/f6/c4caf66c-cd27-efda-fdd5-7f7f87535663/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/1024x1024bb.png", tone: "arena", number: "01", description: "Những trận đấu chiến thuật 5v5, phối hợp đồng đội và lựa chọn tướng phù hợp." },
  { name: "Geometry Dash", genre: "Rhythm · Platformer", image: "https://cxl-web-prod-uploads.s3.amazonaws.com/public/11a6762e8d7ac05e93963afe9f97306daab422fd.png", tone: "geometry", number: "02", description: "Thử thách phản xạ với nhịp nhạc, chướng ngại vật và những màn chơi đầy thử thách." },
  { name: "Dragon City", genre: "Simulation · Collection", image: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cb/b0/1b/cbb01ba9-7096-73db-56db-f45394ea0fdf/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/1024x1024wd.png", tone: "dragon", number: "03", description: "Xây dựng thành phố rồng, sưu tầm những loài rồng và phát triển hòn đảo của riêng mình." },
  { name: "Clash of Critters", genre: "Strategy · Collection", image: "https://dl.memuplay.com/new_market/img/com.farlightgames.pgame.gp.icon.2026-04-22-00-57-56.png", tone: "critters", number: "04", description: "Một thế giới sưu tầm sinh vật và xây dựng đội hình theo phong cách chiến thuật." },
];

function formatTime(value) {
  if (!Number.isFinite(value)) return "0:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function App() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [motionLevel, setMotionLevel] = useState("balanced");
  const [tracks, setTracks] = useState([]);
  const [playlistLoading, setPlaylistLoading] = useState(true);
  const [playlistError, setPlaylistError] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  const currentTrack = tracks[trackIndex];

  useEffect(() => {
    const getMotionLevel = () => {
      const nav = window.navigator;
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const saveData = nav.connection?.saveData === true;
      const memory = typeof nav.deviceMemory === "number" ? nav.deviceMemory : null;
      const cores = typeof nav.hardwareConcurrency === "number" ? nav.hardwareConcurrency : null;
      if (reducedMotion || saveData || (memory !== null && memory <= 4) || (cores !== null && cores <= 4)) return "lite";
      if (memory !== null && memory >= 8 && cores !== null && cores >= 8) return "full";
      return "balanced";
    };
    const updateMotion = () => setMotionLevel(getMotionLevel());
    updateMotion();
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    preference?.addEventListener?.("change", updateMotion);
    window.addEventListener("pageshow", updateMotion);
    return () => {
      preference?.removeEventListener?.("change", updateMotion);
      window.removeEventListener("pageshow", updateMotion);
    };
  }, []);

  // Reveal content gently as each section enters the viewport while scrolling.
  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");
    if (!elements.length) return;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -36px 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL}music/playlist.json`, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Playlist not found");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        const base = import.meta.env.BASE_URL;
        const items = Array.isArray(data.tracks) ? data.tracks : [];
        setTracks(items.filter((track) => track.src && track.title).map((track) => ({
          ...track,
          src: track.src.startsWith("http") || track.src.startsWith("/") ? track.src : `${base}${track.src.replace(/^\//, "")}`,
        })));
        setPlaylistLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setPlaylistError(true);
        setPlaylistLoading(false);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume, currentTrack]);

  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;
    if (isPlaying) audioRef.current.play().catch(() => setIsPlaying(false));
    else audioRef.current.pause();
  }, [isPlaying, currentTrack]);


  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText("xatt_218");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Discord username:", "xatt_218");
    }
  };


  const changeTrack = (step) => {
    if (!tracks.length) return;
    setTrackIndex((index) => (index + step + tracks.length) % tracks.length);
    setProgress(0);
    setDuration(0);
  };

  const togglePlayback = () => {
    if (!tracks.length) return;
    setIsPlaying((playing) => !playing);
  };

  return (
    <main className={`site-shell motion-${motionLevel}`} id="home" data-motion={motionLevel}>
      <div className="space-depth" aria-hidden="true" />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="star-field" aria-hidden="true" />
      <div className="star-field star-field-far" aria-hidden="true" />

      <header className="topbar intro-piece intro-top">
        <a href="#home" className="wordmark">xatt<span>.</span></a>
        <span className="topbar-note"><i /> PERSONAL SPACE</span>
      </header>

      <section className="hero-section">
        <div className="avatar-stage intro-piece intro-avatar" aria-label="XATT avatar">
          <div className="orbit orbit-a" aria-hidden="true" />
          <div className="orbit orbit-b" aria-hidden="true" />
          <span className="orbit-dot" aria-hidden="true" />
          <div className="avatar-ring"><img src={avatar} alt="XATT avatar" fetchPriority="high" /></div>
          <span className="orbit-label orbit-label-left">ONLINE / 24</span>
          <span className="orbit-label orbit-label-right">EST. 2005</span>
        </div>

        <div className="intro-copy intro-piece intro-title">
          <h1 className="hero-greeting">Hey, I'm <span>XATT</span><span className="wave">✦</span></h1>
        </div>

        <div className="social-dock-wrap intro-piece intro-socials">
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
        <a className="scroll-cue intro-piece intro-scroll" href="#games"><span /> SCROLL TO EXPLORE</a>
      </section>

      <div className="galaxy-bridge" aria-hidden="true">
        <div className="galaxy-bridge-core" />
        <div className="galaxy-bridge-ring galaxy-bridge-ring-one" />
        <div className="galaxy-bridge-ring galaxy-bridge-ring-two" />
        <div className="galaxy-bridge-streaks" />
        <span className="galaxy-bridge-caption">ENTERING ANOTHER WORLD</span>
      </div>

      <section className="games-section intro-piece intro-games" id="games">
        <div className="section-title scroll-reveal">
          <div>
            <span className="section-kicker">TRANSMISSION / 002</span>
            <h2>My game collection<span>.</span></h2>
            <p>Một vài thế giới game mình yêu thích</p>
          </div>
          <span className="playing-state"><i /> GAME LIBRARY</span>
        </div>
        <div className="game-grid">
          {games.map((game) => (
            <article key={game.name} className={`game-card ${game.tone} scroll-reveal`}>
              <div className="game-art">
                <img src={game.image} alt={`${game.name} game artwork`} loading="lazy" decoding="async" />
                <span className="game-number">{game.number}</span>
              </div>
              <div className="game-info">
                <div><h3>{game.name}</h3><p>{game.genre}</p></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer intro-piece intro-footer">
        <div className="footer-star scroll-reveal">✦</div>
        <span className="section-kicker scroll-reveal">END OF TRANSMISSION</span>
        <h2 className="scroll-reveal">See you out there<span>.</span></h2>
        <p className="scroll-reveal">Made with <span>♡</span> by XATT</p>
      </footer>

      <section className="music-player intro-piece intro-player" aria-label="Music player">
        <div className="music-player-main">
          <div className="music-cover"><Music size={20} /></div>
          <div className="music-track-info">
            <strong>{currentTrack?.title || "XATT space soundtrack"}</strong>
            <span>{currentTrack ? `${currentTrack.artist || "CURATED BY XATT"} · ${trackIndex + 1}/${tracks.length}` : playlistLoading ? "ĐANG TẢI PLAYLIST..." : playlistError ? "KHÔNG TẢI ĐƯỢC PLAYLIST" : "PLAYLIST ĐANG ĐƯỢC XATT CẬP NHẬT"}</span>
          </div>
          <div className="music-controls">
            <button type="button" onClick={() => changeTrack(-1)} disabled={!tracks.length} aria-label="Previous track"><SkipBack size={17} /></button>
            <button type="button" className="music-play" onClick={togglePlayback} aria-label={isPlaying ? "Pause" : "Play"}>{isPlaying ? <Pause size={17} /> : <Play size={17} />}</button>
            <button type="button" onClick={() => changeTrack(1)} disabled={!tracks.length} aria-label="Next track"><SkipForward size={17} /></button>
          </div>
          <span className="music-curator" title="Playlist được quản lý bởi XATT"><ListMusic size={16} /><span>XATT PLAYLIST</span></span>
        </div>
        <div className="music-player-bottom">
          <span>{formatTime(progress)}</span>
          <input className="music-progress" type="range" min="0" max={duration || 0} step="0.1" value={Math.min(progress, duration || 0)} onChange={(event) => { const next = Number(event.target.value); setProgress(next); if (audioRef.current) audioRef.current.currentTime = next; }} disabled={!currentTrack || !duration} aria-label="Playback progress" />
          <span>{formatTime(duration)}</span>
          <Volume2 size={15} />
          <input className="music-volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Volume" />
        </div>
        {currentTrack && <audio ref={audioRef} src={currentTrack.src} preload="metadata" onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)} onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)} onEnded={() => changeTrack(1)} />}
        {!tracks.length && !playlistLoading && !playlistError && <p className="music-empty">Playlist sẽ được XATT cập nhật sớm.</p>}
      </section>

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
