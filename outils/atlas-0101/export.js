// Export local, limité aux essais muets de 150 images en AVC, sans réordonnancement.
(() => {
  const bytes = n => new Uint8Array(n);
  const b = s => new TextEncoder().encode(s);
  const cat = (...parts) => {
    const r = bytes(parts.reduce((a,v) => a + v.length, 0));
    let off = 0;
    for (const v of parts) { r.set(v,off); off += v.length; }
    return r;
  };
  function integers(size,values) {
    const r=bytes(size*values.length), view=new DataView(r.buffer);
    values.forEach((v,i)=>view['setUint'+(size*8)](i*size,v));
    return r;
  }
  function mp4(frames,keys,cfg) {
    const z=bytes, u=(...v)=>integers(4,v), w=(...v)=>integers(2,v);
    const box=(tag,...p)=>cat(u(8+p.reduce((s,v)=>s+v.length,0)),b(tag),...p);
    const full=(tag,...p)=>box(tag,u(0),...p);
    const ftyp=box('ftyp',b('isom'),u(512),b('isomiso2avc1mp41'));
    const matrix=u(65536,0,0,0,65536,0,0,0,1073741824);
    const mvhd=full('mvhd',u(0,0,1000,5000,65536),w(256,0),z(8),matrix,z(24),u(2));
    const tkhd=box('tkhd',u(7,0,0,1,0,5000),z(16),matrix,u(1080*65536,1920*65536));
    const mdhd=full('mdhd',u(0,0,30000,150000),w(0x55c4,0));
    const hdlr=full('hdlr',u(0),b('vide'),z(12),b('VideoHandler\0'));
    const dinf=box('dinf',full('dref',u(1),box('url ',u(1))));
    const avc=box('avc1',z(6),w(1),z(16),w(1080,1920),u(72*65536,72*65536,0),w(1),z(32),w(24,65535),box('avcC',cfg));
    function moov(pos){
    let stbl=box('stbl',full('stsd',u(1),avc),full('stts',u(1,150,1000)),full('stss',u(keys.length,...keys)),full('stsc',u(1,1,150,1)),full('stsz',u(0,150,...frames.map(f=>f.length))),full('stco',u(1,pos)));
    let minf=box('minf',box('vmhd',u(1),z(8)),dinf,stbl);
    return box('moov',mvhd,box('trak',tkhd,box('mdia',mdhd,hdlr,minf)))}
    return new Blob([ftyp,moov(ftyp.length+moov(0).length+8),box('mdat',...frames)],{type:'video/mp4'});
  }

  const panel=document.createElement('div');
  panel.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:14px 0';
  const btn=document.createElement('button'),info=document.createElement('span');
  btn.textContent='Exporter 5 s en MP4';
  info.setAttribute('role','status');
  info.textContent='30 i/s · Vitesse de lecture ignorée à l’export';
  panel.append(btn,info);
  document.getElementById('export').append(panel);

  async function exportFilm() {
    if(!window.VideoEncoder || !window.VideoFrame) throw Error('WebCodecs indisponible sur ce navigateur.');
    const profile={codec:'avc1.640028',width:1080,height:1920,framerate:30,bitrate:9200000,
      hardwareAcceleration:'prefer-software',latencyMode:'realtime',avc:{format:'avc'}};
    if(!(await VideoEncoder.isConfigSupported(profile)).supported) throw Error('Encodage AVC indisponible sur cet appareil.');
    await document.fonts.ready;
    const frames=[],keys=[],opt=options(),canvas=document.getElementById('c');
    const time=i=>Math.round(i*1e6/30);
    let cfg,fault;
    const enc=new VideoEncoder({
      output(chunk,meta) {
        const desc=meta?.decoderConfig?.description;
        if(desc){
          const next=new Uint8Array(desc);
          if(cfg && (next.length!==cfg.length || next.some((v,i)=>v!==cfg[i])))fault=Error('Configuration AVC variable.');
          cfg=next;
        }
        if(chunk.timestamp!==time(frames.length))fault=Error('Images hors séquence.');
        if(chunk.type==='key')keys.push(frames.length+1);
        const arr=bytes(chunk.byteLength);chunk.copyTo(arr);frames.push(arr);
      },
      error(e){fault=e}
    });
    try {
      enc.configure(profile);
      for(let i=0;i<150;i++){
        draw(i,opt);
        const video=new VideoFrame(canvas,{timestamp:time(i),duration:time(i+1)-time(i)});
        try{enc.encode(video,{keyFrame:i%60===0})}finally{video.close()}
        if(i%10===9){await enc.flush();if(fault)throw fault;info.textContent=(i+1)+' / 150 images'}
      }
      if(!cfg || !cfg.length || frames.length!==150 || keys[0]!==1)throw Error('Séquence AVC incomplète.');
      return mp4(frames,keys,cfg);
    } finally { if(enc.state!=='closed')enc.close(); }
  }

  window.exportFilm=exportFilm;
  btn.onclick=async()=>{
    const controls=[...document.querySelectorAll('input,button,select')].filter(el=>!el.disabled);
    const canvas=document.getElementById('c'), old=canvas.style.pointerEvents;
    play(false);controls.forEach(el=>el.disabled=true);canvas.style.pointerEvents='none';
    info.textContent='Préparation…';
    try {
      const name=location.pathname.split('/').pop().replace(/\.html$/,'');
      const variant=options().guest;
      const film=await exportFilm(), a=document.createElement('a');
      a.href=URL.createObjectURL(film);
      a.download=name+(variant==null?'':variant?'-B':'-A')+'.mp4';
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
      info.textContent='150 images · téléchargement demandé';
    } catch(e) {info.textContent='Export interrompu · '+e.message}
    finally{controls.forEach(el=>el.disabled=false);canvas.style.pointerEvents=old;render(0);play(true)}
  };
})();
