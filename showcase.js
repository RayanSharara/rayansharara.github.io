(() => {
  const steel = [78, 103, 94];
  const shell = [200, 211, 202];
  const dark = [40, 57, 54];
  const signal = [64, 211, 137];
  const tire = [26, 34, 33];
  const tau = Math.PI * 2;

  // Build closed meshes from horizontal sections. Each face retains its material.
  function loft(mesh, sections, material) {
    const count = sections[0].length;
    for (let row = 1; row < sections.length; row++) {
      for (let i = 0; i < count; i++) {
        const j = (i + 1) % count;
        mesh.push({ points: [sections[row - 1][j], sections[row - 1][i], sections[row][i], sections[row][j]], material });
      }
    }
    mesh.push({ points: sections[0], material });
    mesh.push({ points: [...sections.at(-1)].reverse(), material });
  }

  function box(mesh, x, y, z, w, h, d, material) {
    loft(mesh, [-.5, .5].map(level => [
      [x-w/2,y+h*level,z-d/2], [x+w/2,y+h*level,z-d/2],
      [x+w/2,y+h*level,z+d/2], [x-w/2,y+h*level,z+d/2]
    ]), material);
  }

  function lathe(mesh, x, y, z, levels, material, sides = 16, axis = "y") {
    const sections = levels.map(([height, rx, rz]) =>
      Array.from({length:sides}, (_, index) => {
        const angle = index * tau / sides;
        const a = rx * Math.cos(angle), b = rz * Math.sin(angle);
        return axis === "x" ? [x+height,y-a,z+b] : [x+a,y+height,z+b];
      })
    );
    loft(mesh, sections, material);
  }

  function robotModel() {
    const mesh = [];
    lathe(mesh,0,1.55,0,[[-.48,.32,.24],[-.27,.46,.31],[.18,.61,.33],[.39,.47,.24]],shell);
    box(mesh,0,1.62,.32,.44,.38,.10,dark);
    for (let i=0;i<4;i++) box(mesh,0,1.50+i*.076,.38,.33,.028,.025,steel);
    box(mesh,0,1.84,.36,.16,.024,.046,signal);
    lathe(mesh,0,2,0,[[0,.15,.15],[.21,.15,.15]],steel);
    lathe(mesh,0,2.50,0,[[-.34,.16,.20],[-.23,.27,.24],[.03,.31,.28],[.26,.29,.26],[.37,.18,.16]],shell,20);
    box(mesh,0,2.51,.255,.49,.12,.12,dark);
    box(mesh,0,2.43,.295,.105,.14,.12,shell);
    box(mesh,0,2.32,.25,.22,.022,.079,dark);
    for (const side of [-1,1]) {
      const x=side*.59;
      lathe(mesh,side*.29,2.5,0,[[-.032,.12,.12],[.032,.12,.12]],steel,12,"x");
      box(mesh,side*.15,2.52,.326,.077,.042,.045,signal);
      lathe(mesh,x,1.82,0,[[-.16,.19,.19],[0,.22,.22],[.16,.14,.14]],steel);
      lathe(mesh,side*.68,1.48,0,[[-.23,.099,.108],[.14,.13,.13],[.24,.14,.13]],shell);
      lathe(mesh,side*.68,1.20,0,[[-.075,.105,.105],[.075,.105,.105]],dark);
      lathe(mesh,side*.69,.94,.018,[[-.19,.083,.078],[.19,.13,.12]],shell);
      box(mesh,side*.69,.69,.03,.14,.14,.14,steel);
      for(let i=0;i<4;i++) box(mesh,side*.69+(i-1.5)*.037,.567,.06,.025,.105,.050,shell);
      box(mesh,side*.79,.665,.073,.036,.105,.056,shell);
      box(mesh,side*.22,.96,0,.27,.30,.28,steel);
      lathe(mesh,side*.24,.76,0,[[-.11,.13,.125],[.11,.13,.125]],dark);
      lathe(mesh,side*.24,.55,0,[[-.15,.105,.096],[.12,.135,.125]],shell);
      box(mesh,side*.24,.34,.084,.23,.14,.36,steel);
      box(mesh,side*.24,.46,.102,.072,.18,.023,dark);
    }
    return mesh;
  }

  function carModel() {
    const mesh = [];
    const shape = (w,l,y,offset=0) => [
      [-w*.72,y,offset-l], [w*.72,y,offset-l], [w,y,offset-l*.70], [w,y,offset+l*.72],
      [w*.72,y,offset+l], [-w*.72,y,offset+l], [-w,y,offset+l*.72], [-w,y,offset-l*.70]
    ];
    loft(mesh,[shape(.55,1.07,.67),shape(.66,1.25,.81),shape(.66,1.23,1.04),shape(.61,1.17,1.14)],steel);
    loft(mesh,[shape(.52,.70,1.14,-.12),shape(.38,.43,1.45,-.19)],dark);
    loft(mesh,[shape(.38,.43,1.45,-.19),shape(.36,.40,1.49,-.19)],steel);
    box(mesh,0,.87,1.244,.44,.09,.032,dark);
    for (const side of [-1,1]) {
      box(mesh,side*.38,1.02,1.22,.23,.060,.045,[192,235,213]);
      box(mesh,side*.39,.97,-1.23,.23,.065,.040,[211,89,75]);
      box(mesh,side*.622,1.10,-.19,.040,.035,.17,dark);
      box(mesh,side*.58,1.22,.3,.12,.075,.13,steel);
      for (const z of [-.79,.81]) {
        lathe(mesh,side*.59,.77,z,[[-.13,.26,.26],[.13,.26,.26]],tire,18,"x");
        lathe(mesh,side*.723,.77,z,[[-.014,.16,.16],[.014,.16,.16]],shell,16,"x");
        lathe(mesh,side*.744,.77,z,[[-.013,.075,.075],[.013,.075,.075]],dark,12,"x");
      }
    }
    return mesh;
  }

  function platform(workshop) {
    const mesh=[];
    lathe(mesh,0,0,0,[[-.12,1.18,1.18],[.01,1.18,1.18],[.09,1.06,1.06]],dark,36);
    lathe(mesh,0,0,0,[[.01,1.185,1.185],[.028,1.185,1.185]],signal,36);
    if (workshop) {
      for (const side of [-1,1]) {
        box(mesh,side*.49,.18,0,.24,.13,2.22,steel);
        for(const z of [-.61,.61])box(mesh,side*.53,.12,z,.21,.25,.22,dark);
        for(const z of [-.89,.89])box(mesh,side*.49,.253,z,.23,.021,.10,signal);
      }
    }
    return mesh;
  }

  function mount(canvas) {
    const ctx=canvas.getContext("2d");
    if(!ctx)return;
    const workshop=canvas.dataset.model==="workshop";
    const model=workshop?carModel():robotModel();
    const base=platform(workshop);
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let angle=.57, last=0, time=0, drag=null, frame=0, visible=false;
    let width=1,height=1;

    function draw() {
      ctx.clearRect(0,0,width,height);
      const scale=Math.min(width/(workshop?3.72:3.28),height/(workshop?2.48:3.65));
      const bottom=height*.83;
      const tilt=workshop?.40:.21;
      const tiltSin=Math.sin(tilt),tiltCos=Math.cos(tilt);
      const c=Math.cos(angle),s=Math.sin(angle);
      const float=Math.sin(time*1.6)*.065;
      const level=(workshop?1.65:3.02)*(time%4.4)/4.4;
      const project=([x,y,z])=>[width/2+x*scale,bottom-(y*tiltCos-z*tiltSin)*scale,z*tiltCos+y*tiltSin];
      const rotate=([x,y,z])=>[x*c+z*s,y+float,z*c-x*s];
      const faces=[];
      for (const [mesh,turning] of [[base,false],[model,true]]) {
        for (const {points,material} of mesh) {
          const world=turning?points.map(rotate):points;
          const px=world.map(project);
          const [v,w,u]=px;
          const signed=(w[0]-v[0])*(u[1]-v[1])-(w[1]-v[1])*(u[0]-v[0]);
          if(signed>=0)continue;
          const [o,a,b]=world;
          const dx=a[0]-o[0],dy=a[1]-o[1],dz=a[2]-o[2];
          const ex=b[0]-o[0],ey=b[1]-o[1],ez=b[2]-o[2];
          const nx=dy*ez-dz*ey,ny=dz*ex-dx*ez,nz=dx*ey-dy*ex;
          const light=.58+.40*Math.max(0,(-.4*nx+.8*ny+.45*nz)/(Math.hypot(nx,ny,nz)||1));
          const scan=[];
          if(turning&&!reduced.matches){
            for(let i=0;i<world.length;i++){
              const from=world[i],to=world[(i+1)%world.length];
              if((from[1]<level)===(to[1]<level))continue;
              const fraction=(level-from[1])/(to[1]-from[1]);
              scan.push(project([from[0]+(to[0]-from[0])*fraction,level,from[2]+(to[2]-from[2])*fraction]));
            }
          }
          faces.push({px,depth:px.reduce((sum,p)=>sum+p[2],0)/px.length,material,light,scan});
        }
      }
      const halo=ctx.createRadialGradient(width/2,bottom,0,width/2,bottom,scale*1.7);
      halo.addColorStop(0,"#17bd7430");halo.addColorStop(1,"#17bd7400");
      ctx.fillStyle=halo;ctx.fillRect(0,0,width,height);
      ctx.lineWidth=1;
      for(const radius of [1.27,1.39]){
        ctx.beginPath();ctx.ellipse(width/2,bottom+2,scale*radius,scale*radius*tiltSin,0,0,tau);
        ctx.strokeStyle=radius===1.27?"#5dffc585":"#51db9645";ctx.stroke();
      }
      faces.sort((a,b)=>a.depth-b.depth);
      for(const {px,material,light,scan} of faces){
        ctx.beginPath();
        for(const [i,[x,y]] of px.entries())i?ctx.lineTo(x,y):ctx.moveTo(x,y);
        ctx.closePath();
        ctx.fillStyle="rgb("+material.map((v,i)=>Math.round(v*light+(i===1?8:0))).join(",")+")";
        ctx.fill();
        if(scan.length===2){
          ctx.beginPath();ctx.moveTo(scan[0][0],scan[0][1]);ctx.lineTo(scan[1][0],scan[1][1]);
          ctx.strokeStyle="#a2ffd4";ctx.shadowColor="#4cff9c";ctx.shadowBlur=5;ctx.stroke();ctx.shadowBlur=0;
        }
      }
    }

    function tick(now) {
      frame=0;
      const elapsed=last?Math.min((now-last)/1000,.05):0;
      last=now;
      time+=elapsed;
      if(!drag)angle=(angle+elapsed*tau/14)%tau;
      draw();
      schedule();
    }
    function schedule(){
      if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
    }
    function refresh(){
      cancelAnimationFrame(frame);frame=0;last=0;
      draw();schedule();
    }
    new ResizeObserver(([entry])=>{
      width=entry.contentRect.width;height=entry.contentRect.height;
      const dpr=Math.min(devicePixelRatio||1,2);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      draw();
    }).observe(canvas);
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh();}).observe(canvas);
    document.addEventListener("visibilitychange",refresh);
    reduced.addEventListener("change",refresh);
    canvas.addEventListener("pointerdown",event=>{
      if(drag||event.button!==0)return;
      drag={id:event.pointerId,x:event.clientX};
      canvas.setPointerCapture(event.pointerId);
      canvas.classList.add("is-dragging");
    });
    canvas.addEventListener("pointermove",event=>{
      if(drag?.id!==event.pointerId)return;
      angle+=(event.clientX-drag.x)*.014;drag.x=event.clientX;draw();
    });
    canvas.addEventListener("lostpointercapture",()=>{drag=null;canvas.classList.remove("is-dragging");schedule();});
    canvas.addEventListener("keydown",event=>{
      if(event.key!=="ArrowLeft"&&event.key!=="ArrowRight")return;
      event.preventDefault();angle+=event.key==="ArrowLeft"?-.23:.23;draw();
    });
  }

  document.querySelectorAll(".showcase canvas").forEach(mount);
})();
