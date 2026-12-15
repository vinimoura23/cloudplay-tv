// Starfall: fixed 960 × 400 playfield. All velocities are in units per second.
window.createStarfall = function createStarfall() {
  const W = 960, H = 400, tau = Math.PI * 2;
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const field = document.createElement('canvas');
  field.width = W;
  field.height = H;
  const bg = field.getContext('2d');
  function polygon(c, points, fill) {
    c.beginPath();
    points.forEach(([x,y]) => c.lineTo(x,y));
    c.closePath();
    c.fillStyle = fill;
    c.fill();
  }
  function disk(c,x,y,r,color) {
    c.beginPath();
    c.arc(x,y,r,0,tau);
    c.fillStyle = color;
    c.fill();
  }

  // Bake the landscape once. Only the foreground and stars move.
  const sky = bg.createLinearGradient(0,0,0,H);
  ['#060c26','#222058','#833b89','#fa7868'].forEach((color,i) => sky.addColorStop(i/3,color));
  bg.fillStyle = sky;
  bg.fillRect(0,0,W,H);
  const glow = bg.createRadialGradient(681,157,15,681,157,260);
  glow.addColorStop(0,'#ffc581ad');
  glow.addColorStop(1,'#fa62aa00');
  bg.fillStyle = glow;
  bg.fillRect(0,0,W,H);
  for (let i=0;i<300;i++) {
    bg.fillStyle = i%6 ? '#f2dbff66' : '#fff';
    bg.fillRect(Math.random()*W,Math.random()*H,1.3,1.3);
  }
  // Small cached planet sprites drift past at independent depths.
  const planets = ['#edb183','#70bfc3','#bc96e4'].map((tint,index)=>{
    const sprite=document.createElement('canvas');
    sprite.width=420; sprite.height=300;
    const c=sprite.getContext('2d');
    const g=c.createRadialGradient(164,110,6,220,150,130);
    g.addColorStop(0,tint); g.addColorStop(1,'#20203d');
    disk(c,210,150,83-index*12,g);
    disk(c,231,156,68-index*10,'#171a3838');
    if(index===0) {
      c.beginPath();c.ellipse(210,150,163,24,-.3,0,tau);
      c.strokeStyle='#f7c9a298';c.lineWidth=5;c.stroke();
    }
    return sprite;
  });

  let best = 0, run, last, direction, target;
  const held = new Set();
  const stars = Array.from({length:64},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random()}));
  function release() {
    held.clear();
    direction = [0,0];
    target = null;
    last = null;
  }
  function reset() {
    release();
    run = {x:164,y:200,vx:0,vy:0,time:0,bonus:0,combo:0,hp:3,immune:0,pulse:0,cool:0,
      fireCooldown:0,bullets:[],debris:[],objects:[],nextRock:1.2,nextGem:2.6};
    for (const [x,y,r] of [[454,65,25],[675,275,29],[918,134,23]]) spawn(x,y,r,false);
    for (let i=0;i<4;i++) spawn(366+45*i,196-13*i,11,true);
  }
  function spawn(x,y,r,gem) {
    const shape = [];
    for(let i=0;i<9;i++) {
      const a=i*tau/9, d=r*(.82+Math.random()*.25);
      shape.push([Math.cos(a)*d,Math.sin(a)*d]);
    }
    run.objects.push({x,y,r,gem,shape,spin:Math.random()*tau});
  }
  function burst(o,color) {
    for(let i=0;i<11;i++) {
      const a=i*tau/11, speed=45+Math.random()*135;
      run.debris.push({x:o.x,y:o.y,vx:Math.cos(a)*speed-45,vy:Math.sin(a)*speed,life:.38,color});
    }
  }
  function pulse() {
    if (!run.hp) { reset(); return; }
    if (run.cool>0) return;
    run.cool=4;
    run.pulse=.5;
    run.immune=Math.max(.6,run.immune);
    run.objects=run.objects.filter(o=>{
      if(o.gem || Math.hypot(o.x-run.x,o.y-run.y)>230) return true;
      burst(o,'#ffac64');
      run.bonus+=30;
      return false;
    });
  }
  function fire() {
    if(!run.hp || run.fireCooldown>0) return false;
    run.bullets.push({x:run.x+27,y:run.y});
    run.bullets=run.bullets.slice(-30);
    run.fireCooldown=.16;
    return true;
  }
  function step(dt) {
    const s=run;
    s.time+=dt;
    const speed=166+Math.min(164,s.time*4.5);
    const dx=direction[0]+Number(held.has('ArrowRight'))-Number(held.has('ArrowLeft'));
    const dy=direction[1]+Number(held.has('ArrowDown'))-Number(held.has('ArrowUp'));
    if (dx || dy) target=null;
    const norm=Math.max(1,Math.hypot(dx,dy));
    const ux=target ? clamp((target.x-s.x)*9,-392,392) : dx*355/norm;
    const uy=target ? clamp((target.y-s.y)*9,-392,392) : dy*355/norm;
    const ease=1-Math.exp(-dt*15);
    s.vx+=(ux-s.vx)*ease;
    s.vy+=(uy-s.vy)*ease;
    s.x=clamp(s.x+s.vx*dt,35,W-42);
    s.y=clamp(s.y+s.vy*dt,24,H-24);
    for(const key of ['cool','pulse','immune','fireCooldown']) s[key]=Math.max(0,s[key]-dt);
    if (s.time>=s.nextRock) {
      spawn(W+32,40+Math.random()*320,18+Math.random()*16,false);
      s.nextRock+=Math.max(.51,1.05-s.time*.014);
    }
    if (s.time>=s.nextGem) {
      const y=76+Math.random()*240;
      for(let i=0;i<4;i++) spawn(W+14+i*43,y+Math.sin(i)*26,11,true);
      s.nextGem+=2.9;
    }
    for (const star of stars) star.x=(star.x+W-speed*star.z*dt*.7)%W;
    s.bullets=s.bullets.filter(b=>{
      b.x+=dt*820;
      if(b.x>W+20) return false;
      const hit=s.objects.find(o=>!o.gem && !o.destroyed && Math.hypot(o.x-b.x,o.y-b.y)<o.r+6);
      if(!hit) return true;
      hit.destroyed=true;
      burst(hit,'#ffc786');
      s.bonus+=35;
      return false;
    });
    s.objects=s.objects.filter(o=>{
      if(o.destroyed) return false;
      o.x-=dt*speed;
      o.spin+=dt*.72;
      if(o.x < -o.r) return false;
      if(!s.hp || Math.hypot(o.x-s.x,o.y-s.y)>o.r+(o.gem?18:8)) return true;
      if(o.gem) {
        s.combo=Math.min(5,s.combo+1);
        s.bonus+=20*s.combo;
        burst(o,'#87fffc');
      } else if (!s.immune) {
        s.hp--;
        s.combo=0;
        s.immune=1.4;
        burst(o,'#ff7447');
      } else return true;
      return false;
    });
    s.debris=s.debris.filter(d=>{
      d.x+=d.vx*dt; d.y+=d.vy*dt; d.life-=dt;
      return d.life>0;
    });
  }

  function draw(canvas,ts,paused) {
    const c=canvas.getContext('2d');
    const s=run;
    let dt=last == null ? 0 : clamp((ts-last)/1000,0,.1);
    last=ts;
    while (dt>0 && !paused && s.hp) {
      const slice=Math.min(dt,1/60);
      step(slice);
      dt-=slice;
    }
    c.drawImage(field,0,0);
    const sector=Math.floor(s.time/30)%3;
    c.fillStyle=['#5d2d772c','#08727432','#9d38422b'][sector];
    c.fillRect(0,0,W,H);
    planets.forEach((sprite,i)=>{
      const span=W+420;
      const x=((790+i*440-s.time*(14+i*10))%span+span)%span-210;
      const y=18+i*68-(s.y-H/2)*.04;
      c.drawImage(sprite,x,y);
    });
    c.strokeStyle='#b1ff58';c.lineWidth=4;
    for(const b of s.bullets) {
      c.beginPath();c.moveTo(b.x-14,b.y);c.lineTo(b.x+8,b.y);c.stroke();
      disk(c,b.x+8,b.y,2,'white');
    }
    c.fillStyle='#ffffffa0';
    for (const star of stars) c.fillRect(star.x,star.y,1+star.z*8,1.2);
    for (const o of s.objects) {
      c.save(); c.translate(o.x,o.y);
      if(o.gem) {
        disk(c,0,0,18,'#0aefff26');
        polygon(c,[[0,-14],[10,0],[0,14],[-10,0]],'#56fff8');
        polygon(c,[[0,-11],[0,10],[-8,0]],'white');
        polygon(c,[[0,0],[9,0],[0,12]],'#129cdc');
      } else {
        c.rotate(o.spin);
        polygon(c,o.shape,'#332339');
        c.lineWidth=2.4; c.strokeStyle='#ff9967'; c.stroke();
        for(let i=0;i<9;i++) polygon(c,[o.shape[i],o.shape[(i+1)%9],[4,-5]],['#763c50','#462542','#bd5749','#512a44'][i%4]);
        disk(c,-4,2,o.r*.34,'#342038');
        disk(c,6,-9,o.r*.17,'#342038');
      }
      c.restore();
    }
    for (const d of s.debris) {
      c.fillStyle=d.color;
      c.fillRect(d.x,d.y,3,3);
    }
    c.save(); c.translate(s.x,s.y);
    if(s.pulse>0) {
      disk(c,0,0,230*(1-s.pulse*2),'#9bf00b14');
      c.strokeStyle='#c8ff75'; c.lineWidth=3; c.stroke();
    }
    if(s.immune>0) {
      disk(c,0,0,32,'#70dfff44');
      c.strokeStyle='#95f4ff'; c.lineWidth=2; c.stroke();
    }
    c.rotate(s.vy*.0009);
    polygon(c,[[-15,-6],[-70-Math.sin(s.time*40)*12,0],[-15,6]],'#25eaffb0');
    polygon(c,[[-15,-3],[-49,0],[-15,3]],'white');
    polygon(c,[[-23,-21],[28,0],[-23,21],[-15,0]],'#b1fe50');
    polygon(c,[[-22,-10],[31,0],[-22,10],[-14,0]],'#17294b');
    polygon(c,[[-13,-8],[31,0],[-13,8]],'#f0f7ff');
    polygon(c,[[-7,-5],[15,0],[-7,5]],'#087db6');
    c.restore();
    if (!s.hp) {
      c.fillStyle='#090c20bf'; c.fillRect(0,0,W,H);
      c.textAlign='center'; c.fillStyle='white'; c.font='bold 32px Segoe UI';
      c.fillText('Fim da rodada',W/2,186);
      c.fillStyle='#c3ff70'; c.font='bold 19px Segoe UI';
      c.fillText('A / OK para jogar de novo',W/2,225);
    }
    const score=Math.floor(s.time*10)+s.bonus;
    best=Math.max(best,score);
    const labels={points:score, best, combo:'×'+Math.max(s.combo,1), lives:'♥'.repeat(s.hp)+'♡'.repeat(3-s.hp),
      pulse:s.cool>0 ? Math.ceil(s.cool)+' s' : 'Pronto'};
    for(const [key,value] of Object.entries(labels)) {
      const label=canvas.parentNode.querySelector('[data-sf="'+key+'"]');
      if (label && label.textContent!==String(value)) label.textContent=value;
    }
  }

  reset();
  return { reset, release, pulse, fire, draw,
    key(key,down) { if(down) held.add(key); else held.delete(key); },
    axis(x,y) { direction=[x,y]; },
    aim(x,y) { target={x:x*W,y:y*H}; },
  };
};
