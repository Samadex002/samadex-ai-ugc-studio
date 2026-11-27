"use client";

import { useMemo, useRef, useState } from "react";
import { Aperture, ArrowDown, ArrowUpRight, Check, Clapperboard, Download, ImagePlus, Play, Plus, Sparkles, WandSparkles, X } from "lucide-react";

type Scene = { id: number; title: string; caption: string; duration: number };
const starterScenes: Scene[] = [
  { id: 1, title: "The Hook", caption: "Your everyday routine deserves a little upgrade.", duration: 3 },
  { id: 2, title: "The Product", caption: "Thoughtfully designed. Effortlessly simple.", duration: 4 },
  { id: 3, title: "The Benefit", caption: "Small details. A noticeably better experience.", duration: 4 },
  { id: 4, title: "The CTA", caption: "Meet your new favourite. Shop now.", duration: 3 },
];

export default function Home() {
  const [productName, setProductName] = useState("The Everyday Essential");
  const [brandName, setBrandName] = useState("YOUR BRAND");
  const [tone, setTone] = useState("Lifestyle");
  const [scenes, setScenes] = useState(starterScenes);
  const [image, setImage] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const total = useMemo(() => scenes.reduce((sum, scene) => sum + scene.duration, 0), [scenes]);

  function upload(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { setNotice("Please choose an image file."); return; }
    const reader = new FileReader();
    reader.onload = () => setImage(String(reader.result));
    reader.readAsDataURL(file);
    setNotice("Product image added to your canvas.");
  }
  function updateScene(id: number, key: "title" | "caption", value: string) {
    setScenes(items => items.map(item => item.id === id ? { ...item, [key]: value } : item));
  }
  function addScene() {
    setScenes(items => [...items, { id: Date.now(), title: "New scene", caption: "Add your message here.", duration: 3 }]);
  }
  function exportVideo() {
    const canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1920;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const stream = canvas.captureStream(30);
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType: mime });
    const chunks: BlobPart[] = [];
    recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    recorder.onstop = () => {
      const url = URL.createObjectURL(new Blob(chunks, { type: mime }));
      const link = document.createElement("a"); link.href = url; link.download = "samadex-ugc-video.webm"; link.click();
      URL.revokeObjectURL(url); setNotice("Your browser-rendered video is ready.");
    };
    recorder.start();
    const start = performance.now();
    const duration = Math.max(total, 3) * 1000;
    function frame(now: number) {
      const elapsed = now - start;
      const index = Math.min(scenes.length - 1, Math.floor((elapsed / duration) * scenes.length));
      const scene = scenes[index] ?? scenes[0];
      const progress = Math.min(1, (elapsed % (duration / scenes.length)) / (duration / scenes.length));
      const gradient = ctx!.createLinearGradient(0, 0, 1080, 1920);
      gradient.addColorStop(0, "#171321"); gradient.addColorStop(1, "#39243e");
      ctx!.fillStyle = gradient; ctx!.fillRect(0, 0, 1080, 1920);
      ctx!.fillStyle = "#e8b8c9"; ctx!.font = "600 34px Arial"; ctx!.fillText(brandName.toUpperCase(), 90, 150);
      if (image) {
        const img = new Image(); img.src = image;
        try { const scale = Math.min(760 / img.width, 760 / img.height); ctx!.drawImage(img, 540 - img.width * scale / 2, 510 - img.height * scale / 2, img.width * scale, img.height * scale); } catch {}
      } else {
        ctx!.fillStyle = "rgba(255,255,255,.08)"; ctx!.beginPath(); ctx!.roundRect(150, 360, 780, 850, 42); ctx!.fill();
        ctx!.fillStyle = "#d9c8d7"; ctx!.font = "32px Arial"; ctx!.textAlign = "center"; ctx!.fillText("YOUR PRODUCT IMAGE", 540, 790);
      }
      ctx!.textAlign = "center"; ctx!.fillStyle = "#fff"; ctx!.font = "bold 66px Arial";
      ctx!.fillText(productName.slice(0, 28), 540, 1370);
      ctx!.font = "42px Arial"; ctx!.fillStyle = "#f1dce7";
      const words = scene.caption.split(" "); let line = ""; let y = 1470;
      for (const word of words) { const test = line + word + " "; if (ctx!.measureText(test).width > 850) { ctx!.fillText(line, 540, y); line = word + " "; y += 58; } else line = test; }
      ctx!.fillText(line, 540, y);
      ctx!.fillStyle = "#e8b8c9"; ctx!.fillRect(90, 1780, 900 * (elapsed / duration), 7);
      if (elapsed < duration) requestAnimationFrame(frame); else recorder.stop();
    }
    requestAnimationFrame(frame);
    setNotice("Rendering your video in this browser…");
  }
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand-mark"><span className="brand-icon"><Aperture size={19}/></span><span>SAMADEX<small>CREATIVE STUDIO</small></span></div>
        <div className="side-label">WORKSPACE</div>
        <div className="nav-item selected"><Clapperboard size={17}/> UGC Studio <span className="nav-dot"/></div>
        <div className="nav-item muted"><Sparkles size={17}/> Script workshop <em>Soon</em></div>
        <div className="nav-item muted"><WandSparkles size={17}/> AI video tools <em>Roadmap</em></div>
        <div className="sidebar-bottom"><div className="avatar">S</div><div><b>Samadex Studio</b><small>Free workspace</small></div></div>
      </aside>
      <section className="main-area">
        <header className="topbar"><div><span className="eyebrow">CREATIVE WORKSPACE</span><h1>UGC Studio</h1></div><div className="top-actions"><span className="status"><i/> All changes saved locally</span><button className="export-btn" onClick={exportVideo}><Download size={16}/> Export video <ArrowUpRight size={15}/></button></div></header>
        <div className="content-grid">
          <section className="editor-column">
            <div className="section-heading"><div><span className="eyebrow">01 / YOUR CREATIVE</span><h2>Build your product story.</h2><p>Shape a short-form video that feels like your brand.</p></div><span className="duration-pill">{total}s total</span></div>
            <div className="panel product-panel">
              <div className="panel-title"><div><span className="step-number">01</span><b>Product details</b></div><span className="subtle">START WITH THE BASICS</span></div>
              <div className="field-row"><label>Product / campaign name<input value={productName} onChange={e=>setProductName(e.target.value)} /></label><label>Brand name<input value={brandName} onChange={e=>setBrandName(e.target.value)} /></label></div>
              <label className="full-field">Creative direction<select value={tone} onChange={e=>setTone(e.target.value)}><option>Lifestyle</option><option>Minimal luxury</option><option>Playful & bold</option><option>Beauty editorial</option><option>Honest review</option></select></label>
            </div>
            <div className="panel upload-panel">
              <div className="panel-title"><div><span className="step-number">02</span><b>Product imagery</b></div><span className="subtle">YOUR VISUAL ASSET</span></div>
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={e=>upload(e.target.files?.[0])}/>
              <button className="upload-zone" onClick={()=>fileRef.current?.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();upload(e.dataTransfer.files[0]);}}>
                {image ? <img src={image} alt="Uploaded product"/> : <><span className="upload-icon"><ImagePlus size={22}/></span><b>Drop your product image here</b><span>or browse files · PNG, JPG, WEBP</span></>}
              </button>
            </div>
            <div className="panel scenes-panel">
              <div className="panel-title"><div><span className="step-number">03</span><b>Story scenes</b></div><button className="text-action" onClick={addScene}><Plus size={15}/> Add scene</button></div>
              <div className="scene-list">{scenes.map((scene,index)=><div className="scene-row" key={scene.id}><button className={active===index?"scene-index active":"scene-index"} onClick={()=>setActive(index)}>{String(index+1).padStart(2,"0")}</button><div className="scene-fields"><input value={scene.title} onChange={e=>updateScene(scene.id,"title",e.target.value)} aria-label="Scene title"/><input value={scene.caption} onChange={e=>updateScene(scene.id,"caption",e.target.value)} aria-label="Scene caption"/></div><span className="scene-time">{scene.duration}s</span><button className="remove-scene" aria-label="Remove scene" onClick={()=>setScenes(items=>items.filter(x=>x.id!==scene.id))}><X size={15}/></button></div>)}</div>
            </div>
            {notice && <p className="notice"><Check size={15}/>{notice}</p>}
          </section>
          <aside className="preview-column">
            <div className="preview-head"><div><span className="eyebrow">LIVE PREVIEW</span><h3>Your video canvas</h3></div><span className="preview-tag"><i/> PREVIEW</span></div>
            <div className="phone-frame"><div className="phone-screen"><div className="preview-brand">{brandName || "YOUR BRAND"}</div><div className="preview-visual">{image ? <img src={image} alt="Product preview"/> : <div className="image-placeholder"><ImagePlus size={26}/><span>Product image</span></div>}</div><div className="preview-copy"><span>{scenes[active]?.title ?? "Your story"}</span><h2>{productName}</h2><p>{scenes[active]?.caption}</p></div><div className="preview-progress"><i style={{width: ((active+1)/Math.max(scenes.length,1)*100)+"%"}}/></div></div></div>
            <div className="preview-controls"><button onClick={()=>setActive(v=>(v+scenes.length-1)%Math.max(scenes.length,1))}><ArrowDown className="rotate" size={15}/> Previous</button><button className="play-btn" onClick={()=>setPlaying(!playing)}><Play size={14} fill="currentColor"/>{playing?"Pause":"Preview scene"}</button><button onClick={()=>setActive(v=>(v+1)%Math.max(scenes.length,1))}>Next <ArrowDown className="flip" size={15}/></button></div>
            <div className="tip-card"><Sparkles size={17}/><div><b>A note on exports</b><p>This first version renders animated product-story slides in your browser and exports WebM. It does not yet generate photorealistic AI footage.</p></div></div>
            <div className="mini-info"><span>FORMAT <b>9:16 VERTICAL</b></span><span>STYLE <b>{tone.toUpperCase()}</b></span></div>
          </aside>
        </div>
        <footer>© 2026 SAMADEX CREATIVE STUDIO <span>MADE FOR THE NEXT GOOD STORY <ArrowUpRight size={12}/></span></footer>
      </section>
    </main>
  );
}