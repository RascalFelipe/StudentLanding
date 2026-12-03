window.AtlasTravel = (() => {
  const {locations, state, icon}=Atlas;
  const $=s=>document.querySelector(s), field=$('#travel'), board=$('#board'), party=$('#party'), signal=$('#signal'), world=$('#mundo');
  const clamp=(n,lo=0,hi=1)=>Math.min(hi,Math.max(lo,n));
  const stops=[
    [[.30,.927],[.255,.875],[.198,.822],[.184,.788],[.212,.75],[.269,.72],[.301,.688]],
    [[.301,.688],[.334,.66],[.402,.647],[.49,.635],[.541,.607],[.553,.58]],
    [[.553,.58],[.59,.551],[.65,.542],[.695,.518]],
    [[.695,.518],[.72,.506],[.76,.502],[.80,.503],[.833,.513],[.855,.514]],
    [[.855,.514],[.80,.501],[.771,.482],[.791,.452],[.791,.439],[.75,.414],[.76,.391],[.86,.354],[.90,.328],[.87,.302],[.81,.281],[.83,.262],[.88,.245],[.852,.224],[.889,.188],[.911,.174]]
  ];
  const waves=[
    [[.40,.995],[.32,.91],[.20,.86],[.17,.8],[.26,.738]],[[.26,.738],[.40,.676],[.52,.623],[.54,.588],[.48,.554]],
    [[.48,.554],[.409,.527],[.395,.509],[.444,.49],[.525,.484]],[[.525,.484],[.623,.476],[.702,.485],[.748,.515],[.818,.551]],
    [[.818,.551],[.86,.492],[.858,.39],[.813,.291],[.765,.219],[.748,.134]]
  ];
  function sampleRoute(parts){
    let total=0;
    const segments=parts.map(list=>{
      const samples=[{x:list[0][0],y:list[0][1],len:0}];let length=0;
      for(let i=0;i<list.length-1;i++){
        const a=list[Math.max(0,i-1)], b=list[i], c=list[i+1], d=list[Math.min(list.length-1,i+2)];
        for(let n=1;n<=12;n++){
          const t=n/12,u=t*t,w=u*t;
          const coords=[0,1].map(k=>.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*u+(-a[k]+3*b[k]-3*c[k]+d[k])*w));
          const last=samples[samples.length-1];length+=Math.hypot((coords[0]-last.x)*1.777,coords[1]-last.y);
          samples.push({x:coords[0],y:coords[1],len:length});
        }
      }
      const start=total;total+=length;return {samples,length,start};
    });
    const points=segments.flatMap((s,i)=>i?s.samples.slice(1):s.samples);
    const d=points.map((p,i)=>(i?'L':'M')+(p.x*1000).toFixed(2)+' '+(p.y*1000).toFixed(2)).join(' ');
    return {segments,total,d};
  }
  const routes={jornada:sampleRoute(stops),cyberpunk:sampleRoute(waves)};
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let ratio=0,width=0,height=0,current=-1,travelFrame=0,broadcastFrame=0,stopWalkTimer=0,prevX=0,goTo;
  const locationsCity=waves.map(a=>a[a.length-1]);
  function pointAt(p){
    const route=routes[state.mode==='cyberpunk'?'cyberpunk':'jornada'];
    const s=Math.min(4,Math.floor(clamp(p)*5)), path=route.segments[s];
    const length=(p>=1?1:p*5-s)*path.length, samples=path.samples;
    let i=samples.findIndex(s=>s.len>=length);if(i<1)i=1;
    const a=samples[i-1],b=samples[i],t=clamp((length-a.len)/(b.len-a.len||1));
    return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,fraction:(path.start+length)/route.total};
  }
  function makeMarkers(){
    const city=state.mode==='cyberpunk';
    $('#places').innerHTML=locations.slice(1).map((p,i)=>{
      const [x,y]=city?locationsCity[i]:p.xy;
      return `<button type="button" class="place place-${p.id}" data-marker="${p.id}" style="left:${100*x}%;top:${100*y}%" aria-label="${(city?p.city:p.map)===Atlas.apps[p.id].name?Atlas.apps[p.id].name:(city?p.city:p.map)+' · '+Atlas.apps[p.id].name}"><span class="pin"><i>${icon(p.icon)}</i></span><span class="pin-name">${city?p.city:p.map}</span></button>`;
    }).join('');
    const d=routes[city?'cyberpunk':'jornada'].d;
    for(const id of ['#route-line','#route-shadow','#route-done'])$(id).setAttribute('d',d);
  }
  function updateNarration(index){
    current=index;
    const p=locations[index],city=state.mode==='cyberpunk';
    $('#location').textContent=city?p.city:p.map;
    $('#line').textContent=city?Atlas.transmissions[index].voice:p.line;
    if(city){
      const words=Atlas.transmissions[index].title;
      const heading=$('#world-name');heading.innerHTML=words[0]+' <em>'+words[1]+'</em>';
      if(!reduce.matches&&heading.animate)heading.animate([{opacity:.24,transform:'translateX(-13px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'});
      $('#area-label').textContent=index===0?'Rede de transmissão':p.city;
    }
    $('#speaker-role').textContent=city?'Em transmissão':'Seu guia';
    $('#follow span').textContent=city&&index===0?'Sintonizar o guia':p.action;
    $('#dial-station').textContent=p.city;
    document.querySelectorAll('[data-marker]').forEach(b=>{
      b.classList.toggle('near',b.dataset.marker===p.id);
      b.classList.toggle('visited',state.seen.has(b.dataset.marker));
      const neighbor=locations[Math.min(index+1,5)].id===b.dataset.marker;
      b.classList.toggle('next-relay',neighbor);
    });
  }
  function paint(p,force=false){
    if(state.mode==='computador'||!width||!height)return;
    const city=state.mode==='cyberpunk',visualP=reduce.matches?Math.round(p*5)/5:p,pos=pointAt(visualP),narrow=width<690;
    const factor=reduce.matches?1:city?(narrow?1.22:1.11)+p*.29:1+(narrow?.077:.13)*p;
    const w=Math.max(width,height*1.777)*factor, h=w/1.777;
    let cx=narrow?(.42+.58*Math.min(1,visualP*4))*(pos.x-.36)+.36: .5+(pos.x-.5)*Math.min(1,visualP*3);
    let cy=.5+(pos.y-.55)*(narrow?.20:.52)*Math.min(1,visualP*3);
    if(city){cx=narrow?pos.x:.48+(pos.x-.5)*.9;cy=.54+(pos.y-.65)*.25;}
    const dx=clamp(width*.5-cx*w,width-w,0),dy=clamp(height*.5-cy*h,height-h,0);
    board.style.width=w+'px';board.style.height=h+'px';board.style.transform='translate3d('+dx+'px,'+dy+'px,0)';
    const el=city?signal:party;el.style.left=(pos.x*100)+'%';el.style.top=(pos.y*100)+'%';
    $('#route-done').style.strokeDasharray=pos.fraction+' 1';
    if(!force&&Math.abs(p-ratio)>.00012){
      if(!city){party.classList.toggle('left',pos.x<prevX);party.classList.add('walking');clearTimeout(stopWalkTimer);stopWalkTimer=setTimeout(()=>party.classList.remove('walking'),135);}
    }
    prevX=pos.x;ratio=p;
    $('#mundo').style.setProperty('--progress',p.toFixed(4));
    const index=Math.min(5,Math.floor(p*5+.39));
    if(index!==current||force)updateNarration(index);
    const slider=$('#frequency');slider.value=Math.round(p*1000);slider.setAttribute('aria-valuetext',locations[index].city);
    $('#map-caption').classList.toggle('compact',!city&&p>.095);
    $('#travel-tip').classList.toggle('gone',p>.04);
  }
  const maxScroll=()=>Math.max(0,field.scrollHeight-field.clientHeight);
  function setRatio(p){field.scrollTop=clamp(p)*maxScroll();paint(clamp(p));}
  function stop(){
    if(travelFrame)cancelAnimationFrame(travelFrame);travelFrame=0;
    if(broadcastFrame)cancelAnimationFrame(broadcastFrame);broadcastFrame=0;
    $('#broadcast').setAttribute('aria-pressed','false');$('#broadcast span').textContent='Reproduzir trajeto';
  }
  function playTransmission(){
    if(broadcastFrame){stop();return;}
    stop();if(ratio>.999)setRatio(0);
    const from=ratio,to=Math.min(1,(Math.floor(from*5+.015)+1)/5);
    if(reduce.matches){setRatio(to);return;}
    const start=performance.now(),ms=1600+9500*(to-from);
    $('#broadcast').setAttribute('aria-pressed','true');$('#broadcast span').textContent='Pausar trajeto';
    function tune(now){
      const t=clamp((now-start)/ms);setRatio(from+(to-from)*(t*t*(3-2*t)));
      if(t<1)broadcastFrame=requestAnimationFrame(tune);else stop();
    }
    broadcastFrame=requestAnimationFrame(tune);
  }
  function move(to,done){
    stop();const from=ratio,dist=Math.abs(to-from);
    if(reduce.matches||dist<.002){setRatio(to);done?.();return;}
    const ms=380+660*Math.sqrt(dist),start=performance.now();
    function advance(now){
      const t=clamp((now-start)/ms), eased=t*t*(3-2*t);
      setRatio(from+(to-from)*eased);
      if(t<1)travelFrame=requestAnimationFrame(advance);else{travelFrame=0;done?.();}
    }
    travelFrame=requestAnimationFrame(advance);
  }
  function size(){
    if(state.mode==='computador')return;
    const mobile=matchMedia('(max-width: 46rem)').matches;
    world.style.setProperty('--dialogue-space',mobile?$('#dialogue').offsetHeight+'px':'0px');
    width=field.clientWidth;height=field.clientHeight;
    $('#travel-tip span').textContent=(mobile?'Deslize':'Role')+(state.mode==='cyberpunk'?' para sintonizar':' para caminhar');
    world.style.setProperty('--field-h',height+'px');
    world.style.setProperty('--scroll-space',Math.round(Math.max(1050,height*2.35))+'px');
    const p=ratio;field.scrollTop=p*maxScroll();paint(p,true);
  }
  function switchWorld(p=ratio){
    current=-1;stop();makeMarkers();ratio=p;size();setRatio(p);
  }
  function init(open){
    goTo=open;
    $('#places').addEventListener('click',e=>{const place=e.target.closest('[data-marker]');if(place)goTo(place.dataset.marker);});
    $('#follow').addEventListener('click',()=>goTo(locations[Math.max(1,current)].id));
    field.addEventListener('scroll',()=>{if(state.mode!=='computador')paint(clamp(field.scrollTop/(maxScroll()||1)));},{passive:true});
    for(const type of ['wheel','touchstart','keydown'])field.addEventListener(type,stop,{passive:true});
    $('#frequency').addEventListener('input',e=>{stop();setRatio(Number(e.target.value)/1000);});
    $('#broadcast').addEventListener('click',playTransmission);
    reduce.addEventListener('change',()=>{stop();refresh();});
    const observer=new ResizeObserver(size);observer.observe(world);observer.observe($('#dialogue'));
  }
  function position(id){const p=locations.find(s=>s.id===id);return p?.at??ratio;}
  function refresh(){if(state.mode!=='computador')paint(ratio,true);}
  return {init,move,stop,position,refresh,switchWorld,progress:()=>ratio};
})();
