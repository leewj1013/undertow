
const assets={"01-neoul":"01-neoul.webp","01-old-town":"01-old-town.webp","02-jipgedeung":"02-jipgedeung.webp","02-wind-farm":"02-wind-farm.webp","03-floodgate":"03-floodgate.webp","03-imugi":"03-imugi.webp","cover":"cover.webp","enemy-mine":"enemy-mine.webp","enemy-scout":"enemy-scout.webp","enemy-turret":"enemy-turret.webp","enemy4-main":"enemy4-main.webp","enemy4":"enemy4.webp","enemy5-main":"enemy5-main.webp","enemy5":"enemy5.webp","enemy6-main":"enemy6-main.webp","enemy6":"enemy6.webp","enemyFx21":"enemyFx21.webp","fleet1":"fleet1.webp","fleet2":"fleet2.webp","fleet3":"fleet3.webp","fx20":"fx20.webp","haejin18-ship":"haejin18-ship.webp","haejin18":"haejin18.webp","narin-ship":"narin-ship.webp","narin":"narin.webp","route1":"route1.webp","route2":"route2.webp","route3":"route3.webp","seoha-ship":"seoha-ship.webp","seoha":"seoha.webp","sol18-ship":"sol18-ship.webp","sol18":"sol18.webp","taeo-ship":"taeo-ship.webp","taeo":"taeo.webp","yul18-ship":"yul18-ship.webp","yul18":"yul18.webp","zone4-main":"zone4-main.webp","zone4":"zone4.webp","zone5-main":"zone5-main.webp","zone5":"zone5.webp","zone6-main":"zone6-main.webp","zone6":"zone6.webp"}
const art=id=>'url("'+(assets?assets[id]:id+'.png')+'")'
const pilots=[['seoha','서하','제비','균형형','확산탄','역류파','탄막을 가까운 적에게 되돌린다.'],['taeo','태오','작살','화력형','관통포','용골 관통','반사한 탄을 한 줄로 모아 장갑을 뚫는다.'],['narin','나린','해파리','기동형','추적 드론','달무리','탄을 궤도에 모은 뒤 가장 큰 적을 추적한다.']]
const areas=[['01-old-town','01-neoul','잠긴 구도심','너울','날개 포대를 부수세요. 청록색으로 변한 핵은 피해를 두 배로 받습니다.'],['02-wind-farm','02-jipgedeung','해상 풍력단지','집게등','레이저를 피해 한쪽 집게부터 파괴하세요.'],['03-floodgate','03-imugi','해온 대수문','이무기','몸통 포대 세 개를 먼저 부수고 이마를 노리세요.']]
let page=0,p=0,s=0
const outer=[
 ['유빙 해협','흰 항적','대피선이 수문을 통과했지만 북쪽 항로가 얼어붙었습니다. 관측소를 점거한 범고래 잠항정을 저지하세요.','빙로 개척','갑작스러운 결빙이다. 부표를 따라 북상하라.','온도 기록을 복구했다. 급랭 신호는 화산섬에서 온다.','빙하의 사냥꾼','양쪽 지느러미를 파괴하고 어뢰를 유인하세요.'],
 ['화산 공업항','불의 배관','해저 열교환기가 바다의 열을 빨아들여 상공으로 쏘아 올립니다. 용광로의 쌍포를 끊고 송전을 막으세요.','동력 차단','해수 온도 급락의 원인은 항구의 열교환기다.','송전탑이 보인다. 하늘의 기상 병기가 목표다.','제련소의 문지기','쌍포의 포격선을 피해 용광로를 공격하세요.'],
 ['천공 요새','마지막 저기압','풍향을 조종하던 기상 관제기가 폭풍을 만들고 있습니다. 날개 제어부와 광륜을 부수고 폭풍의 눈을 잠재우세요.','폭풍 해제','대피선 앞에 거대한 폭풍벽이 생겼다. 관제기를 찾아라.','폭풍의 눈에 도달했다. 이제 귀환 항로를 되찾자.','폭풍의 설계자','날개 두 곳과 광륜을 파괴한 뒤 중앙 보석을 노리세요.']
]
areas.push(...outer.map((r,i)=>['zone'+(4+i)+'-main','enemy'+(4+i)+'-main',r[0],['백야','불가살','일륜'][i],r[7]]))
const app=document.querySelector('#app'),stage=document.querySelector('#stage'),nav=document.querySelector('nav')
document.documentElement.style.setProperty('--art',art('cover'))
pilots.push(['yul18','율','빙창','제어형','쌍열 냉각포','빙점','관통탄을 펼치고 적탄의 속도를 낮춘다.'],['haejin18','해진','홍련','폭격형','폭발 로켓','화산비','유도 로켓을 연속 발사해 주변 적까지 타격한다.'],['sol18','솔','비취','회피형','회전 칼날','월광진','칼날을 회수하고 방어막으로 적탄을 지운다.'])
pilots.forEach(([id],i)=>document.documentElement.style.setProperty('--f'+i,art(id)))
function go(label,n){return '<button class="go" onclick="show('+n+')">'+label+'　›</button>'}
function face(i){if(i>=3)return '<div class="portrait new18" style="--face:var(--f'+i+')"></div>';return '<div class="portrait" style="background-position:98% '+[82,82,75][i]+'%;--face:var(--f'+i+')"></div>'}
function img(id,x,y,w,cls=''){return '<img alt="'+id+'" class="'+cls+'" src="'+(assets?assets[id]:id+'.png')+'" style="width:'+w+'%;left:'+x+'%;top:'+y+'%">'}
function bar(v){return '<div class="bar"><i style="width:'+v+'%"></i></div>'}
function choose(i){p=i;show(1)}
stage.onchange=()=>{s=stage.selectedIndex;show(page)}
function show(n){
resetControls();page=n;if(special()&&n<=2)s=mission()[2];if(n<2){s=special()?mission()[2]:Math.max(0,stage.selectedIndex-1)%3+(stage.selectedIndex>6?3:0);checkpoint=null}$('level').disabled=stage.disabled=n>=2;nav.innerHTML=n>=2?"":guide()
let [id,name,ship,type,gun,skill,desc]=pilots[p],[sea,foe,area,boss,hint]=areas[s]
app.style.setProperty('--sea',art(sea))
if(!n)home15()
else if(n===1)select15()

else if(n===2) start()
else if(n>=4)storyScreen(n)
else if(special())specialReport()
else {settle();rankRun();if(campaign())report();else result()}
 refreshGold()
 syncAudio()
}
function guide(){if(special())return "<b>"+mission()[0]+"</b>　"+mission()[1];if(matchMedia("(pointer:coarse),(max-aspect-ratio:1/1)").matches)return "<span>드래그로 이동　·　저속 이동 버튼으로 정밀 조준　·　자동 사격</span>";return "<span>"+mode().label+"　·　내구도 "+mode().hp+"　·　적탄 속도 "+Math.round(mode().speed*100)+"%</span>　"+ '<span><b>'+ (practice()?areas[s][3]+' · 최대 강화 연습':campaign()?'여섯 항로를 돌파하세요':'60초 생존') +'</b>　방향키 / WASD 이동　·　Shift 저속　·　Space 반격　·　Esc 일시정지</span>'}
const $=id=>document.getElementById(id)
const atlasIds=['enemyFx21','fx20','zone4','zone5','zone6','enemy4','enemy5','enemy6','fleet1','fleet2','fleet3','route1','route2','route3']
const keys=new Set(), pictures={}, types=['enemy-scout','enemy-mine','enemy-turret']
let g,ctx,drag,last=0,carry=0
for(const id of [...atlasIds,...types,...pilots.map(a=>a[0]),...areas.map(a=>a[1]),...areas.map(a=>a[0]),...pilots.map(a=>a[0]+'-ship')]){
 const image=new Image()
 image.src=assets?assets[id]:id+'.png'
 pictures[id]=image
}
function resetControls(){keys.clear();drag=null;carry=0;last=0}
function start(){
 const [id,name,ship,type,gun,skill]=pilots[p]
 g={fields:[],frost:0,impacts:[],shatter:0,assemble:0,muzzle:0,base:0,hits:0,precise:false,chain:0,window:0,peak:0,cut:0,kick:0,blazes:[],labels:[],gear:practice()||rush()?{P:3,M:4,S:3,U:2}:{P:1,M:0,S:0,U:0},defeated:0,side:1,reload:.5,items:[],x:200,y:465,t:0,hp:mode().hp,shield:1.5,energy:practice()?100:10*part16(2),score:0,kills:0,near:0,casts:0,fire:0,wave:0,next:.35,enemies:[],shots:[],bullets:[],fx:[],orbit:[],beam:0,flash:0,paused:false,tip:0,slow:false}
 app.innerHTML=`<div class="play"><aside><small>FLIGHT　/　0${s+1}</small><div class="mobile"><small>점수</small><div id="score" class="stat"></div></div>${face(p)}<h3>${name} · ${ship}</h3><p>${gun}　 /　자동 사격</p><b class="mobile" id="lives"></b>${gearPanel()}<div id="charge" class="mobile rule"><label>${skill}　<b id="energy"></b></label>${bar(0)}</div><p id="status" class="muted"></p></aside>
 <div class="field"><canvas id="field" width="800" height="1124" aria-label="비행 전장"></canvas>${alertPanel()}<div id="veil" hidden><h3>일시정지</h3><p>육각형 보급품에 접근하면 자동 획득합니다.<br>P 주무기 · M 미사일(4단계) · S 보호막(최대 3회)<br>금빛 해골은 엘리트 · 격추 시 강화 보급<br>H 내구도 +1 · U 반격 강화<br>50% 반격 · 100% 궁극기<br>최대치 보급품은 500점과 충전 10%로 전환됩니다.<br>4초 이내 연속 격추 · 3 / 6 / 10콤보<br>격추 점수 ×1.5 / ×2 / ×3 · 내구도 손실 시 종료</p><button class="go" onclick="pause()">계속하기</button><br><button onclick="show(1)">출격 종료</button></div></div>
 <aside><small id="opname">${practice()?"BOSS　/　PRACTICE":campaign()?"CAMPAIGN　/　0"+(s+1):"SURVIVAL　/　60 SEC"}</small><h3 id="location">${areas[s][2]}</h3><div id="segments15"></div><div id="clock" class="mobile"></div><p id="hint">중앙의 흰 점을 지키세요.<br>적탄을 스치면 충전됩니다.</p><div id="radio14" hidden role="status"><b></b><p></p></div><div class="rule manual14"><small>CONTROLS</small></div><p class="manual14">방향키 · WASD　이동<br>Shift　저속 이동<br>Space　반격<br>Esc　일시정지</p><div style="flex:1"></div><button class="mobile" aria-pressed="false" id="precision" onclick="slow15()">저속 이동</button><button class="mobile" id="cast" onclick="cast()">반격</button><button class="mobile" id="pause" onclick="pause()">일시정지</button></aside></div>`
 if(special())startSpecial();else if(practice()){g.t=approach;enterBoss()}else if(campaign())restore()
 const c=$('field')
 ctx=c.getContext('2d');ctx.scale(2,2)
 c.onpointerdown=e=>{if(!drag&&!g.paused){c.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,px:g.x,py:g.y}}}
 c.onpointermove=e=>{if(drag?.id===e.pointerId){drag.tx=drag.px+(e.clientX-drag.x)*400/c.clientWidth;drag.ty=drag.py+(e.clientY-drag.y)*562/c.clientHeight}}
 c.onlostpointercapture=c.onpointercancel=c.onpointerup=e=>{if(drag?.id===e.pointerId)drag=null}
 draw()
}
function pause(){
 if(page!==2)return
 resetControls();g.paused=!g.paused;syncAudio()
 $('veil').hidden=!g.paused;$('pause').textContent=g.paused?'계속하기':'일시정지'
 $('cast').disabled=silence()||g.paused||!!g.collapse||g.energy<50
}
function result(){
 const won=g.hp>0
 let best=g.score
 try{best=Math.max(g.score,Number(localStorage.getItem(recordKey('undertow.training.v13.'+s)))||0);localStorage.setItem(recordKey('undertow.training.v13.'+s),best)}catch{}
 app.innerHTML=`<div class="cover" style="background:linear-gradient(90deg,#07132155,#071321b0),var(--sea) center/cover"></div>${img(pilots[p][0]+'-ship',27,50,32)}<div class="result"><small>0${s+1}　/　${areas[s][2]}</small><h2>${won?'항로 생존 성공':'기체 파손'}</h2><p>${pilots[p][1]} · ${pilots[p][2]}　 /　 비행 ${g.t.toFixed(1)}초</p>${grade15()}${receipt()}<div class="stat">${g.score.toLocaleString()}</div><p>최고 점수　${best.toLocaleString()}</p><div class="flex rule">격추 <b>${g.kills}</b>최대 콤보 <b>${g.peak}</b>스치기 <b>${g.near}</b>반격 <b>${g.casts}</b></div><div class="flex">${go('다시 출격',2)}<button onclick="show(1)">조종사 선택</button></div><div class="flex"><button onclick="show(0)">타이틀</button><span class="muted">Enter　재도전</span></div></div>`
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
function burst(x,y,color,size){effect(x,y,color,size)}
function hurt(e,damage){
 if(e.hp<=0||e.y<e.r)return
 if(e.part){hitBoss(e,damage);return}
 if(e.locked)return;if(e.shield>0){let absorbed=Math.min(e.shield,damage);e.shield-=absorbed;damage-=absorbed}e.hp-=damage;sound("hit");e.hit=.07
 if(e.hp<=0){if(e.elite){g.score+=1500;g.items.push({id:['M','S','U','P'][g.wave%4],x:e.x,y:e.y,age:0,pull:true});g.enemyNote={text:"엘리트 격추   +1,500",t:1.4}}downUnit(e);g.kills++;charge(2);supplyDrop(e)}
}
function charge(n){g.energy=Math.min(100,g.energy+n)}
function damage(){
 if(g.shield>0)return
 if(g.gear.S){g.shatter=.42;g.broken=g.gear.S--;g.breakX=g.x;g.breakY=g.y;sound("crack");g.shield=mode().guard;burst(g.x,g.y,"#78baff",48);return}
 resetChain();g.hits++;g.hp--;g.shield=mode().guard;g.hitTime=.35;burst(g.x,g.y,'#ff4766',65)
}
function nearest(a,large=false){
 let target=null
 for(const e of g.enemies)if(e.hp>0&&e.y>=e.r&&!e.locked&&(!target||(large?e.r>target.r:dist(a,e)<dist(a,target))))target=e
 return target
}
function shot(x,y,vx,vy,power,track=false,pierce=false,returning=false){
 g.shots.push({x,y,vx,vy,power,track,pierce,returning,age:0,hit:new Set()})
}
function cast(){
 if(g.wind||silence()||page!==2||g.entry||g.paused||g.collapse||g.energy<50)return
 const u=g.gear.U,radius=125+25*u,full=g.energy===100, captured=g.bullets.filter(b=>full||dist(b,g)<=radius)
 g.bullets=g.bullets.filter(b=>!captured.includes(b))
 g.fullCast=full;g.cut=.72;sound("cast");g.casts++;g.energy=0;g.flash=.75;g.shield=Math.max(g.shield,.7)
 const release=()=>{
 burst(g.x,g.y,hues20[p],full?490:radius)
 const amount=Math.min(40,captured.length+(full?12:5))
 if(p>=3)wingCast(full,u,amount)
 if(p===0)for(let i=0;i<amount;i++){const a=captured[i]||g;shot(a.x,a.y,(i%7-3)*45,-330,(3+u*.5)*perk(1),true,false,true)}
 if(p===1){g.beam=full?1.15:.65;g.width=(full?37:22)+u*4;g.strength=(40+u*9+amount*2)*perk(1)}
 if(p===2)for(let i=0;i<amount;i++)g.orbit.push({drone:full&&i<8,a:i*2*Math.PI/(full&&i<8?8:amount),life:full?3:1.6,r:full&&i<8?67:52+(i%2)*17,x:g.x,y:g.y})
 }
 if(full&&!reduced())g.wind=release;else release()
}
function update(dt){
 
 if(g.entry){g.entry=Math.max(0,g.entry-dt);return}
 impactTime(dt);g.muzzle=Math.max(0,g.muzzle-dt);step20(dt)
 if(g.collapse){collapseStep(dt);return}
 if(g.cut>.49&&!reduced())dt*=.52
 if(g.window>0&&(g.window-=dt)<=0)resetChain()
 g.hitTime=Math.max(0,(g.hitTime||0)-dt);if(!g.boss?.mid)g.t+=dt;if(special())specialStep(dt);g.shield-=dt;g.flash-=dt;g.tip-=dt
 const down=(a,b)=>Number(keys.has(a)||keys.has(b))
 let dx=down('ArrowRight','KeyD')-down('ArrowLeft','KeyA'),dy=down('ArrowDown','KeyS')-down('ArrowUp','KeyW')
 g.slow=g.precise||keys.has('ShiftLeft')||keys.has('ShiftRight')
 const speed=[230,188,267,218,179,285][p]*(1+.05*part16(1))*(g.slow?.5:1)*(g.frost>0?.8:1)*dt
 if(drag?.tx!==undefined){dx=drag.tx-g.x;dy=drag.ty-g.y}
 const mul=Math.min(drag?.tx!==undefined?1:Infinity,speed/(Math.hypot(dx,dy)||1))
 g.x=clamp(g.x+dx*mul,21,379);g.y=clamp(g.y+dy*mul,40,538)
 if(campaign()){route(dt);if(g.entry)return}else if(g.t>=g.next)spawn()
 hazards21(dt);if(g.hp>0){stepGear(dt);wingStep(dt)}
 if((g.fire-=dt)<=0)primary()
 for(const e of g.enemies)if(!e.part)stepUnit(e,dt)
 for(const b of g.shots){
 b.age+=dt
 if(b.blade){recall(b);if(b.dead)continue}
 if(b.trail)home20(b,dt);else if(b.track){
 const target=nearest(b,b.returning&&p===2)
 if(target&&(target.part||b.returning||dist(g,target)<285)){const f=(b.returning?470:360)/Math.max(1,dist(target,b));b.vx=(target.x-b.x)*f;b.vy=(target.y-b.y)*f}
 }
 b.x+=b.vx*dt;b.y+=b.vy*dt
 for(const e of g.enemies){
 if((b.shard&&b.age<.12)||e.hp<=0||e.y<e.r||e.locked||b.hit.has(e)||dist(b,e)>e.r+(b.pierce?11:4))continue
 strike20(b,e);hurt(e,b.power);if(b.rocket)splash(b,e);b.hit.add(e)
 if(!b.pierce){b.dead=true;break}
 }
 }
 g.shots=g.shots.filter(b=>!b.dead&&b.age<2.2&&b.y>-20&&b.y<590&&b.x>-20&&b.x<420)
 if(g.beam>0){
 g.beam-=dt
 for(const e of g.enemies)if(e.y<g.y&&Math.abs(e.x-g.x)<=g.width+e.r)hurt(e,g.strength*dt)
 }
 for(const o of g.orbit){
 o.a+=dt*3;o.life-=dt;o.x=g.x+o.r*Math.cos(o.a);o.y=g.y+o.r*Math.sin(o.a)
 if(o.drone&&o.life<.23&&o.life>0){const t=nearest(g,true);if(t)hurt(t,dt*6*perk(1))}
 if(o.life<=0)shot(o.x,o.y,0,-400,4+g.gear.U*.6,true,false,true)
 else for(const e of g.enemies)if(dist(e,o)<=e.r+5)hurt(e,dt*(20+4*g.gear.U)*perk(1))
 }
 g.orbit=g.orbit.filter(o=>o.life>0)
 g.enemies=g.enemies.filter(e=>e.hp>0&&e.y<595)
 for(const e of g.enemies)if(!e.locked&&dist(g,e)<e.r+4)damage()
 const sprouts=[];g.bullets=g.bullets.filter(b=>{
 if(!ammoStep21(b,dt,sprouts))return false
 if(g.aegis>0&&dist(g,b)<65)return false
 const rate=(g.freeze>0?.44:1)*(endless()?1+.05*pressure():1)
 if(b.missile)steer(b,dt*rate)
 b.x+=b.vx*dt*rate*mode().speed;b.y+=b.vy*dt*rate*mode().speed
 const d=dist(g,b)
 if(d<=8){if(b.kind21===4&&g.shield<=0)g.frost=.5;damage();return false}
 if(d<24&&!b.used){b.used=true;g.score+=50;charge(5);g.near++;sound("graze");g.tip=.3}
 return b.x>-8&&b.x<408&&b.y>-8&&b.y<570
 })
 g.bullets.push(...sprouts);g.fx=g.fx.filter(f=>(f.age+=dt)<.4)
 if(campaign()){if(g.hp<=0)finishRoute();else if(g.boss?.core.hp<=0){startCollapse()}return}
 if(special()){specialFinish();return}
 if(g.hp<=0||g.t>=60){g.t=Math.min(g.t,60);if(g.hp>0)g.score+=g.hp*2000;show(3)}
}
function circle(x,y,r,fill,stroke,w=1){
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2)
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}
}
function sprite(id,x,y,w){
 const a=pictures[id]
 if(a.naturalWidth)ctx.drawImage(a,x-w/2,y-w/2,w,w)
}
function draw(){
 const c=ctx,bg=pictures[areas[s][0]]
 c.fillStyle='#091423';c.fillRect(0,0,400,562)
 c.save()
 if(!reduced()&&g.kick>0)c.translate(Math.sin(g.t*113)*g.kick,Math.cos(g.t*89)*g.kick)
 scrollSea(c)
 c.fillStyle='#01091965';c.fillRect(0,0,400,562)
 for(const e of g.enemies){
 if(e.part)continue
 paintUnit(c,e);badge21(c,e)
 if(e.hit>0)circle(e.x,e.y,e.r,'#fff8')

 }
 c.save();if(g.collapse)c.globalAlpha=1-(g.boss.fade||0)
 if(g.boss?.mid)midPaint(c);else if(g.boss&&!g.entry)paintBoss(c)
 c.restore()
 arsenal20(c)
 for(const f of g.fx){
 c.globalAlpha=1-f.age/.4;circle(f.x,f.y,3+f.size*f.age/.4,null,f.color,3)
 }
 c.globalAlpha=1
 paintDetails(c);paintBlasts(c)
 fields21(c);paintGear(c);wingAura(c);paintEngines(c)
 if(g.shield>0&&!reduced())c.globalAlpha=.64+.27*Math.sin(g.t*30)
 sprite(pilots[p][0]+'-ship',g.x,g.y,54);c.globalAlpha=1
 circle(g.x,g.y,24,null,g.shield>0?'#80ffff':g.slow?'#fff':'#9bfcff77',g.shield>0?2:1)
 circle(g.x,g.y,4,'#fff','#081728',1.6)
 
 c.restore();c.font='bold 15px Malgun Gothic';c.textAlign='center'
 if(g.tip>0){c.fillStyle='#95ffff';c.fillText('+5',g.x,g.y-31)}
 if(g.boss?.mid)midHud(c);else if(campaign()&&!g.entry)paintHud(c)
 impactHud(c);warn21(c);c.save();if(!reduced()&&g.kick>0)c.translate(Math.sin(g.t*113)*g.kick,Math.cos(g.t*89)*g.kick);for(const b of g.bullets)paintAmmo(c,b);c.restore()
 if(!g.cut&&g.t<1.5&&!campaign()){
 c.fillStyle='#001229cf';c.fillRect(95,89,210,38);c.fillStyle='#b2fff6';c.fillText(g.flash>0?pilots[p][5]:special()?mission()[0]:'60초 동안 생존하세요',200,114)
 }
 const set=(id,val)=>{if($(id).textContent!==val)$(id).textContent=val}
 if(special())missionHud(set);else if(campaign())campaignHud(set);else set('clock',g.t<1?'1:00':'0:'+String(Math.ceil(60-g.t)).padStart(2,'0'))
 
 progress15();gearHud(set);storyHud()
 set('lives','◆ '.repeat(g.hp)+'◇ '.repeat(mode().hp-g.hp))
 set('location',sectorNames[s][sector()]);set('score',g.score.toLocaleString())
 set('energy',g.energy+'%')
 set('status',silence()?'이번 임무에서 반격이 봉인됩니다.':g.energy===100?'궁극기 준비 · '+pilots[p][5]:g.energy>=50?'주변 탄 반격 가능':'스치기 +5　·　격추 +2')
 $('charge').querySelector('i').style.width=g.energy+'%'
 $('cast').disabled=silence()||g.energy<50||g.paused||!!g.collapse||!!g.entry
 $('cast').classList.toggle('ready',!silence()&&g.energy>=50)
 set('cast',silence()?'반격 봉인':g.energy===100?pilots[p][5]:g.energy>=50?'반격':'충전 중')
}
function frame(now){
 if(page===2&&!g.paused){
 carry+=last?Math.min(.1,(now-last)/1000):0;last=now
 while(carry>=1/120&&page===2){carry-=1/120;if(g.stop20>0)g.stop20-=1/120;else update(1/120)}
 if(page===2)draw()
 }
 requestAnimationFrame(frame)
}
document.addEventListener('keydown',e=>{
 if($('missions').open||$('dock').open||$('world').open||$('codex').open||$('prefs').open||e.target===$('level'))return
 if(e.target===stage&&e.code!=='Escape')return
 if(page>=4){if(e.repeat||e.target.closest?.("header"))return;if(e.key==="Escape"){e.preventDefault();storySkip()}else if(e.key==="Enter"&&e.target.tagName!=="BUTTON"){e.preventDefault();storyNext()}return}
 if(page===2){
 if(g.entry&&e.key==="Enter"){e.preventDefault();skipEntry();return}
 if(['Space','Escape','KeyP','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()
 if(e.repeat)return
 if(e.code==='Escape'||e.code==='KeyP')pause()
 else if(e.code==='Space')cast()
 else if(!g.paused)keys.add(e.code)
 return
 }
 if(e.repeat||e.target.closest?.('header'))return
 if(e.key==='Escape')show(0)
 if(page===1&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choose((p+(e.key==='ArrowLeft'?5:1))%6)}
 if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();page===3&&campaign()?advance():page===1?launch():show(page===0?1:2)}
})
document.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',()=>{if(page===2&&!g.paused)pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&page===2&&!g.paused)pause()})
stage.onchange=()=>{stage.blur();show(page)}





const practice=()=>stage.selectedIndex>=4&&stage.selectedIndex<=6||stage.selectedIndex>=10&&stage.selectedIndex<=12
const campaign=()=>stage.selectedIndex===0||practice()||rush()

const approach=120
let checkpoint=null
function snapshot(){
 const {score,near,kills,casts,energy}=g
 return {base:g.base,hits:g.hits,peak:g.peak,score,near,kills,casts,energy,gear:{...g.gear},defeated:g.defeated}
}
function restore(){
 if(!checkpoint)return
 Object.assign(g,checkpoint.stats,{gear:{...checkpoint.stats.gear}})
 g.hp=checkpoint.hp
 if(checkpoint.mid){g.wave=checkpoint.wave;g.lastKind=checkpoint.lastKind;startMid()}else if(checkpoint.after){g.t=60;g.midDone=true;g.next=62;g.wave=checkpoint.wave;g.lastKind=checkpoint.lastKind}else if(checkpoint.boss){g.t=approach;enterBoss()}
}
function finishRoute(){
 if(rush())return rushNext()
 if(g.hp>0){
 g.score+=10000*(s+1)+g.hp*1000;g.kills++
 }else if(checkpoint)checkpoint.hp=mode().hp
 show(3)
}
function advance(){
 if(practice()||rush()){show(2);return}
 if(g.hp>0){
 if(s===5){show(6);return}
 checkpoint=nextPoint()
 s++;show(5);return
 }
 show(2)
}
function report(){
 const win=g.hp>0,final=win&&s===5&&!practice()
 const label=final?'해온시 구출 성공':win?areas[s][3]+' 격파':'기체 파손'
 const action=practice()?"다시 연습":final?'엔딩 보기':win?'다음 항로':checkpoint?.mid?'중간 보스 재도전':checkpoint?.after?'후반부 재도전':checkpoint?.boss?'보스 재도전':'항로 재도전'
 let note=practice()?areas[s][3]+" 연습 · 캠페인 기록에는 반영되지 않습니다.":final?'폭풍이 걷히고 대피선이 무사히 귀항했습니다.':win?'내구도 한 칸 회복 후 '+areas[s+1][2]+' 진입':'재도전 시 직전 체크포인트의 장비, 점수와 충전량을 복원합니다.'
 if(final)try{let v=Math.max(g.score,Number(localStorage.getItem(recordKey('undertow.clear.v17')))||0);localStorage.setItem(recordKey('undertow.clear.v17'),v);note+=' 최고 '+v.toLocaleString()+'점'}catch{}
 app.innerHTML=`<div class="cover" style="background:linear-gradient(90deg,#07132144,#071321bc),var(--sea) center/cover"></div>${img(pilots[p][0]+'-ship',26,50,30)}<div class="result"><small>0${s+1}　 /　 ${areas[s][2]}　 /　 ${win?'CLEAR':'RETRY'}</small><h2>${label}</h2><p>${note}</p>${grade15()}${receipt()}<div class="stat">${g.score.toLocaleString()}</div><div class="flex rule">격추 <b>${g.kills}</b>최대 콤보 <b>${g.peak}</b>스치기 <b>${g.near}</b>반격 <b>${g.casts}</b></div><div class="flex"><button class="go" onclick="advance()">${action}　›</button><button onclick="show(1)">처음부터</button></div></div>`
}
function route(dt){
 if(!g.boss&&!g.midDone&&g.t>=60)startMid()
 if(g.boss?.mid){midStep(dt);return}
 if(!g.boss&&g.t>=approach){enterBoss();g.boss.introduced=true;g.entry=2.6;return}
 if(g.boss)bossStep(dt)
 else if((g.t<56||g.midDone)&&g.t<approach-5&&g.t>=g.next)spawn()
}
function enterBoss(){
 prepare21()
 resetChain();g.cut=0;g.wind=null;g.finisher=0;g.impacts=[]
 g.items=[];checkpoint={stats:snapshot(),boss:true,hp:mode().hp};savePoint()
 g.enemies=[];g.bullets=[];g.shots=[];g.orbit=[];g.beam=0;g.flash=0
 g.x=200;g.y=456;g.shield=2
 const part=(dx,dy,r,hp)=>({part:true,dx,dy,r,hp:Math.round(hp*mode().armor),max:Math.round(hp*mode().armor),x:200+dx,y:dy,hit:0})
 const core=part(0,[150,139,225,151,135,150][s],[34,30,23,25,25,22][s],[230,235,260,275,290,310][s])
 const nodes=[[part(-89,151,20,32),part(89,151,20,32)],[part(-83,186,23,62),part(83,186,23,62)],[part(-25,82,18,50),part(18,119,18,50),part(0,159,18,50)],[part(-67,171,21,54),part(67,171,21,54)],[part(-88,218,22,65),part(88,218,22,65)],[part(-83,147,20,56),part(83,147,20,56),part(0,90,17,48)]][s]
 core.locked=s===2||s===5
 g.boss={phase:1,notice:0,x:200,t:0,fire:1.8,turn:0,core,nodes,lasers:[],open:0}
 g.enemies=[...nodes,core];sound("alarm");syncAudio()
}
function hitBoss(e,d){
 if(e.locked)return
 const b=g.boss
 if(e===b.core&&b.vulnerable21>0)d*=1.5
 if(!b.mid&&e===b.core&&s===0&&b.open<=0)d*=.5
 if(e===b.core&&b.open>0)sound("weakpoint");sound("hit");e.hp=Math.max(0,e.hp-d);e.hit=.065
 if(e.hp===0){
 if(e!==b.core){if(!reduced())g.stop20=.024;blast(e.x,e.y,52,2)}
 if(e!==b.core){e.broken=b.t;b.lasers=b.lasers.filter(l=>l.source!==e);g.score+=1500;charge(12);if(!b.nodes.some(q=>q.hp>0))b.core.locked=false}
 }
}
function spread(o,num,angle,width,speed){
 for(let i=0;i<num;i++){
 const a=angle+(num===1?0:i/(num-1)-.5)*width
 const kind21=[0,6,2,4,7,3][s];g.bullets.push({kind21,split:kind21===3&&o.kind===24&&i===0?.84:null,x:o.x,y:o.y,vx:Math.sin(a)*speed,vy:Math.cos(a)*speed})
 }
}
function laser(x,y,delay,source){
 sound("laser");g.boss.lasers.push({x,y,delay,source})
}
function bossStep(dt){
 const b=g.boss;b.t+=dt;b.open-=dt;if(b.vulnerable21>0)b.vulnerable21-=dt
 const alive=b.nodes.filter(n=>n.hp>0)
 const ratio=b.core.hp/b.core.max
 const phase=ratio<=.2?3:ratio<=.7||alive.length<b.nodes.length?2:1
 if(phase>b.phase&&!b.ult){
 b.phase=phase;b.notice=1.25;b.turn=0;b.fire=Math.max(1.35,b.vulnerable21||0)
 b.lasers=[];if(!(b.vulnerable21>0))g.bullets=[];sound('alarm')
 burst(b.core.x,b.core.y,phaseColors[phase],66)
 }
 b.notice-=dt
 if(ultimate21(b,dt))return
 const rage=phase===3
 b.x=200+[41,32,53,61,40,48][s]*Math.sin(b.t*.64)+(phase>1?12*Math.sin(b.t*1.6):0)
 for(const e of [...b.nodes,b.core]){e.x=b.x+e.dx;e.hit-=dt}
 for(const l of b.lasers){
 l.delay-=dt
 if(l.delay<=0&&l.delay>-.63&&l.source.hp>0&&g.y>=l.y-4&&Math.abs(l.x-g.x)<14)damage()
 }
 b.lasers=b.lasers.filter(l=>l.delay>-.63&&l.source.hp>0)
 if((b.fire-=dt)>0)return
 const turn=b.turn++,aim=targetAngle(b.core)
 if(s>=3)return outerBoss(b,alive,turn,aim,rage)
 if(s===0){
 const j=turn%3
 for(const wing of alive)spread(wing,phase===1?5:6,.14*(j-1)-(phase>1?.32*Math.sign(wing.dx):0),1.25,112+j*12)
 if(phase>1||!alive.length)spread(b.core,rage?7:4,aim+.18*(j-1),rage?1.35:.95,rage?161:128)
 if(j===2)b.open=2
 b.fire=j===2?(rage?2.1:2.6):(rage?.44:.57)
 }else if(s===1){
 const claw=alive[turn%alive.length]
 if(claw)laser(claw.x,claw.y,rage?.82:1,claw)
 if(phase>1&&turn%2===0){
 for(const sign of [-1,1])spread(b.core,3,sign*.66,.56,139)
 if(rage)spread(b.core,3,aim,.42,158)
 }else spread(b.core,rage?8:5,aim,1.35,125)
 b.fire=[0,1.85,1.42,.98][phase]
 }else{
 const o=alive[turn%alive.length]||b.core
 const count=rage?12:9
 spread(o,count,(phase===2?-1:1)*turn*.32,2*Math.PI*(count-1)/count,rage?119:102)
 if(turn%6===1){
 const x=clamp(g.x,25,375)
 laser(x,65,1.15,b.core)
 if(rage)laser(x+(x<200?90:-90),65,1.15,b.core)
 }
 b.fire=[0,.72,.60,.49][phase]
 }
}
const phaseColors=['','#ffdb82','#6cf1ed','#ff7056']
const phaseTitles=[['날개 포격','교차 사격','광폭화'],['집게 조준','협공','광폭화'],['장갑 방어','역회전','광폭화']]
const rageTips=['세 차례 연사를 피한 뒤 청록색 핵을 노리세요.','양쪽 탄막 사이로 진입하고 조준탄을 옆으로 피하세요.','두 줄의 레이저가 동시에 발사됩니다. 점선 사이에 공간을 확보하세요.']
function wreck(c,e,t){
 c.save();c.translate(e.x,e.y)
 circle(0,0,e.r,'#101526ed','#696779',2)
 c.fillStyle='#36303a'
 for(let i=0;i<8;i++){
 c.rotate(Math.PI/4)
 c.fillRect(-3,e.r*.61,6,e.r*.36)
 }
 c.strokeStyle='#fa8b48';c.lineWidth=1.5
 c.beginPath();c.moveTo(-13,-7);c.lineTo(-3,-2);c.lineTo(1,8);c.lineTo(9,11);c.stroke()
 if(!$('reduce').checked){
 for(let i=0;i<4;i++){
 const u=(t*.78+i/4)%1
 c.globalAlpha=.55*(1-u)
 circle(Math.sin(i*2+t)*u*11,-u*48,4+u*9,'#293140')
 }
 if(t<.65){
 c.globalAlpha=1-t/.65
 for(let i=0;i<7;i++){
 c.rotate(.898);c.fillStyle=i%2?'#ffc572':'#b5c9d4'
 c.fillRect(4,20+70*t+(i%3)*22*t,4,8)
 }
 }
 }
 c.restore()
}

function paintBoss(c){
 const b=g.boss,a=pictures[areas[s][1]],w=[315,310,244,251,238,267][s]
 if(a.naturalWidth)c.drawImage(a,b.x-w/2,[36,36,43,40,39,42][s],w,s>=2?w:w*2/3)
 if(g.collapse)return
 armor21(c,b)
 for(const e of [...b.nodes,b.core]){
 const dead=e.hp<=0
 if(dead){wreck(c,e,b.t-e.broken);continue}
 if(e===b.core&&b.phase===3)circle(e.x,e.y,e.r+6+($("reduce").checked?0:Math.sin(b.t*6)*2),"#ff422533","#ff6042",3)
 circle(e.x,e.y,e.r,dead?'#09101fe0':e.hit>0?'#fff6':null,dead?'#485166':e.locked?'#91a4bc':b.open>0?'#50fff1':'#ffdc84',2)
 if(e!==b.core&&!dead){c.fillStyle='#071321';c.fillRect(e.x-18,e.y+e.r+3,36,4);c.fillStyle='#ffcb65';c.fillRect(e.x-18,e.y+e.r+3,36*e.hp/e.max,4)}
 }
 for(const l of b.lasers){
 c.save()
 if(l.delay>0){c.setLineDash([7,7]);c.lineWidth=2;c.strokeStyle='#ff6d71';c.beginPath();c.moveTo(l.x,l.y);c.lineTo(l.x,562);c.stroke();c.fillStyle='#ff404447';c.fillRect(l.x-10,l.y,20,562)}
 else{c.fillStyle='#ff1648';c.fillRect(l.x-10,l.y,20,562);c.fillStyle='#fff5ca';c.fillRect(l.x-5,l.y,10,562)}
 c.restore()
 }
}
function paintHud(c){
 const b=g.boss
 c.font='bold 14px Malgun Gothic';c.textAlign='center'
 if(b){
 c.fillStyle='#06101ff0';c.fillRect(0,0,400,36)
 c.fillStyle=phaseColors[b.phase];c.fillText(areas[s][3]+'　/　'+phaseTitles[s][b.phase-1]+'　 /　'+(b.core.locked?'포대 '+b.nodes.filter(e=>e.hp>0).length:b.open>0?'핵 노출':Math.ceil(b.core.hp/b.core.max*100)+'%'),200,20)
 c.fillStyle=b.core.locked?'#778aa0':phaseColors[b.phase];c.fillRect(14,26,372*b.core.hp/b.core.max,4)
 for(const f of [.2,.4,.7]){c.fillStyle="#07162a";c.fillRect(14+372*f,25,2,6)}
 if(b.notice>0&&!b.ult&&!(b.vulnerable21>0)){c.fillStyle="#081222ed";c.fillRect(80,39,240,26);c.fillStyle=phaseColors[b.phase];c.fillText(b.phase===3?"광폭화 · 공격 속도 증가":"2단계 · 공격 패턴 변경",200,57)}
 }
 if(!b&&g.t>=56&&g.t<60||g.t<2||!b&&g.t>approach-4||b&&b.t<1.5&&!b.introduced){
 c.fillStyle='#050f24e8';c.fillRect(0,268,400,48)
 c.fillStyle='#ffdb94';c.fillText(g.t<2?'0'+(s+1)+'　 /　'+areas[s][2]:b?'BOSS　 /　'+areas[s][3]:g.t<60?'중간 보스 접근　 /　'+mids[s]:'경고　 /　대형 기체 접근',200,298)
 }
}
function campaignHud(set){
 if(g.boss?.mid){set('clock','MID');set('hint',tactics[s]);return}
 const b=g.boss,left=Math.ceil((g.midDone?approach:60)-g.t)
 set('clock',b?['','PHASE 1','PHASE 2','광폭화'][b.phase]:Math.floor(left/60)+':'+String(left%60).padStart(2,'0'))
 set('hint',!b?g.midDone?'최종 보스 접근 중 · '+areas[s][3]:'중간 보스 접근 중 · '+mids[s]:b.ult?escape21[s]:b.vulnerable21>0?'중앙 핵에 1.5배 피해를 줄 수 있습니다.':b.lasers.length?'붉은 점선에서 벗어나세요. 레이저는 반사할 수 없습니다.':b.phase===3?rageTips[s]:s===0&&!b.nodes.some(n=>n.hp>0)?'양쪽 포대 파괴 완료! 중앙의 핵에 집중하세요.':s===1&&!b.nodes.some(n=>n.hp>0)?'집게 파괴 완료! 중앙 포격을 피해 핵을 노리세요.':s===2&&!b.core.locked?'장갑 해제! 이마의 황금색 핵을 공격하세요.':s===5&&!b.core.locked?'장갑 해제! 중앙 보석을 노리세요.':areas[s][4])
}


const sectorNames=[
 ['침수 주택가','끊긴 고가철도','수몰 도심','폐허 부두','노을 등대항'],
 ['달빛 외해','해상 풍력단지','폭풍 해역','해상 발전소','낙뢰 변전소'],
 ['수문 진입로','해안 방어기지','거대 수로','수문 중심부','해온 대수문']
]
const scenes=[[-1,0,1,2,3],[0,-1,1,2,3],[0,1,2,3,-1]]
const names=['정찰 드론','자폭 기뢰','수상 포대','요격기','전기 해파리','가오리 드론','잠수함','레이저 포대','장갑 전투기','기계 뱀','미사일 구축함','드론 모함']
const roster=[[0,1,2,3],[4,5,6,7],[8,9,10,11]]
const mids=['무장 구조선','거대 전기 해파리','공중 전투모함']
const tactics=['양쪽 포신이 번갈아 쏩니다. 탄 사이로 이동하세요.','회전 전류가 퍼집니다. 간격이 넓어질 때 피하세요.','함재기를 먼저 처리하고 활주로 중앙을 노리세요.']


function tile(c,key,index,x,y,w,h){
 const a=pictures[key]
 if(!a?.naturalWidth)return
 const W=a.naturalWidth/2,H=a.naturalHeight/2,m=key.startsWith('route')?5:1
 c.drawImage(a,(index%2)*W+m,Math.floor(index/2)*H+m,W-m*2,H-m*2,x,y,w,h)
}
function icon(c,num,x,y,w){
 if(num>=15)return outerTile(c,'enemy'+(num>=27?num-23:4+Math.floor((num-15)/4)),num>=27?4:(num-15)%4,x-w/2,y-w/2,w,w)
 if(num<3){
 const a=pictures[types[num]]
 if(a.naturalWidth)c.drawImage(a,x-w/2,y-w/2,w,w)
 }else tile(c,'fleet'+(1+Math.floor((num-3)/4)),(num-3)%4,x-w/2,y-w/2,w,w)
}
function scenery(c,stageId,z,y,h,w=400){
 if(stageId>=3)return outerTile(c,'zone'+(stageId+1),[0,1,3,4,5][z],0,y,w,h)
 const n=scenes[stageId][z]
 if(n<0){
 const a=pictures[areas[stageId][0]]
 if(a?.naturalWidth)c.drawImage(a,0,y,w,h)
 }else tile(c,'route'+(stageId+1),n,0,y,w,h)
}
function sector(){if(endless())return Math.min(3,Math.floor((g.t%60)/15));return g.boss?.mid?1:g.boss?4:Math.min(3,Math.floor(g.t/(campaign()?30:15)))}
function scrollSea(c){
 const z=sector(),span=campaign()?30:15
 const t=g.boss?g.boss.t:(endless()?g.t%60:g.t)-z*span
 const old=g.boss?.mid?1:z-1
 const progress=g.boss?.mid?1:g.boss?1-Math.exp(-t/30):t/span
 if(z>0&&t<3&&old!==z){
 scenery(c,s,old,-18+6*t,730)
 c.globalAlpha=t/3
 }
 scenery(c,s,z,-168+150*progress,730)
 c.globalAlpha=1
}
function startMid(){
 prepare21();g.wind=null;g.finisher=0
 resetChain();g.cut=0
 g.t=60
 g.items=[];checkpoint={stats:snapshot(),mid:true,wave:g.wave,lastKind:g.lastKind,hp:mode().hp};savePoint()
 g.enemies=[];g.bullets=[];g.shots=[];g.orbit=[];g.beam=0;g.flash=0
 const hp=Math.round([108,126,148,160,176,192][s]*mode().armor)
 const core={part:true,x:200,y:140,hp,max:hp,r:44,hit:0}
 g.boss={mid:true,core,nodes:[],lasers:[],x:200,t:0,turn:0,fire:1.5}
 g.enemies=[core];g.shield=1.7;g.x=200;g.y=465;sound('alarm');syncAudio()
}
function midStep(dt){
 const b=g.boss,o=b.core
 b.t+=dt;o.hit-=dt
 o.x=b.x=200+84*Math.sin(b.t*.78);o.y=138+12*Math.sin(b.t*1.5)
 if((b.fire-=dt)>0)return
 const a=Math.atan2(g.x-o.x,g.y-o.y)
 b.turn++
 if(s>=3)return outerMid(b,o,a)
 if(s===0){
 const side=b.turn%2?1:-1
 spread({x:o.x+side*50,y:o.y+17},5,a,1,124);b.fire=.88
 }else if(s===1){
 spread(o,12,b.turn*.27,Math.PI*11/6,110);b.fire=.86
 }else{
 if(b.turn%3===1)for(const dx of [-55,55])createUnit(3,o.x+dx,o.y+23,dx>0?1:0,Math.sign(dx))
 spread(o,5,a,1.5,128);b.fire=1.26
 }
}
function endMid(){
 g.kills++;g.score+=5000*(s+1);charge(25)
 g.boss=null;g.enemies=[];g.bullets=[];g.shots=[];g.beam=0;g.orbit=[]
 g.t=60;g.next=62;g.midDone=true;g.shield=2
 checkpoint={stats:snapshot(),after:true,wave:g.wave,lastKind:g.lastKind,hp:mode().hp};savePoint()
 syncAudio()
}
function midPaint(c){
 const o=g.boss.core
 icon(c,s<3?12+s:24+s,o.x,o.y,164)
 if(o.hit>0)circle(o.x,o.y,35,'#ffebaa66')
}
function midHud(c){
 const b=g.boss
 c.fillStyle='#060e22ed';c.fillRect(0,0,400,36)
 c.fillStyle='#ffc679';c.textAlign='center';c.font='bold 14px Malgun Gothic'
 c.fillText('중간 보스　/　'+mids[s]+'　'+Math.ceil(100*b.core.hp/b.core.max)+'%',200,20)
 c.fillRect(14,26,372*b.core.hp/b.core.max,4)
}
function atlasPage(j){
 const pane=$('codex')
 pane.innerHTML=`<div class="flex"><small>해온 항로 도감</small><button onclick="$('codex').close()">닫기</button></div>
 <div class="tabs">${areas.map((a,i)=>'<button class="'+(j===i?'active':'')+'" onclick="atlasPage('+i+')">0'+(i+1)+' '+a[2]+'</button>').join('')}</div>
 <div class="maps">${sectorNames[j].map((n,i)=>'<figure><canvas width="240" height="356"></canvas><figcaption>'+n+'</figcaption></figure>').join('')}</div>
 <div class="fleet">${[...roster[j],(j<3?12+j:24+j)].map((n,i)=>'<figure><canvas width="240" height="180"></canvas><figcaption>'+(i===4?'<b>'+mids[j]+'</b>':names[n]+'<span class="intel">'+intel[n]+'</span>')+'</figcaption></figure>').join('')}</div>
 <p>중간 보스 · ${mids[j]}　 /　${tactics[j]}</p>
 <p><b style="color:#ffca66">금빛 해골 · ${eliteNames[j]}형 엘리트</b>　${eliteInfo[j]} 격추 시 1,500점과 강화 보급품을 획득합니다.</p>
 <p><b style="color:#ff9995">${areas[j][3]} · ${ultNames[j]}</b>　${escape21[j]}　/　공격 후 2.25초간 핵 피해 1.5배</p>`
 const els=pane.querySelectorAll('canvas')
 for(let i=0;i<5;i++){
 scenery(els[i].getContext('2d'),j,i,0,356,240)
 icon(els[5+i].getContext('2d'),i<4?roster[j][i]:(j<3?12+j:24+j),120,90,i===4?176:126)
 }
}
$('book').onclick=async()=>{
 if(page===2&&!g.paused)pause()
 $('codex').showModal()
 await Promise.all(Object.values(pictures).map(a=>a.decode().catch(()=>{})))
 atlasPage(s)
}

const intel=[
 '편대가 흩어지기 전에 가운데 기체를 노리세요.',
 '경고 고리가 줄어들면 기뢰에서 멀어지세요.',
 '부채꼴 포격이 시작되면 한 방향으로 이동하세요.',
 '노란 점선이 고정되면 옆으로 비키세요.',
 '전류가 시계 방향과 반대 방향으로 번갈아 퍼집니다.',
 '교차 비행하며 양옆에서 쏩니다. 중앙을 주의하세요.',
 '잠수 중에는 피해를 받지 않습니다. 부상할 때 조준하세요.',
 '붉은 점선이 보이면 경로를 벗어나세요. 반격으로 지울 수 없습니다.',
 '파란 방패가 꺼지는 순간을 노리세요.',
 '접근할 때 방향을 바꿔 돌진 경로를 피하세요.',
 '주황 미사일이 추적을 멈춘 뒤 반대로 꺾으세요.',
 '출격구가 빛날 때 모함을 파괴하면 증원을 막을 수 있습니다.'
]
const waves=[
 [[0,1,3,2],[3,0,2,1],[2,3,1,0],[1,2,0,3]],
 [[5,4,6,7],[4,7,5,6],[6,5,7,4],[7,6,4,5]],
 [[9,8,10,11],[8,11,9,10],[10,9,11,8],[11,10,8,9]]
]
function createUnit(k,x,y,i=0,sign=1,pattern=0){
 const r=[15,15,23,14,17,17,15,20,21,13,19,25,0,0,0,14,17,18,21,17,15,22,17,16,16,20,14][k]
 const hp=[3,5,14,3,5,4,7,8,4,9,12,16,0,0,0,4,6,9,13,5,5,12,9,5,6,11,5][k]
 const unit={max:hp,kind:k,r,hp,x,base:x,y,age:0,hit:0,sign,pattern,i,turn:0,
  fire:.45+i*.16,shield:k===8?4:0,locked:k===6||k===22,warning:0,dash:0,beamTime:0}
 g.enemies.push(unit)
 return unit
}
function spawn(){
 const w=g.wave++,z=sector(),cycle=Math.floor(w/4)
 const plan=waves[s][(z+cycle)%4]
 let k=plan[w%4]
 if(k===g.lastKind)k=plan[(w+1)%4]
 g.lastKind=k
 const n=[3,2,1,2,2,2,1,1,1,2,1,1,0,0,0,2,2,1,1,2,2,1,1,2,2,1,2][k]
 const pattern=(w+cycle+z)%3,flip=(cycle+w+z)%2?1:-1
 const lane=clamp(g.x,85,315)
 if(!team21(w))for(let i=0;i<n;i++){
 const sign=(i%2?-1:1)*flip
 const line=n===1?0:(i-(n-1)/2)
 let x=n===1?(pattern===0?lane:200+sign*(66+13*z)):200+line*(n===3?106:186)*flip
 if(n>1&&pattern===1)x=clamp(lane+line*76*flip,53,347)
 if(k===5||k===19)x=200-sign*148
 const y=-36-(pattern===0?Math.abs(line)*34:i*29)
 createUnit(k,x,y,i,sign,pattern)
 }
 g.next+=endless()?2.35-pressure()*.12:campaign()?2.93-.16*Math.min(s,3)-.16*z:2.5-g.t*.012
}
function missile(e,offset){
 const a=Math.atan2(g.x-e.x,g.y-e.y)+offset*.032
 g.bullets.push({x:e.x+offset,y:e.y,vx:Math.sin(a)*103,vy:Math.cos(a)*103,steer:.86,missile:true})
}
function steer(b,dt){
 if(b.steer<=0)return
 b.steer-=dt
 const a=Math.atan2(g.y-b.y,g.x-b.x)
 const heading=Math.atan2(b.vy,b.vx)
 const delta=Math.atan2(Math.sin(a-heading),Math.cos(a-heading))
 const angle=heading+clamp(delta,-dt*1.45,dt*1.45)
 const speed=103+42*(1-Math.max(0,b.steer)/.86)
 b.vx=Math.cos(angle)*speed;b.vy=Math.sin(angle)*speed
}
function targetAngle(e){return Math.atan2(g.x-e.x,g.y-e.y)}
function moveUnit(e,dt){
 const k=e.kind,t=e.age
 const speed=[74,64,32,99,50,80,52,43,55,90,43,44][k]
 if(e.dash>0){
 e.dash-=dt;e.x+=Math.sin(e.aim)*222*dt;e.y+=Math.cos(e.aim)*222*dt
 if(e.dash<=0){e.retreat=true;if(e.trail)spread(e,7,Math.PI,2.8,108)}
 if(e.x<5||e.x>395)e.y=600
 return
 }
 if(e.retreat){e.y+=dt*145;return}
 if(e.warning>0||e.beamTime>0||e.sweep>0)return
 if(k>=15)return outerMove(e,dt)
 e.y+=dt*speed
 switch(k){
 case 0:e.x=e.base+e.sign*(e.pattern===0?32*Math.sin(t*1.6):47*Math.sin(t*1.18+e.i*.35));break
 case 1:e.x=e.base+e.sign*19*Math.sin(t*1.8);break
 case 2:e.x=e.base+e.sign*29*Math.sin(t*.7);break
 case 3:e.x=e.base+e.sign*34*Math.sin(t*1.9);break
 case 4:e.x=e.base+e.sign*42*Math.sin(t*1.32);break
 case 5:e.x=200-e.sign*148*Math.cos(t*(.94+e.pattern*.08));break
 case 6:e.locked=e.y<90||(e.y>202&&e.y<279);if(e.locked)e.x+=dt*e.sign*36;break
 case 7:e.x+=dt*clamp(g.x-e.x,-48,48);break
 case 8:e.x=e.base+e.sign*43*Math.sin(t*.95);if(e.y>165)e.shield=0;break
 case 9:e.x+=dt*(clamp(g.x-e.x,-56,56)+Math.sin(t*4)*e.sign*85);break
 case 10:e.x=e.base+e.sign*54*Math.sin(t*.85);break
 case 11:e.x+=dt*clamp(200-e.x,-26,26);break
 }
 e.x=clamp(e.x,25,375)
}
function release(e){
 if(e.kind>=15)return outerFire(e)
 const k=e.kind,t=e.turn++,a=e.aim
 switch(k){
 case 0:spread(e,1,a,0,120);break
 case 1:spread(e,14,e.pattern*.12,Math.PI*26/14,107);e.hp=0;burst(e.x,e.y,'#ff8465',40);break
 case 2:e.sweep=5;e.interval=0;break
 case 3:case 9:
 e.dash=k===3?.82:.64
 if(k===3)spread(e,2,a,.34,155)
 break
 case 4:
 spread(e,9,e.sign*(t%2?-.23:.23),Math.PI*16/9,98);break
 case 5:spread(e,3,a,.64,133);break
 case 6:missile(e,0);break
 case 7:e.beamTime=.55;sound('laser');break
 case 8:spread(e,4,a,1.1,118);break
 case 10:missile(e,-14);missile(e,14);break
 case 11:
 if(g.enemies.length<9)for(const side of [-1,1])createUnit(0,e.x+side*35,e.y+10,0,side,1)
 break
 }
 e.fire=[1.91,9,1.32,9,1.82,1.47,2.1,2.22,1.55,9,2.05,2.5][k]
}
function stepUnit(e,dt){
 e.age+=dt;e.hit-=dt;specialUnit21(e,dt)
 if(!moveTeam21(e,dt))moveUnit(e,dt)
 if(e.dash>0||e.retreat)return
 if(e.sweep>0){
 e.interval-=dt
 if(e.interval<=0){spread(e,1,e.aim+(e.sweep-3)*.19*e.sign,0,127);e.interval=.105;e.sweep--}
 return
 }
 if(e.beamTime>0){
 e.beamTime-=dt
 if(g.y>=e.y&&Math.abs(e.x-g.x)<10)damage()
 return
 }
 if(e.warning>0){
 e.warning-=dt
 if(e.warning<=0){release(e);extraFire21(e)}
 return
 }
 const k=e.kind
 if(e.locked||e.y<32||e.y>(k===11?255:370))return
 if((e.fire-=dt)>0)return
 if((k===1||k===20)&&e.y<149+e.i*44)return
 if(([3,9,15,23,26].includes(k))&&e.y<(k!==9?112:192)+e.i*40)return
 if(k!==1&&dist(e,g)<62)return
 e.aim=targetAngle(e)
 if(e.dive||e.form===6||[3,9,15,23,26].includes(k))e.aim=clamp(e.aim,-.85,.85)
 e.warning=[.16,.86,.44,.68,.41,.16,.55,1,.35,.62,.61,.72,0,0,0,.62,.35,.65,.4,.25,.84,.56,.68,.61,.49,.95,.67][k]
 if(e.form===6||e.dive)e.warning=.77
 if((k===7||k===25))sound('alarm')
}
function paintUnit(c,e){
 const k=e.kind
 c.save()
 if(e.beamTime>0){
 c.fillStyle='#ff264e';c.fillRect(e.x-7,e.y,14,562);c.fillStyle='#fff5ce';c.fillRect(e.x-3,e.y,6,562)
 }
 if(e.warning>0){
 const dash=e.dive||e.form===6||[3,9,15,23,26].includes(k)
 const col=(k===7||k===25)?'#ff555e':dash?'#ffda51':k===4?'#be95ff':'#ffd16e'
 circle(e.x,e.y,e.r+3+e.warning*13,null,col,1.5)
 if(dash||(k===7||k===25)){
 const a=(k===7||k===25)?0:e.aim,len=(k===7||k===25)?562:e.dive||e.form===6?182:k===9?142:k===15?169:182
 c.save();c.translate(e.x,e.y);c.rotate(-a);c.fillStyle=col
 c.globalAlpha=.16;c.fillRect(-8,0,16,len);c.globalAlpha=1;c.setLineDash([6,5])
 c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(0,len);c.stroke();c.restore()
 }
 if([6,10,17,22].includes(k)){
 c.strokeStyle='#ffc069';c.lineWidth=2
 for(let i=0;i<4;i++){c.beginPath();c.arc(g.x,g.y,30+e.warning*17,i*1.57,i*1.57+.78);c.stroke()}
 }
 }
 if(e.copy)c.globalAlpha=.62;else if(e.locked)c.globalAlpha=.35
 c.translate(e.x,e.y)
 if(e.dash>0||e.warning>0&&([3,9,15,23,26].includes(k)))c.rotate(-e.aim)
 if(k===3||k===5){
 c.fillStyle=k===3?'#ffb460':'#70e3ff'
 for(const dx of [-7,7])c.fillRect(dx-1,-14,2,-(e.dash>0?21:7))
 }
 if(e.elite)c.scale(1.32,1.32);else if(e.form!==undefined)c.scale(1.12,1.12)
 icon(c,k,0,0,[49,44,65,40,50,52,54,53,50,52,60,59,0,0,0,45,48,51,60,54,41,60,55,48,45,56,48][k])
 if(e.shield>0)circle(0,0,28,'#00aaff22','#54e7ff',2)
 if(e.locked)circle(0,0,23+4*Math.sin(e.age*5),null,'#99ddffaa')
 c.restore()
}

const supplies={
 P:['주무기','#61ffea',3],M:['미사일','#ffbd60',4],S:['보호막','#78baff',3],
 H:['내구도','#89ff91',1],U:['반격 강화','#e9a1ff',2]
}
function supplyDrop(e){
 if(g.boss||g.defeated++%4)return
 const cycle='PMSUHPMSUH'
 const id=cycle[Math.floor((g.defeated-1)/4)%cycle.length]
 g.items.push({id,x:clamp(e.x,18,382),y:Math.min(520,e.y),age:0})
}
function collect(id){
 const [label,color,max]=supplies[id]
 const full=id==='H'?g.hp>=mode().hp:g.gear[id]>=max
 if(full){g.score+=500;charge(10)}
 else if(id==='H')g.hp++
 else g.gear[id]++
 if(!full&&id==='S'){g.assemble=.32;sound('equip')}
 const info=full?'+500점 · 충전 +10':id==='H'?'+1':id==='S'?g.gear.S+'회 방어':id==='M'?['','호크','트윈 호크','하이드라','메테오'][g.gear.M]:'Lv.'+g.gear[id]
 g.pickup={color,text:label+' '+info,time:1.45}
 sound('graze')
}
function stepGear(dt){
 if(g.pickup)g.pickup.time-=dt
 g.items=g.items.filter(item=>{
 item.age+=dt
 const d=dist(g,item)
 if(d<28){collect(item.id);return false}
 if(d<96||campaign()&&!g.boss&&(g.t>118||!g.midDone&&g.t>58))item.pull=true
 if(item.pull){
 const f=Math.min(1,405*dt/d)
 item.x+=(g.x-item.x)*f;item.y+=(g.y-item.y)*f
 }else item.y+=dt*79
 return item.y<581
 })
 if(!g.gear.M)return
 g.reload=Math.max(0,g.reload-dt)
 if(g.reload>0||!nearest(g))return
 launchMissiles()
}
function primary(){
 g.muzzle=.047;const lv=g.gear.P,begin=g.shots.length
 if(p===0){
 for(let j=-1;j<=1;j++)shot(g.x,g.y-14,j*117,-442,1)
 if(lv>=2)for(const j of [-1,1])shot(g.x+7*j,g.y-9,j*55,-442,lv===3?.45:.3)
 }else if(p===1){
 shot(g.x,g.y-19,0,-580,4+(lv-1)*.6,false,true)
 }else if(p===2)for(let j of [-1,1])shot(g.x+j*22,g.y,j*140,-360,1+(lv-1)*.12,true)
 else wingFire(lv)
 for(let i=begin;i<g.shots.length;i++)g.shots[i].power*=perk(0)
 g.fire+=[.148,.185,.24,.182,.31,.215][p]*(1-.045*(lv-1))*(1-.04*part16(0))
 sound('fire')
}
function paintGear(c){
 c.save()
 for(const {id,x,y,age} of g.items){
 const col=supplies[id][1]
 c.save();c.translate(x,y)
 if(!$('reduce').checked)circle(0,0,17+2*Math.sin(age*5),null,col+'77',1)
 c.beginPath()
 for(let j=0;j<6;j++)c.lineTo(15*Math.sin(j*Math.PI/3),15*Math.cos(j*Math.PI/3))
 c.closePath();c.fillStyle='#061425';c.fill();c.strokeStyle=col;c.lineWidth=2;c.stroke()
 c.fillStyle=col;c.textAlign='center';c.font='bold 16px Arial';c.fillText(id,0,5)
 c.restore()
 }
 shield20(c)
 c.restore()
}
function gearHud(set){
 for(const id of ['P','M','S','U'])set('rank'+id,id==='S'?(g.gear.S?g.gear.S+'회':'—'):id==='M'&&g.gear.M===4?'MAX':g.gear[id]?'Lv.'+g.gear[id]:'—')
 const msg=g.pickup
 set('got',msg?.time>0?msg.text:'')
 if(msg)$('got').style.color=msg.color
}
function gearPanel(){
 return '<div class="mobile kit">'+['P','M','S','U'].map(k=>'<div style="color:'+supplies[k][1]+'"><strong>'+k+'</strong><span>'+supplies[k][0]+'</span><b id="rank'+k+'"></b></div>').join('')+'</div><div id="got" role="status"></div>'
}

const reduced=()=>$('reduce').checked
function comboFactor(){return g.chain>=10?3:g.chain>=6?2:g.chain>=3?1.5:1}
function resetChain(){g.chain=0;g.window=0}
function downUnit(e){
 g.chain++;g.window=4;g.peak=Math.max(g.peak,g.chain)
 const value=[300,450,800,420,550,410,620,720,820,520,730,950,0,0,0,500,590,710,840,540,570,880,780,620,630,890,650][e.kind]*comboFactor()
 g.score+=value
 const heavy=e.r>=19
 blast(e.x,e.y,e.r*(heavy?2.2:1.75),heavy?2:1)
 if(!reduced())g.labels.push({x:clamp(e.x,35,365),y:e.y,age:0,value})
}
function blast(x,y,size,tier){
 const mutedFx=reduced()
 const life=mutedFx?.28:[0,.33,.55,.68][tier]
 const sparks=[]
 if(!mutedFx)for(let i=0;i<tier*7;i++){
 const a=(i+Math.random())*Math.PI*2/(tier*7),v=size*(.65+Math.random())
 sparks.push([Math.cos(a)*v,Math.sin(a)*v])
 }
 g.blazes.push({x,y,size,tier,age:0,life,sparks})
 if(!mutedFx)g.kick=Math.max(g.kick,[0,.6,1.7,3.6][tier])
 sound('boom')
}
function impactTime(dt){
 g.kick=Math.max(0,g.kick-dt*18)
 g.cut=Math.max(0,g.cut-dt)
 g.blazes=g.blazes.filter(f=>(f.age+=dt)<f.life)
 g.labels=g.labels.filter(f=>(f.age+=dt)<.58)
}
function paintBlasts(c){
 c.save()
 for(const f of g.blazes){
 const {x,y,size,tier,age,life,sparks}=f,u=age/life,r=size*(1-(1-u)**3)
 c.globalAlpha=1-u
 if(reduced()){circle(x,y,r*.6,null,'#ffbd69',2);continue}
 if(tier>1){
 for(let i=0;i<6;i++){
 const a=i*1.047+u*.24
 circle(x+r*.46*Math.cos(a),y+r*.4*Math.sin(a)-u*size*.4,r*.46,'#332534bb')
 }
 circle(x,y,r*1.12,null,'#ffb965',2)
 }
 c.globalCompositeOperation='lighter'
 const fire=c.createRadialGradient(x,y,0,x,y,1+r)
 fire.addColorStop(0,'#fffacc');fire.addColorStop(.31,'#ff9c35');fire.addColorStop(1,'#fa371200')
 circle(x,y,1+r,fire)
 for(const [dx,dy] of sparks){
 c.beginPath();c.strokeStyle=dy>0?'#ff9248':'#fff0a3';c.lineWidth=1.6
 c.moveTo(x+dx*u*.76,y+dy*u*.76+u*u*12);c.lineTo(x+dx*u,y+dy*u+u*u*12);c.stroke()
 }
 c.globalCompositeOperation='source-over';tile20(c,u<.11?6:u<.59?7:8,x,y-u*9,size*(1.5+u))
 }
 c.font='bold 13px monospace';c.textAlign='center';c.lineWidth=3
 for(const f of g.labels){
 c.globalAlpha=Math.min(1,(.58-f.age)*5);c.strokeStyle='#08131e';c.fillStyle='#ffeb96'
 const y=f.y-12-f.age*54
 c.strokeText('+'+f.value,f.x,y);c.fillText('+'+f.value,f.x,y)
 }
 c.restore()
}
function startCollapse(){
 prepare21()
 const b=g.boss
 g.collapse={t:0,i:0};g.boss.notice=0;g.boss.open=0
 g.wind=null;g.finisher=0;g.freeze=g.salvo=g.aegis=0;g.fx=[];g.hitTime=g.tip=g.cut=g.flash=g.beam=0;g.bullets=[];g.enemies=[];g.orbit=[];g.shots=[];b.lasers=[]
 resetChain()
}
function collapseStep(dt){
 const b=g.boss,f=g.collapse
 f.t+=dt*(!reduced()&&f.t<.2?.5:1)
 const quick=reduced(),mid=b.mid
 const interval=mid?.108:.16
 const parts=mid?[[b.x-42,135],[b.x+38,149],[b.x,b.core.y]]:
 [...b.nodes.map(n=>[n.x,n.y]),[b.x-46,118],[b.x+42,133],[b.x,b.core.y]]
 if(!quick&&f.i<parts.length&&f.t>=f.i*interval){
 const [x,y]=parts[f.i++]
 blast(x,y,f.i===parts.length?88:44,f.i===parts.length?3:2)
 }
 const last=(parts.length-1)*interval
 if(!quick&&!mid&&f.t>last+.39&&!f.final){f.final=true;blast(b.x,b.core.y,124,3)}
 b.fade=quick?0:clamp((f.t-last)/.42,0,1)
 if(f.t>=(quick?.25:mid?last+.58:Math.max(1.92,last+1.07))){
 g.collapse=null
 if(mid)endMid();else finishRoute()
 }
}
function impactHud(c){
 c.save()
 if(g.chain>1&&!g.collapse){
 const x=g.x<200?274:10,y=g.boss?70:11
 c.fillStyle='#071427ed';c.fillRect(x,y,116,30)
 c.fillStyle='#ffcb71';c.fillRect(x,y+28,116*g.window/4,2)
 c.font='bold 13px monospace';c.textAlign='left';c.fillStyle='#fff'
 c.fillText(g.chain+' CHAIN',x+7,y+18);c.fillStyle='#ffcb71';c.fillText('×'+comboFactor(),x+76,y+18)
 }
 if(g.collapse){
 c.fillStyle='#051324df';c.fillRect(96,278,208,36);c.textAlign='center';c.font='bold 16px Malgun Gothic';c.fillStyle='#ffdc85'
 c.fillText((g.boss.mid?mids[s]:areas[s][3])+' 격파',200,302)
 }else if(g.cut>0){
 const col=['#66fff2','#ffcf64','#d5a2ff','#7ddaff','#ff9962','#7affca'][p],a=pictures[pilots[p][0]]
 const y=g.y<240?382:78
 if(reduced()||!g.fullCast){
 c.fillStyle='#07162def';c.fillRect(118,y,164,29);c.fillStyle=col;c.font='bold 15px Malgun Gothic';c.textAlign='center';c.fillText(pilots[p][5],200,y+20)
 }else{
 const u=1-g.cut/.72
 c.translate(-1*Math.max(0,1-u*6)**2*400+Math.max(0,(u-.76)/.24)**2*400,y)
 c.beginPath();c.moveTo(0,6);c.lineTo(393,0);c.lineTo(352,82);c.lineTo(0,87);c.closePath()
 const bg=c.createLinearGradient(145,0,390,0);bg.addColorStop(0,'#071223');bg.addColorStop(.72,'#091628');bg.addColorStop(1,col+'aa');c.fillStyle=bg;c.fill();c.lineWidth=3;c.strokeStyle=col;c.stroke();c.clip()
 if(a?.naturalWidth&&p>=3)c.drawImage(a,0,230,1254,600,0,0,184,88);else if(a?.naturalWidth)c.drawImage(a,1087,[650,650,592][p],426,204,0,0,184,88)
 c.fillStyle=col;c.beginPath();c.moveTo(178,0);c.lineTo(190,0);c.lineTo(156,90);c.lineTo(144,90);c.fill()
 c.textAlign='left';c.font='bold 13px Malgun Gothic';c.fillText(pilots[p][1]+'   /   '+(g.fullCast?'궁극기':'근접 반격'),202,30)
 c.fillStyle='#fff';c.font='italic 900 28px Malgun Gothic';c.fillText(pilots[p][5],193,64)
 }
 }
 c.restore()
}

const routes14=[
 ['잠긴 구도심','등대항의 불빛','옥상에 남은 구조 신호를 따라 등대항으로 진입하세요. 너울의 날개 포대를 파괴해 대피선이 나갈 길을 확보하세요.','항로 확보','주택가 옥상에서 신호 확인. 대피선을 부두로 보낸다.','마지막 탑승자까지 확인했다. 등대 쪽을 부탁한다.','해무의 날개','날개 포대 파괴 후 청록색 핵을 노리세요.'],
 ['해상 풍력단지','멈춰 버린 바람','대수문에 전력을 보내던 변전소가 끊겼습니다. 집게등의 레이저를 피하며 양쪽 집게를 무력화하세요.','전력 복구','대피선이 외해에 진입했다. 변전소 응답은 아직 없다.','예비 전력으로 전환한다. 풍력단지 끝까지 밀고 가라.','폭풍의 요새','흰 점선을 피해 집게를 하나씩 파괴하세요.'],
 ['해온 대수문','새벽을 여는 문','전력은 돌아왔지만 이무기가 수문을 봉쇄했습니다. 몸통 포대 세 곳을 부수고 이마의 동력핵을 파괴하세요.','수문 개방','대피선 전부 수문 앞에 도착. 남은 시간은 한 번의 밀물뿐이다.','수문 제어실 연결 완료. 봉쇄만 풀리면 바로 연다.','수문의 파수꾼','몸통 포대 세 곳을 부순 뒤 이마를 노리세요.']
]
const voices=[
 ['지붕 위에 손전등이 보여요. 저쪽부터 갈게요.','바람이 거세졌네요. 터빈 사이로 들어갈게요.','배들이 다 보여요. 제가 앞을 열겠습니다.','아까 그 손전등이에요. 배 위에서 흔들고 있어요.'],
 ['부두까지 직선으로 뚫는다. 뒤를 따라와.','포신 정렬 완료. 집게부터 하나씩 떼어 낸다.','장갑이 두껍군. 한 곳씩 뚫으면 돼.','마지막 배까지 통과했다. 이제 우리도 돌아가자.'],
 ['드론을 보냈어. 구조 신호, 하나도 놓치지 않을게.','낙뢰 간격을 잡았어. 다음 번개 전에 건너자.','몸통에 신호가 셋이야. 하나씩 끊을게.','드론이 마지막 배를 따라가고 있어. 이제 해가 뜨네.']
]
const narrative=()=>stage.selectedIndex===0
function launch(){launch18()}
function storyNext(){show(({4:5,5:2,6:7,7:0})[page])}
function storySkip(){show(page>=6?0:2)}
function storyScreen(n){
 const mission=routes14[s],pilot=pilots[p],brief=n===5,credits=n===7
 const title=['마지막 구조 신호',mission[1],'수문 너머의 아침','역조'][n-4]
 const label=['PROLOGUE　 /　 해온시 · 일몰','BRIEFING　 /　 0'+(s+1)+'　'+mission[0],'EPILOGUE　 /　 해온시 · 일출','UNDERTOW　 /　 CREDITS'][n-4]
 const copy=['바다가 도심을 덮친 저녁, 해온의 무인 방어망이 대피선을 적으로 인식했다. 끊긴 무전 사이로 아이의 목소리가 들렸다.',mission[2],'일륜이 멈추고 구름 사이로 해온의 등대가 보였다. 마지막 대피선이 바깥 바다로 빠져나갈 때, 처음 듣던 그 목소리가 다시 들렸다.', '해온 구조 비행대　 /　 서하 · 태오 · 나린 · 율 · 해진 · 솔'][n-4]
 const line=n===4?'“등대가 보여요. 여기서 불을 비추면 찾을 수 있나요?”':brief?voices[p][s]:'“이젠 우리도 보여요. 고마워요!”<br>'+pilot[1]+'　/　'+voices[p][6]
 const bg=n===4?'01-old-town':brief?areas[s][0]:'03-floodgate'
 app.innerHTML=`<section class="cinema ${reduced()?'still':''}">
 <div class="pan" style='background-image:${art(bg)}'></div>
 <div class="storycopy"><small>${label}</small><h2>${title}</h2><p>${copy}</p>
 ${credits?`<div class="roll"><p>출격 조종사　 <b>${pilot[1]} · ${pilot[2]}</b></p><p>음악　 역광 비행 · 수문 경보</p><p>최종 점수　 ${g.score.toLocaleString()}　 /　 최대 콤보　 ${g.peak}</p><strong>끝까지 함께해 주셔서 감사합니다.</strong></div>`:
 `<div class="transcript"><b>${brief?pilot[1]+'　/　'+pilot[2]:'구조 무선망　 /　 채널 07'}</b><p>${line}</p></div>${brief?'<div class="path">'+routes14.slice(s<3?0:3,s<3?3:6).map((r,k)=>{const i=k+(s<3?0:3);return '<span class="'+(s===i?'here':'')+'">0'+(i+1)+' '+r[3]+'</span>'}).join('')+'</div>':''}`}</div>
 ${brief?img(pilot[0]+'-ship',76,47,29):n===6?img(pilot[0]+'-ship',77,42,19):''}
 <footer><div>${n===4||brief&&s===0?'<button onclick="show(1)">조종사 선택</button>':''} ${n===4||n===6?'<button onclick="storySkip()">건너뛰기</button>':''}</div>
 <button class="go" onclick="storyNext()">${['작전 브리핑','출격','크레딧','타이틀'][n-4]}　›</button></footer></section>`
}
function radioLine(){
 if(!narrative()||g.collapse||g.entry)return
 if(g.boss){
 if(g.boss.t>5||g.boss.t<1.5)return
 return g.boss.mid?['관제',mids[s]+' 접근. '+tactics[s]]:[pilots[p][1],p>=3?['수치 확인. ','조준 끝! ','길이 보여요. '][p-3]+areas[s][4]:s>=3?['약점 확인! '+areas[s][4],'조준 완료. '+areas[s][4],'드론이 찾았어. '+areas[s][4]][p]:[['포격 사이로 들어갑니다.','조준선 확인! 집게부터 노릴게요.','몸통 장갑을 벗겨 볼게요.'],['날개부터 잘라 낸다.','조준선 확인. 집게부터 날린다.','장갑 확인. 화력을 집중한다.'],['드론으로 날개를 묶어 볼게.','레이저 궤도 확인. 집게를 노려.','세 포대의 신호를 잡았어. 순서대로 갈게.']][p][s]]
 }
 const t=g.t
 if(t>2&&t<7)return ['관제',routes14[s][4]]
 if(t>31&&t<36)return [pilots[p][1],voices[p][s]]
 if(t>64&&t<69)return ['관제',routes14[s][5]]
 if(t>94&&t<99)return [pilots[p][1],['대피선이 지나갈 때까지 버텨 볼게요.','탄약은 충분하다. 계속 전진한다.','드론이 항로를 찾았어. 나만 따라와.','냉각포 준비 완료.','로켓 재장전 완료!','날개를 접고 틈을 노릴게요.'][p]]
}
function storyHud(){
 const msg=radioLine(),panel=$('radio14')
 panel.hidden=!msg
 if(msg){
 if(panel.dataset.line!==msg[1]){
 panel.dataset.line=msg[1];panel.querySelector('b').textContent='무전　/　'+msg[0]
 panel.querySelector('p').textContent=msg[1]}
 }
 const banner=$('alert14')
 banner.hidden=!g.entry
 if(g.entry)banner.style.setProperty('--progress',reduced()?1:1-g.entry/2.6)
}
function alertPanel(){
 const m=routes14[s]
 return `<div id="alert14" hidden><div class="scan14"></div>${img(areas[s][1],50,39,s>=2?53:76)}<div><small>WARNING　 /　 0${s+1}</small><h2>${areas[s][3]}</h2><strong>${m[6]}</strong><p>${m[7]}</p><button onclick="skipEntry()">전투 시작　›</button></div></div>`
}
function skipEntry(){if(page===2&&!g.paused&&g.entry){g.entry=0;draw()}}

const modes=[
 {label:'쉬움',hp:5,speed:.78,armor:.78,guard:2},
 {label:'보통',hp:3,speed:1,armor:1,guard:1.5},
 {label:'어려움',hp:2,speed:1.2,armor:1.22,guard:1},
 {label:'전문가',hp:2,speed:1.35,armor:1.4,guard:.85},
 {label:'극한',hp:1,speed:1.5,armor:1.6,guard:.7}
]
function mode(){return modes[$('level').selectedIndex]}
function recordKey(k){return k+($('level').selectedIndex===1?'':'.'+mode().label)}
function effect(x,y,color,size){
 const explosion=color.startsWith('#ff')
 const f={x,y,color,size,age:0,particles:[]}
 if(explosion){
 sound(color==='#ff4766'?'hurt':'boom')
 if(!$('reduce').checked)for(let i=0;i<18;i++){
 const angle=Math.random()*Math.PI*2,speed=size*(.25+Math.random()*1.4)
 f.particles.push([Math.sin(angle)*speed,Math.cos(angle)*speed])
 }
 }
 g.fx.push(f)
}
function paintEngines(c){
 const flame=['#58f8ff','#ff9c31','#bf8bff','#87cfff','#ff8548','#66ffd4'][p]
 const len=$('reduce').checked?10:(g.slow?9:17)+Math.sin(g.t*52)*3
 c.save()
 c.globalCompositeOperation='lighter'
 for(const k of [-1,1]){
 const x=g.x+k*[6,11,6,5,6,5][p], y=g.y+[18,22,14,21,22,21][p]
 const grad=c.createLinearGradient(x,y,x,y+len)
 grad.addColorStop(0,'white');grad.addColorStop(.3,flame);grad.addColorStop(1,flame+'00')
 c.fillStyle=grad;c.beginPath();c.moveTo(x-3,y);c.lineTo(x,y+len);c.lineTo(x+3,y);c.fill()
 }
 c.restore()
}
function paintDetails(c){
 if($('reduce').checked)return
 c.save()
 if(g.hitTime>0){
 const glow=c.createRadialGradient(200,280,125,200,280,335)
 glow.addColorStop(0,'#ff000000');glow.addColorStop(1,'#ff4038aa')
 c.globalAlpha=g.hitTime/.35;c.fillStyle=glow;c.fillRect(0,0,400,562)
 }
 c.globalCompositeOperation='lighter'
 for(const f of g.fx){
 if(!f.particles.length)continue
 let u=f.age/.4
 c.globalAlpha=(1-u)**2
 circle(f.x,f.y,f.size*(.25+u*.58),'#ff6e18')
 circle(f.x,f.y,f.size*.25,'#fff9c3')
 c.globalAlpha=1-u
 for(const [x,y] of f.particles){
 c.lineWidth=2;c.strokeStyle=f.color;c.beginPath()
 c.moveTo(f.x+x*u,f.y+y*u);c.lineTo(f.x+x*u*.75,f.y+y*u*.75);c.stroke()
 }
 }
 if(g.flash>0){
 let u=1-g.flash/.75
 c.globalAlpha=1-u
 if(p===3){circle(g.x,g.y,15+u*270,null,"#8bdeff",4)}else if(p===0){
 for(let j=0;j<3;j++)circle(g.x,g.y,15+u*325+j*17,null,'#6cf6ef',3)
 }else if(p===1||p===4){
 for(let j=0;j<24;j++)c.fillStyle='#ffd278',c.fillRect(g.x+Math.sin(j*88)*58,g.y-(j*93+u*530)%550,2,28)
 }else{
 for(let j=0;j<6;j++){
 c.beginPath();c.arc(g.x,g.y,50+u*150,j*1.047+u*4,j*1.047+u*4+.8);c.lineWidth=5;c.strokeStyle=p===5?'#72ffbf':'#da96ff';c.stroke()
 }
 }
 }
 if(g.orbit.length)for(const r of [52,69]){c.globalAlpha=.48;circle(g.x,g.y,r,null,'#d7a8ff',1.5)}
 c.restore()
}
let muted=false
const opts=['level','music','effects','reduce']
function saveOptions(){
 try{localStorage.setItem('undertow.options',JSON.stringify([$('level').selectedIndex,$('music').value,$('effects').value,$('reduce').checked,muted]))}catch{}
}
try{
 const a=JSON.parse(localStorage.getItem('undertow.options'))
 if(a&&modes[a[0]]){
 $('level').selectedIndex=a[0];$('music').value=a[1];$('effects').value=a[2];$('reduce').checked=!!a[3];muted=!!a[4]
 }else $('reduce').checked=matchMedia('(prefers-reduced-motion: reduce)').matches
}catch{}
function reflect(){ $('mute').textContent=muted?'소리 끔':'소리 켬';$('mute').setAttribute('aria-pressed',String(muted)) }
reflect()
$('level').onchange=()=>{saveOptions();$('level').blur();show(page)}
$('settings').onclick=()=>{if(page===2&&!g.paused)pause();$('prefs').showModal()}
$('mute').onclick=()=>{muted=!muted;reflect();saveOptions();syncAudio();$('mute').blur()}
for(const name of opts.slice(1))$(name).oninput=()=>{saveOptions();syncAudio()}
$('effects').onchange=()=>sound('graze')

let ac,mix,sfx,noise
const limits={}
function initSound(){
 if(!window.AudioContext)return
 if(!ac){
 ac=new AudioContext()
 mix=ac.createGain();sfx=ac.createGain()
 const limiter=ac.createDynamicsCompressor()
 mix.connect(limiter);sfx.connect(limiter);limiter.connect(ac.destination)
 noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate)
 const v=noise.getChannelData(0)
 for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1
 syncAudio()
 }
 if(ac.state==='suspended')ac.resume().catch(()=>{})
}
document.addEventListener('pointerdown',initSound,true)
document.addEventListener('keydown',initSound,true)
function playTone(bus,t,type,a,b,dur,peak){
 const n=type==='noise',node=n?ac.createBufferSource():ac.createOscillator()
 const env=ac.createGain()
 if(n){
 node.buffer=noise
 const f=ac.createBiquadFilter();f.type='lowpass'
 f.frequency.setValueAtTime(a,t);f.frequency.exponentialRampToValueAtTime(b,t+dur)
 node.connect(f);f.connect(env)
 }else{
 node.type=type;node.frequency.setValueAtTime(a,t);node.frequency.exponentialRampToValueAtTime(b,t+dur)
 node.connect(env)
 }
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(peak,t+.006)
 env.gain.exponentialRampToValueAtTime(.0001,t+dur)
 env.connect(bus);node.start(t);node.stop(t+dur+.01)
}
function sound(id){
 if(!ac||muted||!+$('effects').value)return
 const t=ac.currentTime
 if(t<(limits[id]||0))return
 limits[id]=t+({hit:.07,fire:.12,graze:.12,boom:.05}[id]||.1)
 const tone=(...a)=>playTone(sfx,t,...a)
 if(id==='thrust'){tone('noise',480,3800,.21,.19);tone('sine',192,62,.18,.12)}
 if(id==='equip')tone('sine',290,1780,.24,.22)
 if(id==='crack'){tone('noise',8700,1200,.3,.31);tone('triangle',2200,330,.17,.23)}
 if(id==='detonate'){tone('noise',1800,85,.26,.24);tone('sine',119,34,.21,.23)}
 if(id==='release'){tone('sine',171,40,.41,.32);tone('noise',4100,90,.34,.22)}
 if(id==='weakpoint')tone('triangle',1840,690,.081,.135)
 if(id==='fire')tone('triangle',[740,310,960,1090,240,830][p],94,.092,.105)
 if(id==='hit')tone('noise',3200,440,.06,.21)
 if(id==='graze')tone('sine',920,1760,.105,.15)
 if(id==='boom'||id==='hurt'){
 tone('noise',id==='hurt'?4100:2600,76,.49,.57)
 tone('sine',154,29,.39,.42)
 if(id==='hurt')tone('sawtooth',385,70,.42,.14)
 }
 if(id==='cast'){tone('noise',6500,260,.75,.38);tone('triangle',[160,780,410,1520,195,505][p],[1640,38,2450,275,83,2050][p],.7,.46)}
 if(id==='alarm'||id==='laser')tone('triangle',id==='laser'?340:150,id==='laser'?1280:580,.53,.27)
 if(id==='result')tone('triangle',g.hp?290:500,g.hp?1180:63,.65,.32)
}
function syncAudio(){
 if(!ac)return
 mix.gain.setTargetAtTime(muted?0:+$('music').value/100,ac.currentTime,.022)
 sfx.gain.setTargetAtTime(muted?0:+$('effects').value/100,ac.currentTime,.022)
 if(page===3)sound('result')
 musicState()
}

const scores=[
 {bpm:148,bass:[40,36,43,38,40,45,36,38,40,36,43,38,45,36,38,35],
 chords:[[59,62,67],[60,64,71],[59,62,69],[57,62,66],[55,59,64],[57,60,67],[55,60,64],[57,62,66],[59,64,67],[60,64,67],[59,62,67],[57,62,69],[57,60,64],[55,60,67],[57,62,66],[59,63,66]],
 lead:[[76,0,0,79,0,83,0,0,81,0,79,0,0,74,0,0],[0,72,0,76,0,0,79,0,83,0,0,84,0,79,0,0],[74,0,0,71,0,74,0,0,79,0,81,0,0,83,0,0],[81,0,0,78,0,0,74,0,0,0,76,0,78,0,0,0],[83,0,0,79,0,76,0,0,74,0,0,76,0,79,0,0],[81,0,0,0,0,84,0,83,0,0,81,0,76,0,0,0],[79,0,0,76,0,0,72,0,0,0,74,0,76,0,79,0],[78,0,0,74,0,0,69,0,0,0,0,0,71,0,74,0]]},
 {bpm:176,bass:[38,38,34,36,38,41,39,33,38,36,34,33,38,39,36,33],
 chords:[[62,65,69],[60,65,69],[58,62,65],[60,63,67],[62,65,69],[60,65,68],[58,63,67],[57,61,64],[57,62,65],[55,60,63],[58,62,65],[57,61,64],[57,62,65],[58,63,67],[60,63,67],[57,61,64]],
 lead:[[74,0,0,75,74,0,0,69,0,0,65,0,0,69,0,0],[0,0,72,0,0,69,0,65,0,62,0,0,0,0,0,0],[70,0,0,74,0,77,0,0,76,0,0,74,70,0,0,0],[75,0,0,0,72,0,67,0,0,0,0,63,0,0,67,0],[69,0,0,74,0,75,0,0,81,0,0,77,0,74,0,0],[80,0,0,0,77,0,72,0,0,0,68,0,0,72,0,0],[75,0,0,70,0,67,0,0,63,0,0,67,0,70,0,0],[73,0,0,69,0,0,64,0,0,0,0,0,0,0,0,0]]}
]
const hz=n=>440*2**((n-69)/12)
function note(bus,time,midi,duration,volume,shape='triangle'){
 const freq=hz(midi)
 playTone(bus,time,shape,freq,freq,duration,volume)
}
function scoreStep(bus,which,index,t){
 const song=scores[which],bar=Math.floor(index/16)%16,k=index%16,dt=15/song.bpm
 const root=song.bass[bar],ch=song.chords[bar],fill=bar%4===3&&k>=12
 const kick=(which?[0,3,6,8,10,14]:[0,6,8,11]).includes(k)
 if(kick)playTone(bus,t,'sine',124,36,.195,.58)
 if(k===4||k===12||fill&&k%2===1){
 playTone(bus,t,'noise',7700,750,.135,.24)
 playTone(bus,t,'triangle',212,94,.085,.15)
 }
 if(!(k%2)||fill)playTone(bus,t,'noise',11000,2800,k%4===2?.081:.042,k%4===2?.095:.049)
 if(!(k%2)||which&&k===11){
 const bass=root+(k===6||k===14?12:0)
 note(bus,t,bass,dt*2.45,.32)
 note(bus,t,bass+12,dt*1.45,.047,'sawtooth')
 }
 if((which?[0,3,10]:[0,7]).includes(k))for(const n of ch)note(bus,t,n,dt*(which?3.7:9),.093)
 if(k%2===1&&bar!==15)note(bus,t,ch[(k+bar)%3]+12,dt*1.45,.084,'sine')
 let m=song.lead[bar%8][k]
 if(bar===15)m=[73,0,76,0,0,0,73,0,69,0,0,0,0,0,0,0][k]-(which?0:2)
 if(m){
 note(bus,t,m,dt*3.6,.17)
 note(bus,t,m-12,dt*2,.043,'square')
 note(bus,t+dt*3,m,dt*2,.041,'sine')
 if(bar>=8)note(bus,t,m+12,dt*1.8,.045,'sine')
 }
}
let playing=-1,nextBeat=0,sequence=0,band=null
function pump(){
 if(playing<0||!ac||ac.state!=='running')return
 if(nextBeat<ac.currentTime)nextBeat=ac.currentTime+.01
 while(nextBeat<ac.currentTime+.15){
 scoreStep(band,playing,sequence,nextBeat)
 sequence=(sequence+1)%256
 nextBeat+=15/scores[playing].bpm
 }
}
function musicState(){
 const wanted=page===2&&!g.paused&&!muted&&!document.hidden&&+$('music').value>0?Number(!!g.boss):-1
 if(wanted===playing)return
 if(band){
 const old=band;old.gain.setTargetAtTime(0,ac.currentTime,.024)
 setTimeout(()=>old.disconnect(),300);band=null
 }
 playing=wanted
 if(wanted<0)return
 band=ac.createGain();band.connect(mix)
 sequence=0;nextBeat=ac.currentTime+.025
 pump()
}
setInterval(pump,35)

const source15=id=>assets?assets[id]:id+'.png'
function home15(){
 const d=wallet.resume,index=stage.selectedIndex
 const label=special()?mission()[0]:narrative()?'캠페인 출격':practice()?'보스 연습':'생존 훈련'
 const name=special()?'해온시 항로 지도':narrative()?'해온시 구조 작전':areas[s][2]+(practice()?' · '+areas[s][3]:' · 60초')
 app.innerHTML=`<div class="cover"></div><div class="shade15"></div>
 ${d?`<button class="continue16" onclick="resumeRun()"><b>이어하기　›</b><br>0${d.s+1}　${areas[d.s][2]} · ${pilots[d.p][1]} · ${modes[d.level].label}</button>`:''}
 <div class="title"><h1>역조</h1><h3>UNDERTOW</h3>
 <div class="launch15">${go(label,1)}<button onclick="openChart()">항로 지도</button><button class="opBtn" onclick="openMissions()">특별 작전</button></div></div>
 <button class="route15" onclick="openChart()"><small>${special()?'MAP　/　01 — 06':index?'PRACTICE　 /　 0'+(s+1):'CAMPAIGN　 /　 01 — 06'}</small><strong>${name}　›</strong>
 <span>${areas.map(([a],i)=>'<i class="'+(special()||!index||s===i?'lit':'')+'" style=\'background-image:'+art(a)+'\'>0'+(i+1)+'</i>').join('')}</span></button>`
}
function bars15(i){
 const data=[['이동 속도',[230,188,267,218,179,285].map((v,j)=>Math.round(v*(1+.05*part16(1,j)))),328],['분당 발사',[.148,.185,.24,.182,.31,.215].map((v,j)=>Math.round(60/(v*(1-.04*part16(0,j))))),462],['탄당 위력',[1,4,1,1.4,2.6,1.5],4]]
 return '<div class="metrics">'+data.map(([k,v,m])=>'<div>'+k+'<i><em style="width:'+100*v[i]/m+'%"></em></i><b>'+v[i]+'</b></div>').join('')+'</div>'
}
function select15(){
 app.innerHTML=`<div class="pick"><div class="flex"><h2>조종사 선택</h2><div class="wings18"><button class="${p<3?'active':''}" onclick="choose(0)">1편대</button><button class="${p>=3?'active':''}" onclick="choose(3)">2편대</button></div><button onclick="openChart()">${special()?mission()[0]:narrative()?'전체 항로':areas[s][2]}　/　지도 ›</button></div>
 <div class="cards">${pilots.map(([id,name,ship,type,gun,skill],i)=>Math.floor(i/3)!==Math.floor(p/3)?"":`<button aria-pressed="${p===i}" class="card ${p===i?'active':''}" onclick="choose(${i})">${face(i)}<div class="info"><small>0${i+1}　/　${type} · Lv.${rank16(i)}</small><h3>${name} · ${ship}</h3><p>${gun}　/　${skill}</p><img alt="${ship}" class="thumb" src="${source15(id+'-ship')}">${bars15(i)}${!available(i)?`<span class="lock18"><b>잠금</b>${unlockText(i)}</span>`:i>=3?'<span class="lock18 ready19">해금 완료</span>':""}</div></button>`).join('')}</div></div>
 <footer><button onclick="show(0)">타이틀</button>${available(p)?`<p><b>${pilots[p][5]}</b>　${pilots[p][6]}</p>`:`<div class="unlock19"><span>${pilots[p][1]} 해금 · ${unlockText(p)}</span><button onclick="stage.selectedIndex=${p===3?1:0};choose(0)">${p===3?"훈련":"캠페인"}으로 이동 ›</button></div>`}<button class="go" onclick="${!available(p)&&!practice()?"try18()":"launch()"}">${!available(p)&&!practice()?"보스 체험":pilots[p][1]} ${!available(p)&&!practice()?"":narrative()?'선택':'출격'}　›</button></footer>`
}
let chartIndex=0
function openChart(){chartIndex=s;paintChart();$('world').showModal()}
function commitChart(i){
 $('world').close();stage.selectedIndex=i;show(1)
}
function paintChart(){
 const j=chartIndex,a=areas[j]
 $('world').innerHTML=`<div class="flex"><h3>해온시 항로 지도</h3><button onclick="$('world').close()">닫기</button></div>
 <div class="chart15">
 <svg viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden="true">
 <defs><pattern id="mesh" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#235064"/></pattern></defs>
 <rect width="800" height="300" fill="url(#mesh)"/>
 <g fill="#193b4d" stroke="#397082" stroke-width="2">
 <path d="M0 0H283L241 42 217 38 200 74 155 81 120 129 64 141 72 177 39 184 0 243Z"/>
 <path d="M800 90L742 123 752 145 701 177 663 171 630 226 540 262 536 300H800Z"/>
 <path d="M300 90l51-35 43 6-13 24-48 13Z M242 246l38-24 47 8-17 29-43 6Z M480 24l53-12 24 22-52 16Z M575 168l25-27 28 11-20 25Z"/>
 </g><path d="M128 69 H664 Q780 135 664 204 H128" fill="none" stroke="#7eeadd" stroke-width="3" stroke-dasharray="8 7"/>
 </svg>
 ${areas.map((v,i)=>`<button aria-pressed="${i===j}" onclick="chartIndex=${i};paintChart();$('world').querySelector('[aria-pressed=true]').focus()" style="left:${[16,50,83,83,50,16][i]}%;top:${[23,23,23,68,68,68][i]}%"><i style='background-image:${art(v[0])}'>0${i+1}</i><strong>${v[2]}</strong></button>`).join('')}</div>
 <div class="destination"><div><small>0${j+1}　 /　 ${routes14[j][3]}</small><h3>${a[2]}</h3></div><img src="${source15(a[1])}" alt=""><strong>${a[3]}</strong></div>
 <div class="actions15"><button onclick="commitChart(${1+j+(j>=3?3:0)})">60초 훈련</button><button onclick="commitChart(${4+j+(j>=3?3:0)})">보스 연습</button><button class="go" onclick="commitChart(0)">전체 캠페인　›</button></div>`
}
function grade15(){
 const grade=g.hp===0?'C':g.hits===0?'S':g.hits===1?'A':'B'
 return `<div class="grade15"><strong>${grade}</strong><span>이번 항로 피격　${g.hits}회</span></div>`
}
function slow15(){
 if(g.paused)return
 g.precise=!g.precise
 $('precision').setAttribute('aria-pressed',g.precise)
 $('precision').textContent=g.precise?'저속 켜짐':'저속 이동'
}
function progress15(){
 const pos=g.boss?.mid?1:g.boss?4:sector()
 const a=$('segments15')
 if(a.dataset.pos!==String(pos)){
 a.dataset.pos=pos
 a.innerHTML=sectorNames[s].slice(0,campaign()?5:4).map((name,j)=>'<i title="'+name+'" class="'+(j===pos?'current':j<pos?'done':'')+'"></i>').join('')
 }
}
const wide=$('wide15')
function wideState(){
 const active=document.fullscreenElement||document.body.classList.contains('expand15')
 wide.textContent=active?'화면 복원':'전체화면'
 wide.setAttribute('aria-pressed',!!active)
}
wide.onclick=async()=>{
 wide.blur()
 if(document.fullscreenElement)await document.exitFullscreen()
 else if(document.body.classList.contains('expand15'))document.body.classList.remove('expand15')
 else try{await document.documentElement.requestFullscreen()}catch{document.body.classList.add('expand15')}
 wideState()
}
document.addEventListener('fullscreenchange',wideState)

function unlockText(i){return ["","","","60초 훈련 1회 성공","캠페인 1구역 완료","캠페인 3구역 완료"][i]}

const saveId='undertow.flight.v16'
const cleanProfile=()=>({gold:0,xp:pilots.map(()=>0),paths:pilots.map(()=>0),ships:pilots.map(()=>[0,0,0]),unlocked:[],records:{},resume:null})
let storageIssue='',wallet=loadProfile()
function loadProfile(){
 try{
 const saved=localStorage.getItem(saveId)
 if(saved){
 const v=JSON.parse(saved)
 if(!Number.isSafeInteger(v.gold)||v.gold<0||![3,6].includes(v.ships?.length)||v.xp?.length!==v.ships.length||!v.records||!Array.isArray(v.unlocked))throw Error()
 while(v.xp.length<6){v.xp.push(0);v.ships.push([0,0,0])}
 v.paths??=pilots.map(()=>0)
 return v
 }
 }catch{storageIssue='저장소를 읽을 수 없어 이번 실행에서만 유지됩니다.'}
 return cleanProfile()
}
function persist(){
 if(!storageIssue)try{localStorage.setItem(saveId,JSON.stringify(wallet))}
 catch{storageIssue='저장할 수 없어 이번 실행에서만 유지됩니다.'}
 refreshGold()
}
function refreshGold(){
 $('dockOpen').textContent='격납고　'+wallet.gold.toLocaleString()+' G'+(storageIssue?' ⚠':'')
 $('dockOpen').disabled=page>=2&&page!==3
}
function savePoint(){
 if(!narrative()||!checkpoint)return
 wallet.resume={p,s,level:$('level').selectedIndex,cp:structuredClone(checkpoint)}
 persist()
}
function nextPoint(){
 return {stats:{...snapshot(),hits:0,base:g.score},hp:Math.min(mode().hp,g.hp+1)}
}
function resumeRun(){
 const d=wallet.resume
 if(!d)return
 p=d.p;s=d.s;stage.selectedIndex=0;$('level').selectedIndex=d.level
 checkpoint=structuredClone(d.cp)
 show(checkpoint.mid||checkpoint.after||checkpoint.boss?2:5)
}
const goals=[
 ['첫 구조','캠페인 항로 하나 완료',80,()=>narrative()],
 ['무결점 비행','내구도 손실 없이 완료',100,()=>!g.hits],
 ['연쇄 격추','10콤보 달성 후 완료',100,()=>g.peak>=10],
 ['해온의 새벽','해온 대수문 돌파',240,()=>narrative()&&s===2],
 ['삼인 편대','조종사 세 명 모두 경험치 획득',160,()=>wallet.xp.slice(0,3).every(x=>x>0)],
 ['고공 비행','어려움 이상에서 완료',150,()=>$('level').selectedIndex>=2],
 ['에이스','한 조종사 숙련도 5레벨 달성',200,()=>wallet.xp.some(x=>x>=400)]
]
goals.push(['폭풍 너머','천공 요새 돌파',350,()=>narrative()&&s===5])
const rank16=i=>Math.min(5,1+Math.floor(wallet.xp[i]/100))
const gameType=()=>practice()?2:campaign()?0:1
function settle(){
 if(g.reward)return
 const success=g.hp>0,type=gameType(),level=$('level').selectedIndex
 const earned=success&&type!==2
 const xp=earned?(type?40:100):0
 let gold=earned?(type?60:140+s*30):0
 const points=g.score-g.base,key=[level,type,s].join('-')
 const prior=pilots.map((_,i)=>available(i))
 const old=wallet.records[key]||{score:0,wins:0}
 const grade=!success?'C':g.hits===0?'S':g.hits===1?'A':'B'
 wallet.records[key]={score:Math.max(points,old.score),wins:old.wins+Number(success),grade:!old.grade||'SABC'.indexOf(grade)<'SABC'.indexOf(old.grade)?grade:old.grade}
 
 wallet.xp[p]+=xp
 const badges=[]
 if(earned)goals.forEach(([name,desc,cost,check],i)=>{
 if(!wallet.unlocked.includes(i)&&check()){wallet.unlocked.push(i);gold+=cost;badges.push(name)}
 })
 wallet.gold+=gold
 g.reward={gold,xp,badges,points,opened:pilots.filter((_,i)=>!prior[i]&&available(i)).map(v=>v[1])}
 if(narrative()&&success)wallet.resume=s===5?null:{p,s:s+1,level,cp:nextPoint()}
 persist()
}
function receipt(){
 const {xp,gold,badges}=g.reward
 return '<div class="reward16">'+(storageIssue?storageIssue:xp?'+'+gold+' G　 /　 '+pilots[p][1]+' +'+xp+' XP'+(badges.length?'　·　업적 '+badges.length+'개':''):practice()?'보스 연습 · 기록만 저장':'완료 시 골드와 경험치 지급')+(g.reward.opened.length?' · '+g.reward.opened.join('·')+' 해금':'')+'</div>'
}
const parts16=[['속사 장치','발사 간격',4,'−'],['추진기','이동 속도',5,'+'],['축전지','출격 시 반격 충전',10,'+']]
const costs=[120,220,340]
const part16=(k,i=p)=>wallet.ships[i][k]
let dockTab=0,ship16=0,recordMode=0,recordLevel=1
function openDock(){
 if(page>=2&&page!==3)return
 ship16=p;recordMode=category();rankArea=s;recordLevel=$('level').selectedIndex
 dockTab=page===3?3:0
 paintDock();$('dock').showModal()
}
function purchase(k){
 if(!$('dock').open||dockTab!==0||page>1&&page!==3)return
 if(!available(ship16))return
 const row=wallet.ships[ship16],cost=costs[row[k]]
 if(!cost||cost>wallet.gold)return
 wallet.gold-=cost;row[k]++;persist();paintDock()
}
function shop16(){
 const i=ship16,x=wallet.xp[i],rank=rank16(i)
 return `<div class="fleet16">${pilots.map(([id,name,ship],j)=>`<button class="${j===i?'active':''}" onclick="ship16=${j};paintDock()"><img src="${source15(id+'-ship')}" alt=""><span>${name} · ${ship}<br><b>${available(j)?"Lv."+rank16(j):"잠금"}</b></span></button>`).join('')}</div>
 <div class="flex"><strong>${pilots[i][1]}　/　숙련도 Lv.${rank}</strong><b>${rank===5?'MAX':x%100+' / 100 XP'}</b></div>${bar(rank===5?100:x%100)}${tree(i)}
 ${parts16.map(([title,desc,n,sign],k)=>{
 const lv=part16(k,i),price=costs[lv]
 return `<div class="line16"><div><strong>${title}　<b>Lv.${lv}</b></strong><span>${desc} ${lv?sign:''}${lv*n}% ${price?'→ '+sign+(lv+1)*n+'%':''}</span></div><button ${!available(i)||!price||price>wallet.gold?'disabled':''} onclick="purchase(${k})">${price?price+' G · 강화':'최대 강화'}</button></div>`
 }).join('')}
 <p>선택한 기체에 영구 적용됩니다. 캠페인 항로 완료 시 140~290 G, 생존 훈련 성공 시 60 G를 받습니다.</p>`
}
function log16(){
 return `<div class="flex"><select aria-label="기록 모드" onchange="recordMode=this.selectedIndex;paintDock()">${['캠페인','60초 훈련','보스 연습'].map((v,i)=>'<option '+(i===recordMode?'selected':'')+'>'+v+'</option>').join('')}</select><select aria-label="기록 난이도" onchange="recordLevel=this.selectedIndex;paintDock()">${modes.map((v,i)=>'<option '+(i===recordLevel?'selected':'')+'>'+v.label+'</option>').join('')}</select></div>
 ${areas.map((a,i)=>{
 const v=wallet.records[[recordLevel,recordMode,i].join('-')]
 return `<div class="line16"><div><strong>0${i+1}　${a[recordMode===2?3:2]}</strong><span>완료 ${v?.wins||0}회　/　최고 등급 ${v?.grade||'—'}</span></div><b>${v?v.score.toLocaleString()+'점':'—'}</b></div>`
 }).join('')}<p>이번 버전부터 항로별 획득 점수와 최고 등급을 각각 기록합니다.</p>`
}
function paintDock(){
 const u=wallet.unlocked
 $('dock').innerHTML=`<div class="flex"><h3>격납고</h3><strong class="coin16">${wallet.gold.toLocaleString()} G</strong><button onclick="$('dock').close()">닫기</button></div>
 <div class="tabs16">${['강화 상점','업적 '+u.length+'/'+goals.length,'항로 기록','개인 랭킹'].map((t,i)=>'<button class="'+(dockTab===i?'active':'')+'" onclick="dockTab='+i+';if(dockTab===2&&recordMode>2)recordMode=0;paintDock()">'+t+'</button>').join('')}</div>
 ${dockTab===3?ranks19():dockTab===0?shop16():dockTab===2?log16():goals.map(([a,b,c],i)=>'<div class="line16"><div><strong>'+a+'</strong><span>'+b+'</span></div><b>'+(u.includes(i)?'달성 ✓':c+' G')+'</b></div>').join('')+'<p>캠페인과 생존 훈련에서만 달성할 수 있습니다. 최초 달성 시 보상이 자동 지급됩니다.</p>'}
 <div class="save16">${storageIssue||'이 브라우저에 자동 저장 · 새 캠페인은 첫 체크포인트에서 이전 진행 상황을 대체합니다.'}</div>`
}
$('dockOpen').onclick=openDock
$('dock').onclose=()=>{if(page<2)show(page)}

routes14.push(...outer)

const additional=[
 ['빙판 사이로 물길이 보여요. 제 뒤로 오세요.','연기 너머에 송전탑이 보여요.','저 아래 불빛들이 기다리고 있어요. 꼭 돌아갑시다.'],
 ['유빙은 내가 걷어 낸다. 속도 유지해.','열이 오르기 전에 포신부터 자른다.','마지막 포탄까지 쓴다. 길을 열어 주지.'],
 ['부표 신호를 연결했어. 안전한 길을 찾았어.','열원을 역추적했어. 발전기부터 멈출게.','바람이 바뀌고 있어. 드론을 중심부로 보낼게.']
]
voices.forEach((v,i)=>v.splice(3,0,...additional[i]))
sectorNames.push(['유빙 외해','주황 부표 수로','극지 관측소','빙하 협곡','쇄빙 도크'],['현무암 해변','용암 운하','제철 단지','화산 열곡','마그마 노심'],['황혼 운해','공중 송전탑','낙뢰 회랑','상층 성채','폭풍의 눈'])
mids.push('쇄빙함 설벽','제련선 홍련','궤도환 천칭')
tactics.push('양현에서 발사되는 어뢰를 한쪽으로 유인하세요.','낙하탄 두 줄 사이로 이동하세요.','엇갈리는 회전 고리 틈으로 빠져나가세요.')
phaseTitles.push(['빙편 사격','어뢰 추격','광폭화'],['용광로 포격','열선 봉쇄','광폭화'],['광륜 방어','나선 기류','광폭화'])
rageTips.push('어뢰가 꺾인 뒤 반대 방향으로 선회하세요.','주황색 부채꼴 사이에서 붉은 조준선을 피하세요.','고리의 회전 방향이 바뀝니다. 틈을 따라 움직이세요.')
const newFoes=['빙침 요격기','눈꽃 회전기','쌍동 잠수정','설원 자주포','화염 박쥐','고열 기뢰','잿빛 전갈','분화 잠항정','백익 매','분광 드론','위성 포대','뇌광 창기']
const advice=['점선을 확인한 뒤 옆으로 이동하세요.','여섯 갈래 탄 사이로 진입하세요.','어뢰가 꺾이면 반대로 움직이세요.','좌우 포문 사이를 노리세요.','교차 진입 후 양옆으로 퍼집니다.','두 겹의 원형 탄막을 주의하세요.','가운데 침을 먼저 피하세요.','잠항 중에는 공격이 통하지 않습니다.','급강하 직전 방향을 고정합니다.','세 갈래 광탄 사이로 이동하세요.','붉은 레이저 예고선을 벗어나세요.','돌진 후 후방으로 탄막을 남깁니다.']
for(let i=0;i<12;i++){
 names[15+i]=newFoes[i];intel[15+i]=advice[i]
}
for(let j=0;j<3;j++){
 const base=15+4*j
 roster.push([base,base+1,base+2,base+3])
 waves.push(waves[j].map(row=>row.map(k=>base+k%4)))
}
function outerTile(c,key,n,x,y,w,h){
 const a=pictures[key],m=key.startsWith('zone')?6:2
 if(a?.naturalWidth)c.drawImage(a,n%3*512+m,Math.floor(n/3)*512+m,512-2*m,512-2*m,x,y,w,h)
}
function outerMove(e,dt){
 const n=e.kind-15,t=e.age,d=e.sign
 e.y+=dt*[99,54,50,36,85,68,42,57,93,64,45,105][n]
 const waves=[31,60,24,48,0,33,0,45,66,45,0,33]
 e.x=e.base+d*waves[n]*Math.sin(t*(n%3+1)*.93)
 if(n===4)e.x=200-d*146*Math.cos(t*1.17)
 if(n===6||n===10)e.x=e.base+=dt*clamp(g.x-e.base,-43,43)
 if(n===7)e.locked=e.y<85||e.y>225&&e.y<280
 e.x=clamp(e.x,25,375)
}
function outerFire(e){
 const n=e.kind-15,a=e.aim,i=e.turn++,d=e.sign
 e.fire=[9,1.42,2,1.65,1.6,9,1.55,2.12,9,1.3,2.15,9][n]
 switch(n){
 case 0:e.dash=.76;spread(e,2,a,.48,128);break
 case 1:spread(e,6,i*.48,Math.PI*5/3,104);break
 case 2:missile(e,12*d);spread(e,2,a,.68,107);break
 case 3:for(const x of [-16,16])spread({x:e.x+x,y:e.y},2,x*.012,.36,129);break
 case 4:spread(e,4,a,1.17,130);break
 case 5:for(let j=0;j<2;j++)spread(e,8,j*.39,Math.PI*7/4,90+j*35);e.hp=0;blast(e.x,e.y,33,1);break
 case 6:spread(e,1,a,0,175);spread(e,4,a,1.36,107);break
 case 7:missile(e,-12);missile(e,12);break
 case 8:e.dash=.82;spread(e,4,a,1.18,131);break
 case 9:for(let j=-1;j<=1;j++)spread(e,2,j*.55+d*.15,.13,129);break
 case 10:e.beamTime=.6;sound('laser');spread(e,2,0,1,130);break
 case 11:e.dash=.82;e.trail=true;break
 }
}
function outerMid(b,o,a){
 if(s===3){
 const q=b.turn%2?1:-1
 missile(o,q*26);spread(o,5,q*.24,1.28,117);b.fire=1.24
 }else if(s===4){
 for(const dx of [-46,46])spread({x:o.x+dx,y:o.y},3,Math.sin(b.turn)*.38,.55,127)
 if(b.turn%3===0)spread(o,3,a,.4,143)
 b.fire=1.14
 }else{
 spread(o,12,Math.sin(b.turn*.68),Math.PI*11/6,114)
 if(b.turn%4===1)spread(o,4,a,1.2,134)
 b.fire=.8
 }
}
function outerBoss(b,alive,t,a,rage){
 const o=b.core
 if(s===3){
 for(const fin of alive)spread(fin,4,-Math.sign(fin.dx)*.33,1.05,116)
 if(t%3===1)for(const dx of [-18,18])missile(o,dx)
 else spread(o,rage?7:5,a,.98,132)
 b.fire=rage?.83:b.phase===1?1.4:1.13
 }else if(s===4){
 for(const gun of alive)if(t%2===0)laser(gun.x,gun.y,1,gun)
 if(!alive.length&&t%3===0)laser(clamp(g.x,20,380),o.y,.98,o)
 for(const sign of [-1,1])spread(o,rage?5:3,sign*(.48+.22*Math.cos(t)),.64,125)
 if(t%2)spread(o,3,a,.52,145)
 b.fire=rage?.92:1.23
 }else{
 const angle=(b.phase===2?-1:1)*t*.29
 spread(o,14,angle,Math.PI*13/7,rage?131:111)
 if(t%4===1)for(const sign of [-1,1])laser(clamp(g.x,85,315)+sign*54,80,1.1,o)
 if(t%3===0&&alive.length)spread(alive[t%alive.length],3,a,.56,124)
 b.fire=rage?.54:.79
 }
}

const conditions=['','','','60초 훈련 1회 성공','캠페인 첫 항로 완료','해온 대수문 돌파']
function available(i){
 if(i<3)return true
 if(i===3)return Object.entries(wallet.records).some(([k,v])=>k.split('-')[1]==='1'&&v.wins>0)
 return wallet.unlocked.includes(i===4?0:3)
}
const paths=[
 ['밀물','확산탄 위력','급류','반사탄 위력'],
 ['강선','관통포 위력','과열','광선 위력'],
 ['동조','드론 위력','공명','궤도 타격력'],
 ['빙결탄','쌍열포 위력','영하','감속 지속 시간'],
 ['폭약','로켓 직격 위력','소이탄','일제 사격 위력'],
 ['연마','회전날 위력','장막','방어막 지속 시간']
]
function branchValue(i,b){return (b===1?15:8)+(rank16(i)>=4?(b===1?15:8):0)}
function perk(b){return rank16(p)>=2&&wallet.paths[p]===b?1+branchValue(p,b)/100:1}
function tree(i){
 if(!available(i))return '<p>해금 조건　'+conditions[i]+' · 보스 연습에서 미리 탑승할 수 있습니다.</p>'
 const ready=rank16(i)>=2
 return '<div class="branch18"><b>기체 특성</b>　Lv.2 분기 선택 · Lv.4 효과 2배<div>'+[0,1].map(b=>'<button '+(ready?'':'disabled')+' class="'+(ready&&wallet.paths[i]===b?'active':'')+'" onclick="specialize('+b+')">'+paths[i][2*b]+'<br>'+paths[i][2*b+1]+' +'+branchValue(i,b)+'%</button>').join('')+'</div></div>'
}
function specialize(b){
 if(!$('dock').open||dockTab!==0||rank16(ship16)<2||!available(ship16))return
 wallet.paths[ship16]=b;persist();paintDock()
}
function launch18(){
 if(!available(p)&&!practice())return
 show(narrative()?4:2)
}
function try18(){
 stage.selectedIndex=4+s+(s>=3?3:0)
 show(1);launch18()
}
function wingFire(lv){
 if(p===3){
 for(const side of [-1,1]){
 shot(g.x+side*9,g.y-15,0,-550,1.4+.21*(lv-1),false,true)
 g.shots.at(-1).ice=true
 }
 }else if(p===4){
 for(const side of [-1,1]){
 shot(g.x+side*15,g.y-8,side*8,-385,2.6+.42*(lv-1))
 g.shots.at(-1).rocket=44+lv*5
 }
 }else for(const side of [-1,1]){
 shot(g.x+side*10,g.y,side*84,-515,1.5+.23*(lv-1),false,true)
 g.shots.at(-1).blade=side
 }
}
function wingCast(full,u,n){
 if(p===3){
 g.freeze=(full?4:2.4)*perk(1)+u*.5
 for(let j=-3;j<=3;j++){
 shot(g.x+12*j,g.y-15,j*72,-570,5+u+n*.15,false,true)
 g.shots.at(-1).ice=true;g.shots.at(-1).lance=true
 }
 }else if(p===4){
 g.salvo=(full?14:8)+Math.min(10,Math.floor(n/3));g.salvoTimer=0
 }else{
 g.aegis=(full?3.2:1.9)*perk(1)+u*.34
 if(full)g.finisher=g.aegis;for(let i=0;i<12;i++){
 const a=i*Math.PI/6
 shot(g.x,g.y,410*Math.sin(a),410*Math.cos(a),6+u+n*.16,false,true)
 g.shots.at(-1).radial=true;g.shots.at(-1).blade=i%2?1:-1
 }
 }
}
function wingStep(dt){
 g.freeze=Math.max(0,g.freeze-dt);g.aegis=Math.max(0,g.aegis-dt)
 if(g.salvo>0&&(g.salvoTimer-=dt)<=0){
 const d=g.salvo%2?1:-1
 shot(g.x+17*d,g.y,120*d,-380,(4+g.gear.U)*perk(1),true,false,true)
 Object.assign(g.shots.at(-1),{rocket:78,trail:[]});sound('thrust')
 g.salvo--;g.salvoTimer=.088
 }
}
function recall(b){
 if(!b.back&&!b.radial)b.vx=b.blade*82*Math.cos(b.age*13)
 if(b.age<.18&&b.y>10&&b.x>9&&b.x<391)return
 if(!b.back&&(b.age>.74||b.y<12||b.x<10||b.x>390)){
 b.back=true;b.hit.clear()
 }
 if(b.back){
 const d=dist(b,g)
 if(d<16){b.dead=true;return}
 b.vx=(g.x-b.x)*515/d;b.vy=(g.y-b.y)*515/d
 }
}
function splash(b,e){
 for(const other of g.enemies)if(other!==e&&dist(other,e)<b.rocket)hurt(other,b.power*.45)
 g.fx.push({x:e.x,y:e.y,age:0,size:b.rocket,color:'#ffac58',particles:[]})
}
function wingAura(c){
 if(g.freeze>0){
 c.strokeStyle='#85daff';c.lineWidth=3;c.strokeRect(1,1,398,560)
 circle(g.x,g.y,34,null,'#82d8ff',2)
 }
 if(g.aegis>0){
 circle(g.x,g.y,65,'#32ffd013','#73ffdb',2)
 for(let i=0;i<6;i++){
 const a=i*Math.PI/3+(reduced()?0:g.aegis*3)
 circle(g.x+65*Math.sin(a),g.y+65*Math.cos(a),4,'#eaffcc')
 }
 }
}
voices.push(
 ['옥상 신호 포착. 정면 돌파합니다.','터빈 회전 주기 확인. 통과합니다.','장갑 이음새를 겨냥합니다.','빙하 지형은 제게 맡기세요.','냉각 장치 정상. 노심으로 갑니다.','폭풍이 멎는 순간을 노리죠.','마지막 불빛까지 확인했습니다. 임무 종료.'],
 ['옥상에 있는 사람들, 조금만 기다려!','바람이 세네. 묵직하게 간다!','수문은 내가 열게. 다들 물러서!','얼음쯤은 한 방이면 충분해.','용광로라니, 내 전문이지.','하늘 끝까지 따라가 주마!','꼬마야, 다음엔 맑은 날 만나자!'],
 ['길을 잃지 않게 앞에서 빛을 비출게요.','바람을 타면 금방이에요.','포대 사이로 지나갈게요.','얼음이 깨지는 소리를 따라가죠.','불길은 날개로 흘려보내죠.','바람이 잦아들어요. 지금이에요.','그 불빛 덕분에 저도 길을 찾았어요.'])

const missions=[
 ['무한 모드','60초마다 항로 변경 · 30초마다 적탄 속도와 출현 빈도 상승',0],
 ['보스 러시','최대 강화로 보스 6기 연속 격파 · 격파 시 내구도 1 회복',0],
 ['무결점 비행','유빙 해협에서 내구도 손실 없이 45초 생존',3],
 ['연쇄 격추','화산 공업항에서 10콤보 달성 후 60초까지 생존',4],
 ['침묵의 날개','천공 요새에서 반격을 사용하지 않고 60초 생존',5]
]
const special=()=>stage.selectedIndex>=13
const mission=()=>missions[stage.selectedIndex-13]
const rush=()=>stage.selectedIndex===14
const endless=()=>stage.selectedIndex===13
const silence=()=>stage.selectedIndex===17
const limit19=()=>stage.selectedIndex===15?45:60
const pressure=()=>Math.min(12,Math.floor(g.t/30))
const time19=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
const modeNames=['캠페인','60초 훈련','보스 연습',...missions.map(m=>m[0])]
const category=()=>special()?stage.selectedIndex-10:gameType()
function openMissions(){
 $('missions').innerHTML=`<div class="flex"><h3>특별 작전</h3><button onclick="$('missions').close()">닫기</button></div>
 ${missions.map(([name,desc,j],i)=>`<button class="op19" style='background-image:linear-gradient(90deg,#051327fc 32%,#051327ac),${art(areas[j][0])}' onclick="$('missions').close();stage.selectedIndex=${13+i};show(1)"><b>${i<2?'0'+(i+1):'도전 '+(i-1)}</b><span><strong>${name}</strong><br>${desc}</span>›</button>`).join('')}
 <button onclick="$('missions').close();openRanks()">개인 랭킹　›</button>`
 $('missions').showModal()
}
function openRanks(){
 openDock();dockTab=3;recordMode=category();rankArea=s;paintDock()
}
let rankArea=0
function ranks19(){
 const custom=recordMode>=3
 const rows=wallet.board?.[[recordLevel,recordMode,custom?0:rankArea].join('/')]||[]
 const select=(key,vals,ix)=>'<select aria-label="'+key+'" onchange="'+key+'=this.selectedIndex;paintDock()">'+vals.map((v,i)=>'<option '+(i===ix?'selected':'')+'>'+v+'</option>').join('')+'</select>'
 return `<div class="filter19">${select('recordMode',modeNames,recordMode)}${select('recordLevel',modes.map(m=>m.label),recordLevel)}${custom?'':select('rankArea',areas.map(a=>a[recordMode===2?3:2]),rankArea)}</div>
 <p>개인 최고 기록　/　TOP 5</p>
 ${rows.map((v,i)=>`<div class="line16"><div><strong>${i+1}위　${pilots[v.p][1]} · ${pilots[v.p][2]}</strong><span>${v.result}　·　${time19(v.seconds)}　·　${v.combo}콤보</span></div><b>${v.score.toLocaleString()}점</b></div>`).join('')||'<p>아직 기록이 없습니다. 작전을 마치면 여기에 저장됩니다.</p>'}
 <div class="muted">완료한 작전을 우선하고 같은 조건에서는 점수가 높은 순으로 표시합니다.</div>`
}
function rankRun(){
 if(g.ranked)return
 g.ranked=true
 const key=[$('level').selectedIndex,category(),special()?0:s].join('/')
 wallet.board??={}
 const rows=wallet.board[key]??=[]
 const success=special()?g.won:g.hp>0
 const row={score:g.score-g.base,p,combo:g.peak,seconds:special()?g.elapsed:Math.max(0,g.t),done:Number(success),result:endless()?'생존':rush()?g.bosses+'/6 격파':success?'완료':'실패'}
 rows.push(row)
 rows.sort((a,b)=>b.done-a.done||b.score-a.score||b.seconds-a.seconds)
 g.place=rows.indexOf(row)+1;rows.length=Math.min(5,rows.length)
 persist()
}
function startSpecial(){
 checkpoint=null
 g.elapsed=0;g.bosses=0;g.lap=0
 if(rush()){
 g.t=approach;enterBoss();g.entry=2.6;g.boss.introduced=true
 }
}
function rushNext(){
 if(g.hp<=0){g.won=false;show(3);return}
 g.bosses++;g.kills++;g.score+=10000+g.hp*1000
 if(g.bosses===6){g.won=true;show(3);return}
 s++;g.hp=Math.min(mode().hp,g.hp+1);g.shield=2;g.t=approach
 g.fx=[];g.freeze=g.aegis=g.salvo=0
 enterBoss();g.entry=2.6;g.boss.introduced=true
 $('app').style.setProperty('--sea',art(areas[s][0]))
 $('alert14').outerHTML=alertPanel()
}
function specialStep(dt){
 g.elapsed+=dt
 if(!endless())return
 const lap=Math.floor(g.t/60)
 if(lap!==g.lap){
 g.lap=lap;s=lap%6;g.score+=3000
 g.next=g.t+.45;g.wave=0;g.lastKind=-1
 }
}
function specialFinish(){
 const fail=g.hp<=0||stage.selectedIndex===15&&g.hits>0
 if(!fail&&(endless()||g.t<limit19()))return
 g.won=!fail&&(stage.selectedIndex!==16||g.peak>=10)
 if(g.won)g.score+=5000+g.hp*1000
 if(endless())g.score+=Math.floor(g.t)*25
 show(3)
}
function missionHud(set){
 const id=stage.selectedIndex
 set('opname',rush()?'보스 러시　/　'+(s+1)+' of 6':mission()[0])
 set('clock',rush()?g.bosses+' / 6':endless()?time19(g.t):time19(Math.ceil(Math.max(0,limit19()-g.t))))
 set('hint',endless()?'위험도 '+(pressure()+1)+'　·　'+areas[s][2]+' / 60초마다 항로 변경':rush()?areas[s][3]+' · '+areas[s][4]:id===16?'최대 '+g.peak+' / 10콤보　·　'+(g.peak>=10?'달성! 끝까지 생존하세요.':'4초 안에 이어서 격추하세요.'):mission()[1])
}
function specialReport(){
 const gold=endless()?Math.min(300,Math.floor(g.t/30)*15):rush()?g.bosses*35+(g.won?100:0):g.won?100:0
 const xp=Math.floor(gold/3)
 if(!g.ranked){wallet.gold+=gold;wallet.xp[p]+=xp;rankRun()}
 const title=endless()?'생존 기록':rush()?g.bosses+' / 6 격파':g.won?'도전 성공':'도전 실패'
 app.innerHTML=`<div class="cover" style="background:linear-gradient(90deg,#07132155,#071321b0),var(--sea) center/cover"></div>${img(pilots[p][0]+'-ship',26,50,30)}
 <div class="result"><small>${mission()[0]}　/　${mode().label}</small><h2>${title}</h2>
 <p>${pilots[p][1]}　·　${time19(g.elapsed)}　·　최대 ${g.peak}콤보</p>
 <div class="stat">${g.score.toLocaleString()}</div><p>${storageIssue||((g.place<=5?'개인 '+g.place+'위':'TOP 5 밖')+'　·　+'+gold+' G　·　+'+xp+' XP')}</p>
 <div class="flex"><button class="go" onclick="show(2)">재도전　›</button><button onclick="openRanks()">개인 랭킹</button></div>
 <div class="flex"><button onclick="show(1)">조종사 선택</button><button onclick="show(0)">타이틀</button></div></div>`
}

const hues20=['#56fff3','#ffbd42','#d38cff','#78dbff','#ff793d','#5bffbb']
const shell20=['','#53dfff','#c499ff','#ffd151']
const tau20=Math.PI*2
function tile20(c,i,x,y,w,h=w,a=0){
 const im=pictures.fx20
 if(!im?.naturalWidth)return
 const d=im.naturalWidth/3
 c.save();c.translate(x,y);if(a)c.rotate(a)
 c.globalCompositeOperation='lighter'
 c.drawImage(im,(i%3)*d,Math.floor(i/3)*d,d,d,-w/2,-h/2,w,h)
 c.restore()
}
function launchMissiles(){
 const lv=g.gear.M,lanes=[[],[g.side],[-1,1],[-2,-1,1,2],[-1,1]][lv]
 const targets=g.enemies.filter(e=>!e.locked&&e.hp>0&&e.y>=e.r).sort((a,b)=>dist(g,a)-dist(g,b))
 lanes.forEach((k,i)=>{
 const side=Math.sign(k)
 shot(g.x+side*22,g.y-3,k*146,-225,[0,2,2,1.45,2.4][lv],true,false,true)
 Object.assign(g.shots.at(-1),{aux:true,heavy:lv===4,target:targets[i%targets.length],trail:[]})
 })
 g.side*=-1;g.reload=1.38;sound('thrust')
}
function home20(b,dt){
 const t=b.target
 if(!t||t.locked||t.hp<=0||!g.enemies.includes(t))b.target=nearest(b)
 if(!reduced()&&(!b.trail.length||b.age-b.trail.at(-1).t>.016)){
 b.trail.push({x:b.x,y:b.y,t:b.age});if(b.trail.length>12)b.trail.shift()
 }
 if(!b.target||b.age<(b.shard?.12:.09))return
 const d=Math.max(1,dist(b,b.target)),k=1-Math.exp(-dt*(b.age<.25?11:28))
 b.vx+=((b.target.x-b.x)*462/d-b.vx)*k
 b.vy+=((b.target.y-b.y)*462/d-b.vy)*k
}
function strike20(b,e){
 if(b.heavy){
 for(let j=-1;j<=1;j++){
 shot(b.x,b.y,325*j,-260,1.1,true,false,true)
 Object.assign(g.shots.at(-1),{shard:true,trail:[]})
 }
 }
 if(b.aux||b.rocket)sound('detonate')
 if(g.impacts.length<32)g.impacts.push({x:b.x,y:b.y,t:0,size:b.heavy?83:b.rocket||b.aux?47:b.shard?26:17})
 if(b.heavy&&!reduced())g.kick=Math.max(g.kick,1.6)
}
function shot20(c,b){
 const a=Math.atan2(b.vx,-b.vy),lv=g.gear.P,col=hues20[p]
 if(b.trail&&!reduced()){
 c.save()
 for(let i=0;i<b.trail.length;i++){
 const z=b.trail[i],u=i/b.trail.length
 circle(z.x,z.y,(b.heavy?6:4)*(1.25-u),u>.65?'#ffb44d88':'#bbdbf333')
 }
 c.restore()
 }
 if(b.aux||b.rocket||b.shard){
 const d=b.shard?15:b.heavy?41:b.aux||b.returning?32:23+lv
 tile20(c,b.heavy?5:0,b.x,b.y,d,d,a);return
 }
 if(b.blade){tile20(c,3,b.x,b.y,b.radial?48:23+lv*2,undefined,b.age*14*b.blade);return}
 if(b.ice){tile20(c,2,b.x,b.y,b.lance?74:32,b.lance?92:32+lv*3,a);return}
 if(p===0){tile20(c,4,b.x,b.y,b.returning?51:20+lv*2,b.returning?48:24,a);return}
 c.save();c.translate(b.x,b.y);c.rotate(a)
 const w=p===1?6+lv:4,l=p===1?38:20
 const grad=c.createLinearGradient(0,-5,0,l)
 grad.addColorStop(0,'#fff');grad.addColorStop(.25,col);grad.addColorStop(1,col+'00')
 c.fillStyle=grad;c.beginPath();c.moveTo(0,-8);c.lineTo(w,0);c.lineTo(0,l);c.lineTo(-w,0);c.fill()
 circle(0,0,w*.54,'white')
 if(p===2)circle(0,0,6,null,col,1.4)
 c.restore()
}
function hex20(c,x,y,r){
 c.beginPath()
 for(let j=0;j<6;j++)c.lineTo(x+r*Math.cos(j*Math.PI/3),y+r*Math.sin(j*Math.PI/3))
 c.closePath()
}
function shield20(c){
 const n=g.gear.S,hit=g.shatter,col=shell20[n]
 if(n){
 const u=reduced()?1:1-g.assemble/.32
 c.save();c.translate(g.x,g.y)
 circle(0,0,37,col+'10',col,1.6)
 c.beginPath();c.arc(0,0,36,0,tau20);c.clip()
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
 const x=i*13.5,y=(j+(i%2)/2)*15.59,d=Math.hypot(x,y)
 if(d<19||d>44||u*44<d)continue
 hex20(c,x,y,8.6);c.strokeStyle=col+'88';c.lineWidth=.85;c.stroke()
 c.fillStyle=col+(hit>0?'86':d>29?'34':'10');c.fill()
 }
 c.restore()
 for(let j=0;j<n;j++){
 const x=g.x+(j-(n-1)*.5)*10
 hex20(c,x,g.y+38,4.8);c.fillStyle=col;c.fill();c.strokeStyle='#0b1631';c.stroke()
 }
 }
 if(hit>0){
 const t=1-hit/.42
 c.save();c.globalAlpha=1-t
 circle(g.breakX,g.breakY,35+t*32,null,shell20[g.broken],3)
 if(!reduced())for(let i=0;i<18;i++){
 const a=i*tau20/18,d=34+t*(32+i%4*13)
 hex20(c,g.breakX+d*Math.sin(a),g.breakY+d*Math.cos(a)+t*t*17,6*(1-t))
 c.fillStyle=i%2?'#ffffff':shell20[g.broken];c.fill()
 }
 c.restore()
 }
}
function step20(dt){
 g.shatter=Math.max(0,g.shatter-dt);g.assemble=Math.max(0,g.assemble-dt)
 g.impacts=g.impacts.filter(f=>(f.t+=dt)<.23)
 if(g.wind&&g.cut<=.39){const release=g.wind;g.wind=null;release();sound('release')}
 if(g.finisher>0&&(g.finisher-=dt)<=0){
 for(const e of g.enemies)if(dist(e,g)<145)hurt(e,12)
 burst(g.x,g.y,'#6affca',145);sound('release')
 }
}
function marks20(c){
 if(reduced())return
 const seen=new Set()
 for(const b of g.shots){
 const e=b.target
 if(!e||e.hp<=0||seen.has(e)||seen.size>=4)continue
 seen.add(e)
 for(let j=0;j<4;j++){
 const a=j*Math.PI/2+.5
 c.beginPath();c.arc(e.x,e.y,e.r+6,a,a+.56);c.strokeStyle='#ffdc83';c.lineWidth=2;c.stroke()
 }
 }
}
function arsenal20(c){
 const col=hues20[p]
 marks20(c)
 for(const b of g.shots)shot20(c,b)
 for(const f of g.impacts){
 const t=f.t/.23
 if(reduced()){circle(f.x,f.y,4,'#fff');continue}
 c.save();c.globalAlpha=1-t*t
 tile20(c,f.size<25||t<.2?6:t<.75?7:8,f.x,f.y,f.size<25?36:f.size)
 c.restore()
 }
 if(!reduced()&&g.muzzle>0)for(const x of p===1||p===0?[0]:[-14,14])tile20(c,6,g.x+x,g.y-20,47)
 if(g.beam>0){
 const w=g.width
 const grad=c.createLinearGradient(g.x-w,0,g.x+w,0)
 for(const [v,k] of [[0,'#ff702366'],[.22,'#ffbd24'],[.43,'#fffed1'],[.57,'#fff'],[.78,'#ffbd24'],[1,'#ff702366']])grad.addColorStop(v,k)
 c.fillStyle=grad;c.fillRect(g.x-w,0,2*w,g.y)
 if(!reduced())for(const side of [-1,1]){
 c.beginPath();for(let y=0;y<g.y;y+=13)c.lineTo(g.x+side*(w+6*Math.sin(y*3+g.beam*47)),y)
 c.lineWidth=2;c.strokeStyle='#fffb9d';c.stroke()
 }
 tile20(c,6,g.x,g.y-32,175)
 }
 if(g.orbit.length){
 const target=nearest(g,true)
 for(const [i,o] of g.orbit.entries()){
 if(o.drone){
 tile20(c,1,o.x,o.y,29)
 if(target&&o.life<.23){
 c.beginPath();c.moveTo(o.x,o.y);c.lineTo(target.x,target.y);c.strokeStyle=reduced()?'#f8c0ff55':'#f8c0ff97';c.lineWidth=1.6;c.stroke()
 }
 }else circle(o.x,o.y,3,'#e8afff','#fff')
 }
 }
 if(reduced())return
 if(g.cut>0&&g.fullCast){
 const t=1-g.cut/.72
 if(t<.46){
 c.fillStyle='#03092240';c.fillRect(0,0,400,562)
 for(let j=0;j<16;j++){
 const a=j*tau20/16+t*4,r=142-250*t
 circle(g.x+Math.sin(a)*r,g.y+Math.cos(a)*r,2+j%3,col)
 }
 }else if(!p){
 for(let i=0;i<3;i++)circle(g.x,g.y,22+(t-.46)*750+i*13,null,['#caffff','#1afdef99','#629aff88'][i],i*3+2)
 }
 }
 if(g.energy===100&&!silence())for(let i=0;i<9;i++){
 const u=(g.t*1.6+i/9)%1
 circle(g.x+Math.sin(i*7)*29,g.y+25-u*63,2*(1-u),col)
 }
 if(g.freeze>0)for(let j=0;j<18;j++){
 const left=j%2===0
 tile20(c,2,left?1:399,j*34,36,65,left?.78:-.78)
 }
 if(g.aegis>0)for(let i=0;i<6;i++){
 const a=i*Math.PI/3+g.aegis*3
 tile20(c,3,g.x+65*Math.sin(a),g.y+65*Math.cos(a),36,36,-a-1.57)
 }
}

const eliteInfo=['호위기에 보호막을 씌웁니다.','주변 적의 발사 간격을 단축합니다.','반투명 복제기 두 대를 보냅니다.','소형 기체를 추가로 출격시킵니다.','현재 위치에 폭격을 요청합니다.','체력이 30% 아래로 떨어지면 연사합니다.']
const escape21=['파도 사이 빈틈을 따라 이동','전기 기둥 사이로 이동','붉은 포격선 밖으로 이동','푸른 원을 피해 감속 방지','폭격 원에서 즉시 이탈','레이저가 안쪽으로 회전합니다']
const ultNames=['해일 포격','뇌전 감옥','대수문 붕괴','절대영도','화산 대폭발','천공 심판']
const eliteNames=['방어','지휘','복제','소환','폭격','광폭']
const eliteKinds=[2,4,8,18,21,24]
const hostileColors=['#ff4563','#ff872e','#ffe364','#eb85ff','#8de6ff','#a5fb54','#76efff','#ff712c']
const tough21=()=>$('level').selectedIndex>=2
const delay21=()=>[1.95,1.65,1.5,1.38,1.28][$('level').selectedIndex]
function prepare21(){
 g.fields=[];g.frost=0;g.enemyNote=null
}
function stamp21(c,i,x,y,d,a=0){
 const im=pictures.enemyFx21
 if(!im?.naturalWidth)return
 const w=im.naturalWidth/3,h=im.naturalHeight/3
 c.save();c.translate(x,y);c.rotate(a);c.globalCompositeOperation='lighter'
 c.drawImage(im,(i%3)*w,Math.floor(i/3)*h,w,h,-d/2,-d/2,d,d)
 c.restore()
}
function zone21(x,y,r,kind,delay,duration,end=null){
 const f={x,y,r,kind,delay,duration,end,age:0}
 g.fields.push(f);return f
}
function inside21(f,x,y){
 const {end}=f
 let dx=0,dy=0,u=0
 if(end){
 dx=end.x-f.x;dy=end.y-f.y
 u=clamp(((x-f.x)*dx+(y-f.y)*dy)/(dx*dx+dy*dy||1),0,1)
 }
 return Math.hypot(x-f.x-u*dx,y-f.y-u*dy)<=f.r
}
function hazards21(dt){
 g.frost=Math.max(0,g.frost-dt)
 if(g.enemyNote)g.enemyNote.t-=dt
 g.fields=g.fields.filter(f=>{
 const before=f.age
 f.age+=dt; if(f.swing)f.end.x=200+f.swing*(169-98*clamp((f.age-f.delay)/f.duration,0,1))
 if(f.age<f.delay)return true
 if(f.age>=f.delay+f.duration)return false
 if(before<f.delay){
 sound(f.end?'laser':'detonate')
 if(!f.end)burst(f.x,f.y,hostileColors[f.kind],f.r)
 }
 if(inside21(f,g.x,g.y)){
 if(f.kind===4)g.frost=.35
 else damage()
 }
 return true
 })
}
function ultimate21(b,dt){
 if(!b.used21&&b.core.hp>0&&b.core.hp<=b.core.max*.4){
 b.used21=true;b.ult={age:0,delay:delay21(),n:0,x:g.x,y:g.y}
 b.notice=0;b.lasers=[];g.bullets=[];sound('alarm')
 const {delay:d,x,y}=b.ult
 const column=(x,r,k,t=0,len=.78)=>zone21(x,40,r,k,d+t,len,{x,y:562})
 if(s===1)for(const j of [0,1,2,3])column(38+108*j,10,6,0,1.35)
 if(s===2)for(let j=0;j<5;j++)if(j!==(x<200?1:3))column(40+80*j,29,2,0,.8)
 if(s===3)for(let j=0;j<5;j++)zone21(40+j*80,j%2?350:480,46,4,d,1.55)
 if(s===4)for(let j=-1;j<=1;j++)zone21(clamp(x,122,278)+j*108,clamp(y-88*Math.abs(j),85,525),48,7,d+Math.abs(j)*.38,.48)
 if(s===5)for(const sign of [-1,1])zone21(200+sign*50,82,12,3,d,1.5,{x:200+sign*169,y:562}).swing=sign
 }
 const a=b.ult
 if(!a)return false
 a.age+=dt
 const t=a.age-a.delay,o=b.core
 if(t>=0&&a.n<4&&t>=a.n*.41){
 const j=a.n++
 if(s===0){
 const gap=clamp(a.x,60,340)+Math.sin(j*2)*32
 for(let x=10;x<400;x+=22)if(Math.abs(x-gap)>(tough21()?35:48))g.bullets.push({x,y:125+Math.cos(x/48+j)*26,vx:0,vy:156,kind21:0})
 }else if(s===1&&j%2===0)spread(o,tough21()?5:3,targetAngle(o),1.34,105)
 else if(s===2&&j===3)spread(o,tough21()?9:5,0,2.5,154)
 else if(s===3&&j%2===0)spread(o,14,j*.15,Math.PI*13/7,118)
 else if(s===4&&j===3)spread(o,tough21()?9:5,0,2.45,136)
 else if(s===5)spread(o,tough21()?14:10,j*.22,tau20*(1-1/(tough21()?14:10)),110)
 if(!j)sound('laser')
 }
 if(t<1.85){b.t-=dt;for(const e of [o,...b.nodes])e.hit-=dt;return true}
 b.ult=null;b.vulnerable21=2.25;b.open=2.25;b.fire=2.25;b.notice=0; sound('equip')
 return false
}
function team21(w){
 const elite=w%7===4
 if(elite){
 const e=createUnit(eliteKinds[s],clamp(g.x,80,320),-38)
 e.elite=true;e.r*=1.32;e.max=e.hp=Math.round(e.hp*(tough21()?3:2.45));e.skill=1.62
 e.form=4; e.fire=1.45
 for(const side of [-1,1]){
 const wing=createUnit([0,5,9,16,19,23][s],e.x+side*58,-57,0,side)
 wing.leader=e;wing.fire=1.76;wing.shield=s===0?3:0
 }
 g.enemyNote={text:'ELITE   /   '+eliteNames[s]+'형 · '+names[e.kind],t:1.8}
 return true
 }
 if(w%21===12)w--;else if(w%3!==2)return false
 const form=(Math.floor(w/3)+s)%7
 const kinds=[0,5,8,16,19,24]
 const lead=createUnit(form===6?[3,5,9,15,19,23][s]:kinds[s],200,-40)
 lead.form=form;lead.fire=1.25;lead.max=lead.hp=Math.ceil(lead.hp*1.5);lead.r*=1.12
 for(const side of [-1,1]){
 const x=form===2||form===3?200+side*162:200+side*62
 const e=createUnit(lead.kind,x,-68,side+1,side)
 e.leader=lead;e.dive=form===6;e.fire=lead.fire+(form===1||form===6?(side+2)*.38:.04)
 }
 return true
}
function moveTeam21(e,dt){
 const l=e.leader
 if(l&&(l.hp<=0||l.y>565)){
 e.breakAway=true;e.leader=null;e.base=e.x;e.retreat=true;e.shield=0;e.warning=0;e.dash=0;e.sweep=0;e.beamTime=0
 }
 if(e.breakAway){e.x=clamp(e.x+e.sign*93*dt,16,384);e.y+=dt*118;return true}
 if(e.retreat||e.dash>0||e.warning>0||e.beamTime>0||e.sweep>0)return false
 if(e.leader){
 const f=l.form,k=e.sign
 let dx=k*60,dy=-29
 if(f===1){dx=0;dy=-(k+2)*39}
 if(f===2){dx=k*Math.max(32,169-e.age*53);dy=16}
 if(f===3){dx=k*133;dy=Math.min(e.age*52,155)}
 if(f===4)dy=37
 if(f===5){dx=k*78;dy=0}
 e.x=clamp(l.x+dx,21,379);e.y=l.y+dy;return true
 }
 if(e.form===undefined)return false
 e.y+=dt*(e.elite?46:82)
 e.x=clamp(e.base+Math.sin(e.age*1.35)*49,64,336)
 return true
}
function specialUnit21(e,dt){
 if(!e.elite||e.y<45||e.y>328)return
 if(s===1)for(const u of g.enemies)if(u!==e&&!u.part&&dist(e,u)<134&&u.fire>0)u.fire-=dt*.36
 if(s===5&&e.hp<e.max*.3)e.fire-=dt*.75
 if((e.skill-=dt)>0)return
 e.skill=3.3
 if(s===0)for(const u of g.enemies)if(u!==e&&dist(u,e)<128)u.shield=Math.max(u.shield,2)
 if(s===2&&g.enemies.length<10&&(tough21()||!e.copied))for(const sign of [-1,1]){
 const u=createUnit(8,clamp(e.x+sign*67,36,364),e.y,0,sign)
 e.copied=true;u.copy=true;u.shield=0;u.hp=u.max=2
 }
 if(s===3&&g.enemies.length<10)for(const sign of [-1,1])createUnit(16,e.x,e.y,0,sign)
 if(s===4)zone21(g.x,g.y,44,7,delay21(),.46)
 if(s===5&&e.hp<e.max*.3)spread(e,7,0,2.55,133)
}
function extraFire21(e){
 if(e.form===5)zone21(g.x,g.y,38,7,delay21(),.38)
 if(e.form===6||e.dive){e.dash=.82;e.trail=true}
 if(e.kind===4&&e.turn%2===1)zone21(e.x-80,e.y+65,6,6,1.15,.56,{x:e.x+80,y:e.y+65})
 if(e.kind===8&&!e.copy&&!e.leader&&e.turn===1&&(tough21()||e.elite)&&!g.fields.some(f=>f.kind===5))zone21(g.x,g.y,35,5,delay21(),1.46)
 if(e.kind===21&&e.turn%2===1)zone21(g.x,g.y,33,7,delay21(),.42)
}
function ammoStep21(b,dt,children){
 if(b.kind21!==3||!b.split)return true
 b.split-=dt
 if(b.split>0)return true
 if(dist(b,g)<58){b.split=null;return true}
 for(const j of [-1,0,1]){
 const a=Math.atan2(b.vx,b.vy)+j*.46
 children.push({x:b.x,y:b.y,vx:Math.sin(a)*124,vy:Math.cos(a)*124,kind21:3})
 }
 return false
}

function fields21(c){
 c.save()
 for(const f of g.fields){
 const hot=f.age>=f.delay,col=hostileColors[f.kind]
 const v=Math.min(1,f.age/f.delay)
 if(f.end){
 const line=(width,color)=>{
 c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.end.x,f.end.y)
 c.strokeStyle=color;c.lineCap='round';c.lineWidth=width;c.stroke()
 }
 line(f.r*2,hot?col+'d9':'#ff39524d')
 if(!hot&&f.swing){c.fillStyle='#ec324325';c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.end.x,562);c.lineTo(200+71*f.swing,562);c.fill()}
 if(!hot)c.setLineDash([8,6])
 line(hot?f.r*.67:2,hot?'#ffffe9':'#ffb29f');c.setLineDash([])
 if(f.kind===6&&hot&&!reduced()){
 c.beginPath();for(let i=0;i<=40;i++){
 const a=i/40,n=Math.sin(i*13+f.age*36)*5
 c.lineTo(f.x+(f.end.x-f.x)*a+n,f.y+(f.end.y-f.y)*a+n)
 }
 c.strokeStyle='#fff';c.lineWidth=2;c.stroke()
 }
 }else{
 circle(f.x,f.y,f.r,hot?col+'78':'#f5324b39',hot?col:'#ff666c',2)
 if(!hot){
 circle(f.x,f.y,f.r*(1-v),null,'#ffd695',1.6)
 c.fillStyle='#fff';c.textAlign='center';c.font='bold 13px monospace'
 c.fillText((f.delay-f.age).toFixed(1),f.x,f.y+5)
 }else stamp21(c,f.kind,f.x,f.y,f.r*1.7)
 }
 }
 c.restore()
}
function wear21(c,e,t){
 if(!e.max||e.hp<=0||e.hp/e.max>.7||e.r<17)return
 const ratio=e.hp/e.max
 c.save()
 const x=e.x+e.r*.46,y=e.y-4
 c.strokeStyle='#ffc169';c.lineWidth=1.5;c.beginPath();c.moveTo(x-5,y-8);c.lineTo(x,y);c.lineTo(x+6,y-2);c.lineTo(x+8,y+6);c.stroke()
 if(ratio<.4&&!reduced())for(let j=0;j<5;j++){
 const u=(t*1.8+j/5)%1
 c.globalAlpha=.7*(1-u);circle(x+Math.sin(t*3+j)*6,y-u*37,4+u*6,'#29303e')
 }
 c.globalAlpha=1
 if(ratio<.2)stamp21(c,7,x,y,27)
 c.restore()
}
function badge21(c,e){
 if(e.y<0&&e.y>-56){
 c.fillStyle='#ffb05b';c.beginPath();c.moveTo(e.x,11);c.lineTo(e.x-6,3);c.lineTo(e.x+6,3);c.fill();return
 }
 wear21(c,e,e.age)
 if(e.form!==undefined){
 const x=e.x,y=e.y-e.r-12
 if(e.elite){
 stamp21(c,8,x,y-14,41)
 c.fillStyle='#1a0c0c';c.fillRect(x-25,y-3,50,6)
 c.fillStyle='#ffb73e';c.fillRect(x-24,y-2,48*e.hp/e.max,4)
 }else{
 c.strokeStyle='#ffdb69';c.lineWidth=2;c.beginPath();c.moveTo(x-7,y+5);c.lineTo(x,y);c.lineTo(x+7,y+5);c.stroke()
 }
 }
 if(e.leader&&e.leader.hp>0&&!reduced()){
 c.strokeStyle='#ffa05075';c.lineWidth=1;c.setLineDash([3,5]);c.beginPath();c.moveTo(e.x,e.y);c.lineTo(e.leader.x,e.leader.y);c.stroke();c.setLineDash([])
 }
}
function armor21(c,b){
 const e=b.core
 wear21(c,e,b.t)
 if(b.phase===1||g.collapse)return
 for(const sign of [-1,1]){
 c.save();c.translate(e.x+sign*(e.r+10),e.y);c.scale(sign,1)
 c.fillStyle='#202737';c.strokeStyle=b.phase===3?'#ff585a':'#ffc270';c.lineWidth=2
 c.beginPath();c.moveTo(0,-18);c.lineTo(10,-26);c.lineTo(15,13);c.lineTo(5,20);c.closePath();c.fill();c.stroke()
 c.fillStyle=c.strokeStyle;c.fillRect(4,0,5,13);c.restore()
 }
 if(b.ult){
 const a=b.ult
 circle(e.x,e.y,e.r+7,null,'#ff4358',2)
 if(a.age<a.delay)circle(e.x,e.y,e.r+7+22*(1-a.age/a.delay),null,'#ffe177',2)
 }
}
function warn21(c){
 const b=g.boss,a=b?.ult
 if(g.collapse||g.entry)return
 let msg='',col='#ffca66'
 if(a){msg=(a.delay>a.age?'WARNING   '+(a.delay-a.age).toFixed(1)+'   ':'')+ultNames[s];col='#ff9284'}
 else if(b?.vulnerable21>0) {msg='핵 노출   × 1.5';col='#62ffef'}
 else if(g.enemyNote?.t>0)msg=g.enemyNote.text
 else if(g.frost>0)msg='빙결 · 이동 속도 감소'
 if(!msg)return
 c.save();const y=g.y<126?506:41
 c.fillStyle='#0b0d20f2';c.fillRect(66,y,268,28)
 c.fillStyle=col;c.fillRect(66,y,3,28);c.fillRect(331,y,3,28)
 c.textAlign='center';c.font='bold 15px Malgun Gothic';c.fillText(msg,200,y+19)
 if(a&&a.age<a.delay){
 c.fillStyle='#081526ed';c.fillRect(66,y+28,268,21);c.fillStyle='#fff';c.font='bold 13px Malgun Gothic';c.fillText(escape21[s],200,y+43)
 }
 c.restore()
}
function paintAmmo(c,b){
 const k=b.missile?1:(b.kind21||0)
 const size=b.missile?27:b.split?22:k===2?21:16
 if(b.split&&b.split<.35)circle(b.x,b.y,12+b.split*9,null,'#ff89ea',1.8)
 circle(b.x,b.y,6,'#420824','#ff374f',1.3)
 stamp21(c,k,b.x,b.y,size,Math.atan2(-b.vx,b.vy))
 circle(b.x,b.y,2.6,'#fff7c4')
}

async function ready22(){
 const panel=$('load22'),bar=panel.querySelector('progress'),msg=panel.querySelector('p')
 const images=Object.keys(assets).map(id=>{if(pictures[id])return pictures[id];const a=new Image();a.src=assets[id];return a})
 let count=0,failed=false;bar.max=images.length
 try{
 await Promise.all(images.map(async a=>{
 if(!a.complete)await new Promise((ok,fail)=>{a.addEventListener('load',ok,{once:true});a.addEventListener('error',fail,{once:true})})
 if(!a.naturalWidth)throw Error('image unavailable')
 if(!failed){bar.value=++count;msg.textContent='출격 준비 중　'+Math.floor(count/images.length*100)+'%'}
 }))
 document.querySelector('main').inert=false;panel.remove()
 }catch(e){
 failed=true;msg.textContent='이미지를 불러오지 못했습니다.';panel.querySelector('button').hidden=false;return
 }
 show(0);requestAnimationFrame(frame)
}
ready22()