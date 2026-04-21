import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Home, Mic, Volume2, UserPlus, Film, Music, Mic2, Folder, Settings, 
  Search, Bell, Zap, Play, Pause, Download, Sliders, ChevronDown, 
  CheckCircle2, AlertCircle, UploadCloud, X, Plus, Star, Clock, Trash2, Edit3, 
  Activity, MicOff, Loader2
} from 'lucide-react';

// --- STYLES & THEMING ---
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Sora:wght@400;600;700&display=swap');

:root {
  --bg-primary: #0A0B0F;
  --bg-secondary: #111318;
  --bg-card: #16181F;
  --bg-elevated: #1C1F28;
  --accent-primary: #F97316;
  --accent-primary-hover: #EA580C;
  --accent-blue: #3B82F6;
  --accent-purple: #8B5CF6;
  --text-primary: #F8FAFC;
  --text-secondary: #94A3B8;
  --text-muted: #475569;
  --border: #2D3748;
  --success: #10B981;
  --error: #EF4444;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body { background-color: var(--bg-primary); color: var(--text-primary); font-family: 'DM Sans', sans-serif; overflow: hidden; -webkit-font-smoothing: antialiased; }
h1, h2, h3, h4, h5, h6, .brand-font { font-family: 'Sora', sans-serif; }
button { cursor: pointer; border: none; background: transparent; color: inherit; font-family: inherit; transition: all 0.2s ease; }
input, textarea, select { font-family: inherit; }
::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }

/* Layout */
.app-container { display: flex; height: 100vh; width: 100vw; }
.sidebar { width: 260px; background: var(--bg-secondary); border-right: 1px solid var(--border); display: flex; flex-direction: column; padding: 24px 0; z-index: 10; }
.main-content { flex: 1; display: flex; flex-direction: column; position: relative; overflow: hidden; }
.topbar { height: 72px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; padding: 0 32px; background: var(--bg-primary); z-index: 5; }
.page-content { flex: 1; overflow-y: auto; padding: 32px; position: relative; }

/* Sidebar Items */
.brand { padding: 0 24px 32px; display: flex; align-items: center; gap: 12px; font-size: 24px; font-weight: 700; color: white; letter-spacing: -0.5px; }
.nav-section { flex: 1; overflow-y: auto; padding: 0 16px; display: flex; flex-direction: column; gap: 4px; }
.nav-item { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 8px; color: var(--text-secondary); font-weight: 500; font-size: 14px; }
.nav-item:hover { background: var(--bg-elevated); color: var(--text-primary); }
.nav-item.active { background: rgba(249, 115, 22, 0.1); color: var(--accent-primary); }
.nav-item.active svg { color: var(--accent-primary); }
.badge-new { background: var(--accent-purple); color: white; font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 12px; margin-left: auto; letter-spacing: 0.5px; }

/* Components */
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 20px; border-radius: 8px; font-weight: 600; font-size: 14px; transition: all 0.2s; }
.btn-primary { background: var(--accent-primary); color: white; }
.btn-primary:hover:not(:disabled) { background: var(--accent-primary-hover); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3); }
.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-secondary { background: var(--bg-elevated); border: 1px solid var(--border); color: var(--text-primary); }
.btn-secondary:hover { background: var(--border); }
.btn-icon { padding: 8px; border-radius: 8px; color: var(--text-secondary); }
.btn-icon:hover { background: var(--bg-elevated); color: var(--text-primary); }

.input-field { background: var(--bg-elevated); border: 1px solid var(--border); color: var(--text-primary); padding: 12px 16px; border-radius: 8px; font-size: 14px; width: 100%; outline: none; }
.input-field:focus { border-color: var(--accent-primary); }

.tts-editor { background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px; display: flex; flex-direction: column; flex: 1; min-height: 400px; overflow: hidden; }
.tts-textarea { flex: 1; background: transparent; border: none; padding: 24px; color: var(--text-primary); font-size: 16px; line-height: 1.6; resize: none; outline: none; }
.tts-toolbar { display: flex; align-items: center; justify-content: space-between; padding: 16px 24px; background: var(--bg-secondary); border-top: 1px solid var(--border); }
.custom-select { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: 8px; padding: 8px 16px; display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px; }
.avatar-circle { width: 64px; height: 64px; border-radius: 50%; background: linear-gradient(135deg, var(--bg-elevated), var(--border)); display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 700; color: var(--text-primary); overflow: hidden;}
.tag { background: var(--bg-elevated); border: 1px solid var(--border); padding: 4px 10px; border-radius: 20px; font-size: 12px; color: var(--text-secondary); }

.audio-player { background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px; padding: 24px; display: flex; align-items: center; gap: 24px; margin-top: auto; }
.play-btn { width: 56px; height: 56px; border-radius: 50%; background: var(--accent-primary); color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0;}

.grid-4 { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 24px; }
.voice-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px; padding: 24px; transition: all 0.2s; display: flex; flex-direction: column; gap: 16px; }
.voice-card:hover { transform: translateY(-4px); border-color: var(--text-muted); box-shadow: 0 10px 20px rgba(0,0,0,0.2); }

.settings-panel { position: absolute; right: 0; top: 0; bottom: 0; width: 320px; background: var(--bg-secondary); border-left: 1px solid var(--border); padding: 24px; transform: translateX(100%); transition: transform 0.3s ease; z-index: 20; box-shadow: -10px 0 30px rgba(0,0,0,0.5); overflow-y: auto;}
.settings-panel.open { transform: translateX(0); }
.slider { -webkit-appearance: none; width: 100%; height: 4px; background: var(--bg-elevated); border-radius: 2px; outline: none; }
.slider::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%; background: var(--accent-primary); cursor: pointer; }

/* Toasts */
.toast-container { position: fixed; bottom: 32px; right: 32px; display: flex; flex-direction: column; gap: 12px; z-index: 200; }
.toast { background: var(--bg-elevated); border: 1px solid var(--border); padding: 16px 24px; border-radius: 12px; display: flex; align-items: center; gap: 12px; animation: slideInRight 0.3s forwards; }

@keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.spin { animation: spin 1s linear infinite; }
.animation-fade-in { animation: fadeIn 0.3s ease-in-out; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes pulse-mic { 0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); } 70% { box-shadow: 0 0 0 20px rgba(239, 68, 68, 0); } 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); } }

/* Tailwind Utilities needed for complex layouts */
.flex { display: flex; } .flex-col { flex-direction: column; } .items-center { align-items: center; } .justify-between { justify-content: space-between; } .justify-center { justify-content: center; } .gap-2 { gap: 8px; } .gap-4 { gap: 16px; } .w-full { width: 100%; } .h-full { height: 100%; } .relative { position: relative; } .hidden { display: none; } .absolute { position: absolute; } .inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
`;

const delay = (ms) => new Promise(res => setTimeout(res, ms));

// --- UTILITY: Audio Waveform Visualizer ---
const CanvasWaveform = ({ analyser, isPlaying, color = '#F97316', staticData = false }) => {
  const canvasRef = useRef(null);
  const requestRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      let dataArray;

      if (analyser && !staticData) {
        const bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);
      } else {
        dataArray = new Uint8Array(64);
        for(let i=0; i<64; i++) dataArray[i] = isPlaying ? Math.random() * 200 + 30 : 20;
      }

      const barWidth = (width / dataArray.length) * 2.5;
      let x = 0;

      for (let i = 0; i < dataArray.length; i++) {
        const barHeight = Math.max((dataArray[i] / 255) * height * 0.8, 4); // Min 4px height
        const gradient = ctx.createLinearGradient(0, height, 0, height - barHeight);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, `${color}88`);

        ctx.fillStyle = gradient;
        const y = (height - barHeight) / 2;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth - 2, barHeight, 4);
        ctx.fill();
        x += barWidth;
      }

      if (isPlaying || analyser) requestRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(requestRef.current);
  },[analyser, isPlaying, color, staticData]);

  return <canvas ref={canvasRef} width={600} height={100} style={{ width: '100%', height: '100%' }} />;
};

// --- PAGE: Text To Speech (Working with SpeechSynthesis API) ---
const TextToSpeechPage = ({ addToast }) => {
  const [text, setText] = useState("Hello world! I am a fully functional text to speech engine using the browser's native API. Try changing this text and pressing generate!");
  const [isGenerating, setIsGenerating] = useState(false);
  const[audioReady, setAudioReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const[settingsOpen, setSettingsOpen] = useState(false);

  const handleGenerate = async () => {
    if (!text.trim()) return addToast("Please enter text.", "error");
    setIsGenerating(true); setAudioReady(false);
    await delay(1200); // Fake generation time
    setIsGenerating(false); setAudioReady(true);
    addToast("Audio generated successfully!");
  };

  const togglePlay = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => setIsPlaying(false);
      utterance.rate = 0.95; // Slightly slower for realism
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  // Cleanup speech on unmount
  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  return (
    <div className="flex flex-col h-full max-w-[1000px] mx-auto gap-6">
      <div className="flex justify-between items-end">
        <div><h1 className="text-2xl mb-2">Text to Speech</h1><p style={{color: 'var(--text-muted)'}}>Convert text to lifelike speech instantly.</p></div>
        <div style={{color: 'var(--text-secondary)', fontSize: 14}}>{text.length} / 5000</div>
      </div>

      <div className="tts-editor">
        <textarea className="tts-textarea" placeholder="Start typing..." value={text} onChange={(e) => setText(e.target.value)} />
        <div className="tts-toolbar">
          <div className="flex gap-4">
            <div className="custom-select"><div className="avatar-circle" style={{ width: 24, height: 24, fontSize: 10, background: '#F97316' }}>S</div><span style={{fontWeight: 600}}>System Voice</span></div>
            <button className="btn-icon" onClick={() => setSettingsOpen(true)}><Sliders size={18} /></button>
          </div>
          <button className="btn btn-primary" onClick={handleGenerate} disabled={isGenerating}>
            {isGenerating ? <><Loader2 size={18} className="spin" /> Generating...</> : <><Zap size={18} /> Generate</>}
          </button>
        </div>
      </div>

      {audioReady && (
        <div className="audio-player animation-fade-in">
          <button className="play-btn" onClick={togglePlay}>
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" style={{marginLeft: 4}} />}
          </button>
          <div className="flex-1 h-12"><CanvasWaveform isPlaying={isPlaying} staticData={true} /></div>
          <div className="flex gap-2"><button className="btn-icon"><Download size={20} /></button></div>
        </div>
      )}

      {/* Settings Panel */}
      <div className={`settings-panel ${settingsOpen ? 'open' : ''}`}>
        <div className="flex justify-between items-center mb-6">
          <h3 style={{fontSize: 18}}>Voice Settings</h3>
          <button className="btn-icon" onClick={() => setSettingsOpen(false)}><X size={20} /></button>
        </div>
        {/* Dummy Sliders */}
        {['Stability', 'Clarity', 'Style Exaggeration'].map(lbl => (
          <div key={lbl} style={{marginBottom: 24}}>
            <div className="flex justify-between text-sm mb-2"><span style={{color: 'var(--text-secondary)'}}>{lbl}</span><span>75%</span></div>
            <input type="range" className="slider" min="0" max="100" defaultValue="75" />
          </div>
        ))}
      </div>
    </div>
  );
};

// --- PAGE: Video Voice (Working Video Upload) ---
const VideoVoicePage = ({ addToast }) => {
  const[videoSrc, setVideoSrc] = useState(null);

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 500 * 1024 * 1024) return addToast("File too large. Max 500MB.", "error");
      setVideoSrc(URL.createObjectURL(file));
      addToast("Video loaded successfully!");
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div style={{marginBottom: 24}}>
        <h1 className="text-2xl mb-2">Video Voiceover</h1>
        <p style={{color: 'var(--text-muted)'}}>Add realistic AI voices to your videos. Upload a video to preview.</p>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '350px 1fr', gap: 32, flex: 1}}>
        <div style={{background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: 24, display: 'flex', flexDirection: 'column'}}>
           <label style={{fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8}}>Select Voice</label>
           <div className="custom-select" style={{justifyContent: 'space-between', marginBottom: 16}}><span>My Cloned Voice</span><ChevronDown size={14}/></div>
           <label style={{fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, marginTop: 16}}>Narration Script</label>
           <textarea className="input-field" style={{flex: 1, resize: 'none'}} placeholder="Type narration here..."></textarea>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
          <div style={{flex: 1, background: '#000', borderRadius: 16, border: '1px solid var(--border)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {!videoSrc ? (
              <>
                <input type="file" id="video-upload" accept="video/mp4,video/quicktime,video/webm" className="hidden" onChange={handleVideoUpload} />
                <label htmlFor="video-upload" className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer" style={{color: 'var(--text-muted)', background: 'rgba(28, 31, 40, 0.5)'}}>
                  <UploadCloud size={48} style={{marginBottom: 16}} />
                  <p style={{fontWeight: 600}}>Click or Drag & Drop a Video</p>
                  <p style={{fontSize: 12, marginTop: 8}}>.mp4, .mov, .webm (Max 500MB)</p>
                </label>
              </>
            ) : (
              <video src={videoSrc} controls style={{width: '100%', height: '100%', objectFit: 'contain'}} />
            )}
          </div>
          <div style={{display: 'flex', justifyContent: 'flex-end'}}>
            <button className="btn btn-primary" style={{padding: '12px 32px', fontSize: 16}}><Film size={20} /> Generate Video</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- PAGE: Voice Changer (Working Web Audio DSP) ---
const VoiceChangerPage = ({ addToast }) => {
  const [isActive, setIsActive] = useState(false);
  const audioCtxRef = useRef(null);
  const streamRef = useRef(null);

  const toggleChanger = async () => {
    if (isActive) {
      audioCtxRef.current?.close();
      streamRef.current?.getTracks().forEach(t => t.stop());
      setIsActive(false);
      addToast("Voice changer deactivated.");
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true, echoCancellation: false });
        streamRef.current = stream;
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        audioCtxRef.current = ctx;

        const source = ctx.createMediaStreamSource(stream);
        
        // Simple "Alien/Robot" Effect using Biquad Filter & Delay
        const delay = ctx.createDelay();
        delay.delayTime.value = 0.05; // 50ms delay for robotic echo
        
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 800; // Honky telephone sound
        
        source.connect(delay);
        delay.connect(filter);
        filter.connect(ctx.destination); // Warning: Causes feedback without headphones!

        setIsActive(true);
        addToast("Voice changer active! Please wear headphones to prevent feedback.", "success");
      } catch(err) {
        addToast("Microphone access denied or error occurred.", "error");
        console.error(err);
      }
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      audioCtxRef.current?.close();
      streamRef.current?.getTracks().forEach(t => t.stop());
    }
  },[]);

  return (
    <div>
      <div style={{marginBottom: 32}}>
        <h1 className="text-2xl mb-2">Voice Changer <span className="badge-new" style={{background: 'var(--accent-blue)', position: 'relative', top: -4}}>REAL-TIME</span></h1>
        <p style={{color: 'var(--text-muted)'}}>Transform your live voice. <strong>(Requires headphones to avoid audio feedback loops!)</strong></p>
      </div>

      <div style={{display: 'flex', gap: 32, alignItems: 'center', justifyContent: 'center', height: 400}}>
        <div style={{background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 24, padding: 32, width: 300, textAlign: 'center'}}>
          <Mic size={48} style={{margin: '0 auto 16px', color: 'var(--text-secondary)'}} />
          <h3 style={{fontSize: 18, marginBottom: 8}}>Live Mic Input</h3>
          <p style={{fontSize: 12, color: 'var(--text-muted)'}}>Captures your raw voice.</p>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
          <button 
            onClick={toggleChanger}
            style={{ width: 140, height: 140, borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600, fontSize: 18, background: isActive ? 'var(--error)' : 'var(--accent-blue)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)'}}
          >
            {isActive ? <><MicOff size={32} style={{marginBottom: 8}}/> Stop</> : <><Play size={32} style={{marginBottom: 8, marginLeft: 4}}/> Start</>}
          </button>
          <div style={{width: 200, height: 60, opacity: isActive ? 1 : 0.2}}>
             <CanvasWaveform isPlaying={isActive} color={isActive ? '#EF4444' : '#3B82F6'} />
          </div>
        </div>

        <div style={{background: 'var(--bg-card)', border: '1px solid var(--accent-blue)', borderRadius: 24, padding: 32, width: 300, textAlign: 'center'}}>
          <Volume2 size={48} style={{margin: '0 auto 16px', color: 'var(--accent-blue)'}} />
          <h3 style={{fontSize: 18, marginBottom: 8}}>Filtered Output</h3>
          <p style={{fontSize: 12, color: 'var(--text-muted)'}}>Plays through your speakers.</p>
        </div>
      </div>
    </div>
  );
};

// --- PAGE: Personal Voice (Working Recording & Playback) ---
const PersonalVoicePage = ({ addToast }) => {
  const[step, setStep] = useState(1);
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const streamRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current =[];

      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) audioChunksRef.current.push(e.data); };
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioUrl(URL.createObjectURL(audioBlob));
      };

      mediaRecorder.start();
      setIsRecording(true);
      setAudioUrl(null);
    } catch(err) {
      addToast("Mic access denied.", "error");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      streamRef.current.getTracks().forEach(t => t.stop());
      setIsRecording(false);
    }
  };

  return (
    <div style={{maxWidth: 700, margin: '0 auto', textAlign: 'center', paddingTop: 40}}>
      <h1 className="text-3xl mb-4">Create Your Voice Clone</h1>
      <p style={{color: 'var(--text-secondary)', marginBottom: 40}}>Record a short clip of your voice to train our AI model.</p>

      <div style={{background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 24, padding: 48, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <button 
          onClick={isRecording ? stopRecording : startRecording}
          style={{width: 96, height: 96, borderRadius: '50%', background: 'var(--bg-elevated)', border: `2px solid ${isRecording ? 'var(--error)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: isRecording ? 'var(--error)' : 'white', marginBottom: 24}}
        >
          {isRecording ? <MicOff size={40}/> : <Mic size={40}/>}
        </button>

        <p style={{fontWeight: 600, color: 'var(--text-muted)', marginBottom: 24}}>
          {isRecording ? "Recording... Click to stop." : "Click microphone to start recording"}
        </p>

        <div style={{width: '100%', height: 80, marginBottom: 24}}>
          <CanvasWaveform isPlaying={isRecording} color={isRecording ? '#EF4444' : '#3B82F6'} />
        </div>

        {audioUrl && !isRecording && (
          <div className="animation-fade-in w-full">
            <div style={{display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', color: 'var(--success)', marginBottom: 16, fontWeight: 600}}>
              <CheckCircle2 size={20}/> Audio captured successfully
            </div>
            <audio src={audioUrl} controls style={{width: '100%', outline: 'none', borderRadius: 8}} />
          </div>
        )}
      </div>
    </div>
  );
};


// --- MAIN APP ENTRY ---
export default function App() {
  const [currentPage, setCurrentPage] = useState('tts');
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  const NAV_ITEMS =[
    { id: 'tts', icon: Mic, label: 'Text to Speech' },
    { id: 'personal', icon: UserPlus, label: 'Personal Voice', badge: 'NEW' },
    { id: 'video', icon: Film, label: 'Video Voice', badge: 'NEW' },
    { id: 'changer', icon: Mic2, label: 'Voice Changer' },
  ];

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div className="app-container">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="brand"><div style={{width:32, height:32, borderRadius:8, background:'linear-gradient(to bottom right, var(--accent-primary), var(--accent-blue))', display:'flex', alignItems:'center', justifyContent:'center'}}><Activity size={20} color="white"/></div> VoxAI</div>
          <nav className="nav-section">
            {NAV_ITEMS.map(item => (
              <button key={item.id} className={`nav-item ${currentPage === item.id ? 'active' : ''}`} onClick={() => setCurrentPage(item.id)}>
                <item.icon size={18} /> {item.label} {item.badge && <span className="badge-new">{item.badge}</span>}
              </button>
            ))}
          </nav>
        </aside>

        {/* MAIN */}
        <main className="main-content">
          <header className="topbar">
            <div className="relative"><Search size={16} style={{position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)'}}/><input type="text" className="input-field" placeholder="Search..." style={{paddingLeft: 36, background: 'transparent', width: 250, border: 'none'}} /></div>
            <div style={{display:'flex', gap:16, alignItems:'center'}}>
              <button className="btn-icon"><Bell size={20}/></button>
              <button className="btn btn-secondary" style={{color: 'var(--accent-purple)', borderColor: 'var(--accent-purple)'}}><Zap size={16}/> Upgrade</button>
            </div>
          </header>

          <div className="page-content">
             {currentPage === 'tts' && <TextToSpeechPage addToast={addToast} />}
             {currentPage === 'video' && <VideoVoicePage addToast={addToast} />}
             {currentPage === 'changer' && <VoiceChangerPage addToast={addToast} />}
             {currentPage === 'personal' && <PersonalVoicePage addToast={addToast} />}
          </div>
        </main>

        {/* TOAST SYSTEM */}
        <div className="toast-container">
          {toasts.map(t => (
            <div key={t.id} className="toast">
              {t.type === 'success' ? <CheckCircle2 size={20} color="var(--success)"/> : <AlertCircle size={20} color="var(--error)"/>}
              <span style={{fontWeight: 600, fontSize: 14}}>{t.message}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
