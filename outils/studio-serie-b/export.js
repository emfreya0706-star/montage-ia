// Multiplexeur MP4 du studio V32 (#25), cadence rationnelle et dimensions du plan.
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
  function mp4(frames,keys,cfg,width,height,[num,den]) {
    const z=bytes, u=(...v)=>integers(4,v), w=(...v)=>integers(2,v);
    const box=(tag,...p)=>cat(u(8+p.reduce((s,v)=>s+v.length,0)),b(tag),...p);
    const full=(tag,...p)=>box(tag,u(0),...p);
    const ftyp=box('ftyp',b('isom'),u(512),b('isomiso2avc1mp41'));
    const matrix=u(65536,0,0,0,65536,0,0,0,1073741824);
    const mvhd=full('mvhd',u(0,0,num,den*frames.length,65536),w(256,0),z(8),matrix,z(24),u(2));
    const tkhd=box('tkhd',u(7,0,0,1,0,den*frames.length),z(16),matrix,u(width*65536,height*65536));
    const mdhd=full('mdhd',u(0,0,num,den*frames.length),w(0x55c4,0));
    const hdlr=full('hdlr',u(0),b('vide'),z(12),b('VideoHandler\0'));
    const dinf=box('dinf',full('dref',u(1),box('url ',u(1))));
    const avc=box('avc1',z(6),w(1),z(16),w(width,height),u(72*65536,72*65536,0),w(1),z(32),w(24,65535),box('avcC',cfg));
    function moov(pos){
    let stbl=box('stbl',full('stsd',u(1),avc),full('stts',u(1,frames.length,den)),full('stss',u(keys.length,...keys)),full('stsc',u(1,1,frames.length,1)),full('stsz',u(0,frames.length,...frames.map(f=>f.length))),full('stco',u(1,pos)));
    let minf=box('minf',box('vmhd',u(1),z(8)),dinf,stbl);
    return box('moov',mvhd,box('trak',tkhd,box('mdia',mdhd,hdlr,minf)))}
    return new Blob([ftyp,moov(ftyp.length+moov(0).length+8),box('mdat',...frames)],{type:'video/mp4'});
  }

  async function exportFilm(canvas,plan,draw,progression=()=>{}) {
    const {w:width,h:height,hz:[num,den],frames:{length:nb}}=plan;
    if(!window.VideoEncoder || !window.VideoFrame) throw Error('Encodage indisponible. Ouvrir dans Chrome récent ou exporter les images PNG.');
    const profile={codec:'avc1.640028',width,height,framerate:num/den,bitrate:9200000,
      hardwareAcceleration:'prefer-software',latencyMode:'realtime',avc:{format:'avc'}};
    if(!(await VideoEncoder.isConfigSupported(profile)).supported) throw Error('Encodage AVC indisponible sur cet appareil.');
    await document.fonts.ready;
    const frames=[],keys=[];
    const time=i=>Math.round(i*1e6*den/num);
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
      for(let i=0;i<nb;i++){
        draw(i);
        const video=new VideoFrame(canvas,{timestamp:time(i),duration:time(i+1)-time(i)});
        try{enc.encode(video,{keyFrame:i%60===0})}finally{video.close()}
        if(i%10===9){await enc.flush();if(fault)throw fault;progression(i+1,nb)}
      }
      await enc.flush();if(fault)throw fault;
      if(!cfg || !cfg.length || frames.length!==nb || keys[0]!==1)throw Error('Séquence AVC incomplète.');
      return mp4(frames,keys,cfg,width,height,[num,den]);
    } finally { if(enc.state!=='closed')enc.close(); }
  }

  SerieB.exportFilm=exportFilm;
})();
