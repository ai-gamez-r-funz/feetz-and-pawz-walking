(()=>{var I1=Object.defineProperty;var qt=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var qn=(t,e)=>{for(var n in e)I1(t,n,{get:e[n],enumerable:!0})};function Ma(t,e=[0,1,0]){let n=T(t),i=Kt(e,n);ye(i)<1e-6&&(i=Kt([1,0,0],n)),i=T(i);let r=Kt(n,i);return[i,r,n]}function Ie(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Di(t,e,n){let i=(Math.imul(t|0,2376512323)^Math.imul(e|0,3625334849)^Math.imul(n|0,3407524639))>>>0;return i=Math.imul(i^i>>>13,1540483477)>>>0,i=(i^i>>>15)>>>0,i/4294967296}function ge(t,e,n){let i=Math.floor(t),r=Math.floor(e),s=Math.floor(n),a=t-i,o=e-r,c=n-s,l=a*a*(3-2*a),u=o*o*(3-2*o),h=c*c*(3-2*c),f=Di(i,r,s),p=Di(i+1,r,s),d=Di(i,r+1,s),m=Di(i+1,r+1,s),b=Di(i,r,s+1),y=Di(i+1,r,s+1),_=Di(i,r+1,s+1),g=Di(i+1,r+1,s+1),A=f+(p-f)*l,k=d+(m-d)*l,S=b+(y-b)*l,R=_+(g-_)*l,I=A+(k-A)*u,C=S+(R-S)*u;return I+(C-I)*h}function pe(t,e,n,i=4){let r=.5,s=1,a=0,o=0;for(let c=0;c<i;c++)a+=r*ge(t*s+c*17.3,e*s-c*9.1,n*s+c*3.7),o+=r,r*=.5,s*=2.03;return a/o}var E,G,$,zt,Kt,ye,T,Tt,Nl,te,M,Dt,de=qt(()=>{E=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],G=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],$=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],zt=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Kt=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],ye=t=>Math.hypot(t[0],t[1],t[2]),T=t=>{let e=ye(t)||1;return[t[0]/e,t[1]/e,t[2]/e]},Tt=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],Nl=t=>[-t[0],t[1],t[2]],te=(t,e,n)=>t<e?e:t>n?n:t,M=(t,e,n)=>{let i=te((n-t)/(e-t),0,1);return i*i*(3-2*i)},Dt=(t,e,n)=>t+(e-t)*n});function ze(t){let e={};for(let[o,c]of Object.entries(t.joints))e[o]=c.slice();for(let o of Object.keys(e))o.endsWith("L")&&!e[o.slice(0,-1)+"R"]&&(e[o.slice(0,-1)+"R"]=Nl(e[o]));let n=[];for(let o of t.bones){let[c,l,u,h,f={}]=o;if(c.includes("{S}"))for(let p of["L","R"]){let d=m=>m&&m.replaceAll("{S}",p);n.push([d(c),d(l),d(u),d(h),{...f,group:d(f.group),side:p}])}else n.push([c,l,u,h,f])}let i=n.map(([o,c,l,u,h],f)=>{if(!e[c]||!e[l])throw new Error(`bone ${o}: missing joint ${e[c]?l:c}`);return{name:o,index:f,headJ:c,tailJ:l,head:e[c],tail:e[l],parent:u,length:ye(G(e[l],e[c])),region:h.region||"torso",group:h.group||"axial",side:h.side||null}}),r=Object.fromEntries(i.map(o=>[o.name,o]));for(let o of i)if(o.parent&&!r[o.parent])throw new Error(`bone ${o.name}: unknown parent ${o.parent}`);let s=t.axial?{points:t.axial.points.map(o=>e[o]),names:t.axial.points,bones:t.axial.bones,blend:t.axial.blend||{},bodyTail:t.axial.bodyTail,cascade:t.axial.cascade||!1}:null,a=t.limbs||{};return{J:e,BONES:i,BONE:r,AXIAL:s,LIMBS:a,unit:t.unit||1,headOrigin:t.headOrigin||null,meta:t.meta||{},appendages:t.appendages||[],webTags:t.webTags||[]}}function Dl(t,e){let n={};for(let[r,s]of Object.entries(t.J))n[r]=e(s);let i=t.BONES.map(r=>({...r,head:n[r.headJ],tail:n[r.tailJ],length:ye(G(n[r.tailJ],n[r.headJ]))}));return{...t,J:n,BONES:i,BONE:Object.fromEntries(i.map(r=>[r.name,r])),AXIAL:t.AXIAL?{...t.AXIAL,points:t.AXIAL.names.map(r=>n[r])}:null,headOrigin:t.headOrigin?e(t.headOrigin):null}}var Ln=qt(()=>{de()});function ln({tailSegs:t=10,ears:e=!0,jaw:n=!0,extra:i=[]}={}){let r=[["pelvis","lumbosacral","tailBase",null,{region:"torso"}],["spine1","lumbosacral","lumbarMid","pelvis",{region:"torso"}],["spine2","lumbarMid","thoraxRear","spine1",{region:"torso"}],["spine3","thoraxRear","chestMid","spine2",{region:"torso"}],["chest","chestMid","neckBase","spine3",{region:"torso"}],["neck1","neckBase","neckMid","chest",{region:"neck"}],["neck2","neckMid","occiput","neck1",{region:"neck"}],["head","occiput","nose","neck2",{region:"head"}]];n&&r.push(["jaw","jawHinge","jawTip","head",{region:"jaw",group:"jaw"}]),e&&r.push(["ear{S}","earBase{S}","earTip{S}","head",{region:"ear",group:"ear{S}"}]),r.push(["scapula{S}","scapTop{S}","shoulder{S}","chest",{region:"limb",group:"F{S}"}],["humerus{S}","shoulder{S}","elbow{S}","scapula{S}",{region:"limb",group:"F{S}"}],["radius{S}","elbow{S}","wrist{S}","humerus{S}",{region:"limb",group:"F{S}"}],["metacarpus{S}","wrist{S}","mcp{S}","radius{S}",{region:"limb",group:"F{S}"}],["fpaw{S}","mcp{S}","ftoe{S}","metacarpus{S}",{region:"foot",group:"F{S}"}],["femur{S}","hip{S}","knee{S}","pelvis",{region:"limb",group:"H{S}"}],["tibia{S}","knee{S}","hock{S}","femur{S}",{region:"limb",group:"H{S}"}],["metatarsus{S}","hock{S}","mtp{S}","tibia{S}",{region:"limb",group:"H{S}"}],["hpaw{S}","mtp{S}","htoe{S}","metatarsus{S}",{region:"foot",group:"H{S}"}]);for(let s=0;s<t;s++)r.push(["tail"+s,"tail"+s,"tail"+(s+1),s===0?"pelvis":"tail"+(s-1),{region:"tail"}]);return r.concat(i)}function hn({front:t,hind:e}){let n={};for(let i of["L","R"]){let r=i==="L"?1:-1;n["F"+i]={side:r,S:i,front:!0,bones:["scapula"+i,"humerus"+i,"radius"+i,"metacarpus"+i,"fpaw"+i],proximal:["scapula"+i,"humerus"+i],distal:["metacarpus"+i,"fpaw"+i],field:{a:"scapTop"+i,b:"elbow"+i,top:"scapula"+i,...t}},n["H"+i]={side:r,S:i,front:!1,bones:["femur"+i,"tibia"+i,"metatarsus"+i,"hpaw"+i],proximal:["femur"+i],distal:["metatarsus"+i,"hpaw"+i],field:{a:"hip"+i,b:"knee"+i,top:"femur"+i,...e}}}return n}function Tn(t,e,n,i,r="tail"){let s=t[e].slice();t[r+"0"]=s.slice();for(let a=0;a<n.length;a++){let o=n[a]*Math.PI/180;s=[s[0],s[1]+Math.sin(o)*i[a],s[2]-Math.cos(o)*i[a]],t[r+(a+1)]=s}return t}var fi=qt(()=>{});function Yo(t={}){let e=ms(t.muzzle||1),n=t.ear||1,i=t.headW||1,r={nose:e([0,-.012,.215]),occiput:e([0,.025,-.125]),neckMid:[0,.79,.49],neckBase:[0,.81,.35],chestMid:[0,.845,.14],thoraxRear:[0,.835,-.04],lumbarMid:[0,.825,-.2],lumbosacral:[0,.815,-.34],tailBase:[0,.78,-.48],scapTopL:[.075,.9,.2],shoulderL:[.152,.635,.38],elbowL:[.167,.38,.205],wristL:[.157,.078,.275],mcpL:[.157,.034,.395],ftoeL:[.157,.012,.515],hipL:[.115,.77,-.32],kneeL:[.175,.4,-.195],hockL:[.157,.09,-.41],mtpL:[.157,.034,-.24],htoeL:[.157,.012,-.145],jawHinge:e([0,-.045,-.04]),jawTip:e([0,-.08,.172]),earBaseL:e([.122*i,.082,-.05]),earTipL:e([.122*i+.03*n,.082+.062*n,-.05-.012*n])};return Tn(r,"tailBase",[-40,-62],[.055,.05].map(s=>s*(t.tail||1))),r}function F1(){let t=hn({front:{tCore:.68,aCore:.08,aBody:-.06,midX:0},hind:{tCore:.75,aCore:.07,aBody:-.14,midX:.008}});for(let e of["L","R"])t["F"+e].distal=["fpaw"+e];return t}function Ul(t={}){let e=Yo(t);return ze({joints:e,unit:L1/.76,headOrigin:yn,bones:ln({tailSegs:kr,ears:!0,jaw:!0}),axial:{points:["nose","occiput","neckMid","neckBase","chestMid","thoraxRear","lumbarMid","lumbosacral","tailBase",...Array.from({length:kr},(n,i)=>"tail"+(i+1))],bones:["head","neck2","neck1","chest","spine3","spine2","spine1","pelvis",...Array.from({length:kr},(n,i)=>"tail"+i)],blend:{1:[0,.16,1.5]},bodyTail:0},limbs:F1(),appendages:[{group:"earL",bone:"earL",blend:[-.012,.018]},{group:"earR",bone:"earR",blend:[-.012,.018]}],webTags:["flankfold","thighfront","scapmuscle","armpit"]})}var kr,yn,L1,Qi,ms,gs=qt(()=>{Ln();fi();kr=2,yn=[0,.78,.72],L1=1,Qi=.06,ms=(t=1,e=1)=>n=>[yn[0]+n[0]*e,yn[1]+n[1],yn[2]+(n[2]>Qi?Qi+(n[2]-Qi)*t:n[2])]});function _e(t,e,n){let i=[e[0]+t.c[0]*n,e[1]+t.c[1],e[2]+t.c[2]-t.back],r=t.pitch||0,s=[Math.sin(t.yaw)*Math.cos(r)*n,Math.sin(r),Math.cos(t.yaw)*Math.cos(r)],[a,o]=Ma(s,[0,1,0]),c=n*t.tilt,l=E($(a,Math.cos(c)),$(o,Math.sin(c))),u=E($(a,-Math.sin(c)),$(o,Math.cos(c)));return{c:i,x:l,y:u,z:s}}function dn(t,e,n,i,{bone:r="head",orbit:s=null,zMax:a=null}={}){let o=_e(e,n,i),c=(l,u,h)=>E(E(E(o.c,$(o.x,l)),$(o.y,u)),$(o.z,h));return s&&t.ell({bone:r,tag:"orbit",c:c(s.at[0]*i,s.at[1],s.at[2]),axis:o.z,up:o.y,r:s.r,k:s.k??e.r*.65,carve:!0}),t.sphere({bone:r,tag:"eyelid",c:o.c,rad:e.r+e.lid,k:e.r*.4}),t.lens({bone:r,tag:"eyesocket",c:E(o.c,$(o.y,e.off)),x:o.x,y:o.y,z:o.z,R:e.R,d:e.d,zMin:-e.r*.16,zMax:a??e.r*2,k:e.r*.18,carve:!0}),o}function va(t,e,n){let i=_e({...t,tilt:0},e,1),r=n[0]*i.z[0]+n[1]*i.z[1]+n[2]*i.z[2],s=[n[0]-i.z[0]*r,n[1]-i.z[1]*r,n[2]-i.z[2]*r],a=Math.atan2(s[0]*i.y[0]+s[1]*i.y[1]+s[2]*i.y[2],s[0]*i.x[0]+s[1]*i.x[1]+s[2]*i.x[2]);return a>Math.PI/2?a-=Math.PI:a<-Math.PI/2&&(a+=Math.PI),a}var De=qt(()=>{de()});function Ol(t,e,n={}){let i=e.J,r=xs(n),s=n.muzzle||1,a=n.headW||1,o=n.juv||0,c=n.hump??1,l=n.dish??1,u=n.girth??1,h=ms(s,a),f=g=>[g[0]*a,g[1],g[2]],p=g=>_e(r,yn,g),d=g=>{let A=T(g.ydir),k=g.lateral||N1,S=T(Kt(k,A));return t.ell({...g,axis:S,up:A,r:[g.r[0],g.r[1],g.r[2]]})},m=u,b=m*1.12;if(t.ell({tag:"ribcage",bone:"spine3",c:[0,.665,.06],r:[.235*b,.22,.32],axis:T([0,.05,-1]),k:0}),t.ell({tag:"brisket",bone:"chest",c:[0,.58,.29],r:[.175*b,.17,.14],axis:T([0,-.3,1]),k:.08}),t.ell({tag:"pectoral",bone:"chest",c:[0,.645,.38],r:[.165*b,.15,.09],k:.07}),t.ell({tag:"withers",bone:"chest",c:[0,.84,.17],r:[.15*b,.09,.18],axis:T([0,-.1,1]),k:.08}),c>.05){let g=.03*c+.035;t.ell({tag:"hump",bone:"chest",c:[0,.905+.03*c-g,.225],r:[.13*b*(.7+.3*c),g,.24],axis:T([0,.08,1]),k:.07})}t.ell({tag:"back",bone:"spine3",c:[0,.82,-.04],r:[.17*b,.08,.18],k:.08}),t.ell({tag:"abdomen",bone:"spine2",c:[0,.655,-.14],r:[.195*b,.19,.22],axis:T([0,.08,-1]),k:.08}),t.ell({tag:"belly",bone:"spine2",c:[0,.475,-.05],r:[.12*b,.09,.2],k:.08}),t.ell({tag:"loin",bone:"spine1",c:[0,.81,-.21],r:[.17*b,.08,.15],k:.07}),t.ell({tag:"flank",bone:"spine1",c:[0,.665,-.28],r:[.19*b,.17,.14],k:.07}),t.ell({tag:"pelvis",bone:"pelvis",c:[0,.73,-.4],r:[.19*b,.155,.15],k:.07}),t.ell({tag:"croup",bone:"pelvis",c:[0,.82,-.38],r:[.15*b,.07,.14],k:.06}),t.ell({tag:"perineum",bone:"pelvis",c:[0,.6,-.45],r:[.07,.07,.13],k:.06});for(let g of[1,-1])t.ell({tag:"rump",bone:"pelvis",c:[.09*g*b,.7,-.5],r:[.105*b,.14,.1],k:.06});t.cone({tag:"neck",bone:"neck1",a:[0,.72,.32],b:[0,.775,.49],ra:.17*m,rb:.135,k:.08}),t.cone({tag:"neck",bone:"neck2",a:[0,.775,.49],b:[0,.785,.58],ra:.125,rb:.1,k:.07}),t.ell({tag:"nape",bone:"neck1",c:[0,.83,.37],r:[.11*m,.06,.13],axis:T([0,.25,1]),k:.07}),t.ell({tag:"throat",bone:"neck2",c:[0,.67,.51],r:[.095,.09,.1],axis:T([0,.6,.8]),k:.08}),t.ell({tag:"ruff",bone:"neck1",c:[0,.7,.42],r:[.15*m,.14,.12],axis:T([0,.4,1]),k:.07});let y={bone:"head"};t.ell({...y,tag:"cranium",c:h([0,.028+.014*o,-.04]),r:f([.094,.076+.016*o,.1]),k:.05}),t.cone({...y,tag:"forehead",a:h([0,.02+.006*(1-l)+.008*o,.045]),b:h([0,.042+.012*o,-.07]),ra:.041*a,rb:.068*a,k:.05}),t.ell({...y,tag:"crest",c:h([0,.068+.012*o,-.066]),r:f([.1,.04,.075]),k:.05});for(let g of[1,-1])t.ell({...y,tag:"brow",c:h([.042*g,.0475,.056]),r:f([.021,.0095,.017]),k:.012}),t.ell({...y,tag:"zygomatic",c:h([.079*g,.004,-.014]),r:f([.043,.043,.066]),axis:T([-.25*g,0,1]),k:.06}),t.ell({...y,tag:"cheek",c:h([.05*g,-.014,.035]),r:f([.036,.03,.052]),k:.05}),t.ell({...y,tag:"cheekruff",c:h([.076*g,-.016,-.078]),r:f([.045,.056,.06]),axis:T([.3*g,0,1]),k:.07}),t.ell({...y,tag:"masseter",c:h([.055*g,-.03,-.04]),r:f([.032,.036,.048]),k:.06}),t.ell({...y,tag:"lip",c:h([.029*g,-.058,.112]),r:f([.018,.026,.09]),axis:T([-.2*g,.06,1]),k:.02}),t.ell({...y,tag:"lip",c:h([.04*g,-.07,.035]),r:f([.017,.017,.048]),axis:T([-.3*g,.14,1]),k:.018}),t.ell({...y,tag:"whisker",c:h([.022*g,-.035,.172]),r:f([.017,.019,.03]),k:.018});t.cone({...y,tag:"nasal",a:h([0,.016+.012*(1-l),.07]),b:h([0,-.008,.19]),ra:.038*a,rb:.024*a,k:.03}),t.ell({...y,tag:"muzzle",c:h([0,-.028,.13]),r:f([.04,.048,.08]),axis:T([0,-.1,1]),k:.03}),t.ell({...y,tag:"nose",c:h([0,.0078,.2105]),r:f([.0238,.0135,.0118]),axis:T([0,-.12,1]),k:.006}),t.ell({...y,tag:"nose",c:h([0,-.009,.2105]),r:f([.0218,.0125,.0115]),axis:T([0,-.2,1]),k:.008}),t.ell({...y,tag:"philtrum",c:h([0,-.049,.194]),r:f([.018,.025,.013]),k:.014});for(let g of[1,-1]){let A=p(g);d({...y,tag:"orbit",c:((S,R,I)=>E(E(E(A.c,$(A.x,S)),$(A.y,R)),$(A.z,I)))(-.002*g,0,.02),ydir:A.y,lateral:A.x,r:[.02,.014,.012],k:.01,carve:!0}),t.sphere({...y,tag:"eyelid",c:A.c,rad:r.r+r.lid,k:.006}),t.lens({...y,tag:"eyesocket",c:E(A.c,$(A.y,r.off)),x:A.x,y:A.y,z:A.z,R:r.R,d:r.d,zMin:-.002,zMax:.024,k:.0022,carve:!0}),t.ell({...y,tag:"nostril",c:h([.0135*g,-.0138,.2172]),r:[.0064,.0045,.009],axis:T([.35*g,-.5,.8]),up:[0,1,0],k:.002,carve:!0}),t.ell({...y,tag:"nostril",c:h([.0198*g,-.0078,.2132]),r:[.0026,.0068,.0058],axis:T([.8*g,-.15,.6]),up:T([.5*g,1,0]),k:.002,carve:!0}),t.cone({...y,tag:"canine",a:h([.019*g,-.052,.148]),b:h([.018*g,-.066,.146]),ra:.0055,rb:.002,k:.002})}t.ell({...y,tag:"nosegroove",c:h([0,-.0132,.2228]),r:[.0021,.0056,.0032],axis:T([0,-.3,1]),k:.0015,carve:!0});let _={bone:"jaw",group:"jaw",part:"jaw"};t.cone({..._,tag:"mandible",a:h([0,-.07,-.02]),b:h([0,-.076,.152]),ra:.026,rb:.012,k:0});for(let g of[1,-1])t.cone({..._,tag:"mandible",a:h([.05*g,-.066,-.035]),b:h([.014*g,-.073,.152]),ra:.02,rb:.011,k:.025});t.ell({..._,tag:"chin",c:h([0,-.079,.1]),r:f([.016,.01,.02]),k:.02}),t.cone({..._,tag:"canine",a:h([.017,-.078,.155]),b:h([.018,-.068,.157]),ra:.005,rb:.0018,k:.002}),t.cone({..._,tag:"canine",a:h([-.017,-.078,.155]),b:h([-.018,-.068,.157]),ra:.005,rb:.0018,k:.002});for(let g of["L","R"]){let A=g==="L"?1:-1,k=i["earBase"+g],S=i["earTip"+g],R=T(G(S,k)),I=T([.6*A,.05,1]),C=T(Kt(R,I)),w={bone:"ear"+g,group:"ear"+g,thin:!0},X=tt=>Tt(k,S,tt),P=n.ear||1;d({...w,tag:"ear",c:X(.3),ydir:R,lateral:C,r:[.045*P,.043*P,.012],k:.016}),d({...w,tag:"ear",c:X(.7),ydir:R,lateral:C,r:[.045*P,.029*P,.0095],k:.016}),d({...w,tag:"earinner",c:E(X(.45),$(I,.0105)),ydir:R,lateral:C,r:[.026*P,.03*P,.0065],k:.006,carve:!0})}for(let g of["L","R"]){let A=g==="L"?1:-1,k=[A,0,0],S=ft=>[ft[0]*A,ft[1],ft[2]],R="F"+g,I=i["scapTop"+g],C=i["shoulder"+g],w=i["elbow"+g],X=i["wrist"+g],P=i["mcp"+g],tt=i["ftoe"+g];d({tag:"scapmuscle",bone:"scapula"+g,group:R,c:E(Tt(I,C,.5),S([.02,0,0])),ydir:G(C,I),lateral:k,r:[.07,.17,.13],k:.08,bias:.004}),t.cone({tag:"upperarm",bone:"humerus"+g,group:R,a:C,b:w,ra:.11,rb:.085,k:.08}),d({tag:"triceps",bone:"humerus"+g,group:R,c:E(Tt(C,w,.5),[0,0,-.06]),ydir:G(w,C),lateral:k,r:[.085,.15,.08],k:.07}),d({tag:"armpit",bone:"humerus"+g,group:R,c:E(Tt(C,w,.75),S([-.035,.02,.02])),ydir:G(w,C),lateral:k,r:[.06,.1,.08],k:.08}),t.sphere({tag:"olecranon",bone:"radius"+g,group:R,c:E(w,[0,.02,-.035]),rad:.045,k:.04}),t.cone({tag:"forearm",bone:"radius"+g,group:R,a:w,b:X,ra:.08,rb:.056,k:.04}),d({tag:"forearmmuscle",bone:"radius"+g,group:R,c:E(Tt(w,X,.3),S([.008,0,.012])),ydir:G(X,w),lateral:k,r:[.075,.13,.075],k:.05}),d({tag:"feather",bone:"radius"+g,group:R,c:E(Tt(w,X,.4),[0,0,-.045]),ydir:G(X,w),lateral:k,r:[.055,.13,.045],k:.04}),t.sphere({tag:"wrist",bone:"metacarpus"+g,group:R,c:E(X,[0,-.002,0]),rad:.05,k:.03});let z=T(G(tt,P));d({tag:"palm",bone:"metacarpus"+g,group:R,c:E(Tt(X,P,.55),[0,-.016,0]),ydir:G(P,X),lateral:k,r:[.07,.07,.027],k:.03}),t.sphere({tag:"carpalpad",bone:"metacarpus"+g,group:R,c:E(X,[0,-.052,-.02]),rad:.017,k:.015}),d({tag:"paw",bone:"fpaw"+g,group:R,c:E(E(P,$(z,.01)),[0,.003,0]),ydir:z,lateral:k,r:[.075,.045,.03],k:.022});let Q=[-.056,-.028,0,.028,.056],at=[-.02,-.004,.002,-.004,-.02];for(let ft=0;ft<5;ft++){let U=[tt[0]+Q[ft]*A,.024,tt[2]-jo-.012+at[ft]];t.sphere({tag:"toe",bone:"fpaw"+g,group:R,c:U,rad:.019,k:.012})}let ut="H"+g,pt=i["hip"+g],Ct=i["knee"+g],B=i["hock"+g],xt=i["mtp"+g],mt=i["htoe"+g];d({tag:"thigh",bone:"femur"+g,group:ut,c:E(Tt(pt,Ct,.42),S([.02,0,-.03])),ydir:G(Ct,pt),lateral:k,r:[.1,.24,.16],k:.08,bias:.004}),t.cone({tag:"thighfront",bone:"femur"+g,group:ut,a:S([.12,.7,-.22]),b:E(Ct,S([-.01,.07,.02])),ra:.1,rb:.07,k:.08}),t.cone({tag:"hamstring",bone:"femur"+g,group:ut,a:S([.13,.74,-.46]),b:E(Tt(Ct,B,.3),[0,0,-.05]),ra:.1,rb:.07,k:.07}),d({tag:"breeches",bone:"femur"+g,group:ut,c:E(Tt(pt,Ct,.65),S([.015,-.02,-.12])),ydir:G(Ct,pt),lateral:k,r:[.075,.13,.06],k:.05}),d({tag:"flankfold",bone:"femur"+g,group:ut,c:S([.13,.56,-.16]),ydir:[-.05,.2,.12],lateral:k,r:[.05,.13,.08],k:.08}),t.sphere({tag:"stifle",bone:"tibia"+g,group:ut,c:E(Ct,S([.005,.01,.015])),rad:.055,k:.05}),t.cone({tag:"shin",bone:"tibia"+g,group:ut,a:Tt(Ct,B,.05),b:B,ra:.065,rb:.052,k:.04}),d({tag:"calf",bone:"tibia"+g,group:ut,c:E(Tt(Ct,B,.3),S([.004,.01,-.045])),ydir:G(B,Ct),lateral:k,r:[.065,.12,.06],k:.05}),t.sphere({tag:"calcaneus",bone:"metatarsus"+g,group:ut,c:E(B,[0,-.02,-.035]),rad:.045,k:.03}),t.sphere({tag:"hock",bone:"metatarsus"+g,group:ut,c:B,rad:.056,k:.03});let H=T(G(mt,xt));d({tag:"sole",bone:"metatarsus"+g,group:ut,c:E(Tt(B,xt,.5),[0,-.006,0]),ydir:G(xt,B),lateral:k,r:[.062,.12,.032],k:.03}),d({tag:"paw",bone:"hpaw"+g,group:ut,c:E(E(xt,$(H,.012)),[0,.004,0]),ydir:H,lateral:k,r:[.066,.042,.03],k:.022});let lt=[-.048,-.024,0,.024,.048],_t=[-.018,-.004,.002,-.004,-.016];for(let ft=0;ft<5;ft++){let U=[mt[0]+lt[ft]*A,.022,mt[2]-Ko-.012+_t[ft]];t.sphere({tag:"toe",bone:"hpaw"+g,group:ut,c:U,rad:.017,k:.011})}}t.cone({tag:"tailroot",bone:"tail0",a:[0,.77,-.46],b:i.tail1,ra:.045,rb:.035,k:.04});for(let g=0;g<kr;g++)t.cone({tag:"tail",bone:"tail"+g,a:i["tail"+g],b:i["tail"+(g+1)],ra:.035-.01*g,rb:.025-.01*g,k:.02,thin:g===kr-1});return t}var _n,xs,N1,jo,Ko,bs=qt(()=>{gs();de();De();_n={c:[.045,.03,.0698],r:.014,back:.003,yaw:.36,pitch:.06,lid:.0018,R:.0116,d:.0049,off:-.0014,tilt:10*Math.PI/180,irisZ:.0086,irisR:.0108},xs=(t={})=>({..._n,c:[_n.c[0]*(t.headW||1),_n.c[1],_n.c[2]]}),N1=[1,0,0],jo=.05,Ko=.035});function U1(t,e,n,i){let r=0;for(let s of t)r=Math.max(r,1-M(s.R-s.B,s.R+s.B,Math.hypot(e-s.c[0],n-s.c[1],i-s.c[2])));return r}function Pl(t,e,n){let i=n.res,r=Math.max(tr.band,1.5*.0078*i),s=Math.min(.062,4*.0078*i),a=i>1.5&&i<2.5?0:Math.min(.022,3*.0036*i),o=D1(e),c=m=>Math.max(m,1.05*.0036*i),l=i>1.5?1.15:1,u=c(Jo.B),h=c(Zo.B),f=$o(n)?o.map(m=>({c:m,R:Math.max(Jo.R,.018+u),B:u,h:Jo.h*Math.max(1,i)*l})):[],p=i>1.5&&i<2.5;i<=2.01&&f.push(p?{c:Bl(e),R:.036,B:h,h:.0027}:{c:Bl(e),R:Zo.R,B:h,h:Zo.h*Math.max(1,i)*l});let d=t.J.nose[2]+.04;return{jobs:[[{name:"body",part:"body",bmin:[-.4,-.02,-.82],bmax:[.4,1.08,.78],h:.0078*i*(p?1.02:1),F:4,clip:(m,b,y)=>Rr(m,b,y)<r+s}],[{name:"head",part:"body",bmin:[-.22,.54,.46],bmax:[.22,1.12,d],h:.0036*i*(p?1.05:1),F:6,clip:(m,b,y)=>Rr(m,b,y)>-r-a,patches:f},{name:"jaw",part:"jaw",bmin:[-.1,.62,.6],bmax:[.1,.78,d],h:.0036*i,F:6,rigidBone:"jaw"}]],fade(m,b,y,_,g){let A=Rr(m,b,y);if(_==="body")return 1-M(-r,r,A);if(_==="head"){let k=M(-r,r,A);if(f.length){let S=U1(f,m,b,y);k*=g?S:1-S}return k}return 1}}}var Sa,tr,Rr,D1,Jo,Zo,$o,Bl,Qo=qt(()=>{gs();bs();De();de();Sa=Yo(),tr=(()=>{let t=T(G(Sa.occiput,Sa.neckMid));return{c:Tt(Sa.neckMid,Sa.occiput,.55),d:t,band:.02}})(),Rr=(t,e,n)=>(t-tr.c[0])*tr.d[0]+(e-tr.c[1])*tr.d[1]+(n-tr.c[2])*tr.d[2],D1=t=>[1,-1].map(e=>_e(xs(t),yn,e).c),Jo={R:.024,B:.005,h:.0012},Zo={R:.04,B:.005,h:.0018},$o=t=>!!t&&(t.eyePatches||t.res<=2.01),Bl=t=>ms(t.muzzle||1,t.headW||1)([0,-.002,.212])});function Vl(t,e,n){if(n<=0)return t<e?t:e;let i=t-e,r=Math.max(n-Math.abs(i),0)/n;return(t<e?t:e)-r*r*n*.25}function Ui(t,e,n){let i=t[14],r=t[15],s=t[16],a=(e-r)*(e-r)+(n-s)*(n-s),o=1;for(let c=0,l=i-1;c<i;l=c,c++){let u=t[15+c*2],h=t[16+c*2],f=t[15+l*2],p=t[16+l*2],d=f-u,m=p-h,b=e-u,y=n-h,_=Math.max(0,Math.min(1,(b*d+y*m)/(d*d+m*m||1e-18))),g=b-d*_,A=y-m*_,k=g*g+A*A;k<a&&(a=k);let S=n>=h,R=n<p,I=d*y>m*b;(S&&R&&I||!S&&!R&&!I)&&(o=-o)}return o*Math.sqrt(a)}function Gl(t,e,n,i,r=6e-4){let s=Gt.evalList,a=s(t,e+r,n-r,i-r),o=s(t,e-r,n-r,i+r),c=s(t,e-r,n+r,i-r),l=s(t,e+r,n+r,i+r);return[a-o-c+l,-a-o+c+l,-a+o-c+l].map(u=>u/(4*r))}var zl,O1,Hl,ys,Gt,Wl,qe=qt(()=>{de();zl=0,O1=1,Hl=2,ys=3;Gt=class t{constructor(){this.prims=[]}ell(e){let[n,i,r]=Ma(e.axis||[0,0,1],e.up||[0,1,0]),s=new Float64Array(15);return s.set(e.c,0),s.set(n,3),s.set(i,6),s.set(r,9),s[12]=e.r[0],s[13]=e.r[1],s[14]=e.r[2],this._push(zl,s,e)}sphere(e){return this.ell({...e,r:[e.rad,e.rad,e.rad]})}cone(e){let n=new Float64Array(12),i=G(e.b,e.a),r=i[0]*i[0]+i[1]*i[1]+i[2]*i[2],s=e.ra-e.rb;return n.set(e.a,0),n.set(i,3),n[6]=r,n[7]=s,n[8]=r-s*s,n[9]=1/r,n[10]=e.ra,n[11]=e.rb,this._push(O1,n,e)}lens(e){let n=new Float64Array(16);return n.set(e.c,0),n.set(e.x,3),n.set(e.y,6),n.set(e.z,9),n[12]=e.R,n[13]=e.d,n[14]=e.zMin,n[15]=e.zMax,this._push(Hl,n,e)}fin(e){let n=T(e.u),i=T(Wl(e.u,e.v)),r=Wl(i,n),s=e.poly,a=e.curve&&e.curve.some(l=>l)?e.curve:null,o=a||e.grad&&(e.grad[0]||e.grad[1])?e.grad||[0,0]:null,c=new Float64Array(15+s.length*2+(o?2:0)+(a?6:0));c.set(e.o,0),c.set(n,3),c.set(r,6),c.set(i,9),c[12]=e.t/2,c[13]=Math.min(e.round??e.t/2,e.t/2),c[14]=s.length;for(let l=0;l<s.length;l++)c[15+l*2]=s[l][0],c[16+l*2]=s[l][1];if(o&&(c[15+s.length*2]=o[0],c[16+s.length*2]=o[1]),a)for(let l=0;l<6;l++)c[17+s.length*2+l]=a[l];return this._push(ys,c,e)}_push(e,n,i){let r={type:e,P:n,k:i.k??.02,bone:i.bone,group:i.group||"axial",part:i.part||"body",carve:!!i.carve,tag:i.tag||"",bias:i.bias||0,id:this.prims.length};return this.prims.push(r),r}static dist(e,n,i,r){let s=e.P;if(e.type===zl){let a=n-s[0],o=i-s[1],c=r-s[2],l=a*s[3]+o*s[4]+c*s[5],u=a*s[6]+o*s[7]+c*s[8],h=a*s[9]+o*s[10]+c*s[11],f=s[12],p=s[13],d=s[14],m=l/f,b=u/p,y=h/d,_=Math.sqrt(m*m+b*b+y*y),g=m/f,A=b/p,k=y/d,S=Math.sqrt(g*g+A*A+k*k);return S<1e-12?-Math.min(f,p,d):_*(_-1)/S}else if(e.type===Hl){let a=n-s[0],o=i-s[1],c=r-s[2],l=a*s[3]+o*s[4]+c*s[5],u=a*s[6]+o*s[7]+c*s[8],h=a*s[9]+o*s[10]+c*s[11],f=s[12],p=s[13],d=Math.max(Math.hypot(l,u+p)-f,Math.hypot(l,u-p)-f);return Math.max(d,s[14]-h,h-s[15])}else if(e.type===ys){let a=n-s[0],o=i-s[1],c=r-s[2],l=a*s[3]+o*s[4]+c*s[5],u=a*s[6]+o*s[7]+c*s[8],h=a*s[9]+o*s[10]+c*s[11],f=15+2*s[14];if(s.length>f){let _=s[f],g=s[f+1],A=Math.max(.2*s[12],s[12]+_*l+g*u),k=Math.min(A,s[13]*A/s[12]),S=h,R=0;if(s.length>f+2){let tt=s[f+3]+s[f+5]*l+s[f+6]*u,z=s[f+4]+s[f+6]*l+s[f+7]*u;S=h-(s[f+2]+s[f+3]*l+s[f+4]*u+.5*(s[f+5]*l*l+2*s[f+6]*l*u+s[f+7]*u*u)),R=Math.sqrt(tt*tt+z*z)}let I=Ui(s,l,u)+k,C=Math.abs(S)-(A-k),w=I>0?I:0,X=C>0?C:0,P=Math.sqrt(_*_+g*g)+R;return(Math.min(Math.max(I,C),0)+Math.sqrt(w*w+X*X)-k)/Math.sqrt(1+P*P)}let p=s[13],d=Ui(s,l,u)+p,m=Math.abs(h)-(s[12]-p),b=d>0?d:0,y=m>0?m:0;return Math.min(Math.max(d,m),0)+Math.sqrt(b*b+y*y)-p}else{let a=n-s[0],o=i-s[1],c=r-s[2],l=s[3],u=s[4],h=s[5],f=s[6],p=s[7],d=s[8],m=s[9],b=s[10],y=s[11],_=a*l+o*u+c*h,g=_-f,A=a*f-l*_,k=o*f-u*_,S=c*f-h*_,R=A*A+k*k+S*S,I=_*_*f,C=g*g*f,w=Math.sign(p)*p*p*R;return Math.sign(g)*d*C>w?Math.sqrt(R+C)*m-y:Math.sign(_)*d*I<w?Math.sqrt(R+I)*m-b:(Math.sqrt(R*d*m)+_*p)*m-b}}static evalList(e,n,i,r){let s=1e9,a=!1;for(let o=0;o<e.length;o++){let c=e[o],l=t.dist(c,n,i,r);c.carve?(a=!0,s=-Vl(-s,l,c.k)):s=Vl(s,l,c.k)}return s}forPart(e){return this.prims.filter(n=>n.part===e)}static cull(e,n,i,r,s,a){let o=e.length,c=new Float64Array(o),l=1e9;for(let f=0;f<o;f++)c[f]=t.dist(e[f],n,i,r),!e[f].carve&&c[f]<l&&(l=c[f]);let u=[],h=2.2*s+.5*a;for(let f=0;f<o;f++){let p=e[f];p.carve?c[f]<p.k+h+Math.max(0,-l)&&u.push(p):c[f]-l<h+p.k&&u.push(p)}return u}},Wl=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]});function Xl(t,e,n=6){let i=e.slice();for(let r=0;r<n;r++){let s=Gt.evalList(t,i[0],i[1],i[2]),a=5e-4,o=[Gt.evalList(t,i[0]+a,i[1],i[2])-s,Gt.evalList(t,i[0],i[1]+a,i[2])-s,Gt.evalList(t,i[0],i[1],i[2]+a)-s].map(l=>l/a),c=ye(o)||1;i=G(i,$(o,s/(c*c)))}return i}function Fn(t,e,n=2,i=null){let r=t.length,s=new Float32Array(r);for(let a=0;a<n;a++){for(let o=0;o<r;o++){let c=e[o];if(!c.length||i&&i(o)){s[o]=t[o];continue}let l=0;for(let u of c)l+=t[u];s[o]=.5*t[o]+.5*l/c.length}t.set(s)}return t}function wa({pos:t,nrm:e,nV:n,radius:i,R:r,spacing:s=1.52,gap:a=.0025,cell:o=.03,skip:c=null,extra:l=null}){let u=new Uint32Array(n);for(let d=0;d<n;d++)u[d]=d;for(let d=n-1;d>0;d--){let m=Math.floor(r()*(d+1)),b=u[d];u[d]=u[m],u[m]=b}let h=new Map,f=(d,m,b)=>((d+512)*1024+(m+512))*1024+(b+512),p=[];for(let d=0;d<n;d++){let m=u[d];if(c&&c(m))continue;let b=i(m);if(!(b>0))continue;b*=.78+.44*r();let y=[t[m*3],t[m*3+1],t[m*3+2]],_=Math.floor(y[0]/o),g=Math.floor(y[1]/o),A=Math.floor(y[2]/o),k=!0;for(let I=-1;I<=1&&k;I++)for(let C=-1;C<=1&&k;C++)for(let w=-1;w<=1&&k;w++){let X=h.get(f(_+w,g+C,A+I));if(X)for(let P of X){let tt=s*(b+P.r)+a,z=y[0]-P.p[0],Q=y[1]-P.p[1],at=y[2]-P.p[2];if(z*z+Q*Q+at*at<tt*tt){k=!1;break}}}if(!k)continue;let S={v:m,p:y,r:b,n:[e[m*3],e[m*3+1],e[m*3+2]],...l?l(m,r):{}};p.push(S);let R=f(_,g,A);(h.get(R)||h.set(R,[]).get(R)).push(S)}return{spots:p,grid:h,cell:o,key:f}}function Ta(t,e,n,i=1){let{grid:r,cell:s,key:a}=t,o=1e9,c=null,l=Math.floor(e[0]/s),u=Math.floor(e[1]/s),h=Math.floor(e[2]/s);for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++)for(let d=-1;d<=1;d++){let m=r.get(a(l+d,u+p,h+f));if(m)for(let b of m){if(zt(b.n,n)<.2)continue;let y=G(e,b.p),_=b.el||1,g=b.c?zt(y,b.c):0,k=Math.sqrt(Math.max(0,zt(y,y)-g*g*(1-1/(_*_))))-b.r*i;k<o&&(o=k,c=b)}}return[o,c]}var bt,et,kt,Be=qt(()=>{qe();de();bt=t=>[t>>16&255,t>>8&255,t&255].map(n=>n/255).map(n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)),et=(t,e,n)=>[Dt(t[0],e[0],n),Dt(t[1],e[1],n),Dt(t[2],e[2],n)],kt={FUR:0,NOSE:1,DARK_SKIN:2,MOUTH:3,SKIN:4,KERATIN:5,SCALES:6,WET_SKIN:7,CHITIN:8,FEATHER:9,VANE:10,FIN:11}});function t0(t,e,n,i,r){let s=m=>m-Math.floor(m),a=(m,b,y)=>Math.min(m,1-m,b,1-b,y,1-y),o=[t[0]*25,t[1]*25,t[2]*25],c=a(s(o[0]),s(o[1]),s(o[2])),l=a(s(o[0]+.5),s(o[1]+.5),s(o[2]+.5)),u=n*(1-1/i),h=(m,b)=>{let y=((t[0]-m[0])*e[0]+(t[1]-m[1])*e[1]+(t[2]-m[2])*e[2])*u;return ge(t[0]*n-e[0]*y+b,t[1]*n-e[1]*y,t[2]*n-e[2]*y)},f=h(o.map(m=>Math.floor(m)*.04),r),p=h(o.map(m=>(Math.floor(m+.5)-.5)*.04),r+17.3),d=c*c/(c*c+l*l+1e-6);return(p+(f-p)*d-.5)/Math.sqrt(d*d+(1-d)*(1-d))+.5}function jl(t){let e=Kl(t).claw;return{base:et(e,bt(2761760),.6),tip:et(e,bt(13483942),.7)}}function Kl(t){let e=ql[t.coat]||ql.dark,n=t.coatWarmth||0,i=t.coatLightness||0,r=t.juv||0,s=bt(P1).map(o=>o*(t.coat==="black"?.2:t.coat==="blonde"?1.5:t.coat==="grizzled"?1.2:1)),a={ag:e.ag};for(let[o,c]of Object.entries(e)){if(o==="ag")continue;let l=bt(c);if(o!=="claw"&&(l=[l[0]*(1+.1*n+i),l[1]*(1+.02*n+i),l[2]*(1-.12*n+i)]),o!=="claw"){let h=.2126*l[0]+.7152*l[1]+.0722*l[2];l=l.map(f=>f+(h-f)*(/^(head|face|muzzle)$/.test(o)&&!(t.coat==="black"&&o==="muzzle")?e0[t.coat]??.6:.22))}let u=/leg|earRim|claw/.test(o)?.55:/muzzle/.test(o)?.4:.15;r>0&&o!=="claw"&&(l=et(l,s,r*(1-u))),a[o]=l}return a}function Jl(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,weights:a,nV:o,params:c}=t,l=.0036*(t.Q?.res||1),u=Math.max(.004,1.3*l),{BONES:h,AXIAL:f}=n,p=a.axialLengths,d=Kl(c),m=d.ag,b=c.juv||0,y=c.headW||1,_=c.muzzle||1,g=c.shag??1,A=c.bleach??0,k=c.collar??0,S=(c.coatSeed||0)%997,{dominant:R,axialS:I,skinIndex:C,skinWeight:w,limbMember:X,limbWhich:P}=a,tt=F=>[i[F*3],i[F*3+1],i[F*3+2]],z=F=>[r[F*3],r[F*3+1],r[F*3+2]],Q=p[1],at=p[3],ut=p[8],pt=e.prims.filter(F=>F.tag==="eyesocket"),Ct=e.prims.filter(F=>F.tag==="nose"),B=e.prims.filter(F=>F.tag==="nostril"),xt=e.prims.filter(F=>F.tag==="canine"),mt=e.prims.filter(F=>F.tag==="carpalpad"),H=e.forPart("jaw").filter(F=>F.tag!=="canine"),_t=e.forPart("body").filter(F=>F.bone==="head"&&!F.carve&&F.tag!=="canine"),ft=h.map(F=>/^(scapula|humerus|radius|metacarpus|fpaw|femur|tibia|metatarsus|hpaw)/.test(F.name)),U=h.map(F=>/^(fpaw|hpaw|metacarpus|metatarsus)/.test(F.name)),N=h.map(F=>/^(scapula|humerus|radius|metacarpus|fpaw)/.test(F.name)),Rt=F=>{let it=(F[0]-yn[0])/y,St=F[1]-yn[1],q=F[2]-yn[2];return q>Qi&&(q=Qi+(q-Qi)/_),[it,St,q]},At=new Uint8Array(o),Ft=new Float32Array(o),v=new Int16Array(o).fill(-1);for(let F=0;F<o;F++){let it=h[R[F]].name,St=tt(F),q=-1,rt=0;for(let ct=0;ct<4;ct++){let J=C[F*4+ct],gt=w[F*4+ct];ft[J]&&gt>rt&&(rt=gt,q=J)}v[F]=q,Ft[F]=q>=0?M(.15,.85,X[F]):0,s[F]===2?At[F]=6:it.startsWith("ear")?At[F]=5:I[F]>ut-.01&&it.startsWith("tail")?At[F]=4:I[F]<Q+.01||s[F]===1&&Rr(St[0],St[1],St[2])>.03?At[F]=2:I[F]<at?At[F]=1:At[F]=0,At[F]>=2&&(Ft[F]=0)}let O=F=>{let it=Math.max(0,Math.min(F,f.points.length-2));return T(G(f.points[it+1],f.points[it]))},ot=new Float32Array(o*3),nt=h.map(F=>/^ear/.test(F.name)),Mt=F=>{let it=h.find(q=>q.name===(F>0?"earL":"earR")),St=T(G(it.tail,it.head));return{b:it,up:St,facing:T([.6*F,.05,1]),c:E(it.head,$(G(it.tail,it.head),.4))}},Lt={1:Mt(1),[-1]:Mt(-1)},Yt=F=>{let it=0;for(let St=0;St<4;St++)nt[C[F*4+St]]&&(it+=w[F*4+St]);return it},yt=(F,it)=>{let St=Lt[F[0]>0?1:-1],q=G(F,St.c);q=G(q,$(St.facing,zt(q,St.facing)));let rt=ye(q)>1e-5?T(q):St.up,ct=zt(it,St.facing),J=M(.15,.55,ct),gt=M(-.1,-.5,ct),dt=T(E(rt,$(St.up,.5*gt)));return T(E($(dt,1-J),$(T(E(St.up,$(rt,.25))),J)))};for(let F=0;F<o;F++){let it=tt(F),St=z(F),q=At[F],rt;{let J=a.segT[F*2]|0,gt=a.segT[F*2+1],dt=E(E(O(J),$(O(J-1),1-M(0,.35,gt))),$(O(J+1),M(.65,1,gt)));dt=T(dt);let Ot=1-M(at-.06,at+.12,I[F]),Et=M(.3,.8,Math.abs(St[2]));dt=T(E(dt,[0,-(.6*Math.abs(St[0])+.25*M(.1,-.6,St[1])+1.5*Et)*(1-Ot)-.7*Ot,-.1*Ot]));let Pt=Rt(it),Bt=T(E(T(G(Pt,[0,-.01,.22])),[0,-.15,-.4])),Jt=M(.035,-.03,Pt[2])*M(.035,.09,Math.abs(Pt[0]));Bt=T(E(Bt,$([Math.sign(Pt[0]||1)*.5,-.7,-.6],Jt)));{let jt=Math.sign(Pt[0]||1)*_n.c[0],ie=[Pt[0]-jt,Pt[1]-_n.c[1],Pt[2]-_n.c[2]],ne=ye(ie),ae=.6*(1-M(.013,.024,ne));ae>0&&ne>1e-4&&(Bt=T(E($(Bt,1-ae),$(T([ie[0]*y,ie[1],ie[2]]),ae))))}let se=q===6?0:M(Q-.05,Q+.1,I[F]);rt=T(E($(Bt,1-se),$(dt,se)));let ce=Ft[F];if(ce>0&&v[F]>=0){let jt=h[v[F]],ie=T(G(jt.tail,jt.head));/^(fpaw|hpaw|metacarpus|metatarsus)/.test(jt.name)?ie=T(E(ie,[0,-.3,.6])):ie=T(E(ie,[0,-.3,-.25])),rt=T(E($(rt,1-ce),$(ie,ce)))}if(q===5||q===2){let jt=Yt(F);jt>.02&&(rt=T(E($(rt,1-M(.15,.7,jt)),$(yt(it,St),M(.15,.7,jt)))))}}{let J=Rt(it),gt=B1*(q===6||q===5?0:q===2?M(.035,-.03,J[2])*M(.03,.09,Math.abs(J[0])):M(.08,.18,it[1]));if(gt>0){let dt=[it[0]*32+S,it[1]*32,it[2]*32];rt=T(E(rt,$([ge(dt[0],dt[1],dt[2])-.5,ge(dt[0]+41.7,dt[1],dt[2])-.5,ge(dt[0],dt[1]+23.1,dt[2])-.5],2*gt)))}}let ct=G(rt,$(St,zt(rt,St)));ye(ct)<1e-4&&(ct=Kt(St,[1,0,0])),ct=T(ct),ot[F*3]=ct[0],ot[F*3+1]=ct[1],ot[F*3+2]=ct[2]}let Vt=new Float32Array(o),Xt=new Float32Array(o*4),vt=.02,ht=new Float32Array(o).fill(vt),Nt=new Float32Array(o*4),Y=new Float32Array(o).fill(1),st=new Uint8Array(o),j=(F,it,St)=>Math.exp(-(((Math.abs(F[0])-it[0])/St[0])**2+((F[1]-it[1])/St[1])**2+((F[2]-it[2])/St[2])**2)),K=(F,it,St,q,rt,ct)=>{let J,gt,dt,Ot=kt.FUR,Et=vt,Pt=St[1],Bt=M(-.15,.7,Pt+.3*rt);J=et(d.flank,d.back,Bt);let Jt=M(.02,.3,it[2])*M(.62,.5,it[2])*M(.2,.8,Pt)+(q===1?.7*M(0,.7,Pt):0),se=te(Jt*.75+.35*A*Bt,0,1);J=et(J,d.tip,te(se*(1+.6*ct)+.15*ct*Bt,0,1)),dt=Dt(m.back*.6,m.back,Bt)+.15*te(Jt,0,1);let ce=M(-.1,-.7,Pt)*M(.62,.45,it[1]);J=et(J,d.belly,ce*.85),dt*=1-.8*ce,gt=Dt(.06,.075,M(-.2,.6,Pt)),gt=Math.max(gt,.085*te(Jt,0,1));let jt=Math.max(M(.15,.5,St[2])*M(.08,.22,it[2]),M(.04,.14,it[2])*M(.14,.07,Math.abs(it[0]))),ie=M(.12,.05,Math.abs(it[0]))*M(-.2,.05,it[2]);if(gt=Math.max(gt,.12*ce*(1-.46*jt)*(1-.35*ie)),q===1){let Qt=1-M(.2,.6,Pt);gt=Math.max(gt,.08)*Dt(Dt(.7,.65,Qt),1,M(Q+.02,Q+.26,I[F])),J=et(J,d.flank,M(0,-.6,Pt)*.6),dt*=Dt(.3,1,M(Q+.08,Q+.3,I[F])),J=Yl(J,.5*(e0[c.coat]??.6)*(1-M(Q,Q+.25,I[F])))}q===4&&(gt=.05,J=et(d.flank,d.back,.5));let ne=t0(it,[ot[F*3],ot[F*3+1],ot[F*3+2]],40,3.2,57+S)-.5;gt*=1+(.3*ct+.9*ne*M(.03,.06,gt))*(q===1?Dt(.5,1,M(Q+.05,Q+.2,I[F])):1);let ae=M(.13,.07,Math.abs(it[0]))*M(.06,.16,it[2])*M(.1,-.4,St[1])*M(.62,.5,it[1]);ae>0&&(gt=Dt(gt,Math.min(gt,.045),ae));let he=Ft[F];if(he>0){let Qt=v[F],oe=Qt>=0&&N[Qt],me=M(.62,.3,it[1]+.06*rt),Ae=et(J,d.leg,me),re=Dt(.05,.07,M(.12,.45,it[1]));oe?re=Math.max(re,.09*M(-.2,-.8,St[2])*M(.12,.3,it[1])):re=Math.max(re,.1*M(-.1,-.7,St[2])*M(.25,.5,it[1]));let Fe=m.leg;if(Qt>=0&&U[Qt]&&(re=Dt(.008,.035,M(.025,.12,it[1])),Ae=d.leg,Fe=0),J=et(J,Ae,he),dt=Dt(dt,Fe+(m.back-Fe)*(1-me)*.6,he),gt=Dt(gt,re,he),Qt>=0&&U[Qt]){let ke=1;if(oe)for(let Re of mt)ke=Math.min(ke,Gt.dist(Re,it[0],it[1],it[2]));(oe?it[1]<.016&&St[1]<-.55||ke<.004&&St[1]<-.2:it[1]<.03&&St[1]<-.35)?(Ot=kt.NOSE,J=bt(1841172),gt=0):it[1]<.035&&St[1]<-.3&&(gt=Math.min(gt,.008))}}if(k>0&&(q===1||q===0&&it[2]>.3)){let Qt=Math.exp(-(((it[2]-.47+.04*rt)/.06)**2))*M(.2,-.3,Pt+.4*M(.3,.9,Math.abs(St[0])));J=et(J,bt(z1),te(Qt*k*1.3,0,.9))}return Ot===kt.FUR&&(gt*=g),{col:J,fl:gt,ag:dt,mat:Ot,mark:Et,under:.35}},Z=bt(14271394),V=(F,it,St)=>{let q=Lt[it[0]>0?1:-1],rt=zt(St,q.facing),ct=te(zt(G(it,q.b.head),q.up)/.1,0,1),J=ge(it[0]*110+S,it[1]*110,it[2]*110)-.5,gt=G(it,q.c);gt=G(gt,$(q.facing,zt(gt,q.facing)));let dt=(1-M(.25,.7,Math.abs(rt)))*M(.2,.45,ct),Ot=M(.2,.6,rt)*(1-dt),Et=et(d.tip,Z,.15),Pt=et(d.head,d.ear,.15);Pt=et(Pt,Et,dt*.55);let Bt=Math.abs(zt(gt,T(Kt(q.up,q.facing)))),Jt=Ot*(1-M(.012,.026,Bt))*(1-M(.42,.7,ct))*M(.1,.28,ct);Pt=et(Pt,et(d.head,Et,.45),Ot*(1-Jt)),Pt=et(Pt,d.earInner,.7*Jt);let se=Dt(.02,.033,dt);se=Dt(se,Dt(.022,.013,Jt),Ot),se*=1+.4*J;let ce=M(-.2,-.6,rt)*M(.35,.7,ct),jt=ge(it[0]*65+13+S,it[1]*65,it[2]*65)-.5;return se*=1+.8*jt*Math.max(dt,ce),se=Dt(se,se*1.2,ce),Pt=et(Pt,Et,.3*ce*M(-.1,.25,jt)),{col:Pt,fl:se,ag:m.head*.5,mat:kt.FUR,mark:vt,under:.35,rim:dt}},wt=(F,it,St,q,rt,ct)=>{let J=Rt(it),gt=ge(it[0]*90+S,it[1]*90,it[2]*90)-.5,dt=d.head,Ot=m.head,Et=kt.FUR,Pt=vt,Bt,Jt=0,se=0,ce=0,jt=M(-.02,.07,J[2])*(1-.6*M(.04,.085,Math.abs(J[0])));dt=et(dt,d.face,jt);let ie=M(.02,.05,Math.abs(J[0])),ne=M(.06,.16,J[2])*(1-.7*ie*M(.2,.12,J[2]));dt=et(dt,d.muzzle,.7*ne);let ae=[ot[F*3],ot[F*3+1],ot[F*3+2]],he=t0(it,ae,140,4.5,31+S)-.5,Qt=.7*he+.3*(ge(it[0]*110+31+S,it[1]*110,it[2]*110)-.5);dt=$(dt,1+.65*Qt*(1-.4*ne)),Ot=te(Math.max(Ot,.7)*(1-.6*ne)*(1+.5*he),0,1),Ot*=Dt(1,.35,M(.25,.75,M(.13,-.05,J[2])*M(-.02,.14,Math.abs(J[0]))*M(.125,.02,J[1])*M(-.14,-.06,J[1])));let oe=M(.045,.09,Math.abs(J[0]))*M(.11,0,J[2])*M(.045,-.03,J[1]);dt=et(dt,et(d.head,d.flank,.5),oe*.35);let me=M(.13,-.05,J[2])*M(-.02,.14,Math.abs(J[0]))*M(.125,.02,J[1])*M(-.14,-.06,J[1]);!q&&me>.02&&(dt=et(dt,Yl(K(F,it,St,1,rt,ct).col,.5*(e0[c.coat]??.6)),.7*M(.1,.7,me)));let Ae=Math.hypot(Math.abs(J[0])-_n.c[0],J[1]-_n.c[1],J[2]-_n.c[2]),re=Math.max(Math.exp(-((Ae/.03)**2)),.8*j(J,[.036,.012,.085],[.014,.02,.026]),.7*j(J,[.048,.006,.066],[.02,.016,.02]));if(dt=et(dt,et(d.head,d.leg,.8),re*.9),q&&(dt=et(dt,et(d.face,d.belly,.55),.75)),dt=et(dt,d.tip,A*.4*M(.2,.8,St[1])*(1-ne)),Bt=Dt(.02,.009,M(.06,.15,J[2])),Bt=Dt(Bt,Math.min(Bt,.011),M(.04,.012,Math.abs(J[0]))*M(.05,.09,J[2])*M(-.01,.02,J[1])),!q){Bt=Math.max(Bt,Dt(.02,.03,M(.045,-.07,J[2]))*M(.015,.06,J[1]));let Te=Math.hypot(Math.abs(J[0])-.122,J[1]-.082,J[2]+.05);Bt=Math.max(Bt,.05*Math.exp(-((Te/.045)**2)))}let Fe=t0(it,ae,55,3.2,77+S)-.5;Bt=Math.max(Bt,.095*me*Dt(1,.65,M(-.05,-.14,J[2]))*(1+.9*Fe*M(.2,.6,me))),q||(Bt=Dt(Bt,Math.max(Bt,.045),M(-.04,-.15,J[2]))),q||(Bt=Math.max(Bt,Dt(.012,.04,M(.1,-.02,J[2]))*M(-.03,-.075,J[1]))),q&&(Bt=Dt(.012,.04,M(.1,-.02,J[2])));let ke=Math.hypot(Math.abs(J[0])-_n.c[0],J[1]-_n.c[1],J[2]-_n.c[2]);Bt=Math.min(Bt,Dt(.012,.1,M(.028,.048,ke)));let cn=M(-.004,.008,J[2]-_n.c[2])*(1-M(.024,.034,ke));Bt=Math.min(Bt,Dt(Bt,Dt(.0055,.012,M(.016,.03,ke)),cn));let Re=M(.007,.016,Math.abs(J[0]))*(1-M(.04,.055,Math.abs(J[0])))*M(.05,.064,J[2])*(1-M(.105,.13,J[2]))*M(-.012,.004,J[1])*(1-M(.044,.058,J[1]));Bt=Math.min(Bt,Dt(Bt,.005,Re)),dt=et(dt,et(d.head,d.leg,.6),.4*Re*(1-re)),Bt*=1+.5*gt*(1-.8*Re);let ii=M(.015,.05,J[1])*M(.07,.02,J[2])*(q?0:1);Bt*=1+.55*he*ii;let Er=t.Q&&!$o(t.Q)?Math.max(.0018,.5*l):.0018;for(let Te of pt){let Xn=Gt.dist(Te,it[0],it[1],it[2]);Pt=Math.min(Pt,Math.abs(Xn)-Math.max(.002,Er)),Math.abs(Xn)<Er?(Et=kt.FUR,dt=bt(723208),Bt=0,Ot=0,ce=1):Math.abs(Xn)<Er+.0015?Bt=Math.min(Bt,.003):Xn<Er+.0085&&(Bt=Math.min(Bt,Dt(.005,Bt,M(Er+.0015,Er+.0085,Xn))))}let Ni=1;for(let Te of Ct)Ni=Math.min(Ni,Gt.dist(Te,it[0],it[1],it[2]));Pt=Math.min(Pt,Math.max(Ni-.0045+Math.max(0,.17-J[2]),.0012-Ni));let ps=1;if(J[2]>.185&&!q)for(let Te of B)ps=Math.min(ps,Gt.dist(Te,it[0],it[1],it[2]));if((Ni<.0035||ps<.0028&&Ni<.007)&&J[2]>.19){Et=kt.NOSE,dt=bt(2434090),Bt=0;let Te=1;for(let Xn of B)Te=Math.min(Te,Gt.dist(Xn,it[0],it[1],it[2]));Jt=M(.0026,6e-4,Te)*M(.007,0,Ni),se=M(.0045,.001,Te),dt=et(dt,bt(262915),Jt),Jt>.5&&(Et=kt.FUR,dt=bt(197122),Ot=0),Pt=Math.min(Pt,Math.abs(J[0])-.0011+2*Math.max(0,J[1]+.012))}else Ni<.008&&J[2]>.18&&(Bt=Math.min(Bt,.003));if(Et===kt.FUR&&ps<.008){let Te=M(.008,.003,ps);Bt=Math.min(Bt,Dt(Bt,.002,Te)),dt=et(dt,bt(1709330),.8*Te)}if(J[2]>.185&&!q&&Et!==kt.NOSE){let Te=1;for(let Xn of B)Te=Math.min(Te,Gt.dist(Xn,it[0],it[1],it[2]));Te<.0025&&(Et=kt.FUR,Bt=0,Jt=1,dt=bt(197122),Ot=0)}if(J[2]>.17&&!q&&Et===kt.FUR&&Jt<.5){let Te=M(-.046,-.034,J[1])*M(-.016,-.026,J[1]),Xn=(1-M(.0015,.0045,Math.abs(J[0])))*Te;dt=et(dt,bt(2760730),.7*Xn);let C1=M(-.052,-.034,J[1])*(1-M(.006,.02,Math.abs(J[0])));dt=et(dt,et(d.face,d.belly,.5),.6*C1)}let ri=M(.08,.12,J[2]);if(q){let Te=Gt.evalList(_t,it[0],it[1],it[2]);Te<-u?(Et=kt.MOUTH,dt=bt(6172208),Bt=0):Te<.0015*ri?(Et=kt.DARK_SKIN,dt=bt(1709588),Bt=0):Bt=Math.min(Bt,Dt(.005,.003,ri)+.85*Math.max(0,Te-.0015*ri)),Pt=Math.min(Pt,Te-.003*ri+.004*(1-ri))}else{let Te=Gt.evalList(H,it[0],it[1],it[2]);Te<-u?(Et=kt.MOUTH,dt=bt(6172208),Bt=0):Te<.0015*ri?(Et=kt.DARK_SKIN,dt=bt(1709588),Bt=0):Bt=Math.min(Bt,Dt(.006,.003,ri)+.85*Math.max(0,Te-.0015*ri)),Pt=Math.min(Pt,Te-.003*ri+.004*(1-ri))}Et===kt.FUR&&(dt=$(dt,Dt(.72,1,M(.003,.012,Bt))));for(let Te of xt)Gt.dist(Te,it[0],it[1],it[2])<.0015&&(Et=kt.KERATIN,dt=bt(14998212),Bt=0,Pt=vt);return{col:dt,fl:Bt,ag:Ot,mat:Et,mark:Pt,under:.3,nostril:Jt,nrim:se,bare:Jt>.5||ce>0}},W=(F,it,St)=>({col:et(F.col,it.col,St),fl:Dt(F.fl,it.fl,St),ag:Dt(F.ag,it.ag,St),mark:Math.min(F.mark,it.mark),mat:F.mat===kt.FUR?it.mat:F.mat,under:Dt(F.under,it.under,St),nostril:Math.max(F.nostril||0,it.nostril||0),nrim:Math.max(F.nrim||0,it.nrim||0),bare:!!(F.bare||it.bare)});for(let F=0;F<o;F++){let it=tt(F),St=z(F),q=At[F],rt=pe(it[0]*5+S,it[1]*5,it[2]*5,3)-.5,ct=ge(it[0]*30+S,it[1]*30,it[2]*30)-.5,J;if(q===6)J=wt(F,it,St,!0,rt,ct);else{let ie=q===4?0:M(-.05,.05,Rr(it[0],it[1],it[2])),ne=q===4?4:I[F]<at?1:0;ie>=.999?J=wt(F,it,St,!1,rt,ct):ie<=.001?J=K(F,it,St,ne,rt,ct):J=W(K(F,it,St,1,rt,ct),wt(F,it,St,!1,rt,ct),ie);let ae=0;for(let he=0;he<4;he++)nt[C[F*4+he]]&&(ae+=w[F*4+he]);if(ae>.02){let he=J.fl,Qt=V(F,it,St);J=W(J,Qt,M(.1,.7,ae)),J.fl=Dt(he,Qt.fl,M(.02,.95,ae)),Qt.rim>.4&&ae>.6&&(Y[F]=1/0)}}let{col:gt,fl:dt,ag:Ot,mat:Et,mark:Pt,under:Bt}=J,Jt=J.nostril||0,se=J.nrim||0;J.bare&&Et===kt.FUR&&(st[F]=1),b>0&&Et===kt.FUR&&(dt=Dt(dt,Math.max(dt*.7,q===2||q===6?.02:.04),b),Ot*=1-.8*b);let ce=pe(it[0]*3+5+S,it[1]*3,it[2]*3,2)-.5,jt=c.coat==="grizzled"?.2:.15;Et===kt.FUR&&(gt=[gt[0]*(1+.18*rt+.12*ce+jt*ct),gt[1]*(1+.16*rt+.1*ce+jt*ct),gt[2]*(1+.12*rt+.04*ce+jt*ct)]),ht[F]=Math.min(vt,Pt),Vt[F]=dt,Xt[F*4]=gt[0],Xt[F*4+1]=gt[1],Xt[F*4+2]=gt[2],Xt[F*4+3]=Et,Nt[F*4+2]=Et===kt.FUR?te(Ot*(.85+.3*ct),0,1):0,Nt[F*4+3]=Et===kt.FUR?Bt:0,Et===kt.KERATIN&&(Nt[F*4]=.6),Et===kt.NOSE&&(Nt[F*4+1]=v[F]>=0&&At[F]<2?-.75:-Dt(.76,.97,Math.max(Jt,se)))}Fn(Vt,a.neighbors,3,F=>Xt[F*4+3]>0||st[F]===1);for(let F=0;F<o;F++){let it=At[F];if(it!==2&&it!==5&&it!==6&&!(v[F]>=0&&i[F*3+1]<.15))continue;let St=Vt[F];if(Y[F]===1/0){St<.025&&(Y[F]=1);continue}St>.025&&St<.046&&(Y[F]=Math.min(Y[F],.025/St))}let It=new Float32Array(o).fill(1),D=new Float32Array(o*4);return{comb:ot,tint:Xt,pattern:It,mark:ht,furLen:Vt,patternColor:D,surf:Nt,region:At,furSlope:Y}}var ql,e0,B1,P1,z1,Yl,n0=qt(()=>{gs();bs();Qo();qe();de();Be();ql={dark:{back:6045737,flank:4994082,tip:7755578,head:6506547,face:7230784,muzzle:8808524,leg:3482906,belly:3351578,ear:3811613,earRim:2037264,earInner:2760214,claw:3814704,ag:{back:.12,head:.08,leg:.1}},red:{back:8014896,flank:6175012,tip:10119752,head:8016438,face:8675396,muzzle:10122840,leg:3679258,belly:3810584,ear:4861468,earRim:2365456,earInner:3022614,claw:3945776,ag:{back:.12,head:.06,leg:.1}},medium:{back:8411450,flank:7228208,tip:10845004,head:9069886,face:9597006,muzzle:10386520,leg:4534303,belly:3482389,ear:5125666,earRim:2431506,earInner:3023128,claw:9339506,ag:{back:.1,head:.06,leg:.1}},blonde:{back:9857086,flank:7623215,tip:13145692,head:8149564,face:8675904,muzzle:12625030,leg:3812386,belly:4075042,ear:6178354,earRim:3023384,earInner:3812384,claw:12102548,ag:{back:.3,head:.32,leg:.1}},grizzled:{back:8155236,flank:5918278,tip:10392194,head:7232590,face:8022104,muzzle:9074790,leg:3156006,belly:3682344,ear:4865588,earRim:2367002,earInner:2761760,claw:13615784,ag:{back:.6,head:.4,leg:.12}},black:{back:1775638,flank:1512466,tip:2367517,head:1841431,face:2761760,muzzle:9071178,leg:1183760,belly:1381137,ear:1709845,earRim:986380,earInner:1841174,claw:2762274,ag:{back:0,head:0,leg:0}}},e0={dark:.55,red:.55,medium:.55,blonde:.45,grizzled:.65,black:.35},B1=.8,P1=6966324,z1=15261900;Yl=(t,e)=>{let n=.2126*t[0]+.7152*t[1]+.0722*t[2];return t.map(i=>i+(n-i)*e)}});function H1(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function k0(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Mh(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function pn(...t){t=Mh(t);let e="THREE."+t.shift();if(La)La("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Qe(...t){t=Mh(t);let e="THREE."+t.shift();if(La)La("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Dr(...t){let e=t.join(" ");e in Zl||(Zl[e]=!0,pn(...t))}function V0(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[t&255]+un[t>>8&255]+un[t>>16&255]+un[t>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[n&63|128]+un[n>>8&255]+"-"+un[n>>16&255]+un[n>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function Se(t,e,n){return Math.max(e,Math.min(n,t))}function G1(t,e){return(t%e+e)%e}function i0(t,e,n){return(1-n)*t+n*e}function X1(){let t={enabled:!0,workingColorSpace:T0,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ca&&(r.r=mi(r.r),r.g=mi(r.g),r.b=mi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ca&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===H0?A0:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Dr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Dr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[T0]:{primaries:e,whitePoint:i,transfer:A0,toXYZ:Ql,fromXYZ:th,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:i,transfer:Ca,toXYZ:Ql,fromXYZ:th,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),t}function mi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ur(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function a0(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Fa.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(pn("Texture: Unable to serialize Texture."),{})}function l0(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}function Sh(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];if(ch(r))r.isRenderTargetTexture?(pn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(ch(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Mn(t){let e={};for(let n=0;n<t.length;n++){let i=Sh(t[n]);for(let r in i)e[r]=i[r]}return e}function ch(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Nr(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function h0(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}function wh(t,e,n,i,r){let s=1-t;return s*s*s*e+3*s*s*t*n+3*s*t*t*i+t*t*t*r}function tm(t,e,n,i,r){let s=1-t;return 3*s*s*(n-e)+6*s*t*(i-n)+3*t*t*(r-i)}function em(t,e,n,i,r){let s=(t-e)/(r-e);for(let a=0;a<8;a++){let o=wh(s,e,n,i,r)-t;if(Math.abs(o)<1e-10)break;let c=tm(s,e,n,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}function lh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}var hh,dh,d0,u0,f0,p0,m0,g0,x0,b0,uh,fh,ph,L0,F0,N0,D0,U0,O0,B0,P0,mh,z0,gh,y0,Ms,_0,xh,bh,yh,_h,Ss,Ia,Ra,M0,v0,S0,w0,H0,Hn,T0,A0,Ca,vs,E0,Zl,La,V1,ws,un,n3,W1,jn,we,Wt,r0,$l,xe,s0,Ql,th,zn,Cr,Fa,q1,Na,Y1,o0,Or,R0,Ze,Ir,Yn,j1,K1,Oi,Aa,Nn,eh,nh,Ts,Da,J1,ih,Lr,pi,Ea,_s,Z1,$1,rh,sh,ah,oh,Q1,Fr,c0,Pi,vh,Bi,ka,tn,fn,zi,Ua,Oa,Ba,Pa,Dn,Hi,za,Ha,Va,As,Vi,Wa,Ga,Th,Xa,W0,nm,G0,im,rm,sm,am,om,cm,lm,C0,Ne,i3,I0,X0=qt(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */hh=1,dh=3,d0=0,u0=1,f0=2,p0=3,m0=4,g0=5,x0=6,b0=7,uh=0,fh=1,ph=2,L0=1,F0=2,N0=3,D0=4,U0=5,O0=6,B0=7,P0=300,mh=301,z0=302,gh=306,y0=1e3,Ms=1001,_0=1002,xh=1006,bh=1008,yh=1009,_h=1023,Ss=2300,Ia=2301,Ra=2302,M0=2303,v0=2400,S0=2401,w0=2402,H0="",Hn="srgb",T0="srgb-linear",A0="linear",Ca="srgb",vs=2e3,E0=2001;Zl={},La=null;V1={[d0]:u0,[f0]:x0,[m0]:b0,[p0]:g0,[u0]:d0,[x0]:f0,[b0]:m0,[g0]:p0},ws=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],n3=Math.PI/180,W1=180/Math.PI;jn=class t{static{t.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Se(this.x,e.x,n.x),this.y=Se(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Se(this.x,e,n),this.y=Se(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Se(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},we=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],f=s[a+0],p=s[a+1],d=s[a+2],m=s[a+3];if(h!==m||c!==f||l!==p||u!==d){let b=c*f+l*p+u*d+h*m;b<0&&(f=-f,p=-p,d=-d,m=-m,b=-b);let y=1-o;if(b<.9995){let _=Math.acos(b),g=Math.sin(_);y=Math.sin(y*_)/g,o=Math.sin(o*_)/g,c=c*y+f*o,l=l*y+p*o,u=u*y+d*o,h=h*y+m*o}else{c=c*y+f*o,l=l*y+p*o,u=u*y+d*o,h=h*y+m*o;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[n]=c,e[n+1]=l,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[a],f=s[a+1],p=s[a+2],d=s[a+3];return e[n]=o*d+u*h+c*p-l*f,e[n+1]=c*d+u*f+l*h-o*p,e[n+2]=l*d+u*p+o*f-c*h,e[n+3]=u*d-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),h=o(s/2),f=c(i/2),p=c(r/2),d=c(s/2);switch(a){case"XYZ":this._x=f*u*h+l*p*d,this._y=l*p*h-f*u*d,this._z=l*u*d+f*p*h,this._w=l*u*h-f*p*d;break;case"YXZ":this._x=f*u*h+l*p*d,this._y=l*p*h-f*u*d,this._z=l*u*d-f*p*h,this._w=l*u*h+f*p*d;break;case"ZXY":this._x=f*u*h-l*p*d,this._y=l*p*h+f*u*d,this._z=l*u*d+f*p*h,this._w=l*u*h-f*p*d;break;case"ZYX":this._x=f*u*h-l*p*d,this._y=l*p*h+f*u*d,this._z=l*u*d-f*p*h,this._w=l*u*h+f*p*d;break;case"YZX":this._x=f*u*h+l*p*d,this._y=l*p*h+f*u*d,this._z=l*u*d-f*p*h,this._w=l*u*h-f*p*d;break;case"XZY":this._x=f*u*h-l*p*d,this._y=l*p*h-f*u*d,this._z=l*u*d+f*p*h,this._w=l*u*h+f*p*d;break;default:pn("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],c=n[9],l=n[2],u=n[6],h=n[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,c=n._y,l=n._z,u=n._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-n;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,n=Math.sin(n*l)/u,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wt=class t{static{t.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion($l.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion($l.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+c*l+a*h-o*u,this.y=i+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Se(this.x,e.x,n.x),this.y=Se(this.y,e.y,n.y),this.z=Se(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Se(this.x,e,n),this.y=Se(this.y,e,n),this.z=Se(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,c=n.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return r0.copy(this).projectOnVector(e),this.sub(r0)}reflect(e){return this.sub(r0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Se(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},r0=new Wt,$l=new we,xe=class t{static{t.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l)}set(e,n,i,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],p=i[5],d=i[8],m=r[0],b=r[3],y=r[6],_=r[1],g=r[4],A=r[7],k=r[2],S=r[5],R=r[8];return s[0]=a*m+o*_+c*k,s[3]=a*b+o*g+c*S,s[6]=a*y+o*A+c*R,s[1]=l*m+u*_+h*k,s[4]=l*b+u*g+h*S,s[7]=l*y+u*A+h*R,s[2]=f*m+p*_+d*k,s[5]=f*b+p*g+d*S,s[8]=f*y+p*A+d*R,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return n*a*u-n*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*s,p=l*s-a*c,d=n*h+i*f+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return e[0]=h*m,e[1]=(r*l-u*i)*m,e[2]=(o*i-r*a)*m,e[3]=f*m,e[4]=(u*n-r*c)*m,e[5]=(r*s-o*n)*m,e[6]=p*m,e[7]=(i*c-l*n)*m,e[8]=(a*n-i*s)*m,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+n,0,0,1),this}scale(e,n){return Dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(s0.makeScale(e,n)),this}rotate(e){return Dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(s0.makeRotation(-e)),this}translate(e,n){return Dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(s0.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},s0=new xe,Ql=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);zn=X1();Fa=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cr===void 0&&(Cr=k0("canvas")),Cr.width=e.width,Cr.height=e.height;let r=Cr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Cr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=k0("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=mi(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(mi(n[i]/255)*255):n[i]=mi(n[i]);return{data:n,width:e.width,height:e.height}}else return pn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},q1=0,Na=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=V0(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(a0(r[a].image)):s.push(a0(r[a]))}else s=a0(r);i.url=s}return n||(e.images[this.uuid]=i),i}};Y1=0,o0=new Wt,Or=class t extends ws{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Ms,r=Ms,s=xh,a=bh,o=_h,c=yh,l=t.DEFAULT_ANISOTROPY,u=H0){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=V0(),this.name="",this.source=new Na(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new jn(0,0),this.repeat=new jn(1,1),this.center=new jn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(o0).x}get height(){return this.source.getSize(o0).y}get depth(){return this.source.getSize(o0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){pn(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){pn(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==P0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case y0:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case _0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case y0:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case _0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Or.DEFAULT_IMAGE=null;Or.DEFAULT_MAPPING=P0;Or.DEFAULT_ANISOTROPY=1;R0=class t{static{t.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],d=c[9],m=c[2],b=c[6],y=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-m)<.01&&Math.abs(d-b)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+m)<.1&&Math.abs(d+b)<.1&&Math.abs(l+p+y-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let g=(l+1)/2,A=(p+1)/2,k=(y+1)/2,S=(u+f)/4,R=(h+m)/4,I=(d+b)/4;return g>A&&g>k?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=S/i,s=R/i):A>k?A<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),i=S/r,s=I/r):k<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(k),i=R/s,r=I/s),this.set(i,r,s,n),this}let _=Math.sqrt((b-d)*(b-d)+(h-m)*(h-m)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(b-d)/_,this.y=(h-m)/_,this.z=(f-u)/_,this.w=Math.acos((l+p+y-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Se(this.x,e.x,n.x),this.y=Se(this.y,e.y,n.y),this.z=Se(this.z,e.z,n.z),this.w=Se(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Se(this.x,e,n),this.y=Se(this.y,e,n),this.z=Se(this.z,e,n),this.w=Se(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ze=class t{static{t.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,c,l,u,h,f,p,d,m,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l,u,h,f,p,d,m,b)}set(e,n,i,r,s,a,o,c,l,u,h,f,p,d,m,b){let y=this.elements;return y[0]=e,y[4]=n,y[8]=i,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=c,y[2]=l,y[6]=u,y[10]=h,y[14]=f,y[3]=p,y[7]=d,y[11]=m,y[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/Ir.setFromMatrixColumn(e,0).length(),s=1/Ir.setFromMatrixColumn(e,1).length(),a=1/Ir.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,p=a*h,d=o*u,m=o*h;n[0]=c*u,n[4]=-c*h,n[8]=l,n[1]=p+d*l,n[5]=f-m*l,n[9]=-o*c,n[2]=m-f*l,n[6]=d+p*l,n[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,d=l*u,m=l*h;n[0]=f+m*o,n[4]=d*o-p,n[8]=a*l,n[1]=a*h,n[5]=a*u,n[9]=-o,n[2]=p*o-d,n[6]=m+f*o,n[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,d=l*u,m=l*h;n[0]=f-m*o,n[4]=-a*h,n[8]=d+p*o,n[1]=p+d*o,n[5]=a*u,n[9]=m-f*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*h,d=o*u,m=o*h;n[0]=c*u,n[4]=d*l-p,n[8]=f*l+m,n[1]=c*h,n[5]=m*l+f,n[9]=p*l-d,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,d=o*c,m=o*l;n[0]=c*u,n[4]=m-f*h,n[8]=d*h+p,n[1]=h,n[5]=a*u,n[9]=-o*u,n[2]=-l*u,n[6]=p*h+d,n[10]=f-m*h}else if(e.order==="XZY"){let f=a*c,p=a*l,d=o*c,m=o*l;n[0]=c*u,n[4]=-h,n[8]=l*u,n[1]=f*h+m,n[5]=a*u,n[9]=p*h-d,n[2]=d*h-p,n[6]=o*u,n[10]=m*h+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j1,e,K1)}lookAt(e,n,i){let r=this.elements;return Nn.subVectors(e,n),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Oi.crossVectors(i,Nn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Oi.crossVectors(i,Nn)),Oi.normalize(),Aa.crossVectors(Nn,Oi),r[0]=Oi.x,r[4]=Aa.x,r[8]=Nn.x,r[1]=Oi.y,r[5]=Aa.y,r[9]=Nn.y,r[2]=Oi.z,r[6]=Aa.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],p=i[13],d=i[2],m=i[6],b=i[10],y=i[14],_=i[3],g=i[7],A=i[11],k=i[15],S=r[0],R=r[4],I=r[8],C=r[12],w=r[1],X=r[5],P=r[9],tt=r[13],z=r[2],Q=r[6],at=r[10],ut=r[14],pt=r[3],Ct=r[7],B=r[11],xt=r[15];return s[0]=a*S+o*w+c*z+l*pt,s[4]=a*R+o*X+c*Q+l*Ct,s[8]=a*I+o*P+c*at+l*B,s[12]=a*C+o*tt+c*ut+l*xt,s[1]=u*S+h*w+f*z+p*pt,s[5]=u*R+h*X+f*Q+p*Ct,s[9]=u*I+h*P+f*at+p*B,s[13]=u*C+h*tt+f*ut+p*xt,s[2]=d*S+m*w+b*z+y*pt,s[6]=d*R+m*X+b*Q+y*Ct,s[10]=d*I+m*P+b*at+y*B,s[14]=d*C+m*tt+b*ut+y*xt,s[3]=_*S+g*w+A*z+k*pt,s[7]=_*R+g*X+A*Q+k*Ct,s[11]=_*I+g*P+A*at+k*B,s[15]=_*C+g*tt+A*ut+k*xt,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],d=e[3],m=e[7],b=e[11],y=e[15],_=c*p-l*f,g=o*p-l*h,A=o*f-c*h,k=a*p-l*u,S=a*f-c*u,R=a*h-o*u;return n*(m*_-b*g+y*A)-i*(d*_-b*k+y*S)+r*(d*g-m*k+y*R)-s*(d*A-m*S+b*R)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return n*(a*u-o*l)-i*(s*u-o*c)+r*(s*l-a*c)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],d=e[12],m=e[13],b=e[14],y=e[15],_=n*o-i*a,g=n*c-r*a,A=n*l-s*a,k=i*c-r*o,S=i*l-s*o,R=r*l-s*c,I=u*m-h*d,C=u*b-f*d,w=u*y-p*d,X=h*b-f*m,P=h*y-p*m,tt=f*y-p*b,z=_*tt-g*P+A*X+k*w-S*C+R*I;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/z;return e[0]=(o*tt-c*P+l*X)*Q,e[1]=(r*P-i*tt-s*X)*Q,e[2]=(m*R-b*S+y*k)*Q,e[3]=(f*S-h*R-p*k)*Q,e[4]=(c*w-a*tt-l*C)*Q,e[5]=(n*tt-r*w+s*C)*Q,e[6]=(b*A-d*R-y*g)*Q,e[7]=(u*R-f*A+p*g)*Q,e[8]=(a*P-o*w+l*I)*Q,e[9]=(i*w-n*P-s*I)*Q,e[10]=(d*S-m*A+y*_)*Q,e[11]=(h*A-u*S-p*_)*Q,e[12]=(o*C-a*X-c*I)*Q,e[13]=(n*X-i*C+r*I)*Q,e[14]=(m*g-d*k-b*_)*Q,e[15]=(u*k-h*g+f*_)*Q,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,c=n._w,l=s+s,u=a+a,h=o+o,f=s*l,p=s*u,d=s*h,m=a*u,b=a*h,y=o*h,_=c*l,g=c*u,A=c*h,k=i.x,S=i.y,R=i.z;return r[0]=(1-(m+y))*k,r[1]=(p+A)*k,r[2]=(d-g)*k,r[3]=0,r[4]=(p-A)*S,r[5]=(1-(f+y))*S,r[6]=(b+_)*S,r[7]=0,r[8]=(d+g)*R,r[9]=(b-_)*R,r[10]=(1-(f+m))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ir.set(r[0],r[1],r[2]).length(),o=Ir.set(r[4],r[5],r[6]).length(),c=Ir.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Yn.copy(this);let l=1/a,u=1/o,h=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,n.setFromRotationMatrix(Yn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,n,i,r,s,a,o=vs,c=!1){let l=this.elements,u=2*s/(n-e),h=2*s/(i-r),f=(n+e)/(n-e),p=(i+r)/(i-r),d,m;if(c)d=s/(a-s),m=a*s/(a-s);else if(o===vs)d=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===E0)d=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=vs,c=!1){let l=this.elements,u=2/(n-e),h=2/(i-r),f=-(n+e)/(n-e),p=-(i+r)/(i-r),d,m;if(c)d=1/(a-s),m=a/(a-s);else if(o===vs)d=-2/(a-s),m=-(a+s)/(a-s);else if(o===E0)d=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Ir=new Wt,Yn=new Ze,j1=new Wt(0,0,0),K1=new Wt(1,1,1),Oi=new Wt,Aa=new Wt,Nn=new Wt,eh=new Ze,nh=new we,Ts=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:pn("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eh,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return nh.setFromEuler(this),this.setFromQuaternion(nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},J1=0,ih=new Wt,Lr=new we,pi=new Ze,Ea=new Wt,_s=new Wt,Z1=new Wt,$1=new we,rh=new Wt(1,0,0),sh=new Wt(0,1,0),ah=new Wt(0,0,1),oh={type:"added"},Q1={type:"removed"},Fr={type:"childadded",child:null},c0={type:"childremoved",child:null},Pi=class t extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=V0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new Wt,n=new Ts,i=new we,r=new Wt(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ze},normalMatrix:{value:new xe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Lr.setFromAxisAngle(e,n),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,n){return Lr.setFromAxisAngle(e,n),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(rh,e)}rotateY(e){return this.rotateOnAxis(sh,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,n){return ih.copy(e).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(rh,e)}translateY(e){return this.translateOnAxis(sh,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ea.copy(e):Ea.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(_s,Ea,this.up):pi.lookAt(Ea,_s,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),Lr.setFromRotationMatrix(pi),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oh),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Q1),c0.child=e,this.dispatchEvent(c0),c0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oh),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,Z1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,$1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(n){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=r,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pi.DEFAULT_UP=new Wt(0,1,0);Pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ka={h:0,s:0,l:0};tn=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zn.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=zn.workingColorSpace){return this.r=e,this.g=n,this.b=i,zn.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=zn.workingColorSpace){if(e=G1(e,1),n=Se(n,0,1),i=Se(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=l0(a,s,e+1/3),this.g=l0(a,s,e),this.b=l0(a,s,e-1/3)}return zn.colorSpaceToWorking(this,r),this}setStyle(e,n=Hn){function i(s){s!==void 0&&parseFloat(s)<1&&pn("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:pn("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);pn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Hn){let i=vh[e.toLowerCase()];return i!==void 0?this.setHex(i,n):pn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return zn.workingToColorSpace(fn.copy(this),e),Math.round(Se(fn.r*255,0,255))*65536+Math.round(Se(fn.g*255,0,255))*256+Math.round(Se(fn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=zn.workingColorSpace){zn.workingToColorSpace(fn.copy(this),n);let i=fn.r,r=fn.g,s=fn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,n=zn.workingColorSpace){return zn.workingToColorSpace(fn.copy(this),n),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Hn){zn.workingToColorSpace(fn.copy(this),e);let n=fn.r,i=fn.g,r=fn.b;return e!==Hn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+n,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Bi),e.getHSL(ka);let i=i0(Bi.h,ka.h,n),r=i0(Bi.s,ka.s,n),s=i0(Bi.l,ka.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new tn;tn.NAMES=vh;zi=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{t:{let a;e:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break t}a=n.length;break e}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=n[--i-1],e>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends zi{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:v0,endingEnd:v0}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case S0:s=e,o=2*n-i;break;case w0:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case S0:a=e,c=2*i-n;break;case w0:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=n}let l=(i-n)*.5,u=this.valueSize;this._weightPrev=l/(n-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-n)/(r-n),m=d*d,b=m*d,y=-f*b+2*f*m-f*d,_=(1+f)*b+(-1.5-2*f)*m+(-.5+f)*d+1,g=(-1-p)*b+(1.5+p)*m+.5*d,A=p*b-p*m;for(let k=0;k!==o;++k)s[k]=y*a[u+k]+_*a[l+k]+g*a[c+k]+A*a[h+k];return s}},Oa=class extends zi{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-n)/(r-n),h=1-u;for(let f=0;f!==o;++f)s[f]=a[l+f]*h+a[c+f]*u;return s}},Ba=class extends zi{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends zi{interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(i-n)/(r-n),m=1-d;for(let b=0;b!==o;++b)s[b]=a[l+b]*m+a[c+b]*d;return s}let f=o*2,p=e-1;for(let d=0;d!==o;++d){let m=a[l+d],b=a[c+d],y=p*f+d*2,_=h[y],g=h[y+1],A=e*f+d*2,k=u[A],S=u[A+1],R=em(i,n,_,k,r);s[d]=wh(R,m,g,S,b)}return s}};Dn=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(n,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),h0(e.settings)&&(i.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Ss:n=this.InterpolantFactoryMethodDiscrete;break;case Ia:n=this.InterpolantFactoryMethodLinear;break;case Ra:n=this.InterpolantFactoryMethodSmooth;break;case M0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return pn("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return M0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;h0(this.settings)&&(lh(this.settings.inTangents,e),lh(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Qe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&H1(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ra,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,f=h-i,p=h+i;for(let d=0;d!==i;++d){let m=n[h+d];if(m!==n[f+d]||m!==n[p+d]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)n[f+p]=n[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)n[c+l]=n[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,h0(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Ia;Hi=class extends Dn{constructor(e,n,i){super(e,n,i)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ss;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;za=class extends Dn{constructor(e,n,i,r){super(e,n,i,r)}};za.prototype.ValueTypeName="color";Ha=class extends Dn{constructor(e,n,i,r){super(e,n,i,r)}};Ha.prototype.ValueTypeName="number";Va=class extends zi{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-n)/(r-n),l=e*o;for(let u=l+o;l!==u;l+=4)we.slerpFlat(s,0,a,l-o,a,l,c);return s}},As=class extends Dn{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;Vi=class extends Dn{constructor(e,n,i){super(e,n,i)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ss;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;Wa=class extends Dn{constructor(e,n,i,r){super(e,n,i,r)}};Wa.prototype.ValueTypeName="vector";Ga=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],d=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Th=new Ga,Xa=class{constructor(e){this.manager=e!==void 0?e:Th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";W0="\\[\\]\\.:\\/",nm=new RegExp("["+W0+"]","g"),G0="[^"+W0+"]",im="[^"+W0.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",G0),sm=/(WCOD+)?/.source.replace("WCOD",im),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",G0),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",G0),cm=new RegExp("^"+rm+sm+am+om+"$"),lm=["material","materials","bones","map"],C0=class{constructor(e,n,i){let r=i||Ne.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ne=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(e){let n=cm.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);lm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pn("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=n.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=C0;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];i3=new Float32Array(1),I0=class t{static{t.prototype.isMatrix2=!0}constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let s=this.elements;return s[0]=e,s[2]=n,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?pn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});var hm,dm,um,fm,pm,mm,gm,xm,bm,ym,_m,Mm,vm,Sm,wm,Tm,Am,Em,km,Rm,Cm,Im,Lm,Fm,Nm,Dm,Um,Om,Bm,Pm,zm,Hm,Vm,Wm,Gm,Xm,qm,Ym,jm,Km,Jm,Zm,$m,Qm,tg,eg,ng,ig,rg,sg,ag,og,cg,lg,hg,dg,ug,fg,pg,mg,gg,xg,bg,yg,_g,Mg,vg,Sg,wg,Tg,Ag,Eg,kg,Rg,Cg,Ig,Lg,Fg,Ng,Dg,Ug,Og,Bg,Pg,zg,Hg,Vg,Wg,Gg,Xg,qg,Yg,jg,Kg,Jg,Zg,$g,Qg,t2,e2,n2,i2,r2,s2,a2,o2,c2,l2,h2,d2,u2,f2,p2,m2,g2,x2,b2,y2,_2,M2,v2,S2,w2,T2,A2,E2,k2,R2,C2,I2,L2,F2,N2,D2,U2,O2,B2,P2,z2,H2,V2,W2,Me,ee,Ah,G2,HT,VT,WT,GT,XT,qT,YT,jT,KT,X2,JT,Kn=qt(()=>{X0();X0();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Dm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_g=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,t2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,r2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,c2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,l2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,x2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,b2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,y2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,S2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,T2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,R2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,I2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,D2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,P2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Me={alphahash_fragment:hm,alphahash_pars_fragment:dm,alphamap_fragment:um,alphamap_pars_fragment:fm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:xm,batching_pars_vertex:bm,batching_vertex:ym,begin_vertex:_m,beginnormal_vertex:Mm,bsdfs:vm,iridescence_fragment:Sm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Em,clipping_planes_vertex:km,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Im,color_vertex:Lm,common:Fm,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Um,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:Pm,colorspace_fragment:zm,colorspace_pars_fragment:Hm,envmap_fragment:Vm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Gm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:ng,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:jm,fog_fragment:Km,fog_pars_fragment:Jm,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:$m,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:tg,lights_pars_begin:eg,lights_toon_fragment:ig,lights_toon_pars_fragment:rg,lights_phong_fragment:sg,lights_phong_pars_fragment:ag,lights_physical_fragment:og,lights_physical_pars_fragment:cg,lights_fragment_begin:lg,lights_fragment_maps:hg,lights_fragment_end:dg,lightprobes_pars_fragment:ug,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:xg,map_pars_fragment:bg,map_particle_fragment:yg,map_particle_pars_fragment:_g,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:vg,morphinstance_vertex:Sg,morphcolor_vertex:wg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Eg,normal_fragment_begin:kg,normal_fragment_maps:Rg,normal_pars_fragment:Cg,normal_pars_vertex:Ig,normal_vertex:Lg,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Og,opaque_fragment:Bg,packing:Pg,premultiplied_alpha_fragment:zg,project_vertex:Hg,dithering_fragment:Vg,dithering_pars_fragment:Wg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Yg,shadowmap_vertex:jg,shadowmask_pars_fragment:Kg,skinbase_vertex:Jg,skinning_pars_vertex:Zg,skinning_vertex:$g,skinnormal_vertex:Qg,specularmap_fragment:t2,specularmap_pars_fragment:e2,tonemapping_fragment:n2,tonemapping_pars_fragment:i2,transmission_fragment:r2,transmission_pars_fragment:s2,uv_pars_fragment:a2,uv_pars_vertex:o2,uv_vertex:c2,worldpos_vertex:l2,background_vert:h2,background_frag:d2,backgroundCube_vert:u2,backgroundCube_frag:f2,cube_vert:p2,cube_frag:m2,depth_vert:g2,depth_frag:x2,distance_vert:b2,distance_frag:y2,equirect_vert:_2,equirect_frag:M2,linedashed_vert:v2,linedashed_frag:S2,meshbasic_vert:w2,meshbasic_frag:T2,meshlambert_vert:A2,meshlambert_frag:E2,meshmatcap_vert:k2,meshmatcap_frag:R2,meshnormal_vert:C2,meshnormal_frag:I2,meshphong_vert:L2,meshphong_frag:F2,meshphysical_vert:N2,meshphysical_frag:D2,meshtoon_vert:U2,meshtoon_frag:O2,points_vert:B2,points_frag:P2,shadow_vert:z2,shadow_frag:H2,sprite_vert:V2,sprite_frag:W2},ee={common:{diffuse:{value:new tn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new jn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Wt},probesMax:{value:new Wt},probesResolution:{value:new Wt}},points:{diffuse:{value:new tn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new tn(16777215)},opacity:{value:1},center:{value:new jn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Ah={basic:{uniforms:Mn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Mn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new tn(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Mn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new tn(0)},specular:{value:new tn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Mn([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Mn([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new tn(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Mn([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Mn([ee.points,ee.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Mn([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Mn([ee.common,ee.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Mn([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Mn([ee.sprite,ee.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Mn([ee.common,ee.displacementmap,{referencePosition:{value:new Wt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Mn([ee.lights,ee.fog,{color:{value:new tn(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Ah.physical={uniforms:Mn([Ah.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new jn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new tn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new jn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new tn(0)},specularColor:{value:new tn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new jn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};G2=new xe;G2.set(-1,0,0,0,1,0,0,0,1);HT={[L0]:"LINEAR_TONE_MAPPING",[F0]:"REINHARD_TONE_MAPPING",[N0]:"CINEON_TONE_MAPPING",[D0]:"ACES_FILMIC_TONE_MAPPING",[O0]:"AGX_TONE_MAPPING",[B0]:"NEUTRAL_TONE_MAPPING",[U0]:"CUSTOM_TONE_MAPPING"},VT=new Float32Array(16),WT=new Float32Array(9),GT=new Float32Array(4),XT={[L0]:"Linear",[F0]:"Reinhard",[N0]:"Cineon",[D0]:"ACESFilmic",[O0]:"AgX",[B0]:"Neutral",[U0]:"Custom"},qT={[hh]:"SHADOWMAP_TYPE_PCF",[dh]:"SHADOWMAP_TYPE_VSM"},YT={[mh]:"ENVMAP_TYPE_CUBE",[z0]:"ENVMAP_TYPE_CUBE",[gh]:"ENVMAP_TYPE_CUBE_UV"},jT={[z0]:"ENVMAP_MODE_REFRACTION"},KT={[uh]:"ENVMAP_BLENDING_MULTIPLY",[fh]:"ENVMAP_BLENDING_MIX",[ph]:"ENVMAP_BLENDING_ADD"},X2=new xe;X2.set(-1,0,0,0,1,0,0,0,1);JT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183])});function Eh(t,e,n){let i=0;for(;i<t.length-2&&e>t[i+1][0];)i++;let r=t[i],s=t[Math.min(i+1,t.length-1)],a=s===r?0:L(0,1,(e-r[0])/(s[0]-r[0]));for(let o=1;o<r.length;o++)n[o-1]=$t(r[o],s[o],a);return n}var be,q2,Zt,$t,L,Ya,ja,qa,Y2,j2,Ut,Ce,$T,QT,tA,eA,nA,iA,rA,sA,ai=qt(()=>{Kn();be=Math.PI*2,q2=Math.PI/180,Zt=(t,e,n)=>t<e?e:t>n?n:t,$t=(t,e,n)=>t+(e-t)*n,L=(t,e,n)=>{let i=Zt((n-t)/(e-t),0,1);return i*i*(3-2*i)},Ya=(t,e)=>{let n=(e-t)%be;return n>Math.PI&&(n-=be),n<-Math.PI&&(n+=be),n},ja=(t,e,n)=>{let i=Math.max(n-Math.abs(t-e),0)/n;return Math.min(t,e)-i*i*n*.25},qa=class{constructor(e,n){this.a=Array.from({length:n},e),this.i=0,this.n=n}get(){let e=this.a[this.i];return this.i=(this.i+1)%this.n,e}},Y2=new qa(()=>new Wt,768),j2=new qa(()=>new we,192),Ut=(t=0,e=0,n=0)=>Y2.get().set(t,e,n),Ce=(t,e)=>j2.get().setFromAxisAngle(t,e),$T=Object.freeze(new Wt(0,1,0)),QT=Object.freeze(new Wt(1,0,0)),tA=Object.freeze(new Wt(0,0,1)),eA=Object.freeze(new Wt(1,1,1)),nA=new Ze,iA=new Wt,rA=new Wt,sA=new Wt});function q0(t,e,n,i,r){let s=t.cfg,a=t.fr,o=Ut(),c=t.legs[0],l=t.legs[1],u=Math.cos(n),h=Math.sin(n),f=s.mouthLocal,p=s.noseLocal,d=f.y*u-f.z*h,m=p.y*u-p.z*h,b=f.y*h+f.z*u,y=p.y*h+p.z*u,_=L(-.01*s.k,.01*s.k,d-m),g=$t(f.x,p.x,_),A=$t(d,m,_),k=$t(b,y,_);o.copy(c.plant).add(l.plant).multiplyScalar(.5).addScaledVector(a.F,(r??.5)*s.legLen),o.y=i(o.x,o.z);let S=Math.sin(t.heading),R=Math.cos(t.heading);return e.set(o.x-(g*R+k*S),o.y-A+.015*s.k,o.z-(-g*S+k*R)),e}function kh(t,e,n,i,r){let s=i.engine,a=n.t,o=n.tune,c=s.water,l=r==="drink"&&c?(b,y)=>{let _=c(b,y),g=s.terrainH(b,y);return Number.isFinite(_)?Math.max(g,_):g}:(b,y)=>s.terrainH(b,y),u=o.pitch??1.3,h=0,f=0,p=0;if(r==="eat")if((o.style||"tear")==="graze"){let b=a*.9%1;h=-.02*Math.sin(Math.PI*L(0,.25,b)),f=.12+.1*Math.sin(a*9.5),p=.12*Math.sin(a*.7)}else{let b=a*.75%1,y=L(.35,.5,b)*(1-L(.6,.95,b));h=.07*y,u-=.35*y,f=.05+.3*L(0,.15,b)*(1-L(.25,.4,b)),p=.25*y*Math.sin(Math.floor(a*.75)*2.3)}else f=.1+.08*Math.max(0,Math.sin(a*3*6.283)),h=.006*Math.sin(a*3*6.283),u=o.pitch??1.3;let d=q0(s,Ut(),u,l,o.ahead);d.y+=h*s.cfg.k,t.headPos.copy(d);let m=e;x(t,"headW",1,m),x(t,"headReach",1,m),x(t,"headPitch",u,m),x(t,"headYaw",p,m),x(t,"lookW",0,m),x(t,"headOmega",2.2,m),x(t,"jaw",f,m),x(t,"jawOmega",25,m),x(t,"gaitW",0,m),x(t,"dropF",o.dropF??.1,m),x(t,"dropH",o.dropH??0,m),x(t,"earTwitch",1.5,m),x(t,"speedScale",0,m)}var K2,x,fe,oi,He,ue,gi=qt(()=>{Kn();ai();K2=[1,.45],x=(t,e,n,i)=>{t[e]+=(n-t[e])*i},fe=(t,e,n,i,r)=>{let s=t.legs[e];s[n]+=(i-s[n])*r},oi=(t,e,n,i,r)=>{for(let s=0;s<4;s++)fe(t,s,e,s<2?n:i,r)},He={sit:{fadeIn:1,fadeOut:.8,apply(t,e,n,i){let r=n.tune,s=L(0,.7,e),a=L(.25,1,e);x(t,"gaitW",0,e),x(t,"legGait",0,e),x(t,"dropH",r.dropH??1,s),x(t,"dropF",r.dropF??-.04,a);let o=i.engine.cfg.legs[0];x(t,"frontH",r.frontH??o.M.y+o.Lmc*Math.cos(.6*o.a0)+.955*(o.Lh+o.Lr),a),x(t,"frontHW",1,a),oi(t,"sit",1,1,e),x(t,"tailGround",1,s),x(t,"tailSide",n.side*1.3,s),x(t,"headRaise",.02,e),x(t,"groundW",1,e)}},lie:{fadeIn:1.3,fadeOut:1,apply(t,e,n){let i=n.tune,r=L(.1,.9,e),s=L(0,.8,e),a=L(0,.6,e),o=a;if(i.down||i.up){let c=n.target>0?i.down:i.up,l=n.target>0?L(0,.6,e):L(.35,1,e),u=n.target>0?L(.35,1,e):L(0,.65,e),h=c==="front"?l:c==="hind"?u:s,f=c==="front"?u:c==="hind"?l:r,p=Zt(n.t-(n.tk??n.t),0,.1);n.tk=n.t,n.kF===void 0&&(n.kF=h,n.kH=f,n.vF=0,n.vH=0);let d=9,m=(b,y,_)=>{let g=d*d*(_-b)-2*d*y;return y+g*p};n.vF=m(n.kF,n.vF,h),n.kF+=n.vF*p,n.vH=m(n.kH,n.vH,f),n.kH+=n.vH*p,(n.kF<0||n.kF>1)&&(n.kF=Zt(n.kF,0,1),n.vF=0),(n.kH<0||n.kH>1)&&(n.kH=Zt(n.kH,0,1),n.vH=0),s=n.kF,r=n.kH,a=L(0,.8,s),o=L(0,.8,r)}x(t,"gaitW",0,e),x(t,"legGait",0,e),x(t,"dropF",i.dropF??1,s),x(t,"dropH",i.dropH??1,r);for(let c=0;c<4;c++)fe(t,c,"fold",1,c<2?a:o);x(t,"groundW",1,e),x(t,"tailGround",1,r),x(t,"tailSide",n.side*1,r),x(t,"headRaise",-.03,e),x(t,"breathRate",.8,e)}},sleep:{fadeIn:1.3,fadeOut:1.2,apply(t,e,n,i){He.lie.apply(t,e,n,i);let r=L(1,3,n.t)*e,s=n.side,a=i.engine,o=a.cfg;n.tune.style==="lateral"?(x(t,"roll",s*1.35,r),oi(t,"side",1,1,r),oi(t,"spread",.3,.3,r),oi(t,"fold",0,0,r),x(t,"bend",s*.15,r)):(x(t,"roll",s*.35,r),x(t,"bend",s*.9,r),x(t,"tailSide",0,r),x(t,"tailCurl",s*3,r));let c=a.fr,l=o.k,u=n.tune.style==="lateral",h=Ut().copy(c.neckBase).addScaledVector(c.F,o.neckLen*(u?.75:.45)).addScaledVector(c.Lf,s*o.neckLen*(u?.1:.9));h.y=a.terrainH(h.x,h.z)+(u?.085:.12)*l,t.headPos.lerp(h,r/Math.max(.001,t.headW+r)),x(t,"headW",1,r),x(t,"headYaw",s*(u?.1:1.1),r),x(t,"headPitch",u?.2:.35,r),x(t,"headRoll",s*(n.tune.style==="lateral"?1.2:.5),r),x(t,"headLimp",.3,r),x(t,"eyelid",1,L(1.5,3.2,n.t)*e),x(t,"breathRate",.45,r),x(t,"breathAmp",1.4,r),x(t,"earFlat",.25,r),x(t,"earTwitch",.35,r),x(t,"tailIdle",.1,r),x(t,"lookW",0,r)}},death:{fadeIn:.25,fadeOut:1.6,apply(t,e,n,i){let r=n.t,s=n.side,a=i.engine,o=a.cfg,c=o.k,l=L(0,.35,r),u=Zt((r-.3)/.55,0,1),h=u*u,f=u>=1?Math.exp(-(r-.85)*6)*Math.sin((r-.85)*18)*.06:0,p=a.air.active?0:L(.08,.45,a.speed/o.sk)*(1-L(.3,.7,r));x(t,"gaitW",0,e*(1-p)),x(t,"legGait",0,e*(1-p)),x(t,"bodyOmega",1.6,e);let d=1-p;x(t,"dropF",$t(.55*l*d,1,h),e),x(t,"dropH",$t(.45*l*d,1,h),e),x(t,"roll",s*(1.42*h-f),e),x(t,"groundW",h,e),oi(t,"fold",.6*l*(1-h),.6*l*(1-h),e),oi(t,"side",h,h,e),oi(t,"spread",L(.8,1.6,r),L(.8,1.6,r),e);let m=a.fr,b=Ut().copy(m.neckBase).addScaledVector(m.F,o.neckLen*.8);b.y=a.terrainH(b.x,b.z)+.092*c;let y=L(.35,1,r);t.headPos.lerp(b,y/Math.max(.001,t.headW+y)),x(t,"headW",1,y*e),x(t,"headRoll",s*1.3,y*e),x(t,"headPitch",.15,y*e),x(t,"headLimp",.5,y*e),x(t,"headOmega",1.8,e),x(t,"jaw",.1,y*e),x(t,"eyelid",.55,L(.2,1.2,r)*e),x(t,"tailGround",1,e),x(t,"tailIdle",0,e),x(t,"tailSide",s*.6,e),x(t,"tailStiff",.5,e),x(t,"breathAmp",0,e),x(t,"breathRate",0,e),x(t,"earFlat",.4,e),x(t,"earTwitch",0,e),x(t,"lookW",0,e)}}};ue={jump:{start(t,e){let n=e.engine,i=n.cfg,r=t.tune;t.run=L(1.5,5,n.speed/i.sk),t.tc=$t(.3,.1,t.run)*i.sk;let s=(r.height??.6*i.unit)*i.s*$t(1,.7,t.run);t.vy=Math.sqrt(2*9.81*s);let a=2*t.vy/9.81,o=(r.distance??2.5*i.unit)*i.s,c=t.opts.target;c&&(o=Zt(Math.hypot(c.x-n.pos.x,c.z-n.pos.z),.3*i.k,o*2)),c&&n.speed*a>o&&(a=Math.max(Math.sqrt(.35)*a,o/n.speed),t.vy=4.905*a),t.vh=Math.max(n.speed,o/a),t.tp=$t(.14,.08,t.run)*i.sk,t.v0=n.speed,t.phase="crouch",t.dur=1/0},update(t,e,n){let i=n.engine;if(t.phase==="crouch"&&t.t>=t.tc&&(t.phase="push"),t.phase==="push"){let r=Zt((t.t-t.tc)/t.tp,0,1);i.speedOverride=$t(t.v0,t.vh,r*r*(3-2*r)),r>=1&&(i.speedOverride=null,t.phase="air",t.tAir=t.t,i.takeOff(t.vy,t.vh))}return t.phase==="land"&&t.t-t.tLand>.45?!0:(t.phase==="air"&&t.t-t.tAir>4&&i.touchDown(),!1)},onLand(t){t.phase="land",t.tLand=t.t},apply(t,e,n,i){let r=i.engine;if(n.phase==="crouch"||n.phase==="push"){let s=L(0,n.tc,n.t)*(1-n.run*.6),a=n.phase==="push"?L(0,1,(n.t-n.tc)/n.tp):0;if(x(t,"dropF",$t(.35,-.1,a),s),x(t,"dropH",$t(.45,-.12,a),s),x(t,"pitch",$t(-.05,.12,a),s),x(t,"bodyOmega",$t(1,2.2,a),s),n.phase==="push"){let o=s*(1-L(0,.3,n.run));x(t,"legGait",0,o),x(t,"holdFeet",1,o)}x(t,"earFlat",.3,s)}else if(n.phase==="air"){let s=2*n.vy/9.81,a=Zt((n.t-n.tAir)/s,0,1),o=L(0,.12,n.t-n.tAir);x(t,"gaitW",0,o),x(t,"legGait",0,Math.max(o,(1-n.run*.6)*(1-L(0,.3,n.run))));let c=a<.25?1-L(0,.25,a)*.9:a<.65?.1:.1+L(.65,1,a)*.7;oi(t,"tuck",1,1,o);for(let u of t.legs)u.extend=c;let l=$t(.22,-.18,L(.1,.95,a))*(1-n.run*.5);n.pitchAir=$t(.12*(1-n.run*.6),l,L(0,.2,a)),x(t,"pitch",n.pitchAir,1),x(t,"tailLift",.25,1),x(t,"headPitch",$t(-.1,.15,a),1)}else{let s=(n.t-n.tLand)/.45,a=Math.sin(Math.PI*Math.min(1,s*1.6))*(1-s),o=n.tune.land||[.3,.25];x(t,"dropF",o[0],a),x(t,"dropH",o[1],a);let c=1-L(0,.35,s);oi(t,"tuck",1,1,c);for(let l of t.legs)l.extend=$t(l.extend,.8,c);x(t,"legGait",0,c),x(t,"gaitW",0,c),x(t,"pitch",(n.pitchAir||0)*(1-L(0,.6,s)),1)}}},attack:{start(t,e){let n=e.engine,i=t.tune;t.style=i.style||"bite-lunge",t.kick=t.opts.kick||i.kick||"double",t.run=L(1.5,4,n.speed/n.cfg.sk),t.style==="pounce"&&t.run>.5&&(t.style="bite-lunge"),t.dur={"bite-lunge":.95,pounce:1.8,charge:1.1,headbutt:1.1,kick:t.kick==="rear"?1.8:1.2}[t.style]||1,t.hitAt={"bite-lunge":.5,pounce:0,charge:.55,headbutt:.55,kick:t.kick==="rear"?1.05:.5}[t.style],t.hit=!1,t.target=t.opts.target?t.opts.target.clone():null,t.style==="pounce"&&(t.jumped=!1)},update(t,e,n){let i=n.engine,r=i.cfg;if(t.style==="pounce"&&!t.jumped&&t.t>=.6){t.jumped=!0;let s=.3*r.k,a=Math.sqrt(2*9.81*s),o=2*a/9.81,c=1.6*r.k;t.target&&(c=Zt(Math.hypot(t.target.x-i.pos.x,t.target.z-i.pos.z)-.35*r.legLen,.4*r.k,3.5*r.k)),t.T=o,i.takeOff(a,Math.max(i.speed,c/o))}return t.style==="pounce"&&t.landT!==void 0&&t.t-t.landT>.7?!0:(t.style==="pounce"&&t.jumped&&t.landT===void 0&&t.t>4&&i.touchDown(),!t.hit&&t.hitAt&&t.t>=t.hitAt&&this.strike(t,n),t.style!=="pounce"&&t.t>=t.dur)},onLand(t,e){t.style==="pounce"&&(t.landT=t.t,e.engine.speed*=.25,this.strike(t,e))},strike(t,e){let n=e.engine;t.hit=!0;let i;t.style==="kick"?i=t.kick==="rear"?n.legs[0].contact.clone():n.legs[2].contact.clone().lerp(n.legs[3].contact,.5):i=new Wt().copy(n.cfg.mouthLocal).applyQuaternion(n.headPose.quaternion).add(n.headPose.position);let r=t.target?t.target.clone().sub(n.headPose.position).setY(0).normalize():n.forward(n.heading,new Wt);t.style==="kick"&&t.kick!=="rear"&&r.negate(),n.emit("attackHit",{position:i,direction:r,style:t.style})},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=r.fr,o=s.k,c=n.t,l=n.run,u=1-l,h=n.target;h&&(t.look=h,x(t,"lookW",1,e)),x(t,"earFlat",1,e*L(0,.15,c)),x(t,"earTwitch",0,e);let f=(p,d,m,b)=>{for(let y=0;y<2;y++){let _=r.legs[y],g=_.def,A=t.legs[y],k=Ut();h?k.copy(h).addScaledVector(a.Lf,g.s*g.cx*1.2):r.bodyToWorld(g.cx*g.s*1.2,0,s.zS+m*g.len,r.heading,r.pos,k),k.y=Math.max(k.y,r.terrainH(k.x,k.z))+b*g.len;let S=d*p;A.target.lerp(k,S/Math.max(.001,A.reach+S)),fe(t,y,"reach",1,S)}};if(n.style==="bite-lunge"){let p=L(0,.3,c)*(1-L(.32,.45,c))*u,d=L(.3,.48,c)*(1-L(.6,.95,c));if(x(t,"dropF",.35,p*e),x(t,"dropH",.3,p*e),x(t,"fwd",-.06,p*e),x(t,"fwd",.22*(1-l*.5),d*e),x(t,"neckReach",.1,d*e),x(t,"headRaise",-.03,d*e),x(t,"jaw",.65,e*L(.25,.42,c)*(1-L(.46,.52,c))),x(t,"jawOmega",30,e),x(t,"gaitW",1-.7*u,e*(p+d>0?1:0)),n.tune.paws===!1){let m=L(.55,.7,c)*(1-L(.75,.95,c));x(t,"neckReach",.17,d*e),x(t,"headRaise",-.07,d*e),x(t,"headPitch",.18,d*e),x(t,"dropF",.18,d*e*u),x(t,"fwd",-.05,m*e*u)}else u>.2&&f(d*e,.8*u,.55,.35)}else if(n.style==="pounce"){let p=L(0,.35,c)*(n.jumped?0:1),d=n.jumped?0:Math.sin(c*28)*L(.25,.4,c)*.02;if(x(t,"dropF",.55,p*e),x(t,"dropH",.4,p*e),x(t,"side",d,e),x(t,"headRaise",-.04,p*e),x(t,"tailLift",-.2,p*e),n.jumped&&n.landT===void 0){let m=Zt((c-.6)/(n.T||.5),0,1),b=L(0,.12,c-.6)*e;x(t,"gaitW",0,b),x(t,"legGait",0,b),fe(t,2,"tuck",1,b),fe(t,3,"tuck",1,b),t.legs[2].extend=t.legs[3].extend=1-L(0,.4,m),f(b,1,.6,$t(.35,.05,m)),n.pitchAir=$t(.2,-.15,m),x(t,"pitch",n.pitchAir,e),x(t,"jaw",.5,e*L(.3,.8,m))}else if(n.landT!==void 0){let m=(c-n.landT)/.7,b=1-L(.3,1,m);x(t,"pitch",(n.pitchAir||0)*(1-L(0,.4,m)),e),f(b*e,1,.55,0),x(t,"dropF",.5,b*e),x(t,"dropH",.2,b*e),x(t,"jaw",.55*(1-L(0,.15,m)),e),x(t,"jawOmega",30,e),x(t,"headRaise",-.06,b*e),x(t,"neckReach",.06,b*e)}}else if(n.style==="charge"||n.style==="headbutt"){let p=L(0,.35,c)*(1-L(.7,1.1,c)),d=L(.35,.55,c)*(1-L(.6,1,c));x(t,"headPitch",.7,p*e),x(t,"headRaise",-.12,p*e),x(t,"dropF",.2,p*e*u),x(t,"fwd",.3,d*e),x(t,"neckReach",.08,d*e),x(t,"fwd",-.08,p*(1-d)*e*u)}else if(n.style==="kick")if(n.kick==="rear"){let p=L(.1,.7,c)*(1-L(1.2,1.75,c)),d=L(.7,1.05,c)*(1-L(1.15,1.65,c));x(t,"dropF",-1.4,p*e),x(t,"dropH",.25,p*e),x(t,"legGait",0,p*e),x(t,"gaitW",0,p*e),oi(t,"tuck",1,0,p*e);for(let m=0;m<2;m++)t.legs[m].extend=$t(.1,1,d);x(t,"headRaise",.1,p*e)}else{let p=L(.15,.4,c)*(1-L(.6,1.1,c)),d=L(.35,.5,c)*(1-L(.6,.9,c));x(t,"dropF",.15,p*e),x(t,"dropH",-.25,p*e),x(t,"headPitch",.4,p*e);for(let m=2;m<4;m++){let b=r.legs[m],y=b.def,_=t.legs[m],g=n.tune.kickReach||K2,A=r.bodyToWorld(y.cx*y.s,0,s.zH-y.len*g[0],r.heading,r.pos,Ut());A.y=r.terrainH(A.x,A.z)+y.len*g[1],_.target.copy(A),fe(t,m,"reach",1,d*e)}x(t,"legGait",.4,p*e)}}},hit:{start(t,e){let n=e.engine,i=t.opts.direction?t.opts.direction.clone().setY(0):n.forward(n.heading,new Wt).negate();i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),t.dir=i,t.dur=.75,t.lx=i.dot(n.left(n.heading,new Wt)),t.lz=i.dot(n.forward(n.heading,new Wt)),n.push.addScaledVector(i,.9*n.cfg.sk*(t.opts.strength??1))},update(t){return t.t>=t.dur},apply(t,e,n){let i=n.t,s=L(0,.12,i)*(i<.12?1:.35+.65*Math.exp(-(i-.12)/.06))*Math.exp(-Math.max(0,i-.3)*6)*e;x(t,"roll",n.lx*.16,s),x(t,"bend",-n.lx*.25,s),x(t,"pitch",n.lz*.08,s),x(t,"dropF",.18,s),x(t,"dropH",.12,s),t.headLocal.set(n.lx*.06,.02,n.lz*.06-.03),x(t,"headLocalW",1,s),x(t,"headYaw",-n.lx*.35,s),x(t,"headPitch",-.15,s),x(t,"earFlat",1,e*(1-L(.4,.75,i))),x(t,"eyelid",.7,s),x(t,"jaw",.18,s),x(t,"tailLift",-.15,s)}},eat:{start(t,e){t.dur=t.opts.loop?1/0:t.opts.duration??6,t.fade=.8},update(t){return t.t>=t.dur},apply(t,e,n,i){kh(t,e,n,i,"eat")}},drink:{start(t,e){t.dur=t.opts.loop?1/0:t.opts.duration??5,t.fade=.8},update(t){return t.t>=t.dur},apply(t,e,n,i){kh(t,e,n,i,"drink")}}}});function Br(t){return t._bear||(t._bear={idleT:8+t.rand()*8,lookStandT:0,sniff:0,sway:0,huffT:-1,standW:0}),t._bear}function Rh(t,e,n,i,r,s){let a=n.cfg,o=a.zS-a.zH,c=a.pelvis.hh-(a.pelvis.y-a.yH),l=r+(a.yS-a.yH)*(Math.cos(i)-1)+o*Math.sin(i);r!==null&&x(t,"dropH",-r/(a.yH-c),e),x(t,"frontH",a.yS+l,e/Math.max(.001,t.frontHW+e)),x(t,"frontHW",1,e),x(t,"pitch",i-Math.atan2(l-r,o),e);let u=a.zH*Math.cos(i)-(a.yH+r)*Math.sin(i);x(t,"fwd",(s-u)/a.k,e)}function Ch(t,e,n,i=1){if(e<=1e-4)return;let r=n.cfg,s=r.s,a=L(0,.2,e);x(t,"gaitW",0,a),x(t,"legGait",0,a);let o=L(.3,1,e),c=.5*(n.worldToBody(n.legs[2].plant,Ut()).z+n.worldToBody(n.legs[3].plant,Ut()).z);Rh(t,a,n,Q2*o,-.02*s*o,c-(.04+.08*o)*s),x(t,"bodyOmega",1.4,a);let l=L(.45,.9,e),u=L(0,.3,e),h=n.forward(n.heading,Ut()),f=n.left(n.heading,Ut());for(let d=0;d<2;d++){let m=n.legs[d].def,b=Ut().copy(n.fr.shC).addScaledVector(h,.26*s).addScaledVector(f,m.s*.1*s);b.y-=.34*s,b.lerp(n.legs[d].plant,1-l),t.legs[d].target.lerp(b,u/Math.max(.001,t.legs[d].reach+u)),fe(t,d,"reach",1,u)}x(t,"headRaise",.03/r.unit*i,e),x(t,"headPitch",.35*i,e);let p=Br(n);p.standW=Math.max(p.standW,e),x(t,"earFlat",-.1,e),x(t,"tailIdle",.2,e)}function rx(t,e,n,i,r){let s=n.cfg,a=s.s,o=n.forward(n.heading,Ut()),c=n.left(n.heading,Ut());for(let l=0;l<2;l++){let u=n.legs[l],h=(i*r+(l===0?0:.5))%1,f=Math.min(1,h/.55),p=.02+.3*(L(0,.35,f)-L(.45,1,f)),d=.13*L(0,.22,f)*(1-L(.28,.55,f)),m=Ut().copy(n.legs[l].plant).addScaledVector(o,p*a).addScaledVector(c,-u.def.s*.03*a);m.y=n.terrainH(m.x,m.z)+(d+.025)*a,t.legs[l].target.lerp(m,e/Math.max(.001,t.legs[l].reach+e)),fe(t,l,"reach",1,e)}}function hx(t,e,n){let i=n.engine,r=Br(i),s=i.cfg,a=i.speed/s.sq;r.sniff*=Math.exp(-e*3);for(let f of n.postures)if(f.name==="death"&&t.headW>0&&(t.headPos.y+=ex*s.s*L(.3,1,f.t)*f.w),f.name==="death"){let p=i.fr;for(let d=0;d<4;d++){let m=t.legs[d],b=m.side;if(b<.001)continue;let y=i.legs[d].def,_=y.front?s.yS:s.yH,g=m.spread,A=(y.front?s.zS+.18*y.len:s.zH-.02*y.len)+(y.s*Math.sign(t.roll||1)>0?.12:0)*y.len*g,k=Ut().set(y.cx*y.s*1.2,_-y.len*$t(.85,.95,g),A).applyQuaternion(p.qB).add(p.origin),S=i.terrainH(k.x,k.z)+.09*s.s;k.y=Math.max(S,$t(k.y,S,.85)),m.target.copy(k),fe(t,d,"reach",1,b)}}for(let f of n.oneshots)(f.name==="eat"||f.name==="drink")&&t.headW>0&&(t.headPos.y+=.02*s.s*f.w);let o=L(.1,.5,a)*(1-L(2.4,3.2,a))*t.gaitW;if(o>.001){let f=be*(i.phase-.25);x(t,"headYaw",t.headYaw+.2*Math.sin(f),o),t.roll+=.06*Math.sin(f)*o,t.headRoll+=.05*Math.sin(f)*o}let c=i.input.look||t.look,l=r.standW;r.standW=0;let u=0;if(c&&t.lookW>.01){let f=Zt(t.lookW,0,1),p=Z2*(1-L(0,.3,l));t.headPitch+=p*f;let d=i.headPose.position,m=-Math.atan2(c.y-d.y,Math.hypot(c.x-d.x,c.z-d.z)),b=Eh(s.headCarry,a,r.carry||(r.carry=[0,0,0]))[2];u=Zt(b-(Math.max(m,-s.head.pitchUp)+p),0,.5)*f}r.up=(r.up||0)+(u-(r.up||0))*(1-Math.exp(-e*3)),t.headRaise+=.25*r.up/s.unit;let h=i.lookYaw?i.lookYaw.x:0;if(Math.abs(h)>1e-4&&(t.headLocal.multiplyScalar(t.headLocalW),t.headLocal.x+=$2*Zt(h,-1.2,1.2)/s.unit,t.headLocalW=1),n.oneshots.some(f=>!f.stopping&&!/^(eat|drink|dig|hit|sniff)$/.test(f.name)))for(let f of n.oneshots)/^(eat|drink|dig)$/.test(f.name)&&(f.stopping=!0);if(r.lookStandT-=e,i.input.look&&n.idle.w>.9&&!Y0(n)&&r.lookStandT<=0){let f=Math.hypot(i.input.look.x-i.pos.x,i.input.look.z-i.pos.z);r.lookStandT=6+i.rand()*6,f>12*s.s&&i.rand()<.7&&n.play("standup",{target:i.input.look,duration:3.5+i.rand()*2})}if(i.idleVariants!==!1&&n.idle.w>.98&&!Y0(n)&&!i.input.look&&!i.input.follow){if(r.idleT-=e,r.idleT<=0){r.idleT=9+i.rand()*12;let f=i.rand();f<.35?n.play("sniff"):f<.6?n.play("standup"):f<.8&&n.play("dig",{duration:3+i.rand()*3})}}else Y0(n)&&(r.idleT=Math.max(r.idleT,4))}var J2,Z2,$2,Y0,Q2,tx,ex,nx,ix,sx,ax,ox,cx,lx,dx,Ih,Lh=qt(()=>{Kn();ai();gi();J2=Math.PI;Z2=.25,$2=.18,Y0=t=>t.postures.length>0||t.oneshots.some(e=>!e.stopping),Q2=1.2,tx=.95,ex=.09;nx={kind:"oneshot",fade:.6,needsStand:!0,start(t,e){let n=e.engine;t.dur=t.opts.loop?1/0:t.opts.duration??4+n.rand()*3;let i=n.heading+(n.rand()-.5)*1.4,r=25*n.cfg.s;t.look=t.opts.target?t.opts.target.clone():new Wt(n.pos.x+Math.sin(i)*r,n.pos.y+1.5*n.cfg.s,n.pos.z+Math.cos(i)*r)},update(t){return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=n.t,a=e*L(0,1.1,s)*(1-L(n.dur-.9,n.dur,s));Ch(t,a,r),r.input.look||(t.look=n.look,x(t,"lookW",1,a));let o=Math.max(0,Math.sin(s*be*.45))*a;x(t,"headPitch",t.headPitch-.25,o),x(t,"breathRate",3,o),x(t,"breathAmp",.5,o),Br(r).sniff=Math.max(Br(r).sniff,o)}},ix={kind:"oneshot",fade:.4,start(t,e){t.dur=t.opts.loop?1/0:t.opts.duration??3+e.engine.rand()*2,t.yaw=(e.engine.rand()-.5)*.8},update(t){return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=n.t,a=e*L(0,.6,s);x(t,"headRaise",.1/r.cfg.unit,a),x(t,"headPitch",-.35+.08*Math.sin(s*2.3),a),x(t,"headYaw",n.yaw+.25*Math.sin(s*.9),a),x(t,"lookW",0,a),x(t,"breathRate",3.5,a),x(t,"breathAmp",.5,a),x(t,"jaw",.02+.02*Math.max(0,Math.sin(s*17)),a),Br(r).sniff=Math.max(Br(r).sniff,a)}};sx={kind:"oneshot",fade:.5,start(t,e){t.dur=t.opts.loop?1/0:t.opts.duration??5},update(t){return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=n.t,a=e*L(0,.6,s);x(t,"gaitW",0,a),x(t,"legGait",0,a),x(t,"dropF",.25,a),x(t,"dropH",-.05,a),x(t,"headRaise",-.2/r.cfg.unit,a),x(t,"headPitch",.9,a),x(t,"lookW",0,a),x(t,"headYaw",.15*Math.sin(s*1.4*J2),a);let o=a*L(.5,1,s);o>0&&rx(t,o,r,Math.max(0,s-.5),1.4),x(t,"breathRate",2,a)}},ax={kind:"posture",fadeIn:1.6,fadeOut:1.3,apply(t,e,n,i){let r=i.engine,s=r.cfg,a=s.s,o=L(0,.7,e),c=L(.3,1,e);x(t,"gaitW",0,e),x(t,"legGait",0,e);let l=s.pelvis.hh-(s.pelvis.y-s.yH),u=tx*c;Rh(t,e,r,u,-(s.yH-l)*o+.08*a*Math.sin(u),s.zH-.06*a*o),x(t,"groundW",1,o);let h=r.forward(r.heading,Ut()),f=r.left(r.heading,Ut()),p=L(.1,.8,e);for(let m=2;m<4;m++){let b=r.legs[m].def,y=r.bodyToWorld(b.cx*b.s*1.25,0,s.zH+b.len*.95,r.heading,r.pos,Ut());y.y=r.terrainH(y.x,y.z)+.03*a,t.legs[m].target.copy(y),fe(t,m,"reach",1,p)}let d=L(.45,1,e);for(let m=0;m<2;m++){let b=r.legs[m].def,y=r.bodyToWorld(b.cx*b.s*.7,0,s.zH+b.len*.55,r.heading,r.pos,Ut());y.y=r.terrainH(y.x,y.z)+.28*a,t.legs[m].target.lerp(y,d/Math.max(.001,t.legs[m].reach+d)),fe(t,m,"reach",1,d)}x(t,"headRaise",.02/s.unit,c),x(t,"headPitch",.45,c),x(t,"tailGround",1,o)}},ox={kind:"posture",fadeIn:1.4,fadeOut:1.2,apply(t,e,n,i){if(n.style===void 0&&(n.style=n.opts.style||(i.engine.rand()<.5?"curl":"prone")),n.style==="curl"){He.sleep.apply(t,e,{...n,tune:{...n.tune,style:"curl"}},i);return}He.lie.apply(t,e,n,i);let r=i.engine,s=r.cfg,a=s.k,o=r.fr,c=L(.8,2.6,n.t)*e,l=Ut().copy(o.neckBase).addScaledVector(o.F,s.neckLen*.8);l.y=r.terrainH(l.x,l.z)+.1*a,t.headPos.lerp(l,c/Math.max(.001,t.headW+c)),x(t,"headW",1,c),x(t,"headPitch",.3,c),x(t,"headYaw",0,c),x(t,"headLimp",.2,c),x(t,"eyelid",1,L(1.6,3.2,n.t)*e),x(t,"breathRate",.45,c),x(t,"breathAmp",1.4,c),x(t,"earFlat",.2,c),x(t,"earTwitch",.3,c),x(t,"lookW",0,c)}},cx={kind:"oneshot",fade:.15,needsStand:!0,start(t,e){let n=e.engine;t.run=L(1.5,3.5,n.speed/n.cfg.sq),t.target=t.opts.target?t.opts.target.clone():null,t.charge=t.run>.5?.2:0,t.lunge=t.run>.5?0:1,t.dur=1/0,t.T0=1/0,t.side=n.rand()<.5?0:1,t.swat=!1,t.bit=!1},update(t,e,n){let i=n.engine,r=i.cfg,s=t.t,a=r.gears.amble||2.4*r.sq;s<t.charge?i.wantSpeed=Math.max(i.wantSpeed,a):(t.v0===void 0&&(t.v0=Math.max(a,i.speed)),i.wantSpeed=t.run>.5||t.lunge?0:t.v0*(1-L(t.charge,t.charge+.4,s)),i.speed>.08*r.sq||!i.legs.every(c=>c.state==="stance")?t.still=0:t.still=(t.still||0)+e,t.T0===1/0&&t.still>.08&&s>.3*t.lunge&&(t.T0=s),t.T0===1/0&&s>t.charge+4&&(t.T0=s));let o=t.T0;if(s>=o+2.6)return!0;if(!t.swat&&s>=o+.85){t.swat=!0;let c=i.legs[t.side].contact.clone(),l=t.target?t.target.clone().sub(i.pos).setY(0).normalize():i.forward(i.heading,new Wt);i.emit("attackHit",{position:c,direction:l,style:"swat"})}if(!t.bit&&s>=o+1.85){t.bit=!0;let c=new Wt().copy(r.mouthLocal).applyQuaternion(i.headPose.quaternion).add(i.headPose.position);i.emit("attackHit",{position:c,direction:i.forward(i.heading,new Wt),style:"bite"})}return!1},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=s.s,o=n.t,c=n.T0;n.target&&(t.look=n.target,x(t,"lookW",1,e)),x(t,"earFlat",1,e*L(0,.2,o)),x(t,"earTwitch",0,e);let l=e*(1-L(n.charge-.1,n.charge+.4,o));if(x(t,"headRaise",-.06/s.unit,l),x(t,"headPitch",.2,l),n.lunge){let d=e*L(0,.25,o)*(1-L(.35,.7,o));x(t,"fwd",.1/s.unit,d),x(t,"dropF",.08,d),x(t,"headRaise",-.06/s.unit,d),x(t,"headPitch",.25,d),x(t,"jaw",.2,d*L(.1,.25,o)),x(t,"breathAmp",2.5,d)}let u=Number.isFinite(c)?o-c:-10,h=e*L(.1,.6,u)*(1-L(1,1.8,u));Ch(t,h*.8,r,.4),x(t,"jaw",.35,h*L(.3,.6,u));let f=h*L(.45,.7,u)*(1-L(.95,1.15,u));if(f>0){let d=n.side,m=r.legs[d].def,b=m.s,y=r.forward(r.heading,Ut()),_=r.left(r.heading,Ut()),g=L(.6,.9,u),A=Ut().copy(r.fr.shC).addScaledVector(y,$t(.25,.55,g)*a).addScaledVector(_,b*$t(.4,-.15,g)*a);A.y+=$t(.25,-.2,g)*a,t.legs[d].target.lerp(A,f/Math.max(.001,t.legs[d].reach+f)),fe(t,d,"reach",1,f),x(t,"bend",-b*.25*(g-.5),f),x(t,"headYaw",b*.3*(.5-g),f)}let p=e*L(1.5,1.75,u)*(1-L(2,2.5,u));x(t,"fwd",.18/s.unit*.3,p),x(t,"neckReach",.06/s.unit,p),x(t,"headRaise",-.05/s.unit,p),x(t,"jaw",.55*(1-L(1.8,1.9,u)),p),x(t,"jawOmega",30,e),x(t,"headRoll",.25*Math.sin((u-1.85)*22)*L(1.85,1.95,u),p)}},lx={...ue.hit,kind:"oneshot",start(t,e){ue.hit.start(t,e),t.dur=1.5,t.opts={...t.opts,strength:(t.opts.strength??1)*.6}},update(t){return t.t>=t.dur},apply(t,e,n,i){let r=n.t,s=L(0,.1,r)*Math.exp(-Math.max(0,r-.1)*4)*e;x(t,"roll",n.lx*.12,s),x(t,"bend",-n.lx*.2,s),x(t,"pitch",n.lz*.06,s),x(t,"dropF",.15,s),x(t,"dropH",.1,s),t.headLocal.set(n.lx*.06,.02,n.lz*.06-.03),x(t,"headLocalW",1,s),x(t,"eyelid",.6,s);let a=e*L(.25,.45,r)*(1-L(1.1,1.5,r));x(t,"headYaw",.45*Math.sin((r-.25)*7.5)*(n.lx>=0?-1:1),a),x(t,"headRaise",-.02,a),x(t,"headPitch",.3,a),x(t,"lookW",0,a);let o=Math.max(L(.35,.42,r)*(1-L(.46,.55,r)),L(.7,.77,r)*(1-L(.81,.9,r)));x(t,"jaw",.3*o,e),x(t,"jawOmega",28,e),x(t,"earFlat",1,e*(1-L(.9,1.5,r))),x(t,"breathAmp",3,a),x(t,"breathRate",2.5,a)}};dx={...ue.jump,kind:"oneshot",airborne:!0,apply(t,e,n,i){if(ue.jump.apply(t,e,n,i),(n.phase==="crouch"||n.phase==="push")&&(t.dropH=Math.max(t.dropH,0),t.dropF=Math.max(t.dropF,0)),n.phase==="air"){let r=2*n.vy/9.81,s=Zt((n.t-n.tAir)/r,0,1),a=L(0,.12,n.t-n.tAir),o=.3+.5*L(.15,.85,s),c=1-.2*L(.4,1,s);for(let l=0;l<4;l++)t.legs[l].extend=$t(t.legs[l].extend,l<2?o:c,a)}}},Ih={update:hx,actions:{standup:nx,sniff:ix,dig:sx,sit:ax,sleep:ox,attack:cx,hit:lx,jump:dx}}});var ci,Fh,Nh=qt(()=>{Lh();ci=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s}),Fh={hooks:Ih,maxSpeed:13,accel:[3.5,6],decel:7,turnRate:1.1,latAccelMax:6,bankScale:.4,gears:{walk:1.2,amble:2.4,canter:3.3,gallop:8},gallopBlend:[3.6,7],flexBlend:[3.2,6],gaits:[ci("walk",0,.7,.76,[.25,.75,0,.5],{liftF:.045,liftH:.065,bobF:.006,bobH:.008,flex:0,lat:.06,fold:-1,heel:30,tail:0,drop:.015,width:1}),ci("walk",.9,.84,.7,[.23,.73,0,.5],{liftF:.05,liftH:.075,bobF:.01,bobH:.012,flex:0,lat:.07,fold:-1,heel:38,tail:0,drop:.015,width:1}),ci("walk",1.6,1,.63,[.22,.72,0,.5],{liftF:.055,liftH:.085,bobF:.014,bobH:.016,flex:.01,lat:.07,fold:-1,heel:45,tail:.1,drop:.015,width:.98}),ci("amble",2.1,1.24,.52,[.18,.68,0,.5],{liftF:.05,liftH:.095,bobF:.016,bobH:.018,flex:.02,lat:.05,fold:-1,heel:52,tail:.2,drop:.005,width:.95}),ci("amble",2.6,1.35,.48,[.18,.68,0,.5],{liftF:.06,liftH:.1,bobF:.018,bobH:.02,flex:.03,lat:.045,fold:-.9,heel:56,tail:.3,drop:.008,width:.95}),ci("canter",3,1.52,.44,[.3,.55,0,.3],{liftF:.07,liftH:.12,bobF:.022,bobH:.03,flex:.1,lat:0,fold:-.5,heel:60,tail:.4,drop:.012,width:.95}),ci("canter",3.8,1.7,.4,[.3,.55,0,.3],{liftF:.08,liftH:.13,bobF:.026,bobH:.034,flex:.16,lat:0,fold:-.3,heel:64,tail:.5,drop:.016,width:.95}),ci("gallop",5,1.9,.34,[.56,.44,0,.1],{liftF:.17,liftH:.15,bobF:.022,bobH:.04,flex:.36,lat:0,fold:1.1,heel:58,tail:.6,drop:.05,width:1}),ci("gallop",9,2.3,.26,[.48,.36,0,.1],{liftF:.2,liftH:.18,bobF:.02,bobH:.03,flex:.44,lat:0,fold:1.2,heel:60,tail:.8,drop:.09,width:1}),ci("gallop",13,2.85,.2,[.42,.3,0,.1],{liftF:.22,liftH:.2,bobF:.02,bobH:.03,flex:.48,lat:0,fold:1.3,heel:62,tail:.9,drop:.1,width:1})],feet:{front:{type:"plantigrade",curl:0,heelStrike:3,flex:6,couple:1,toeOut:-.26},hind:{type:"plantigrade",curl:30,heelStrike:5,lead:.42}},stance:{width:1,gallopWidth:.7,sprawl:0,crouch:0,scuff:[11,18,0]},body:{chest:{y:.66,hh:.26,hw:.28},pelvis:{y:.7,hh:.28,hw:.29},back:.11},head:{carriage:[[0,-.08,.03,.34],[1,-.11,.04,.46],[2.3,-.12,.05,.42],[4.5,-.1,.08,.32],[9,-.1,.11,.28]],stab:[[0,0],[.9,.2],[1.8,.26],[4.5,.32],[9,.55]],neckBend:34,neckPivot:.55,yaw:1,pitchUp:.7,pitchDown:.7},tail:{carriage:[[0,[-45,-70]],[4,[-30,-50]],[10,[-15,-30]]],stiffness:1.6,sway:3,flick:0,wag:0,swish:0,curl:0,balance:0,radius:[.06,.05]},ears:{rest:[0,0],mobility:.6,speedFlatten:.5,flattenSpeeds:[4,12],twitch:.8,prick:.3},breath:{rate:.22,amp:.01,pant:!0,pantRate:1.6,pantAmp:.035,heatSpeed:5},actions:{attack:{style:"charge"},eat:{style:"graze",dropF:.12,dropH:0,ahead:.45},drink:{dropF:.2,dropH:.02,ahead:.45},jump:{height:.45,distance:1.8,land:[.25,.2]},sit:{},lie:{dropF:.65},sleep:{style:"curl",dropF:.65},idle:{shift:1.2},fold:{front:{z:.2,k:-1,beta:0}}}}});function px(t,e,n){let i=a=>Math.abs(a-n)<1e-4?t*Math.sin(n):t*(Math.cos(n)-Math.cos(a))/(a-n),r=n,s=75*Math.PI/180;if(i(s)<e)return s;if(i(r)>e)return r;for(let a=0;a<30;a++){let o=(r+s)/2;i(o)<e?r=o:s=o}return(r+s)/2}function mx(t,e={}){let n=t.J,i=e.claw??1,r=[];for(let s of["L","R"]){let a=s==="L"?1:-1;for(let o of[!0,!1]){let c=o?ux:fx,l=o?n["ftoe"+s]:n["htoe"+s],u=o?jo:Ko;for(let h=0;h<5;h++){let f=[l[0]+c.x[h]*a,c.y,l[2]-u-.012+c.z[h]],p=E(f,[c.x[h]*a*.08,.001,o?.012:.01]),d=(o?.058:.026)*i*c.len[h],m=(o?3:10)*Math.PI/180,b=px(d,p[1]-(o?.006:.008),m),y=c.x[h]*a*2.4,_=i**.75;r.push({bone:(o?"fpaw":"hpaw")+s,root:p,L:d,th0:m,th1:b,yaw:y,h0:(o?.0175:.0125)*_*(.85+.15*c.len[h]),w0:(o?.012:.009)*_*(.85+.15*c.len[h])})}}}return r}function j0(t,e){let i=0,r=0,s=p=>t.th0+(t.th1-t.th0)*p;for(let p=0;p<16;p++){let d=(p+.5)/16*e;i+=Math.cos(s(d))*(t.L*e)/16,r-=Math.sin(s(d))*(t.L*e)/16}let a=s(e),o=Math.cos(t.yaw),l=[Math.sin(t.yaw),0,o],u=E(t.root,E($(l,i),[0,r,0])),h=T(E($(l,Math.cos(a)),[0,-Math.sin(a),0])),f=T(E($(l,Math.sin(a)),[0,Math.cos(a),0]));return{P:u,T:h,U:f,X:T(Kt(f,h))}}function Dh({rig:t,params:e,Q:n}){if(!n||n.shells<=0)return null;let i=n.res<=1.05?8:n.res<=1.5?7:4,r=n.res<=1.05?8:n.res<=1.5?7:n.res<=2.5?6:5,{base:s,tip:a}=jl(e),o=[],c=[],l=[],u=[],h=[],f=[];for(let b of mx(t,e)){let y=t.BONE[b.bone].index,_=o.length/3,g=(C,w,X,P)=>{o.push(...C),c.push(...w),u.push(...X),h.push(y,0,0,0);let tt=Math.min(1,Math.max(0,(P-.3)/.7))**1.2;f.push(s[0]+(a[0]-s[0])*tt,s[1]+(a[1]-s[1])*tt,s[2]+(a[2]-s[2])*tt,kt.KERATIN)},A=j0(b,0);g(A.P,$(A.T,-1),A.X,0);for(let C=0;C<i;C++){let w=1-(1-C/i)**1.25,X=j0(b,w),P=(1-w)**.6,tt=Math.max(7e-4,b.w0*.5*P),z=Math.max(9e-4,b.h0*.5*P);for(let Q=0;Q<r;Q++){let at=Q/r*Math.PI*2,ut=Math.cos(at),pt=Math.sin(at),Ct=E(X.P,E($(X.X,tt*ut),$(X.U,z*pt-(pt<0?.1*z*pt:0)))),B=T(E($(X.X,ut/tt),$(X.U,pt/z)));g(Ct,B,T(E($(X.X,-tt*pt),$(X.U,z*ut))),w)}}let k=j0(b,1);g(k.P,k.T,k.X,1);let S=C=>_+1+C*r;for(let C=0;C<r;C++){let w=(C+1)%r;l.push(_,S(0)+w,S(0)+C)}for(let C=0;C<i-1;C++)for(let w=0;w<r;w++){let X=(w+1)%r,P=S(C)+w,tt=S(C)+X,z=S(C+1)+w,Q=S(C+1)+X;l.push(P,tt,z,tt,Q,z)}let R=o.length/3-1,I=S(i-1);for(let C=0;C<r;C++){let w=(C+1)%r;l.push(I+C,I+w,R)}}let p=o.length/3,d=new Float32Array(p*4);for(let b=0;b<p;b++)d[b*4]=.001;let m=new Float32Array(p*4);for(let b=0;b<p;b++)m[b*4]=1;return{nV:p,pos:new Float32Array(o),nrm:new Float32Array(c),index:new Uint32Array(l),skinIndex:new Uint16Array(h),skinWeight:m,comb:new Float32Array(u),tint:new Float32Array(f),pattern:new Float32Array(p).fill(1),mark:new Float32Array(p).fill(1),furLen:new Float32Array(p),patternColor:new Float32Array(p*4),surf:d}}var ux,fx,Uh=qt(()=>{Be();de();bs();n0();ux={x:[-.056,-.028,0,.028,.056],z:[-.02,-.004,.002,-.004,-.02],y:.024,len:[.78,.94,1,.97,.84]},fx={x:[-.048,-.024,0,.024,.048],z:[-.018,-.004,.002,-.004,-.016],y:.022,len:[.8,.95,1,.97,.85]}});var zh={};qn(zh,{EYE_LOOK:()=>Ph,default:()=>xx});function bx(t){return Math.max(0,Math.min(1.3,t))}var gx,Oh,Bh,xx,Ph,Hh=qt(()=>{gs();bs();Qo();n0();Nh();Uh();gx=[["eurasian",.45],["grizzly",.3],["coastal",.25]],Oh={eurasian:[["dark",.55],["red",.25],["medium",.2]],grizzly:[["grizzled",.7],["blonde",.2],["medium",.1]],coastal:[["medium",.5],["blonde",.3],["dark",.2]],black:[["black",1]]},Bh=(t,e)=>{for(let[n,i]of t){if(e<i)return n;e-=i}return t[t.length-1][0]},xx={id:"bear",name:"Brown bear",latin:"Ursus arctos",group:"paws",plan:"quadruped",covering:"fur",variants:[{id:"eurasian",name:"Eurasian brown bear",latin:"Ursus arctos arctos"},{id:"grizzly",name:"Grizzly bear",latin:"Ursus arctos horribilis"},{id:"coastal",name:"Kodiak / coastal brown bear",latin:"Ursus arctos middendorffi"},{id:"black",name:"American black bear",latin:"Ursus americanus"}],variation(t,e){let n=e.sex||(t()<.5?"male":"female"),i=e.age||"adult",r=i==="juvenile"?1:0,s=n==="male",a=()=>(t()+t()+t()-1.5)/1.5,o=e.variant,c=t();o||(o=Bh(gx,c));let l=e.overrides?.coat||Bh(Oh[o]||Oh.eurasian,t()),u=o==="black"?1:0,h={eurasian:1,grizzly:1.02,coastal:1.11,black:.84}[o]||1,f=(s?1.08:.93)*h*(1+.04*a())*(r?.45:1),p=1+.03*a()-.08*r+.04*u,d=1.1*(s?1.03:.98)*(1+.025*a()),m=Math.max(0,({eurasian:.9,grizzly:1.25,coastal:1.05,black:0}[o]??1)*(s?1.12:.92)*(1+.15*a())*(r?.3:1));return{sex:n,age:i,size:f,variant:o,coat:l,juv:r,muzzle:(1+.04*a())*(r?.66:1)*(u?1.04:1),headW:1.1*(s?1.07:.96)*(1+.025*a())*(r?1.02:1)*(u?.9:1),ear:(1+.08*a())*(r?1.3:1)*(u?1.3:1)*(o==="grizzly"?.95:1),dish:bx(({eurasian:1,grizzly:1.1,coastal:.9,black:.15}[o]??1)+.12*a())*(r?.5:1),hump:m,girth:(s?1.04:.98)*(1+.035*a())*(r?.96:1)*(u?.9:1),claw:({grizzly:1.15,black:.65}[o]??1)*(1+.1*a())*(r?.7:1),tail:1+.1*a(),shag:Math.max(.65,(1+.18*a())*(r?.9:1)),bleach:u?0:Math.max(0,.35+.5*a()),collar:r&&o==="eurasian"&&t()<.7?.6+.4*t():0,coatWarmth:.5*a(),coatLightness:.1*a(),coatSeed:Math.floor(t()*1e6),minThick:.005,warps:[{type:"legs",k:p,top:.5},{type:"length",k:1+.03*a()-.06*r,z0:-.35,z1:.33},{type:"scaleAbout",c:yn,k:d*(r?1.38:1),r0:.13,r1:.3}]}},rig:t=>Ul(t),sculpt:(t,e,n)=>Ol(t,e,n),regions:Pl,coat:Jl,surfaces:Dh,eyeSpecs:t=>[1,-1].map(e=>({side:e,spec:xs(t),headOrigin:yn,bone:"head",look:Ph})),motion:Fh,render:{markColor:[.01,.008,.007],strandDensity:650,clumpDensity:.75,clumpLen:[.003,.022],fins:!1,shellShadowRoot:1}};Ph={pupil:"round",lids:"mammal",iris:{inner:[.02,.012,.007],mid:[.032,.019,.011],hi:[.05,.03,.016],outer:[.012,.0075,.0045]},sclera:{color:[.06,.042,.03],visible:!1},lidColor:[.015,.012,.01],pupilSize:[.26,.44],cornea:.15,envSpecular:.1}});function zr({neckSegs:t=4,jaw:e=!0,primaries:n=10,secondaries:i=9,rectrices:r=6,extra:s=[]}={}){let a=[["pelvis","synsacrum","tailBase",null,{region:"torso"}],["chest","synsacrum","neckBase","pelvis",{region:"torso"}]],o=c=>c===0?"neckBase":c===t?"occiput":"neck"+c;for(let c=0;c<t;c++)a.push(["neck"+c,o(c),o(c+1),c?"neck"+(c-1):"chest",{region:"neck"}]);a.push(["head","occiput","bill","neck"+(t-1),{region:"head"}]),e&&a.push(["jaw","jawHinge","jawTip","head",{region:"jaw",group:"jaw"}]),a.push(["tail","tailBase","tailTip","pelvis",{region:"tail"}]),a.push(["humerus{S}","shoulder{S}","elbow{S}","chest",{region:"wing",group:"wing{S}"}],["ulna{S}","elbow{S}","wrist{S}","humerus{S}",{region:"wing",group:"wing{S}"}],["hand{S}","wrist{S}","handTip{S}","ulna{S}",{region:"wing",group:"wing{S}"}],["femur{S}","hip{S}","knee{S}","pelvis",{region:"limb",group:"leg{S}"}],["tibia{S}","knee{S}","ankle{S}","femur{S}",{region:"limb",group:"leg{S}"}],["tarsus{S}","ankle{S}","mtp{S}","tibia{S}",{region:"limb",group:"leg{S}"}]);for(let c of[1,2,3,4]){let l=c===3?"foot":"toe";a.push([`toe${c}a{S}`,"mtp{S}",`t${c}m{S}`,"tarsus{S}",{region:l,group:"leg{S}"}]),a.push([`toe${c}b{S}`,`t${c}m{S}`,`t${c}t{S}`,`toe${c}a{S}`,{region:l,group:"leg{S}"}])}for(let c=1;c<=n;c++)a.push([`pri${c}{S}`,`pri${c}r{S}`,`pri${c}t{S}`,"hand{S}",{region:"feather",group:"wing{S}"}]);for(let c=1;c<=i;c++)a.push([`sec${c}{S}`,`sec${c}r{S}`,`sec${c}t{S}`,"ulna{S}",{region:"feather",group:"wing{S}"}]);for(let c=1;c<=r;c++)a.push([`rec${c}{S}`,`rec${c}r{S}`,`rec${c}t{S}`,"tail",{region:"feather",group:"tailfan"}]);return a.concat(s)}function Hr({leg:t={},wing:e={}}={}){let n={};for(let i of["L","R"]){let r=i==="L"?1:-1,s=[1,2,3,4].flatMap(a=>[`toe${a}a${i}`,`toe${a}b${i}`]);n["leg"+i]={side:r,S:i,front:!1,bones:["femur"+i,"tibia"+i,"tarsus"+i,...s],proximal:["femur"+i],distal:["tarsus"+i,...s],field:{a:"hip"+i,b:"knee"+i,top:"femur"+i,tCore:.9,aCore:.012,aBody:-.01,midX:.004,...t}},n["wing"+i]={side:r,S:i,front:!0,bones:["humerus"+i,"ulna"+i,"hand"+i],proximal:["humerus"+i],distal:["hand"+i],field:{a:"shoulder"+i,b:"elbow"+i,top:"humerus"+i,tCore:.45,aCore:.01,aBody:-.012,midX:.01,...e}}}return n}function Vr(t,e,n,i,r=.4){let s=t.neckBase,a=t.occiput,o=Math.hypot(a[0]-s[0],a[1]-s[1],a[2]-s[2]),c=[s[0]+n[0]*o*r,s[1]+n[1]*o*r,s[2]+n[2]*o*r],l=[a[0]-i[0]*o*r,a[1]-i[1]*o*r,a[2]-i[2]*o*r],u=d=>{let m=1-d;return[0,1,2].map(b=>m*m*m*s[b]+3*m*m*d*c[b]+3*m*d*d*l[b]+d*d*d*a[b])},h=200,f=[],p=[0];for(let d=0;d<=h;d++)f.push(u(d/h));for(let d=1;d<=h;d++)p.push(p[d-1]+Math.hypot(f[d][0]-f[d-1][0],f[d][1]-f[d-1][1],f[d][2]-f[d-1][2]));for(let d=1;d<e;d++){let m=p[h]*d/e,b=1;for(;b<h&&p[b]<m;)b++;let y=(m-p[b-1])/(p[b]-p[b-1]||1);t["neck"+d]=[0,1,2].map(_=>f[b-1][_]+(f[b][_]-f[b-1][_])*y)}return t}function xi(t,e,n,i){let r=Math.cos(i),s=Math.sin(i),a=(n.x*e.x+n.y*e.y+n.z*e.z)*(1-r);return nn(t,e.x*r+(n.y*e.z-n.z*e.y)*s+n.x*a,e.y*r+(n.z*e.x-n.x*e.z)*s+n.y*a,e.z*r+(n.x*e.y-n.y*e.x)*s+n.z*a)}function bi(){return{xw:Ve(),n:Ve(),dH:Ve(),nH:Ve(),dU:Ve(),nU:Ve(),dM:Ve(),nM:Ve(),elbow:Ve(),wrist:Ve(),tip:Ve(),k:Ve(),t:Ve()}}function yi(t,e,n,i){let r=e,s=t.k,a=Math.cos(i.elev),o=Math.sin(i.elev);nn(t.xw,r*a,o,0),nn(t.n,-r*o,a,0),xi(t.n,t.n,t.xw,-r*i.pitch),nn(s,t.n.x*r,t.n.y*r,t.n.z*r),xi(t.dH,t.xw,s,i.alpha),Vh(t.nH,t.n),xi(t.dU,t.dH,s,-i.elbow),Vh(t.nU,t.n),i.uTwist&&xi(t.nU,t.nU,t.dU,r*i.uTwist),xi(t.dM,t.dU,s,i.wrist);let c=Math.cos(i.bend),l=Math.sin(i.bend),u=t.dM.x*c+t.nU.x*l,h=t.dM.y*c+t.nU.y*l,f=t.dM.z*c+t.nU.z*l;if(nn(t.nM,t.nU.x*c-t.dM.x*l,t.nU.y*c-t.dM.y*l,t.nU.z*c-t.dM.z*l),nn(t.dM,u,h,f),i.twist&&xi(t.nM,t.nM,t.dM,r*i.twist),i.tilt)for(let p of Mx)xi(t[p],t[p],_x,-i.tilt);return nn(t.elbow,t.dH.x*n.h,t.dH.y*n.h,t.dH.z*n.h),nn(t.wrist,t.elbow.x+t.dU.x*n.u,t.elbow.y+t.dU.y*n.u,t.elbow.z+t.dU.z*n.u),nn(t.tip,t.wrist.x+t.dM.x*n.m,t.wrist.y+t.dM.y*n.m,t.wrist.z+t.dM.z*n.m),t}function Wi(t,e,n,i,r,s,a,o,c){let l=s,u=l*(i.y*n.z-i.z*n.y),h=l*(i.z*n.x-i.x*n.z),f=l*(i.x*n.y-i.y*n.x),p=(c?-1:1)*r*a.u;nn(t.root,e.x+n.x*p+u*a.back+i.x*a.lift,e.y+n.y*p+h*a.back+i.y*a.lift,e.z+n.z*p+f*a.back+i.z*a.lift);let d=Math.cos(o),m=Math.sin(o),b=n.x*d+u*m,y=n.y*d+h*m,_=n.z*d+f*m,g=Math.cos(a.bend||0),A=Math.sin(a.bend||0);b=b*g+i.x*A,y=y*g+i.y*A,_=_*g+i.z*A,nn(t.axis,b,y,_),Pr(t.axis);let k=Wh(i,t.axis);return nn(t.normal,i.x-t.axis.x*k,i.y-t.axis.y*k,i.z-t.axis.z*k),Pr(t.normal),a.twist&&xi(t.normal,t.normal,t.axis,l*a.twist),t}function vx(t,e,n,i,r,s,a,o){let c=s;nn(t.root,e.x+r.x*c*a.x+i.x*a.lift,e.y+r.y*c*a.x+i.y*a.lift,e.z+r.z*c*a.x+i.z*a.lift);let l=Math.cos(o),u=Math.sin(o),h=n.x*l+r.x*c*u,f=n.y*l+r.y*c*u,p=n.z*l+r.z*c*u,d=Math.cos(a.bend||0),m=Math.sin(a.bend||0);h=h*d+i.x*m,f=f*d+i.y*m,p=p*d+i.z*m,nn(t.axis,h,f,p),Pr(t.axis);let b=Wh(i,t.axis);return nn(t.normal,i.x-t.axis.x*b,i.y-t.axis.y*b,i.z-t.axis.z*b),Pr(t.normal),a.twist&&xi(t.normal,t.normal,t.axis,-c*a.twist),t}function ks(t={}){let e=(t.primaries||[]).map((s,a,o)=>({kind:"pri",i:a,n:o.length,len:s.len,width:s.width,u:s.u,spread:s.spread*ve,fold:s.fold*ve,lift:s.lift??(o.length-1-a)*6e-4,back:s.back??.002,bend:(s.bend||0)*ve,twist:(s.twist??4)*ve,emarg:s.emarg||0,outer:s.outer??.32,curve:s.curve??.05,droop:s.droop??.02,tipRound:s.tipRound??.35,arch:s.arch,finger:s.finger??0,cov:s.cov,base0:s.base0})),n=e.length,i=(t.secondaries||[]).map((s,a,o)=>({kind:"sec",i:a,n:o.length,len:s.len,width:s.width,u:s.u,spread:s.spread*ve,fold:s.fold*ve,lift:s.lift??(n+a)*6e-4,back:s.back??.002,bend:(s.bend||0)*ve,twist:(s.twist??3)*ve,emarg:0,outer:s.outer??.42,curve:s.curve??.03,droop:s.droop??.015,tipRound:s.tipRound??.5,finger:0,arch:s.arch,cov:s.cov,base0:s.base0})),r=(t.rectrices||[]).map((s,a,o)=>({kind:"rec",i:a,n:o.length,len:s.len,width:s.width,x:s.x,fan:s.fan*ve,fold:(s.fold||0)*ve,lift:s.lift??(o.length-1-a)*8e-4,bend:(s.bend||0)*ve,twist:(s.twist??2)*ve,outer:s.outer??(a===0?.5:.4),curve:s.curve??0,droop:s.droop??.01,tipRound:s.tipRound??.55,emarg:0,finger:0,arc:(s.arc||0)*ve,arch:s.arch,cov:s.cov,base0:s.base0}));return{primaries:e,secondaries:i,rectrices:r,coverts:{primary:.36,secondary:.46,tail:.42,...t.coverts||{}}}}function Gi(t,e,n,i){let r=ks(n),s=t.shoulderL,a=Gh(t,e),o=yi(bi(),1,a,_i({...e.bind,tilt:e.tilt})),c=Ve(s[0]+o.wrist.x,s[1]+o.wrist.y,s[2]+o.wrist.z),l={pri:[],sec:[],rec:[]},u=Es(e.bind.wrist*ve,e.fold.wrist*ve,(e.open||e.glide).wrist*ve),h=Es(e.bind.elbow*ve,e.fold.elbow*ve,(e.open||e.glide).elbow*ve);for(let _ of r.primaries){let g=Wi(er(),c,o.dM,o.nM,a.m,1,_,_.fold+(_.spread-_.fold)*u,!1);t[`pri${_.i+1}rL`]=[g.root.x,g.root.y,g.root.z],t[`pri${_.i+1}tL`]=[g.root.x+g.axis.x*_.len,g.root.y+g.axis.y*_.len,g.root.z+g.axis.z*_.len],l.pri.push({f:_,...g})}for(let _ of r.secondaries){let g=Wi(er(),c,o.dU,o.nU,a.u,1,_,_.fold+(_.spread-_.fold)*h,!0);t[`sec${_.i+1}rL`]=[g.root.x,g.root.y,g.root.z],t[`sec${_.i+1}tL`]=[g.root.x+g.axis.x*_.len,g.root.y+g.axis.y*_.len,g.root.z+g.axis.z*_.len],l.sec.push({f:_,...g})}let f=t.tailBase,p=t.tailTip,d=Pr(Ve(p[0]-f[0],p[1]-f[1],p[2]-f[2])),m=Ve(1,0,0),b=Pr(yx(Ve(),d,m));b.y<0&&nn(b,-b.x,-b.y,-b.z);let y=(i&&i.bindFan)??.2;for(let _ of r.rectrices){let g=vx(er(),Ve(p[0],p[1],p[2]),d,b,m,1,_,_.fold+(_.fan-_.fold)*y);t[`rec${_.i+1}rL`]=[g.root.x,g.root.y,g.root.z],t[`rec${_.i+1}tL`]=[g.root.x+g.axis.x*_.len,g.root.y+g.axis.y*_.len,g.root.z+g.axis.z*_.len],l.rec.push({f:_,...g})}return{J:t,frames:l,F:r,wing:o,lengths:a}}function Gh(t,e){return{h:e.lengths[0],u:e.lengths[1],m:e.lengths[2]}}function _i(t){return{elev:(t.elev||0)*ve,pitch:(t.pitch||0)*ve,alpha:(t.alpha||0)*ve,elbow:(t.elbow||0)*ve,wrist:(t.wrist||0)*ve,bend:(t.bend||0)*ve,twist:(t.twist||0)*ve,uTwist:(t.uTwist||0)*ve,tilt:(t.tilt||0)*ve}}function Wr(t,e){let n=Gh(t,e),i=yi(bi(),1,n,_i({...e.bind,tilt:e.tilt})),r=t.shoulderL;return t.elbowL=[r[0]+i.elbow.x,r[1]+i.elbow.y,r[2]+i.elbow.z],t.wristL=[r[0]+i.wrist.x,r[1]+i.wrist.y,r[2]+i.wrist.z],t.handTipL=[r[0]+i.tip.x,r[1]+i.tip.y,r[2]+i.tip.z],i}var ve,Ve,nn,Vh,Pr,Wh,yx,_x,Mx,Es,er,nr=qt(()=>{ve=Math.PI/180;Ve=(t=0,e=0,n=0)=>({x:t,y:e,z:n}),nn=(t,e,n,i)=>(t.x=e,t.y=n,t.z=i,t),Vh=(t,e)=>(t.x=e.x,t.y=e.y,t.z=e.z,t),Pr=t=>{let e=Math.hypot(t.x,t.y,t.z)||1;return t.x/=e,t.y/=e,t.z/=e,t},Wh=(t,e)=>t.x*e.x+t.y*e.y+t.z*e.z,yx=(t,e,n)=>nn(t,e.y*n.z-e.z*n.y,e.z*n.x-e.x*n.z,e.x*n.y-e.y*n.x);_x={x:1,y:0,z:0},Mx=["xw","n","dH","nH","dU","nU","dM","nM"];Es=(t,e,n)=>{let i=(e-t)/(e-n),r=i<0?0:i>1?1:i;return r*r*(3-2*r)};er=()=>({root:Ve(),axis:Ve(),normal:Ve()})});function Un(t={}){let e=t.wingK??1;return{lengths:[.077*e,.07*e,.066*e],bind:{elev:-30,pitch:0,alpha:35,elbow:95,wrist:100,bend:0,twist:0},fold:{elev:-76,pitch:4,alpha:76-2*(t.up??0),elbow:171,wrist:170,bend:0,twist:0},glide:{elev:6,pitch:4,alpha:6,elbow:22,wrist:12,bend:2,twist:2},flap:t.chick?{freq:8.5,amp:70,mid:30,down:.55,upFlex:30,upWrist:36,sweep:12,twist:12}:{freq:8.5,amp:108,mid:8,down:.55,upFlex:40,upWrist:48,sweep:16,twist:16},power:t.chick?{freq:9.6,amp:78,mid:32,down:.52,upFlex:36,upWrist:44,sweep:14,twist:14}:{freq:9.6,amp:124,mid:14,down:.52,upFlex:52,upWrist:62,sweep:22,twist:18},glideShare:.35}}function Jn(t={}){let e=t.priK??1,n=t.recK??1,i=t.fwK??1,r=8e-4,s=8e-4,a=.008,o=.03,c=[[.06,.128,78,-4],[.16,.136,70,-2.5],[.26,.145,62,-1],[.36,.154,54,.5],[.46,.163,46,2.7],[.56,.171,38,2.5],[.66,.178,30,2.3],[.76,.18,22,2],[.87,.172,14,1],[.98,.15,6,.5]],l=c.map(([m,b,y,_],g)=>({u:m,len:b*e,width:.036*i,spread:y,fold:_,emarg:0,tipRound:.5,outer:g<3?.42:.34,lift:(c.length-1-g)*r,twist:1,droop:.01,curve:.03,arch:o,...g<2?{cov:{shift:.004,lenK:.3,...g===0&&!t.chick?{lift:.003}:{}}}:{}})),u=[[.03,.122],[.13,.123],[.23,.123],[.33,.122],[.43,.12],[.53,.118],[.63,.116],[.73,.128],[.83,.118],[.93,.108]],h=t.chick?[1,1,1,1,1,1,.9,.7,.62,.55]:null,f=u.map(([m,b],y)=>({u:m,len:(h?Math.min(b,.122)*h[y]:b)*e,width:.046*i,spread:90+y*3.5,fold:163+y*1.2,tipRound:y>=7&&!t.chick?.32:.6,...y>=7&&!t.chick?{base0:.6}:{},outer:.42,lift:a+y*s,twist:1,arch:o,cov:{skip:!0}})),d=[[.002,.13,3,12],[.004,.128,7,6],[.006,.125,12,0],[.008,.12,17,-6],[.01,.113,22,-12],[.012,.105,27,-18],[.014,.096,32,-24]].map(([m,b,y,_],g)=>({x:t.sickles?m*1.4+.006:m,len:b*n,width:(t.sickles?.034:.042)*i,fan:y,fold:1+g*.4,bend:_+(t.sickles?-6:0),twist:t.sickles?90-g:g===0?80:g===1?74:72-g*2,lift:.0024-g*3e-4,tipRound:.62,outer:.44,arc:t.sickles?55+g*5:0,cov:{skip:!0}}));if(t.sickles){let m=t.sickles;d.push({x:.001,len:.36*m,width:.03*i,fan:2,fold:.5,bend:30,twist:90,lift:.004,tipRound:.8,outer:.46,arc:118,droop:.02},{x:.003,len:.3*m,width:.026*i,fan:3,fold:1,bend:18,twist:90,lift:.0035,tipRound:.8,outer:.46,arc:108,droop:.02})}return{primaries:l,secondaries:f,rectrices:d,coverts:{primary:.4,secondary:.5,tail:t.sickles?.62:.55}}}function Tx(t={}){let e={},n=t.form||{};return(n.wingK||n.priK||n.recK||n.sickles)&&(e.wing=Un(n),e.feathers=Jn(n)),t.age==="juvenile"?(e.gaits=Xi.gaits.map(i=>({...i,f:i.f*1.1,lift:i.lift*1.1})),e.gears={walk:.4,run:1.25,fly:3.2},e.ground={...Xi.ground,maxSpeed:2.4},e.maxSpeed=4,e.flight={...Xi.flight,minSpeed:2,cruise:3.2,maxSpeed:4,maxTime:.6,climb:[1.2,-3]},e.body={tilt:18,belly:{y:.15,hh:.075,hw:.075}},e.actions={...Xi.actions,attack:{style:"peck"},eat:{style:"peck",rate:3}},e.feet={...Xi.feet,pad:.011}):t.sex==="male"&&(e.actions={...Xi.actions,attack:{style:"spur"},idle:{crow:.22}},e.tail={...Xi.tail,flight:.45}),e}var Rs,Sx,wx,Xi,Xh,Cs=qt(()=>{Rs=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s});Sx=Un(),wx=Jn(),Xi={gears:{walk:.55,run:1.9,fly:5},maxSpeed:7,ground:{maxSpeed:3.6,accel:[2.5,5],decel:5.5,turnRate:5},gaits:[Rs("walk",0,1.3,.74,[0,.5],{lift:.03,bob:.004,sway:.008,pitch:0,headBob:1,wings:0,tail:.5}),Rs("walk",.55,1.9,.66,[0,.5],{lift:.038,bob:.006,sway:.009,pitch:-2,headBob:1,wings:0,tail:.7}),Rs("walk",.95,2.4,.6,[0,.5],{lift:.04,bob:.007,sway:.007,pitch:-5,headBob:.8,wings:.03,tail:.7}),Rs("run",1.4,2.9,.52,[0,.5],{lift:.042,bob:.006,sway:.004,pitch:-12,headBob:.25,wings:0,tail:.5}),Rs("run",2.6,3.6,.42,[0,.5],{lift:.046,bob:.005,sway:.003,pitch:-18,headBob:.05,wings:0,tail:.4})],feet:{spread:[0,24,2,-26],curl:75,grip:1,pad:.009,hock:.0085,sole:.0125},body:{tilt:22,belly:{y:.15,hh:.08,hw:.068}},head:{bob:1.33,bobHold:.62,yaw:2.6,pitchUp:1,pitchDown:1.25,saccade:1,cock:.45,jawRest:-2,radius:.017},tail:{walkBob:5,sway:4,flick:1,fanRest:.02},wing:Sx,feathers:wx,flight:{minSpeed:2.6,cruise:5,maxSpeed:7,climb:[2.4,-3.5],bankMax:45,turnRate:3.2,clearance:.8,glideRatio:2.5,sustained:!1,maxTime:2.5},takeoff:{crouch:.18,jump:2.4,angle:50,beats:6},landing:{approach:4,flare:.4,touch:1.2},actions:{attack:{style:"peck"},eat:{style:"scratch",rate:2.6},drink:{},jump:{height:.25,distance:.35},lie:{wings:0},death:{wings:0},sleep:{style:"sink",fluff:.4},idle:{}}};Xh={...Xi,individual:Tx}});function Ex(t={}){return t.headO||Ax}function K0(t={}){let e=.205*(t.hipK??1),n=(t.up??0)*Ja,i=e-.205,r=[0,e,-.028];return s=>qh([s[0],s[1]+i,s[2]],r,n)}function J0(t={}){let e=t.legK??1,n=t.neckK??1,i=!!t.chick,r=.078*(t.femurK??e),s=.118*e,a=.08*(t.tarK??e),o=[.03,.205*(t.hipK??1),-.028],c=32*Ja,l=[.042,o[1]-r*Math.sin(c),o[2]+r*Math.cos(c)],u=16*Ja,h=.009,f=h+a*Math.cos(u),p=l[1]-f,d=Math.sqrt(Math.max(1e-6,s*s-p*p)),m=[.034,f,l[2]-d],b=[.03,h,m[2]+a*Math.sin(u)],y=K0(t),_={synsacrum:y([0,.218,-.04]),tailBase:y([0,.244,-.128]),tailTip:y([0,.262,-.156]),neckBase:y([0,.25,.07]),shoulderL:y([.057,.232,.052]),hipL:o,kneeL:l,ankleL:m,mtpL:b};if(t.tailUp){let at=t.tailUp*Ja,ut=_.tailBase,pt=_.tailTip;_.tailTip=qh(pt,ut,-at)}i&&(_.synsacrum=[0,o[1]+.012,-.03],_.tailBase=[0,o[1]+.02,-.075],_.tailTip=[0,o[1]+.03,-.088],_.neckBase=[0,o[1]+.05,.045],_.shoulderL=[.068,o[1]+.045,.03]);let g=Ex(t),A=t.headK??1,k=[0,g[1]-.01*A,g[2]-.02*A],S=_.neckBase,R=i?[0,S[1]+.042,S[2]+.012]:[0,S[1]+(k[1]-.25)*n,S[2]+(k[2]-.07)*n],I=[0,R[1]+.01*A,R[2]+.02*A];_.occiput=R;let C=t.billK??1;_.bill=[0,I[1]-.007*A*C,I[2]+(.017+.027*C)*A],_.jawHinge=[0,I[1]-.012*A,I[2]-.007*A],_.jawTip=[0,I[1]-.012*A,I[2]+(.017+.023*C)*A],_._headO=I;let w=(at,ut,pt,Ct,B=!1)=>{let xt=ut*Math.PI/180,mt=_.mtpL,H=B?[Math.sin(xt),0,-Math.cos(xt)]:[Math.sin(xt),0,Math.cos(xt)];_[`t${at}mL`]=[mt[0]+H[0]*pt,.005,mt[2]+H[2]*pt],_[`t${at}tL`]=[mt[0]+H[0]*(pt+Ct),.0035,mt[2]+H[2]*(pt+Ct)]},X=t.toeK??1;w(3,3,.032*X,.027*X),w(2,-24,.024*X,.021*X),w(4,27,.026*X,.022*X),w(1,-10,.013*X,.013*X,!0);let P=i?Ka(1,.5):Ka(1,.62),tt=i?Ka(1,.2):Ka(1,.05);Vr(_,An,P,tt,.42);let z=Un(t),Q=Jn(t);return Wr(_,z),Gi(_,z,Q,{bindFan:.2}),_}function Yh(t={}){let e=J0(t),n=e._headO;delete e._headO;let i=Jn(t),r=Array.from({length:An-1},(o,c)=>"neck"+(An-1-c)),s=Array.from({length:An},(o,c)=>"neck"+(An-1-c)),a=ze({joints:e,unit:.34,headOrigin:n,bones:zr({neckSegs:An,jaw:!0,primaries:i.primaries.length,secondaries:i.secondaries.length,rectrices:i.rectrices.length}),axial:{points:["bill","occiput",...r,"neckBase","synsacrum","tailBase","tailTip"],bones:["head",...s,"chest","pelvis","tail"],blend:Object.fromEntries([[1,[-.22,.1]],...Array.from({length:An-1},(o,c)=>[2+c,[-.035,.035]]),[1+An,[-.5,.035]]])},limbs:Hr({leg:{tCore:.95,aCore:.04,aBody:-.045,midX:.014},wing:{tCore:.3,aCore:.06,aBody:t.chick?-.16:-.05,midX:.02}}),appendages:[],webTags:["flankfold","scapular"]});return a.headO=n,a}var An,Ax,Ka,Ja,qh,Za=qt(()=>{Ln();nr();Cs();An=4,Ax=[0,.328,.108],Ka=(t,e)=>{let n=Math.hypot(t,e);return[0,t/n,e/n]},Ja=Math.PI/180,qh=(t,e,n)=>{let i=t[1]-e[1],r=t[2]-e[2],s=Math.cos(n),a=Math.sin(n);return[t[0],e[1]+i*s+r*a,e[2]-i*a+r*s]}});function Gr(t,e,n){let i=t.base0??.3,r=i+(1-i)*jh(0,.16,e),s=t.tipRound,a=1;if(e>1-s){let l=(e-(1-s))/s;a=Math.sqrt(Math.max(0,1-l*l))}let o=n*t.outer*r*a,c=n*(1-t.outer)*r*a;if(t.emarg>0){let l=jh(.5,.64,e)*t.emarg;c*=1-.62*l,o*=1-.3*l}return[o,Math.max(c,6e-4)]}function jh(t,e,n){let i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)}function Xr(t){let{rig:e,Q:n,wing:i,feathers:r,tail:s}=t,a=t.colour||(()=>({rgb:[.02,.02,.02],gloss:.5,irid:0})),o={};for(let P of["shoulderL","tailBase","tailTip"])o[P]=e.J[P];let c=Gi(o,i,r,s),l=n?.res??1,u=l<=1.35?9:l<=2.1?6:l<=3.1?4:3,h=t.thickness??5e-4,f=l<4||t.crowdCoverts,p=[],d=[],m=[],b=[],y=[],_=[],g=[],A=[],k=[],S=c.F.coverts,R=(P,tt,z,Q,at)=>{let ut=e.BONE[P];if(!ut)throw new Error("featherCards: missing bone "+P);let pt=tt,Ct=O=>pt>0?O:kx(O),B=Q.len*(at.lenK||1),xt=Q.width*(at.widthK||1),mt=Ct(Z0(z.axis.x,z.axis.y,z.axis.z)),H=Ct(Z0(z.normal.x,z.normal.y,z.normal.z)),lt=$0(Q0(H,mt)).map(O=>O*pt),_t=Ct(Z0(z.root.x,z.root.y,z.root.z)),ft=Zn(Zn(_t,H,at.lift||0),mt,at.shift||0),U=at.shape?{...Q,...at.shape}:Q,N=U.arch??.12,Rt=p.length/3,At=[];for(let O=0;O<=u;O++){let ot=O/u;At.push(.5-.5*Math.cos(Math.PI*ot))}let Ft=(O,ot)=>{let[nt,Mt]=Gr(U,O,xt),Lt=ot<0?nt:Mt;if(U.arc){let vt=U.arc*O,ht=B/U.arc,Nt=Math.cos(vt),Y=Math.sin(vt),st=Zn(ft,mt,ht*Y);return st=Zn(st,lt,ht*(1-Nt)),st=Zn(st,mt,-Y*ot*Lt),st=Zn(st,lt,Nt*ot*Lt),Zn(st,H,-U.droop*B*O*O-Math.abs(ot)*Lt*N)}let Yt=O*B,yt=U.curve*B*O*O,Vt=U.droop*B*O*O,Xt=Zn(ft,mt,Yt);return Xt=Zn(Xt,lt,yt+ot*Lt),Xt=Zn(Xt,H,-Vt-Math.abs(ot)*Lt*N),Xt},v=[-1,0,1];for(let O of[1,-1]){for(let nt=0;nt<=u;nt++){let Mt=At[nt];for(let Lt of v){let Yt=Zn(Ft(Mt,Lt),H,O*h*.5*(1-.6*Mt)),yt=.001,Vt=Ft(Math.min(1,Mt+yt),Lt),Xt=Ft(Math.max(0,Mt-yt),Lt),vt=Ft(Mt,Math.min(1,Lt+.05)),ht=Ft(Mt,Math.max(-1,Lt-.05)),Nt=[Vt[0]-Xt[0],Vt[1]-Xt[1],Vt[2]-Xt[2]],Y=[vt[0]-ht[0],vt[1]-ht[1],vt[2]-ht[2]],st=$0(Q0(Nt,Y)),j=st[0]*H[0]+st[1]*H[1]+st[2]*H[2]<0?-1:1;st=st.map(V=>V*j*O),Number.isFinite(st[0])||(st=H.map(V=>V*O)),p.push(...Yt),d.push(...st),m.push(...$0(Nt));let K=a(at.kind,Q.i,pt,Mt,Lt,O);b.push(K.rgb[0],K.rgb[1],K.rgb[2],kt.VANE),K.bar&&k.push([p.length/3-1,K.bar.rgb,-B/K.bar.period]),y.push(K.gloss??.5,K.irid??0,Lt,Mt);let Z=Gr(U,Mt,xt);A.push(Lt*(Lt<0?Z[0]:Z[1])*pt),_.push(ut.index,0,0,0)}}let ot=Rt+(O>0?0:(u+1)*3);for(let nt=0;nt<u;nt++)for(let Mt=0;Mt<2;Mt++){let Lt=ot+nt*3+Mt,Yt=Lt+1,yt=Lt+3,Vt=Lt+4;O>0==pt>0?g.push(Lt,yt,Yt,Yt,yt,Vt):g.push(Lt,Yt,yt,Yt,Vt,yt)}}Rx(p,d,g,Rt)},I=(P,tt)=>P.cov?{...tt,...P.cov,shape:{...tt.shape,...P.cov.shape||{}}}:tt,C=c.frames;for(let P of[1,-1]){let tt=P>0?"L":"R";for(let z of C.pri){let Q=z.f;R(`pri${Q.i+1}${tt}`,P,z,Q,{kind:"primary"}),f&&!Q.cov?.skip&&R(`pri${Q.i+1}${tt}`,P,z,Q,I(Q,{kind:"primaryCovert",lenK:S.primary*(1-.25*Q.i/Math.max(1,Q.n-1)),widthK:1.05,lift:.0022,shift:-.004,shape:{emarg:0,tipRound:.6,outer:.45,curve:.02}}))}for(let z of C.sec){let Q=z.f;R(`sec${Q.i+1}${tt}`,P,z,Q,{kind:"secondary"}),f&&!Q.cov?.skip&&R(`sec${Q.i+1}${tt}`,P,z,Q,I(Q,{kind:"secondaryCovert",lenK:S.secondary,widthK:1.15,lift:.0028,shift:-.006,shape:{tipRound:.65,outer:.45,curve:.02}}))}for(let z of C.rec){let Q=z.f;R(`rec${Q.i+1}${tt}`,P,z,Q,{kind:"rectrix"}),f&&Q.i<4&&!Q.cov?.skip&&R(`rec${Q.i+1}${tt}`,P,z,Q,I(Q,{kind:"tailCovert",lenK:S.tail*(1-.1*Q.i),widthK:1.2,lift:.0025,shift:-.012,shape:{tipRound:.7,outer:.5}}))}}let w=p.length/3,X={nV:w,pos:Float32Array.from(p),nrm:Float32Array.from(d),index:Uint32Array.from(g),skinIndex:Uint16Array.from(_),skinWeight:new Float32Array(w*4),comb:Float32Array.from(m),tint:Float32Array.from(b),surf:Float32Array.from(y),pattern:Float32Array.from(A),mark:new Float32Array(w).fill(1),furLen:new Float32Array(w),patternColor:new Float32Array(w*4)};for(let[P,tt,z]of k)X.patternColor.set([tt[0],tt[1],tt[2],z],P*4);for(let P=0;P<w;P++)X.skinWeight[P*4]=1;return X}function Rx(t,e,n,i){for(let r=0;r<n.length;r+=3){let s=n[r],a=n[r+1],o=n[r+2];if(s<i)continue;let c=[t[a*3]-t[s*3],t[a*3+1]-t[s*3+1],t[a*3+2]-t[s*3+2]],l=[t[o*3]-t[s*3],t[o*3+1]-t[s*3+1],t[o*3+2]-t[s*3+2]],u=Q0(c,l);u[0]*e[s*3]+u[1]*e[s*3+1]+u[2]*e[s*3+2]<0&&(n[r+1]=o,n[r+2]=a)}}var Z0,Zn,Q0,$0,kx,qr=qt(()=>{nr();Be();Z0=(t,e,n)=>[t,e,n],Zn=(t,e,n)=>[t[0]+e[0]*n,t[1]+e[1]*n,t[2]+e[2]*n],Q0=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],$0=t=>{let e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]},kx=t=>[-t[0],t[1],t[2]]});function Zh(t={},e=Cx){let n=JSON.stringify([t.wingK,t.priK,t.fwK,t.chick,t.up,e]);if(ec.has(n))return ec.get(n);let i=Un(t),r=ks(Jn(t)),s=r.coverts,a={h:i.lengths[0],u:i.lengths[1],m:i.lengths[2]},o=1,c=-40,l=-70,u=320,h=160,f=new Float32Array(u*h).fill(-1/0),p=new Float32Array(u*h).fill(-1/0),d=er();for(let _ of e){let g=Math.min(1,_),A=Object.fromEntries(Object.keys(i.fold).map(ut=>[ut,i.fold[ut]+(i.glide[ut]-i.fold[ut])*g])),k=yi(bi(),1,a,_i(A)),S=Math.min(1.25,Es(A.wrist*ve,i.fold.wrist*ve,i.glide.wrist*ve)+Math.max(0,_-1)),R=Math.min(1.2,Es(A.elbow*ve,i.fold.elbow*ve,i.glide.elbow*ve)+Math.max(0,_-1)),I=Yr(k.wrist),C=Yr(k.dU),w=Yr(k.nU),X=Jh(Kh(w,C)),P=C.map(ut=>-ut),tt=ut=>{let pt=[ut[0]-I[0],ut[1]-I[1],ut[2]-I[2]];return[tc(pt,P)*1e3,tc(pt,X)*1e3,tc(pt,w)*1e3]},z={x:I[0],y:I[1],z:I[2]},Q=(ut,pt={})=>{let Ct=Yr(d.axis),B=Yr(d.normal),xt=Jh(Kh(B,Ct)),mt=pt.shape?{...ut,...pt.shape}:ut,H=ut.len*(pt.lenK||1),lt=ut.width*(pt.widthK||1),_t=Is(Is(Yr(d.root),B,pt.lift||0),Ct,pt.shift||0),ft=mt.arch??.12,U=24,N=6,Rt=[];for(let At=0;At<=U;At++){let Ft=At/U,[v,O]=Gr(mt,Math.min(Ft,.999),lt),ot=(mt.curve||0)*H*Ft*Ft,nt=(mt.droop||0)*H*Ft*Ft,Mt=[];for(let Lt=0;Lt<=N;Lt++){let Yt=-1+2*Lt/N,yt=Yt<0?v:O,Vt=Is(_t,Ct,Ft*H);Vt=Is(Vt,xt,ot+Yt*yt),Vt=Is(Vt,B,-nt-Math.abs(Yt)*yt*ft+25e-5),Mt.push(tt(Vt))}Rt.push(Mt)}for(let At=0;At<U;At++)for(let Ft=0;Ft<N;Ft++){let v=Rt[At][Ft],O=Rt[At+1][Ft],ot=Rt[At+1][Ft+1],nt=Rt[At][Ft+1];at(v,O,ot),at(v,ot,nt)}},at=(ut,pt,Ct)=>{let B=Math.floor((Math.min(ut[0],pt[0],Ct[0])-c)/o),xt=Math.ceil((Math.max(ut[0],pt[0],Ct[0])-c)/o),mt=Math.floor((Math.min(ut[1],pt[1],Ct[1])-l)/o),H=Math.ceil((Math.max(ut[1],pt[1],Ct[1])-l)/o),lt=(pt[1]-Ct[1])*(ut[0]-Ct[0])+(Ct[0]-pt[0])*(ut[1]-Ct[1]);if(!(Math.abs(lt)<1e-9))for(let _t=Math.max(0,mt);_t<=Math.min(h-1,H);_t++)for(let ft=Math.max(0,B);ft<=Math.min(u-1,xt);ft++){let U=c+ft*o,N=l+_t*o,Rt=((pt[1]-Ct[1])*(U-Ct[0])+(Ct[0]-pt[0])*(N-Ct[1]))/lt,At=((Ct[1]-ut[1])*(U-Ct[0])+(ut[0]-Ct[0])*(N-Ct[1]))/lt,Ft=1-Rt-At;if(Rt<-.08||At<-.08||Ft<-.08)continue;let v=Rt*ut[2]+At*pt[2]+Ft*Ct[2],O=_t*u+ft;v>f[O]&&(f[O]=v),_===0&&v>p[O]&&(p[O]=v)}};for(let ut of r.primaries)Wi(d,z,k.dM,k.nM,a.m,1,ut,ut.fold+(ut.spread-ut.fold)*S,!1),Q(ut),ut.cov?.skip||Q(ut,{lenK:s.primary*(1-.25*ut.i/Math.max(1,ut.n-1)),widthK:1.05,lift:.0022,shift:-.004,...ut.cov||{},shape:{emarg:0,tipRound:.6,outer:.45,curve:.02,...ut.cov?.shape||{}}});for(let ut of r.secondaries)Wi(d,z,k.dU,k.nU,a.u,1,ut,ut.fold+(ut.spread-ut.fold)*R,!0),Q(ut),ut.cov?.skip||Q(ut,{lenK:s.secondary,widthK:1.15,lift:.0028,shift:-.006,...ut.cov||{},shape:{tipRound:.65,outer:.45,curve:.02,...ut.cov?.shape||{}}})}let m=_=>(g,A)=>{let k=Math.round((g-c)/o),S=Math.round((A-l)/o);return k<0||S<0||k>=u||S>=h?-1/0:_[S*u+k]},b=_=>(g,A,k=1)=>{let S=-1/0,R=Math.round((g-c)/o),I=Math.round((A-l)/o),C=Math.ceil(k/o);for(let w=I-C;w<=I+C;w++)for(let X=R-C;X<=R+C;X++)X<0||w<0||X>=u||w>=h||(X-R)**2+(w-I)**2>C*C||(S=Math.max(S,_[w*u+X]));return S},y={at:m(f),fold:m(p),near:b(f),cell:o};return ec.set(n,y),y}function Vn(t,e,n){let i=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let a=t[r],o=t[s];a[1]>n!=o[1]>n&&e<(o[0]-a[0])*(n-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i}var Yr,Is,Kh,tc,Jh,Cx,ec,$h=qt(()=>{nr();qr();Cs();Yr=t=>[t.x,t.y,t.z],Is=(t,e,n)=>[t[0]+e[0]*n,t[1]+e[1]*n,t[2]+e[2]*n],Kh=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],tc=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Jh=t=>{let e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]},Cx=[0,.15,.3,.5,.7,.85,1,1.2],ec=new Map});function Qa(t={}){let e=JSON.stringify([t.wingK,t.priK,t.fwK,t.chick,t.up]);if(nc.has(e))return nc.get(e);let n=$a,i=t.wingK??1,r=Zh(t),s=n.core.map(([_,g])=>[_*i,g*i]),a=n.cards.map(([_,g,A,k=1,S=n.inRoot],R)=>{let I=A*Math.PI/180,C=[Math.cos(I),Math.sin(I)],w=[-C[1],C[0]],X={i:R,x:_*i,y:g*i,d:C,s:w,len:n.len*k*i,w:n.halfW*i,plane:null};X.tipL=Math.min(X.len*.55,X.w*1.5),X.body=X.len-X.tipL;let P=[];for(let z=0;z<=20;z++){let Q=(-1+z/10)*X.w,at=-20*i;for(let ut=20*i;ut>=-20*i;ut-=.2)if(Vn(s,X.x+C[0]*ut+w[0]*Q,X.y+C[1]*ut+w[1]*Q)){at=ut+.2;break}P.push(Math.min(at-S*i,X.body))}X.u0=z=>{let Q=(z+1)*10,at=Math.min(19,Math.floor(Q));return P[at]+(P[at+1]-P[at])*(Q-at)};let tt=[];for(let z=0;z<=10;z++)tt.push(Ls(X,0,-1+z/5));for(let z=1;z<=12;z++)tt.push(Ls(X,z/12,1));for(let z=11;z>=1;z--)tt.push(Ls(X,z/12,-1));return X.poly=tt,X});for(let _ of a){let g=_.poly.map(k=>k[0]),A=_.poly.map(k=>k[1]);_.pts=[];for(let k=Math.floor(Math.min(...A));k<=Math.ceil(Math.max(...A));k+=1)for(let S=Math.floor(Math.min(...g));S<=Math.ceil(Math.max(...g));S+=1)!Vn(_.poly,S,k)||Vn(s,S,k)||_.pts.push([S,k,r.near(S,k,1.2)])}let o=(_,g,A)=>_[0]+_[1]*g+_[2]*A,c=n.rim??a.length,l=[...a.slice(0,c).filter(_=>_.i%2===0),...a.slice(0,c).filter(_=>_.i%2===1),...a.slice(c)],u=[];for(let _ of l){let g=_.pts.map(([k,S,R])=>{let I=Number.isFinite(R)?R+n.gap+.25:-1/0;for(let C of u)Vn(C.poly,k,S)&&(I=Math.max(I,o(C.plane,k,S)+.5+n.step));return[k,S,I]}).filter(k=>Number.isFinite(k[2])),A=null;for(let k=-.1;k<=.3001;k+=.01)for(let S=-.2;S<=.2001;S+=.01){let R=-1/0;for(let[C,w,X]of g)R=Math.max(R,X-k*C-S*w);Number.isFinite(R)||(R=0);let I=0;for(let[C,w,X]of g)I+=R+k*C+S*w-X;I/=Math.max(1,g.length),(!A||I<A.m-1e-9)&&(A={m:I,plane:[R,k,S]})}_.plane=A.plane,_.fitGap=A.m,g.length||(_.plane=[r.near(_.x,_.y,3)+n.gap+.25,0,0]),u.push(_)}for(let _=0;_<l.length;_++){let g=l[_],A=0,k=g.poly.map(R=>R[0]),S=g.poly.map(R=>R[1]);for(let R=Math.floor(Math.min(...S));R<=Math.ceil(Math.max(...S));R+=.5)for(let I=Math.floor(Math.min(...k));I<=Math.ceil(Math.max(...k));I+=.5)if(!(!Vn(g.poly,I,R)||Qh(s,I,R)>(Vn(s,I,R)?1e9:n.drape*i)))for(let C=0;C<_;C++)l[C].ord+1>A&&Vn(l[C].poly,I,R)&&(A=l[C].ord+1);g.ord=A}let h=s.map(_=>_[0]),f=s.map(_=>_[1]),p=[];for(let _=Math.floor(Math.min(...f));_<=Math.ceil(Math.max(...f));_+=1)for(let g=Math.floor(Math.min(...h));g<=Math.ceil(Math.max(...h));g+=1){if(!Vn(s,g,_))continue;let A=r.near(g,_,1.2)+n.coreGap;Number.isFinite(A)&&p.push([g,_,A])}let d=null;for(let _=0;_<=.3001;_+=.005)for(let g=-.2;g<=.2001;g+=.005){let A=-1/0;for(let[S,R,I]of p)A=Math.max(A,I-_*S-g*R);let k=0;for(let[S,R,I]of p)k+=A+_*S+g*R-I;(!d||k<d.m)&&(d={m:k,plane:[A,_,g]})}let m=0;for(let[_,g]of s)m=Math.max(m,o(d.plane,_,g)+n.coreDown);let b={core:{poly:s,plane:d.plane,t:m,round:n.coreRound},cards:a,stack:r};if(n.lid){let _=n.lid.poly.map(([C,w])=>[C*i,w*i]),g=[],A=_.map(C=>C[0]),k=_.map(C=>C[1]);for(let C=Math.floor(Math.min(...k));C<=Math.ceil(Math.max(...k));C+=1)for(let w=Math.floor(Math.min(...A));w<=Math.ceil(Math.max(...A));w+=1){if(!Vn(_,w,C))continue;let X=r.near(w,C,1.5);Number.isFinite(X)&&g.push([w,C,X+n.lid.gap])}let S=n.lid.t*i,R=[];for(let C=Math.floor(Math.min(...k));C<=Math.ceil(Math.max(...k));C+=1)for(let w=Math.floor(Math.min(...A));w<=Math.ceil(Math.max(...A));w+=1)Vn(_,w,C)&&R.push([w,C]);let I=null;for(let C=-.3;C<=.3001;C+=.01)for(let w=-.4;w<=.4001;w+=.01){let X=-1/0;for(let[tt,z,Q]of g)X=Math.max(X,Q-C*tt-w*z);let P=0;for(let[tt,z]of R){let Q=X+C*tt+w*z+S-o(d.plane,tt,z);P+=Q*Q}(!I||P<I.m)&&(I={m:P,plane:[X,C,w]})}b.lid={poly:_,plane:I.plane,t:S,round:n.lid.round*i,k:(n.lid.k??.003)*i}}let y=d.plane;return b.cardH=(_,g,A,k)=>{let S=o(y,g,A)+n.onTop+n.ordStep*_.ord,R=o(_.plane,g,A),I=Vn(s,g,A)?0:Qh(s,g,A),C=1-Ix(I/(n.drape*i));return R+(S-R)*C},nc.set(e,b),b}function Qh(t,e,n){let i=1/0;for(let r=0,s=t.length-1;r<t.length;s=r++){let[a,o]=t[s],[c,l]=t[r],u=c-a,h=l-o,f=Math.max(0,Math.min(1,((e-a)*u+(n-o)*h)/(u*u+h*h||1)));i=Math.min(i,Math.hypot(e-a-u*f,n-o-h*f))}return i}function Ls(t,e,n){let i=t.u0(n),r=i+e*(t.len-i),s=r<=t.body?t.w:t.w*Math.sqrt(Math.max(0,1-((r-t.body)/t.tipL)**2));if($a.rootTaper){let o=Math.min(1,Math.max(0,(r-i)/Math.max(1e-6,t.body-i)));s*=$a.rootTaper+(1-$a.rootTaper)*Math.min(1,o/.6)}let a=n*Math.max(s,.05);return[t.x+t.d[0]*r+t.s[0]*a,t.y+t.d[1]*r+t.s[1]*a,s]}function ic(t,e){let n=e>0?"L":"R",i=t["shoulder"+n],r=t["elbow"+n],s=t["wrist"+n],a=T(Kt(G(r,i),G(s,r)));a[1]<0&&(a=$(a,-1));let o=T(G(s,r)),c=$(T(Kt(a,o)),e),l=$(o,-1),u=c;return{wr:s,X:l,Y:u,n:a,Q:(h,f,p)=>E(E(E(s,$(l,h*.001)),$(u,f*.001)),$(a,p*.001))}}function td(t,e,n=null){let{rig:i,params:r,Q:s}=t,a=r.form||{};if(a.chick)return null;let o=Qa(a),c=s?.res??1;if(c>=4)return null;let l=(c<=1.35?9:c<=2.1?6:c<=3.1?4:3)+4,u=5e-4,h=[],f=[],p=[],d=[],m=[],b=[],y=[],_=[],g=[],A=[];for(let R of[1,-1]){let I=ic(i.J,R),C=i.BONE["ulna"+(R>0?"L":"R")];for(let w of o.cards){let[X,P,tt]=w.plane,z=(_t,ft)=>X+P*_t+tt*ft,Q=I.Q(w.x,w.y,z(w.x,w.y)),at=T(G(I.Q(w.x+w.d[0],w.y+w.d[1],z(w.x+w.d[0],w.y+w.d[1])),Q)),ut=T(G(I.Q(w.x+w.s[0],w.y+w.s[1],z(w.x+w.s[0],w.y+w.s[1])),Q)),pt=T(Kt(at,ut));zt(pt,I.n)<0&&(pt=$(pt,-1));let Ct=h.length/3,B=[];for(let _t=0;_t<=l;_t++)B.push(.5-.5*Math.cos(Math.PI*_t/l));let xt=[-1,-.5,0,.5,1],mt=xt.length,H=(_t,ft)=>{let[U,N]=Ls(w,_t,ft),Rt=_t*(w.len-w.u0(ft));return I.Q(U,N,o.cardH?o.cardH(w,U,N,Rt):z(U,N))},lt=_t=>Ls(w,_t,0)[2];for(let _t of[1,-1]){for(let U=0;U<=l;U++){let N=B[U];for(let Rt of xt){let Ft=G(H(Math.min(1,N+.02),Rt),H(Math.max(0,N-.02),Rt)),v=G(H(N,Math.min(1,Rt+.02)),H(N,Math.max(-1,Rt-.02))),O=T(Kt(Ft,v));Number.isFinite(O[0])||(O=pt),zt(O,I.n)<0&&(O=$(O,-1));let ot=E(H(N,Rt),$(O,_t*u*.5*(1-.6*N)-(_t>0,0)));if(h.push(...ot),f.push(...$(O,_t)),p.push(...T(Ft)),n){let nt=(1+.06*Math.sin(w.i*12.9898+R*3.1))*(_t>0?1:.8);d.push(n.rgb[0]*nt,n.rgb[1]*nt,n.rgb[2]*nt,kt.FEATHER),m.push(n.gloss,n.size,n.mz,n.irid),n.mcol&&g.push([h.length/3-1,n.mcol,0]),A.push(_t>0?n.fur??0:0)}else{let nt=e("wingCovert",w.i,R,N,Rt,_t);d.push(nt.rgb[0],nt.rgb[1],nt.rgb[2],kt.VANE),nt.bar&&g.push([h.length/3-1,nt.bar.rgb,-w.len*.001/nt.bar.period]),m.push(nt.gloss??.4,nt.irid??0,.3+.7*Math.abs(Rt),N)}_.push(Rt*lt(N)*.001*R),b.push(C.index,0,0,0)}}let ft=Ct+(_t>0?0:(l+1)*mt);for(let U=0;U<l;U++)for(let N=0;N<mt-1;N++){let Rt=ft+U*mt+N,At=Rt+1,Ft=Rt+mt,v=Rt+mt+1;y.push(Rt,Ft,At,At,Ft,v)}}for(let _t=0;_t<y.length;_t+=3){let ft=y[_t],U=y[_t+1],N=y[_t+2];if(ft<Ct)continue;let Rt=[h[U*3]-h[ft*3],h[U*3+1]-h[ft*3+1],h[U*3+2]-h[ft*3+2]],At=[h[N*3]-h[ft*3],h[N*3+1]-h[ft*3+1],h[N*3+2]-h[ft*3+2]],Ft=Kt(Rt,At);Ft[0]*f[ft*3]+Ft[1]*f[ft*3+1]+Ft[2]*f[ft*3+2]<0&&(y[_t+1]=N,y[_t+2]=U)}}}let k=h.length/3,S={nV:k,pos:Float32Array.from(h),nrm:Float32Array.from(f),index:Uint32Array.from(y),skinIndex:Uint16Array.from(b),skinWeight:new Float32Array(k*4),comb:Float32Array.from(p),tint:Float32Array.from(d),surf:Float32Array.from(m),pattern:Float32Array.from(_),mark:new Float32Array(k).fill(1),furLen:A.length===k?Float32Array.from(A):new Float32Array(k),patternColor:new Float32Array(k*4)};for(let[R,I,C]of g)S.patternColor.set([I[0],I[1],I[2],C],R*4);for(let R=0;R<k;R++)S.skinWeight[R*4]=1;return S}function ed(t,e){if(!e||!e.nV)return t;if(!t||!t.nV)return e;let n=(r,s,a)=>{let o=new a(r.length+s.length);return o.set(r),o.set(s,r.length),o},i=new Uint32Array(t.index.length+e.index.length);i.set(t.index);for(let r=0;r<e.index.length;r++)i[t.index.length+r]=e.index[r]+t.nV;return{nV:t.nV+e.nV,pos:n(t.pos,e.pos,Float32Array),nrm:n(t.nrm,e.nrm,Float32Array),index:i,skinIndex:n(t.skinIndex,e.skinIndex,Uint16Array),skinWeight:n(t.skinWeight,e.skinWeight,Float32Array),comb:n(t.comb,e.comb,Float32Array),tint:n(t.tint,e.tint,Float32Array),surf:n(t.surf,e.surf,Float32Array),pattern:n(t.pattern,e.pattern,Float32Array),mark:n(t.mark,e.mark,Float32Array),furLen:n(t.furLen,e.furLen,Float32Array),patternColor:n(t.patternColor,e.patternColor,Float32Array)}}var $a,nc,Ix,rc=qt(()=>{$h();Be();de();$a={core:[[-7,-6],[-4,-15],[4,-22],[18,-25],[36,-24],[52,-19],[64,-15],[71,-10],[74,-4],[72,1],[67,4],[60,6],[50,7],[38,7.5],[26,7],[15,6],[6,4],[-3,1]],cards:[[15,3.6,50,.8,3],[21,3.8,48,.95],[30,4.4,45,1.08],[39,4.6,43,.97],[48,4.4,41,1.06],[57,3.6,37,.98],[65,1.8,29,1.04],[71,-4,14,1]],len:21,halfW:6.8,gap:.3,step:.3,coreGap:.45,coreRound:3.5,coreDown:2,lid:{poly:[[44,-22],[58,-31],[74,-31],[84,-19],[82,-12],[68,-14],[56,-16],[44,-18]],gap:.4,t:5.2,round:2.4,k:.008},rim:8,inRoot:8,onTop:.3,ordStep:.6,drape:7,rootTaper:.55},nc=new Map;Ix=t=>{let e=Math.min(1,Math.max(0,t));return e*e*(3-2*e)}});function Fs(t={}){let e=t.headK??1,n=t.eyeK??1;return{...Mi,c:Mi.c.map(i=>i*e),r:Mi.r*e*n,back:Mi.back*e*n,lid:Mi.lid*e,R:Mi.R*e*n,d:Mi.d*e*n,irisZ:Mi.irisZ*e*n,irisR:Mi.irisR*e*n}}function rd(t,e,n={}){let i=e.J,r=n.form||{},s=K0(r),a=e.headOrigin,o=r.headK??1,c=P=>[a[0]+P[0]*o,a[1]+P[1]*o,a[2]+P[2]*o],l=r.billK??1,u=P=>c([P[0]*l,P[1]*l,.017+(P[2]-.017)*l]),h=P=>{let tt=s([0,0,0]),z=s(P);return T(G(z,tt))},f=P=>{let tt=T(P.ydir),z=P.xdir||[1,0,0];z=T(G(z,$(tt,zt(z,tt))));let Q=Kt(z,tt);return t.ell({...P,axis:Q,up:tt})},p={bone:"chest"},d={bone:"pelvis"},m=!!r.chick,b=n.sex==="male"&&!m,y=r.fluff??1;if(m)Fx(t,i,r),nd(t,i,r,Dx),id(t,i,r);else{let P=at=>t.ell({...at,c:s(at.c),axis:h(at.axis||[0,0,1]),up:h(at.up||[0,1,0])});P({...p,tag:"breast",c:[0,.184,.06],r:[.066,.078,.074],axis:[0,.3,1],k:0}),P({...p,tag:"keel",c:[0,.142,.036],r:[.054,.054,.064],k:.03}),P({...p,tag:"mantle",c:[0,.236,-.012],r:[.064,.048,.108],axis:[0,.03,1],k:.03}),P({...d,tag:"belly",c:[0,.136-.006*(y-1),-.055],r:[.064*y,.066*y,.086],k:.035}),P({...d,tag:"cushion",c:[0,.246,-.108],r:[.052,.052,.062],axis:[0,.5,-1],k:.035}),P({...d,tag:"vent",c:[0,.165,-.128],r:[.052*y,.062,.052],k:.03}),P({...p,tag:"crop",c:[0,.222,.092],r:[.034,.034,.03],k:.03});for(let at of[1,-1])P({...d,tag:"flankfold",c:[.048*at*y,.15,-.025],r:[.03,.058,.08],k:.03}),P({...p,tag:"scapular",c:[.04*at,.25,.008],r:[.026,.018,.06],axis:[0,.08,1],k:.025}),P({...d,tag:"fluff",c:[.034*at*y,.1,-.062],r:[.03*y,.034,.058],k:.03});if(b)for(let at of[1,-1])P({...d,tag:"saddle",c:[.034*at,.22,-.09],r:[.028,.052,.055],axis:[0,-.6,-1],k:.03});Ox(t,i,r),nd(t,i,r),id(t,i,r),Px(t,i,r);let tt=i.tailBase,z=i.tailTip,Q=T(G(z,tt));t.ell({bone:"tail",tag:"uppertail",c:E(Tt(tt,z,.6),$(Q,.012)),r:[.024,.034,.03],axis:Q,up:[0,1,0],k:.025}),t.ell({bone:"tail",tag:"undertail",c:E(Tt(tt,z,.3),[0,-.022,-.01]),r:[.028,.03,.03],k:.025})}let _=["neckBase",...Array.from({length:An-1},(P,tt)=>"neck"+(tt+1)),"occiput"],g=(m?.03:.036)*(b?1.08:1),A=.0175*o,k=_.map((P,tt)=>{let z=tt/An;return g+(A-g)*Math.pow(z,.75)});for(let P=0;P<An;P++)t.cone({bone:"neck"+P,tag:"neck",a:i[_[P]],b:i[_[P+1]],ra:k[P],rb:k[P+1],k:.02});if(!m){let P=i.neckBase,tt=i.neck1,z=i.neck2,Q=[0,.004,-.018];t.ell({bone:"neck0",tag:"hackle",c:E(Tt(P,tt,.4),Q),r:[.042*(b?1.12:1),.04,.036],k:.025}),t.ell({bone:"neck1",tag:"hackle",c:E(Tt(tt,z,.5),[0,0,-.01]),r:[.03*(b?1.1:1),.03,.028],k:.02}),b&&t.ell({bone:"neck0",tag:"hackle",c:E(P,[0,-.01,-.03]),r:[.05,.04,.04],k:.03})}let S={bone:"head"};t.ell({...S,tag:"cranium",c:c([0,.003,-.006]),r:[.0142*o,.0152*o,.02*o],k:.01}),t.ell({...S,tag:"crown",c:c([0,.0095,.007]),r:[.0105*o,.0078*o,.016*o],axis:T([0,-.25,1]),k:.008}),t.ell({...S,tag:"nape",c:c([0,-.005,-.017]),r:[.0135*o,.0165*o,.016*o],k:.01}),t.ell({...S,tag:"chin",c:c([0,-.0135,.008]),r:[.0085*o,.0085*o,.017*o],axis:T([0,.2,1]),k:.008});let R=Fs(r);for(let P of[1,-1])t.ell({...S,tag:"face",c:c([.0074*P,-.0058,.0075]),r:[.006*o,.0092*o,.013*o],k:.007}),t.ell({...S,tag:"brow",c:c([.0095*P,.0082,.003]),r:[.0058*o,.0045*o,.011*o],k:.005}),dn(t,R,a,P,{bone:"head"});for(let P of[1,-1])t.ell({...S,tag:"lores",c:c([.0042*P,-.0025,.017]),r:[.0048*o,.0078*o,.009*o],k:.006});t.ell({...S,tag:"bill",c:u([0,-.0025,.027]),r:[.0048*o*l,.0068*o*l,.0115*o*l],axis:T([0,-.16,1]),k:.005}),t.cone({...S,tag:"bill",a:u([0,-4e-4,.031]),b:u([0,-.0072,.0452]),ra:.0042*o*l,rb:7e-4*o*l,k:.004}),t.cone({...S,tag:"bill",a:u([0,-.006,.03]),b:u([0,-.0075,.043]),ra:.0035*o*l,rb:8e-4*o*l,k:.003});for(let P of[1,-1])t.ell({...S,tag:"nostril",c:u([.0038*P,6e-4,.0262]),r:[.001*o*l,8e-4*o*l,.0022*o*l],k:6e-4,carve:!0});let I={bone:"jaw",part:"jaw"};if(t.ell({...I,tag:"mandible",c:u([0,-.0082,.026]),r:[.0052*o*l,.0028*o*l,.013*o*l],axis:T([0,.05,1]),k:.003}),t.cone({...I,tag:"mandible",a:u([0,-.0082,.033]),b:u([0,-.0078,.0418]),ra:.0034*o*l,rb:7e-4*o*l,k:.003}),!m){let P=r.comb??1,tt=r.combH??1,z=r.combFlop??0,Q=xt=>{let[mt,H,lt]=xt;if(z){let _t=z*Math.max(0,H-.012)/.03;mt+=Math.sin(_t)*(H-.012)*.9,H=.012+(H-.012)*Math.cos(_t)}return c([mt,H,lt])},at=[.024*1,-.016-.012*(P-1)],ut=xt=>at[0]+(at[1]-at[0])*xt;t.ell({...S,tag:"comb",thin:!0,c:Q([0,.0165,ut(.45)]),r:[.0021*o,.0075*Math.sqrt(tt)*o,.024*P*o],axis:T([0,.08,1]),k:.004}),t.ell({...S,tag:"comb",thin:!0,c:Q([0,.018+.004*tt,ut(.98)]),r:[.0019*o,.0075*tt*o,.009*P*o],axis:T([0,.3,-1]),k:.004});let pt=5;for(let xt=0;xt<pt;xt++){let mt=(xt+.5)/pt,H=(.012+.009*Math.sin(Math.PI*(.15+.8*mt)))*tt,lt=ut(.08+.78*mt),_t=-.3+.6*mt;t.ell({...S,tag:"comb",thin:!0,c:Q([0,.021+H*.52,lt]),r:[.0019*o,H*.6*o,.0036*P*o],axis:T([0,_t,1]),up:T([0,1,-_t]),k:.0016})}let Ct=r.wattle??1;for(let xt of[1,-1])t.ell({...S,tag:"wattle",thin:!0,c:c([.0024*xt,-.0145-.0068*Ct,.0225]),r:[.0022*o,.0082*Ct*o,.0096*Math.sqrt(Ct)*o],axis:T([0,.15,1]),k:.005});let B=r.earlobe??1;for(let xt of[1,-1])t.ell({...S,tag:"earlobe",c:c([.0118*xt,-.0105-.002*(B-1),-.009]),r:[.0024*o,.0052*B*o,.0042*B*o],axis:T([0,.3,1]),k:.0025})}for(let P of[1,-1]){let tt=P>0?"L":"R",z="leg"+tt,Q=B=>i[B+tt],at=Q("knee"),ut=Q("ankle"),pt=Q("mtp");f({bone:"tibia"+tt,group:z,tag:"thigh",c:Tt(at,ut,.22),ydir:G(ut,at),r:[.026*y,.046,.03*y],k:.03}),t.cone({bone:"tibia"+tt,group:z,tag:"trousers",a:Tt(at,ut,.3),b:Tt(at,ut,.84),ra:.02*y,rb:.0095,k:.014}),t.cone({bone:"tibia"+tt,group:z,tag:"shank",a:Tt(at,ut,.78),b:ut,ra:.0068,rb:.0064,k:.004}),t.sphere({bone:"tarsus"+tt,group:z,tag:"hock",c:E(ut,[0,0,-.0012]),rad:.0074,k:.004}),t.cone({bone:"tarsus"+tt,group:z,tag:"tarsus",a:ut,b:pt,ra:.0062,rb:.0056,k:.003}),t.sphere({bone:"tarsus"+tt,group:z,tag:"pad",c:E(pt,[0,-4e-4,.001]),rad:.0052,k:.003});let Ct=r.spur??0;if(Ct>0){let B=Tt(pt,ut,.3),xt=T([-.45*P,.25,-1]),mt=E(E(B,$(xt,.02*Ct)),[0,.004*Ct,0]);t.cone({bone:"tarsus"+tt,group:z,tag:"spur",a:E(B,$(xt,.003)),b:mt,ra:.0036*Math.min(1.2,Ct+.3),rb:9e-4,k:.0025})}for(let B of[1,2,3,4]){let xt=pt,mt=i[`t${B}m${tt}`],H=i[`t${B}t${tt}`],lt=r.toeR??1,_t=(B===1?.0038:.0044)*lt;t.cone({bone:`toe${B}a${tt}`,group:z,tag:"toe",a:xt,b:mt,ra:_t,rb:.0036*lt,k:.003}),t.cone({bone:`toe${B}b${tt}`,group:z,tag:"toe",a:mt,b:Tt(mt,H,.7),ra:.0036*lt,rb:.0027*lt,k:.0025}),t.cone({bone:`toe${B}b${tt}`,group:z,tag:"claw",a:Tt(mt,H,.62),b:E(H,[0,-.0012,0]),ra:.0021*lt,rb:5e-4,k:.0012})}}let C=r.wingK??1,w=r.chick?1.4:.8,X=.75;for(let P of[1,-1]){let tt=P>0?"L":"R",z="wing"+tt,Q=i["shoulder"+tt],at=i["elbow"+tt],ut=i["wrist"+tt],pt=i["handTip"+tt],Ct=T(Kt(G(at,Q),G(ut,at)));Ct[1]<0&&(Ct=$(Ct,-1));let B=(mt,H,lt,_t,ft,U,N,Rt=.01)=>{let At=T(G(H,mt)),Ft=$(T(Kt(Ct,At)),P),v=E(E(Tt(mt,H,.5),$(Ft,U)),$(Ct,-_t*w));return f({bone:lt,group:z,tag:N,c:v,ydir:At,xdir:Ct,r:[_t,Math.hypot(...G(H,mt))*.58,ft],k:Rt})};B(Q,at,"humerus"+tt,.012*C*X,.02*C,.005*C,"arm",r.chick?.006:.014),B(at,ut,"ulna"+tt,.009*C*X,.018*C,.006*C,"arm"),B(ut,pt,"hand"+tt,.0065*C,.016*C,.005*C,"hand",.007);let xt=Tt(Q,at,.3);f({bone:"ulna"+tt,group:z,tag:"patagium",c:E(Tt(xt,ut,.55),$(Ct,5e-4*C)),ydir:G(ut,xt),xdir:Ct,r:[.0085*C,Math.hypot(...G(ut,xt))*.62+.004*C,.0085*C],k:.009}),t.sphere({bone:"hand"+tt,group:z,tag:"wrist",c:ut,rad:.0085*C,k:.007}),Lx(t,i,r,P)}}function Lx(t,e,n,i){if(n.chick)return;let r=i>0?"L":"R",s=ic(e,i),a=Qa(n).core,[o,c,l]=a.plane,u=s.Q(0,0,o),h=T(G(s.Q(1,0,o+c),u)),f=G(s.Q(0,1,o+l),u);f=T(G(f,$(h,zt(f,h))));let p=Kt(h,f);zt(p,s.n)<0&&(p=$(p,-1));let d=a.t*.001,m=E(u,$(p,-d/2)),b=a.poly.map(([_,g])=>{let A=G(s.Q(_,g,o+c*_+l*g),u);return[zt(A,h),zt(A,f)]});t.fin({bone:"ulna"+r,group:"wing"+r,tag:"coverts",o:m,u:h,v:f,poly:b,t:d,round:Math.min(d/2,a.round*.001),k:.003,bias:.008});let y=Qa(n).lid;if(y){let[_,g,A]=y.plane,k=s.Q(0,0,_),S=T(G(s.Q(1,0,_+g),k)),R=G(s.Q(0,1,_+A),k);R=T(G(R,$(S,zt(R,S))));let I=Kt(S,R);zt(I,s.n)<0&&(I=$(I,-1));let C=y.t*.001,w=y.poly.map(([X,P])=>{let tt=G(s.Q(X,P,_+g*X+A*P),k);return[zt(tt,S),zt(tt,R)]});t.fin({bone:"ulna"+r,group:"wing"+r,tag:"coverts",o:E(k,$(I,C/2)),u:S,v:R,poly:w,t:C,round:Math.min(C/2,y.round*.001),k:y.k,bias:.008})}}function Fx(t,e,n){let i={bone:"chest"},r={bone:"pelvis"},s=e.hipL[1];t.ell({...i,tag:"breast",c:[0,s+.03,.03],r:[.07,.07,.07],k:0}),t.ell({...r,tag:"belly",c:[0,s-.005,-.025],r:[.072,.065,.08],k:.04}),t.ell({...r,tag:"cushion",c:[0,s+.035,-.06],r:[.055,.05,.05],k:.04}),t.ell({bone:"tail",tag:"uppertail",c:Tt(e.tailBase,e.tailTip,.6),r:[.02,.02,.02],k:.03});for(let a of[1,-1])t.ell({...r,tag:"flankfold",c:[.05*a,s-.01,-.02],r:[.03,.05,.06],k:.035}),t.ell({...i,tag:"scapular",c:[.045*a,s+.045,.01],r:[.028,.022,.045],k:.03}),t.ell({...r,tag:"fluff",c:[.035*a,s-.045,-.035],r:[.03,.03,.045],k:.03})}function nd(t,e,n,i=Nx){let r=Un(n),s=n.wingK??1,a={h:r.lengths[0],u:r.lengths[1],m:r.lengths[2]},o=yi(bi(),1,a,_i(r.fold)),c=e.shoulderL,l=y=>[y.x,y.y,y.z],u=E(c,l(o.wrist)),h=l(o.dU),f=l(o.nU),p=T(Kt(f,h)),d=.001*s,m=i.under+i.fluff*Math.max(0,(n.fluff??1)-1),b=E(E(E(u,$(h,-i.c[0]*d)),$(p,i.c[1]*d)),$(f,(i.r[2]-m)*d));for(let y of[1,-1]){let _=g=>[g[0]*y,g[1],g[2]];t.ell({bone:"chest",tag:"flankFlat",carve:!0,c:_(b),r:[i.r[1]*d,i.r[2]*d,i.r[0]*d],axis:_($(h,-1)),up:_(f),k:i.k*s})}}function Ox(t,e,n){let i=Un(n),r=n.wingK??1,s=Ux,a={h:i.lengths[0],u:i.lengths[1],m:i.lengths[2]},o=yi(bi(),1,a,_i(i.fold)),c=d=>[d.x,d.y,d.z],l=E(e.shoulderL,c(o.wrist)),u=c(o.dU),h=c(o.nU),f=T(Kt(h,u)),p=E(E(E(l,$(u,-s.c[0]*.001*r)),$(f,s.c[1]*.001*r)),$(h,s.h*.001));for(let d of[1,-1]){let m=b=>[b[0]*d,b[1],b[2]];t.ell({bone:"chest",tag:"flankPad",c:m(p),r:[s.r[1]*.001*r,s.r[2]*.001,s.r[0]*.001*r],axis:m($(u,-1)),up:m(h),k:s.k})}}function Px(t,e,n){let i=Un(n),r=n.wingK??1,s=Bx,a={h:i.lengths[0],u:i.lengths[1],m:i.lengths[2]},o=yi(bi(),1,a,_i(i.fold)),c=d=>[d.x,d.y,d.z],l=E(e.shoulderL,c(o.wrist)),u=c(o.dU),h=c(o.nU),f=T(Kt(h,u)),p=E(E(E(l,$(u,-s.c[0]*.001*r)),$(f,s.c[1]*.001*r)),$(h,s.h*.001));for(let d of[1,-1]){let m=b=>[b[0]*d,b[1],b[2]];t.ell({bone:"chest",tag:"wingBend",c:m(p),r:[s.r[1]*.001*r,s.r[2]*.001,s.r[0]*.001*r],axis:m($(u,-1)),up:m(h),k:s.k})}}function id(t,e,n={}){let i=Un(n),r=ks(Jn(n)),s=r.coverts,a={h:i.lengths[0],u:i.lengths[1],m:i.lengths[2]},o=yi(bi(),1,a,_i(i.fold)),c=e.shoulderL,l={x:c[0]+o.wrist.x,y:c[1]+o.wrist.y,z:c[2]+o.wrist.z},u=er(),h=.002,f=.03,p=.004,d=.008,m=y=>[y.x,y.y,y.z],b=(y,_={})=>{let g=m(u.axis),A=m(u.normal),k=T(Kt(A,g)),S=_.shape?{...y,..._.shape}:y,R=y.len*(_.lenK||1),I=y.width*(_.widthK||1),C=E(E(m(u.root),$(A,_.lift||0)),$(g,_.shift||0)),w=S.arch??.12,X=Math.max(2,Math.min(7,Math.ceil((S.droop||0)*R/.002))),P=Array.from({length:X+1},(tt,z)=>.04+.96*Math.sqrt(z/X));for(let tt=0;tt<X;tt++){let z=P[tt],Q=P[tt+1],at=(S.droop||0)*R*Q*Q+w*I*.66+25e-5,ut=[],pt=[];for(let B=0;B<=4;B++){let xt=z+(Q-z)*B/4,[mt,H]=Gr(S,Math.min(xt,.99),I),lt=(S.curve||0)*R*xt*xt;ut.push([xt*R,lt+Math.max(0,H-p)]),pt.push([xt*R,lt-Math.max(0,mt-p)])}let Ct=ut.concat(pt.reverse());for(let B of[1,-1]){let xt=H=>[H[0]*B,H[1],H[2]],mt=E(C,$(A,f/2-h-at));t.fin({bone:"chest",tag:"wingPocket",carve:!0,o:xt(mt),u:xt(g),v:xt(k),poly:Ct,t:f,round:.006,k:d})}}};for(let y of r.primaries)Wi(u,l,o.dM,o.nM,a.m,1,y,y.fold,!1),b(y),b(y,{lenK:s.primary*(1-.25*y.i/Math.max(1,y.n-1)),widthK:1.05,lift:.0022,shift:-.004,shape:{emarg:0,tipRound:.6,outer:.45,curve:.02}});for(let y of r.secondaries)Wi(u,l,o.dU,o.nU,a.u,1,y,y.fold,!0),b(y),y.cov?.skip||b(y,{lenK:s.secondary,widthK:1.15,lift:.0028,shift:-.006,shape:{tipRound:.65,outer:.45,curve:.02}})}var Mi,Nx,Dx,Ux,Bx,sc=qt(()=>{Za();de();De();nr();qr();Cs();rc();Mi={c:[.0122,8e-4,.0015],r:.0068,back:.0021,yaw:1.15,pitch:.06,lid:8e-4,R:.0049,d:3e-4,off:0,tilt:0,irisZ:.0045,irisR:.0047};Nx={c:[90,22],r:[100,50,30],under:1,fluff:35,k:.02},Dx={c:[80,8],r:[140,120,30],under:2.5,fluff:0,k:.008};Ux={c:[10,20],r:[45,22,14],h:-11,k:.016};Bx={c:[-9,-3],r:[19,20,14],h:-1.5,k:.014}});function zx(t){let e=t["neck"+(An-1)],n=T(G(t.occiput,e));return{c:Tt(e,t.occiput,.5),d:n,band:.0045}}function Hx(t,e){let n=Fs(e),i=t.headOrigin,r=e.headK??1;return{R:.011*r,B:.0022*r,h:4e-4*r,centres:[1,-1].map(s=>_e(n,i,s).c)}}function sd(t,e,n){let i=t.J,r=e.form||{},s=zx(i),a=s.band,o=n.res,c=(A,k,S)=>(A-s.c[0])*s.d[0]+(k-s.c[1])*s.d[1]+(S-s.c[2])*s.d[2],l=Hx(t,r),u=(A,k,S)=>{let R=1e9;for(let I of l.centres)R=Math.min(R,Math.hypot(A-I[0],k-I[1],S-I[2]));return 1-M(l.R-l.B,l.R+l.B,R)},h=n.eyePatches?l.centres.map(A=>({c:A,R:l.R,B:l.B,h:l.h*Math.max(1,o)})):[],f=t.headOrigin,p=r.headK??1,d=!!r.chick,m=Math.max(i.occiput[1],i.tailTip[1])+.06,b={min:[f[0]-.034*p,f[1]-.06*p*(r.wattle??1)-.01,f[2]-.075*p],max:[f[0]+.034*p,f[1]+.058*p*(r.combH??1),f[2]+.055*p]},y=e.sex==="male"&&!d,_=(d?.0024:y?.00216:.0021)*o,g=(d?.0012:y?98e-5:92e-5)*o;return{jobs:[[{name:"body",part:"body",bmin:[-.26,-.004,-.2],bmax:[.26,m,.2],h:_,F:4,clip:(A,k,S)=>c(A,k,S)<a}],[{name:"head",part:"body",bmin:b.min,bmax:b.max,h:g,F:6,clip:(A,k,S)=>c(A,k,S)>-a,patches:h},{name:"jaw",part:"jaw",bmin:[f[0]-.01*p,f[1]-.016*p,f[2]+.008*p],bmax:[f[0]+.01*p,f[1]-.002*p,f[2]+.047*p],h:7e-4*o*p,F:6,rigidBone:"jaw"}]],fade(A,k,S,R,I){let C=c(A,k,S);if(R==="body")return 1-M(-a,a,C);if(R==="head"){let w=M(-a-.0015,a-.0015,C);if(h.length){let X=u(A,k,S);w*=I?X:1-X}return w}return 1}}}var ad=qt(()=>{De();de();Za();sc()});function Ns(t={}){let e=t.breed||"red",n=t.sex==="male",i=t.age==="juvenile",r={comb:Ht(12853034),wattle:Ht(12066084),face:Ht(13384258),lobe:Ht(12398136),lobeWhite:Ht(15525594)},s={red:n?{body:Ht(8006674),back:Ht(10239766),hackle:Ht(13136926),hackleTip:Ht(14721088),saddle:Ht(12605976),bow:Ht(7218192),breast:Ht(1709072),fluff:Ht(2761760),tail:Ht(1054490),tailIrid:.7,flight:Ht(2760728),flightEdge:Ht(9062946),leg:Ht(14200906),bill:Ht(13610602),lobe:"red",marks:[]}:{body:Ht(10246700),back:Ht(9983530),hackle:Ht(11957300),hackleTip:Ht(12878910),saddle:Ht(10246700),bow:Ht(9062948),breast:Ht(10772526),fluff:Ht(14073752),tail:Ht(4072470),tailIrid:.1,flight:Ht(6174752),flightEdge:Ht(10513470),leg:Ht(14464074),bill:Ht(14202998),lobe:"red",marks:[{mode:ir.shaft,amt:.6,col:Ht(5121554),where:["hackle","head"]},{mode:ir.lace,amt:.4,col:Ht(13145176),where:["back","wing","body"]}]},leghorn:{body:Ht(15724006),back:Ht(15724006),hackle:Ht(15921386),hackleTip:Ht(16052972),saddle:Ht(15855592),bow:Ht(15526369),breast:Ht(15789799),fluff:Ht(15987438),tail:Ht(15658213),tailIrid:0,flight:Ht(15460575),flightEdge:Ht(15855592),leg:Ht(15123274),bill:Ht(15124586),lobe:"white",marks:[]},australorp:{body:Ht(1316377),back:Ht(1250584),hackle:Ht(1382170),hackleTip:Ht(1513756),saddle:Ht(1316377),bow:Ht(1250584),breast:Ht(1447963),fluff:Ht(3421754),tail:Ht(1053204),tailIrid:.8,flight:Ht(1118740),flightEdge:Ht(1447705),leg:Ht(2895410),bill:Ht(3026480),lobe:"red",marks:[],irid:.75},barred:{body:Ht(14474452),back:Ht(14211280),hackle:Ht(14606296),hackleTip:Ht(14869212),saddle:Ht(14474452),bow:Ht(14211280),breast:Ht(14474452),fluff:Ht(13290178),tail:Ht(13619144),tailIrid:0,flight:Ht(12105904),flightEdge:Ht(13684936),leg:Ht(14860108),bill:Ht(14729826),lobe:"red",marks:[{mode:ir.bar,amt:n?.78:.92,col:Ht(1842206),where:"all"}],barred:!0},buff:{body:Ht(13605458),back:Ht(13341772),hackle:Ht(14066780),hackleTip:Ht(14462566),saddle:Ht(13670478),bow:Ht(13012552),breast:Ht(13670996),fluff:Ht(14729354),tail:Ht(11959868),tailIrid:0,flight:Ht(12420931),flightEdge:Ht(13803610),leg:Ht(15126462),bill:Ht(14731426),lobe:"red",marks:[]},speckled:{body:Ht(6958102),back:Ht(6958102),hackle:Ht(8008984),hackleTip:Ht(9060384),saddle:Ht(7220758),bow:Ht(6432788),breast:Ht(7220758),fluff:Ht(12099720),tail:Ht(1840660),tailIrid:.4,flight:Ht(3940372),flightEdge:Ht(15262422),leg:Ht(14928829),bill:Ht(14206624),lobe:"red",marks:[{mode:ir.spangle,amt:.8,col:Ht(15920870),where:"all"}],spangled:!0}},a={...s[e]||s.red,...r,breed:e,male:n};if(!n&&e==="red"&&(a.tail=Ht(4860438)),i){let o={red:{body:Ht(14137210),back:Ht(9069112),stripe:Ht(7030566),fluff:Ht(15654050)},leghorn:{body:Ht(15917194),back:Ht(15785092),fluff:Ht(16181918)},buff:{body:Ht(15783048),back:Ht(15519360),fluff:Ht(16180386)},australorp:{body:Ht(1710620),back:Ht(1447448),fluff:Ht(14209200)},barred:{body:Ht(1842206),back:Ht(1579034),fluff:Ht(5921368),spot:Ht(15789272)},speckled:{body:Ht(8017974),back:Ht(6176548),stripe:Ht(4861466),fluff:Ht(14468250)}}[e]||{body:Ht(15917194),back:Ht(15785092),fluff:Ht(16181918)};Object.assign(a,o,{hackle:o.body,hackleTip:o.body,saddle:o.back,bow:o.back,breast:o.fluff,tail:o.back,flight:et(o.back,o.body,.3),flightEdge:o.body,tailIrid:0,marks:[],leg:Ht(15321482),bill:Ht(14269580),juv:!0})}if(t.tone)for(let o of["body","back","hackle","hackleTip","saddle","bow","breast","tail","flight"])a[o]=a[o].map(c=>c*t.tone);return a}function od(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,regionNames:a,weights:o,nV:c,params:l}=t,{BONES:u,J:h}=n,f=l.form||{},p=Ns(l),d=l.sex==="male"&&!p.juv,m=new Float32Array(c*3),b=new Float32Array(c*4),y=new Float32Array(c*4),_=new Float32Array(c),g=new Float32Array(c).fill(1),A=new Float32Array(c).fill(1),k=new Float32Array(c*4),S=u.map(U=>U.name),R=(...U)=>e.prims.filter(N=>U.includes(N.tag)),I=R("bill"),C=e.forPart("jaw"),w=R("eyesocket"),X=R("claw"),P=R("spur"),tt=R("comb"),z=R("wattle"),Q=R("earlobe"),at=R("tarsus","toe","pad","hock","spur","shank"),ut=(U,N)=>{let Rt=1e9;for(let At of U)Rt=Math.min(Rt,Gt.dist(At,N[0],N[1],N[2]));return Rt},pt=n.headOrigin,Ct=f.headK??1,B=n.AXIAL.points,xt=U=>{let N=1e9,Rt=[0,0,-1];for(let At=0;At<B.length-1;At++){let Ft=B[At],v=B[At+1],O=G(v,Ft),ot=zt(O,O),nt=te(zt(G(U,Ft),O)/ot,0,1),Mt=E(Ft,$(O,nt)),Lt=Math.hypot(U[0]-Mt[0],U[1]-Mt[1],U[2]-Mt[2]);Lt<N&&(N=Lt,Rt=T(O))}return Rt},mt=p.lobe==="white"?p.lobeWhite:p.lobe,H=p.marks||[],lt=p.irid??.1,_t=h.occiput[1],ft=h.neckBase[1];for(let U=0;U<c;U++){let N=[i[U*3],i[U*3+1],i[U*3+2]],Rt=[r[U*3],r[U*3+1],r[U*3+2]],At=S[o.dominant[U]]||"",Ft=a[s[U]],v=p.body,O=kt.FEATHER,ot=.004,nt=.4,Mt=.022,Lt=lt*.3,Yt=0,yt=xt(N),Vt=null,Xt=[(N[0]-pt[0])/Ct,(N[1]-pt[1])/Ct,(N[2]-pt[2])/Ct],vt=Rt[1],ht="body";if(Ft==="jaw"||At==="jaw")O=kt.KERATIN,v=p.bill,ot=0,nt=.5,Mt=0,Lt=0,yt=[0,0,1],ut(I,N)<5e-4&&Xt[2]<.035&&(O=kt.MOUTH,v=bt(13208198));else if(At==="head"||Ft==="head"){let K=M(.016,.034,Math.hypot(Xt[0]*.6,Xt[1],Xt[2]));v=et(p.hackle,p.hackleTip,.6),Mt=Dt(.006,d?.014:.016,K),ot=Dt(.0025,d?.009:.005,K),nt=Dt(.35,d?.55:.4,K),Lt=lt*.35,yt=T([0,-.35,-1]),Math.abs(Xt[0])>.006&&(yt=T([Xt[0]*10,-.5,-1])),ht="head";let Z=ut(I,N),V=tt.length?ut(tt,N):1,wt=z.length?ut(z,N):1,W=Q.length?ut(Q,N):1,It=pe(N[0]*700,N[1]*700,N[2]*700,2)-.5,D=(F,it)=>{O=kt.SKIN,v=F,ot=0,nt=it,Mt=0,Lt=0,ht="bare"};Z<.0012&&Xt[2]>.0195-.35*Math.min(0,Xt[1]+.004)?(O=kt.KERATIN,v=p.bill,ot=0,nt=.55,Lt=0,Mt=0,yt=[0,0,1],ht="bill"):V<.0012?(D(p.comb,.55),yt=[0,1,0]):wt<.0012?(D(p.wattle,.6),yt=[0,-1,0]):W<9e-4?D(mt,.5):!p.juv&&Xt[2]>-.0095+.0015*It&&Xt[2]<.03&&Xt[1]<.0048-60*Math.max(0,Xt[2]-.006)**2-40*Math.max(0,-.001-Xt[2])**2+8e-4*It&&Xt[1]>-.022&&Math.abs(Xt[0])>.0024&&(D(p.face,.45),ot=.0012*M(-.004,-.009,Xt[2]));for(let F of w){let it=Gt.dist(F,N[0],N[1],N[2]);Math.abs(it)<.0011&&(O=kt.DARK_SKIN,v=p.juv?bt(3813936):et(p.face,bt(4200474),.5),ot=0,ht="bare")}p.juv&&ht==="head"&&(O=kt.FUR,ot=.007,Mt=.004,v=et(p.body,p.fluff,.3),nt=.2)}else if(/^(tarsus|toe)/.test(At)||At.startsWith("tibia")&&ut(at,N)<9e-4){O=kt.SCALES,v=p.leg,ot=0,nt=.4,Lt=0,ht="leg";let K=At.startsWith("tarsus")?M(-.2,.6,Rt[2]):.5;if(Mt=Dt(.0022,.0042,K),yt=[0,-1,0],/^toe/.test(At)){let Z=u[o.dominant[U]];yt=T(G(Z.tail,Z.head)),Mt=.0028}ut(X,N)<5e-4&&(O=kt.KERATIN,v=et(p.leg,bt(6971478),.5),nt=.6,Mt=0),P.length&&ut(P,N)<6e-4&&(O=kt.KERATIN,v=et(p.leg,bt(5918792),.45),nt=.6,Mt=0)}else if(At.startsWith("tibia")||At.startsWith("femur"))v=et(p.fluff,p.body,p.juv?.4:.55),ot=p.juv?.009:.008,Mt=.016,nt=.3,Lt=0,ht="fluff",yt=[0,-1,-.3];else if(/^(humerus|ulna|hand)/.test(At)){let K=u[o.dominant[U]],Z=T(G(K.tail,K.head)),V=K.side==="R"?"R":"L",wt=T(Kt(G(h["elbow"+V],h["shoulder"+V]),G(h["wrist"+V],h["elbow"+V])));wt[1]<0&&(wt=$(wt,-1));let W=K.side==="R"?-1:1;if(yt=$(T(Kt(wt,Z)),W),!p.juv&&/^(ulna|hand)/.test(At)){let D=T(G(h["wrist"+V],h["elbow"+V])),F=$(T(Kt(wt,D)),W);yt=T(E($(D,-.64),$(F,.77)))}Mt=.02,ot=.003,ht="wing";let It=zt(Rt,wt);if(v=It<0?et(p.fluff,p.body,.5):p.bow,Lt=It<0?0:lt*.8,p.juv){let D=oc(l);v=It<0?D.under:D.top,ot=It<0?D.furUnder:D.fur,O=kt.FUR,Mt=D.size/(l.size||1),nt=D.gloss,Lt=0}}else{let K=M(-.25,.45,vt),Z=(N[1]-ft)/Math.max(.001,_t-ft);if(At.startsWith("neck")||At==="chest"&&Z>-.25&&N[2]>h.synsacrum[2])ht="hackle",v=et(p.hackle,p.hackleTip,M(.2,1,Z)*.6),Mt=d?.014:.016,ot=d?.009:.005,nt=d?.55:.4,Lt=lt*.35,vt<-.1&&N[2]>h.neckBase[2]&&(v=et(v,p.breast,M(-.1,-.5,vt)),ht="breast");else{v=et(p.breast,p.back,K),Mt=N[2]>.02?.02:.024,ot=Dt(.007,.0035,K),nt=Dt(.3,.45,K),Lt=lt*Dt(.3,.9,K),ht=K>.5?"back":"breast";let V=M(.2,-.5,vt)*M(.175,.13,N[1]);v=et(v,p.fluff,V*(d&&p.breed==="red"?.4:.85)),ot=Dt(ot,p.juv?.01:.012,V),V>.5&&(ht="fluff");let wt=M(h.synsacrum[2]+.015,h.synsacrum[2]-.045,N[2])*M(-.35,.25,vt)*(At==="tail"?0:1);wt>0&&(v=et(v,p.saddle,wt),d&&(ot=Dt(ot,.012,wt),Mt=Dt(Mt,.012,wt),nt=Dt(nt,.55,wt),wt>.5&&(ht="saddle"))),At==="tail"&&(v=et(p.tail,p.saddle,.35),Lt=p.tailIrid,ht="tail"),vt<.3&&(yt=T(E(yt,[0,-.7*(1-vt),0]))),ht==="saddle"&&(yt=T(E(yt,[0,-1.2,0])))}if(p.juv){let V=T(G(N,[0,h.hipL[1]+.01,-.01])),wt=1-M(.6,.95,zt(Rt,V)),W=Math.max(vt,Dt(vt,V[1],wt)),It=M(-.25,.45,W);if(v=et(p.fluff,p.body,M(-.6,.2,W)),It>.4&&(v=et(v,p.back,.7)),p.stripe&&K>.55){let D=Math.abs(N[0]),F=M(.012,.006,Math.abs(D-.022))+M(.008,.003,D);v=et(v,p.stripe,te(F,0,1)*.85)}O=kt.FUR,ot=.012,Mt=.004,nt=.2,Lt=0}}if(p.juv&&O===kt.FEATHER&&(O=kt.FUR,ot=Math.max(ot,.009)),O===kt.FEATHER&&!p.juv){for(let K of H)if(!(K.where!=="all"&&!K.where.includes(ht))){Yt=to(K.mode,K.amt*(ht==="fluff"?.5:1)),Vt=K.col;break}}d&&p.breed==="red"&&(ht==="hackle"||ht==="saddle")&&(Yt=to(ir.shaft,.35),Vt=bt(3807754));let Nt=pe(N[0]*30+(l.seed||0),N[1]*30,N[2]*30,3)-.5,Y=O===kt.FEATHER?.22:O===kt.SKIN?.12:.1;v=[v[0]*(1+Y*Nt),v[1]*(1+Y*Nt),v[2]*(1+Y*.8*Nt)];let st=G(yt,$(Rt,zt(yt,Rt))),j=T(Math.hypot(...st)>1e-6?st:Kt(Rt,[1,0,0]));m.set(j,U*3),b[U*4]=v[0],b[U*4+1]=v[1],b[U*4+2]=v[2],b[U*4+3]=O,_[U]=ot,y[U*4]=nt,y[U*4+1]=Mt*(l.size||1),y[U*4+2]=O===kt.FEATHER?Yt:0,y[U*4+3]=O===kt.FEATHER?Lt:0,Vt&&(k[U*4]=Vt[0],k[U*4+1]=Vt[1],k[U*4+2]=Vt[2],k[U*4+3]=0)}return{comb:m,tint:b,pattern:A,mark:g,furLen:_,surf:y,patternColor:k}}function cd(t){let e=Ns(t),n=t.sex==="male";return(i,r,s,a,o,c)=>{let l=c>0,u=i.endsWith("Covert"),h=e.flight,f=0,p=.4;if((i==="rectrix"||i==="tailCovert")&&(h=e.tail,f=e.tailIrid,p=.5),i==="primary"&&o<-.3&&(h=et(h,e.spangled?et(e.body,e.flightEdge,.2):e.flightEdge,.35)),(i==="primary"||i==="secondary")&&(p=.22),i==="secondary"&&l){let b=e.marks?.find(g=>g.mode===ir.lace)?.col,y=Math.abs(o),_=e.spangled?et(e.body,e.flightEdge,.2):e.flightEdge;r>=7?h=et(et(et(e.bow,e.flight,.45),b||_,.3*y),e.flight,.5*(1-y)*(1-a*.5)).map(g=>g*.82):h=o<0?et(h,_,.6):et(h,e.bow,.2)}u&&i!=="tailCovert"&&(h=et(e.bow,e.body,.3)),i==="wingCovert"&&(h=et(e.bow,e.back,.3).map(b=>b*(.7+.12*a))),i==="tailCovert"&&n&&e.breed==="red"&&(h=e.tail,f=.8),i==="tailCovert"&&!n&&(h=et(e.saddle,e.tail,.2));let d=null;e.barred&&(h=bt(14211280),d={rgb:et(bt(14211280),bt(1973792),n?.66:.78),period:i==="primary"||i==="rectrix"?.0075:.0062}),e.spangled&&e.marks.length&&a>.85&&(h=et(h,e.marks[0].col,i==="primary"||i==="secondary"?M(.85,1,a):1)),l||(h=et(h,bt(10130572),.15));let m=1+(i==="secondary"?.1:.06)*Math.sin(r*12.9898+s*3.1+a*2.1);return{rgb:[h[0]*m,h[1]*m,h[2]*m],gloss:l?p:.3,irid:l?f:f*.2,bar:d}}}function ac(t){let e=Ns(t),n=0,i=null;for(let s of e.marks||[])if(s.mode!==ir.lace&&!(s.where!=="all"&&!s.where.includes("wing"))){n=to(s.mode,s.amt),i=s.col;break}return{rgb:(e.male?et(e.bow,e.flight,.2):et(e.bow,e.back,.4)).map(s=>s*.99),gloss:.1,size:.035*(t.size||1),mz:n,mcol:i,irid:e.irid?e.irid*.35:0,fur:.003}}function ld(t){let e=Ns(t),n=ac(t),i=n.mz,r=n.mcol;for(let s of e.marks||[])if(!(s.where!=="all"&&!s.where.includes("wing"))){i=to(s.mode,s.amt),r=s.col;break}return{...n,rgb:n.rgb.map(s=>s*1.15),size:.022*(t.size||1),gloss:.3,mz:i,mcol:r}}function oc(t){let e=Ns(t),n=et(e.back,e.body,.3);return{top:n,under:et(n,e.fluff,.35),fur:.012,furUnder:.004,furTip:.7,size:.004*(t.size||1),gloss:.2}}var ir,to,Ht,hd=qt(()=>{qe();de();Be();ir={lace:0,bar:1,shaft:2,spangle:3},to=(t,e)=>-(t+te(e,0,.98)),Ht=t=>bt(t)});function dd(t,e){let n=[],i=0,r=t.nV,s=[];for(;i<r;){let o=t.skinIndex[i*4],c=i;for(;c<r&&t.skinIndex[c*4]===o;)c++;s.push([o,i,c]),i=c}let a=Math.min(...s.map(([,o,c])=>c-o));for(let[o,c,l]of s)for(let u=0;c+u*a<l;u++)n.push({bone:o,name:e[o],covert:u>0,start:c+u*a,n:a});return n}function ud(t,e,n){if(!n)return t;let i=e.BONES.map(r=>r.name);for(let r of dd(t,i)){let s=/^sec(\d+)[LR]$/.exec(r.name);if(!(!s||r.covert||+s[1]-1<7))for(let o=r.start;o<r.start+r.n/2;o++)t.tint.set([n.rgb[0],n.rgb[1],n.rgb[2],kt.FEATHER],o*4),t.surf.set([n.gloss,n.size,n.mz,n.irid],o*4),t.pattern[o]=1,t.furLen[o]=n.fur??0,n.mcol&&t.patternColor.set([n.mcol[0],n.mcol[1],n.mcol[2],0],o*4)}return t}function fd(t,e,n){if(!n)return t;let i=e.BONES.map(r=>r.name);for(let r of dd(t,i))if(/^(pri|sec)\d+[LR]$/.test(r.name))for(let s=r.start;s<r.start+r.n;s++){let a=s<r.start+r.n/2,o=t.surf[s*4+3],c=1+.05*Math.sin(s*.37),l=a?n.top:n.under;t.tint.set([l[0]*c,l[1]*c,l[2]*c,kt.FUR],s*4),t.surf.set([n.gloss,n.size,0,0],s*4),t.pattern[s]=1,t.furLen[s]=(a?n.fur:n.furUnder??n.fur)*(1-(1-n.furTip)*o),t.patternColor.set([0,0,0,0],s*4)}return t}var pd=qt(()=>{Be()});var gd={};qn(gd,{EYE_JUV:()=>md,EYE_LOOK:()=>lc,default:()=>qx});function Xx(t,e,n,i){if(e==="juvenile")return{chick:!0,billK:.6,legK:.72,femurK:.7,tarK:.72,hipK:.74,neckK:.42,headK:1.75,eyeK:1.05,toeK:.85,toeR:1.15,wingK:.52,priK:.25,recK:.08,fwK:.45,fluff:1.1,headO:[0,.225,.085]};let r={fluff:Gx[n]*(1+.03*i()),headK:1.12};return t==="male"?Object.assign(r,{legK:1.07,hipK:1.06,neckK:1.14,headK:1.18,up:13,tailUp:30,spur:.8+.4*Math.abs(i()),sickles:(n==="leghorn"?1.08:1)*(1+.06*i()),recK:1.25,comb:1.45*(n==="leghorn"?1.12:1),combH:2.2*(n==="leghorn"?1.15:1)*(1+.08*i()),wattle:2.1*(1+.1*i()),earlobe:1.4}):Object.assign(r,{comb:n==="leghorn"?1.3:1,combH:(n==="leghorn"?1.9:1)*(1+.12*i()),combFlop:n==="leghorn"?.9:0,wattle:(n==="leghorn"?1.3:1)*(1+.12*i()),earlobe:n==="leghorn"?1.25:1,spur:0,up:n==="leghorn"?5:0}),r}var Vx,cc,Wx,Gx,qx,lc,md,xd=qt(()=>{Za();sc();ad();hd();Cs();qr();rc();pd();Be();Vx={red:.55,leghorn:.35,australorp:1,barred:.4,buff:.4,speckled:.6},cc=["red","leghorn","australorp","barred","buff","speckled"],Wx={red:[2,3],leghorn:[1.8,2.5],australorp:[2.6,3.6],barred:[2.8,3.6],buff:[3,3.8],speckled:[3,3.8]},Gx={red:1,leghorn:.95,australorp:1.06,barred:1.05,buff:1.14,speckled:1.05};qx={id:"chicken",name:"Chicken",latin:"Gallus gallus domesticus",group:"birds",plan:"bird",covering:"feathers",variants:cc,variation(t,e){let n=()=>(t()+t()+t()-1.5)/1.5;for(let m=0;m<5;m++)t();let i=t(),r=t(),s=t(),a=e.variant&&cc.includes(e.variant)?e.variant:cc[[.3,.48,.63,.78,.9,1].findIndex(m=>i<m)],o=e.sex||(r<.34?"male":"female"),c=e.age||(s<.08?"juvenile":"adult"),l=c==="juvenile",u=Wx[a][o==="male"?1:0]*(1+.1*n()),h=l?.3*(1+.06*n()):Math.cbrt(u/2),f=Xx(o,c,a,n),p=J0(f),d=p._headO;return{sex:o,age:c,size:h,breed:a,variant:a,form:f,tone:1+.08*n(),warps:l?[]:[{type:"legs",k:1+.035*n(),top:.09},{type:"scaleAbout",c:d,k:1+.03*n(),r0:.03,r1:.06},{type:"girth",k:1+.04*n(),cy:.18,z0:-.12,z1:.1,fade:.04}]}},rig:t=>Yh(t.form),sculpt:(t,e,n)=>rd(t,e,n),regions:sd,coat:od,surfaces:t=>{let e=cd(t.params),n=Xr({...t,wing:Un(t.params.form),feathers:Jn(t.params.form),tail:{bindFan:.2},colour:e});return t.params.form?.chick?fd(n,t.rig,oc(t.params)):ud(n,t.rig,ld(t.params)),ed(n,td(t,e,ac(t.params)))},eyeSpecs:(t,e)=>[1,-1].map(n=>({side:n,spec:Fs(t.form),headOrigin:e.headOrigin,bone:"head",look:t.age==="juvenile"?md:lc})),motion:Xh,render:t=>({markColor:bt(2759186),strandDensity:700,clumpDensity:1.2,shellScale:1,finWidth:.3,featherEdge:Vx[t.breed]??.6})},lc={pupil:"round",lids:"bird",iris:{inner:bt(14711330),mid:bt(15440432),hi:bt(16171088),outer:bt(13132828)},sclera:{visible:!1,color:[.02,.02,.02]},lidColor:bt(9058868),pupilSize:[.3,.44]},md={...lc,iris:{inner:bt(2103830),mid:bt(3812902),hi:bt(5916728),outer:bt(1578e3)},lidColor:bt(5917242),pupilSize:[.5,.62]}});var Ds,jr,qi,bd,hc=qt(()=>{Ds=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s}),jr={lengths:[.067,.078,.058],bind:{elev:-30,pitch:0,alpha:35,elbow:95,wrist:100,bend:0,twist:0},fold:{elev:-82,pitch:4,alpha:80,elbow:175,wrist:174,bend:0,twist:0},glide:{elev:5,pitch:3,alpha:8,elbow:24,wrist:14,bend:2,twist:1},flap:{freq:3.84,amp:92,mid:5,down:.55,upFlex:34,upWrist:40,sweep:10,twist:14},power:{freq:4.3,amp:112,mid:12,down:.52,upFlex:50,upWrist:62,sweep:20,twist:18},glideShare:.15},qi={primaries:[{u:.06,len:.158,width:.03,spread:80,fold:9},{u:.16,len:.166,width:.03,spread:71,fold:8},{u:.27,len:.177,width:.029,spread:62,fold:7},{u:.38,len:.19,width:.028,spread:53,fold:6},{u:.49,len:.205,width:.027,spread:44,fold:5,emarg:.5},{u:.6,len:.222,width:.026,spread:36,fold:4,emarg:.9},{u:.71,len:.228,width:.025,spread:28,fold:3,emarg:1},{u:.81,len:.222,width:.024,spread:20,fold:2,emarg:1},{u:.91,len:.2,width:.022,spread:12,fold:1,emarg:1},{u:1,len:.122,width:.019,spread:5,fold:.5,emarg:.6}],secondaries:[{u:.03,len:.15,width:.033,spread:90,fold:176},{u:.14,len:.15,width:.033,spread:92,fold:176},{u:.25,len:.148,width:.033,spread:94,fold:176},{u:.36,len:.146,width:.033,spread:96,fold:176},{u:.47,len:.144,width:.033,spread:99,fold:176},{u:.58,len:.14,width:.033,spread:102,fold:177},{u:.7,len:.132,width:.032,spread:108,fold:177},{u:.81,len:.122,width:.031,spread:116,fold:178},{u:.92,len:.108,width:.03,spread:125,fold:179}],rectrices:[{x:.002,len:.168,width:.034,fan:4,fold:.5,bend:0},{x:.004,len:.168,width:.033,fan:14,fold:1,bend:-1},{x:.006,len:.166,width:.032,fan:25,fold:1.5,bend:-2},{x:.008,len:.163,width:.031,fan:36,fold:2,bend:-3},{x:.01,len:.158,width:.03,fan:47,fold:2.5,bend:-4},{x:.012,len:.15,width:.029,fan:58,fold:3,bend:-5}],coverts:{primary:.34,secondary:.6,tail:.44}},bd={gears:{walk:.5,hop:1.2,fly:10.5},maxSpeed:13,ground:{maxSpeed:1.9,accel:[2.5,4],decel:5,turnRate:4.5},gaits:[Ds("walk",0,1.5,.72,[0,.5],{lift:.02,bob:.004,sway:.006,pitch:0,headBob:1,wings:0,tail:.6}),Ds("walk",.45,2.1,.66,[0,.5],{lift:.024,bob:.006,sway:.006,pitch:-2,headBob:1,wings:0,tail:.8}),Ds("walk",.75,2.5,.6,[0,.5],{lift:.026,bob:.007,sway:.005,pitch:-5,headBob:.6,wings:.05,tail:.8}),Ds("hop",1,3.2,.42,[0,0],{lift:.03,bob:.004,hop:.04,sway:0,pitch:-10,headBob:.2,wings:.15,tail:.5}),Ds("hop",1.8,3.6,.36,[0,0],{lift:.032,bob:.004,hop:.05,sway:0,pitch:-14,headBob:.1,wings:.3,tail:.5})],feet:{spread:[0,22,0,-22],curl:70,grip:1,pad:.0055},body:{tilt:30,belly:{y:.15,hh:.058,hw:.045}},head:{bob:1,yaw:2.4,pitchUp:.6,pitchDown:1.2,saccade:1,cock:.35,jawRest:-4.6},tail:{pitch:-6,walkBob:6,sway:5,flick:1,fanRest:.05},wing:jr,feathers:qi,flight:{minSpeed:5.5,cruise:10.5,maxSpeed:13,climb:[3,-5],bankMax:60,turnRate:2.4,clearance:1.6,glideRatio:7,sustained:!0,legTuck:{back:.86,down:0,side:.5}},takeoff:{crouch:.16,jump:2.2,angle:35,beats:5},landing:{approach:7,flare:.55,touch:1},actions:{attack:{style:"peck"},eat:{style:"peck",rate:2.4,reach:1.3,billPitch:.62,bodyPitch:-.5,drop:.32},drink:{},jump:{height:.2,distance:.45},sleep:{style:"sink"}}}});function uc(){let t={synsacrum:[0,.166,-.034],tailBase:[0,.168,-.074],tailTip:[0,.166,-.097],neckBase:[0,.205,.046],occiput:Us([0,.281,.064]),bill:Us([0,.305,.187]),jawHinge:Us([0,.29,.1]),jawTip:Us([0,.296,.181]),shoulderL:[.03,.213,.03],hipL:[.026,.15,-.03],kneeL:[.033,.122,.008],ankleL:[.03,.058,-.044],mtpL:[.024,.0062,-.02]},e=(n,i,r,s,a=!1)=>{let o=i*Math.PI/180,c=t.mtpL,l=a?[Math.sin(o),0,-Math.cos(o)]:[Math.sin(o),0,Math.cos(o)];t[`t${n}mL`]=[c[0]+l[0]*r,.0034,c[2]+l[2]*r],t[`t${n}tL`]=[c[0]+l[0]*(r+s),.0022,c[2]+l[2]*(r+s)]};return e(3,2,.02,.021),e(2,-22,.014,.016),e(4,24,.015,.017),e(1,-6,.014,.015,!0),Vr(t,rn,yd(.45,1),yd(1,-.35),.42),Wr(t,jr),Gi(t,jr,qi,{bindFan:.2}),t}function _d(){let t=uc(),e=Array.from({length:rn-1},(i,r)=>"neck"+(rn-1-r)),n=Array.from({length:rn},(i,r)=>"neck"+(rn-1-r));return ze({joints:t,unit:.25,headOrigin:On,bones:zr({neckSegs:rn,jaw:!0,primaries:qi.primaries.length,secondaries:qi.secondaries.length,rectrices:qi.rectrices.length}),axial:{points:["bill","occiput",...e,"neckBase","synsacrum","tailBase","tailTip"],bones:["head",...n,"chest","pelvis","tail"],blend:Object.fromEntries([[1,[-.5,.2]],...Array.from({length:rn-1},(i,r)=>[2+r,[-.1,.1]]),[1+rn,[-.45,.03]]])},limbs:Hr({leg:{tCore:.95,aCore:.07,aBody:-.05,midX:.012},wing:{tCore:.3,aCore:.16,aBody:-.16,midX:.02}}),appendages:[],webTags:["flankfold","scapular"]})}var rn,dc,Us,On,yd,Kr=qt(()=>{Ln();nr();hc();rn=4,dc=[0,-.005,-.003],Us=t=>[t[0]+dc[0],t[1]+dc[1],t[2]+dc[2]],On=Us([0,.3,.106]),yd=(t,e)=>{let n=Math.hypot(t,e);return[0,t/n,e/n]}});function Md(t,e){let n=e.J,i=h=>{let f=T(h.ydir),p=h.xdir||[1,0,0];p=T(G(p,$(f,zt(p,f))));let d=Kt(p,f);return t.ell({...h,axis:d,up:f})},r={bone:"chest"},s={bone:"pelvis"},a=T([0,.5,.866]);t.ell({...r,tag:"breast",c:[0,.182,.048],r:[.044,.053,.07],axis:a,k:0}),t.ell({...r,tag:"mantle",c:[0,.2,0],r:[.043,.038,.07],axis:a,k:.02}),t.ell({...s,tag:"belly",c:[0,.14,-.012],r:[.041,.036,.07],axis:T([0,.35,1]),k:.022}),t.ell({...s,tag:"rump",c:[0,.163,-.07],r:[.03,.03,.045],axis:T([0,.3,1]),k:.02}),t.ell({bone:"tail",tag:"undertail",c:[0,.147,-.108],r:[.019,.015,.055],axis:T([0,.18,1]),k:.016}),t.ell({bone:"tail",tag:"uppertail",c:[0,.172,-.096],r:[.019,.011,.032],axis:T([0,.1,1]),k:.012});for(let h of[1,-1])t.ell({...s,tag:"flankfold",c:[.026*h,.145,-.02],r:[.02,.03,.06],k:.02}),t.ell({...s,tag:"sides",c:[.03*h,.162,-.012],r:[.017,.026,.066],axis:T([0,.2,1]),k:.02}),t.ell({...r,tag:"scapular",c:[.026*h,.211,.004],r:[.02,.014,.05],axis:a,k:.018});let o=["neckBase",...Array.from({length:rn-1},(h,f)=>"neck"+(f+1)),"occiput"],c=o.map((h,f)=>{let p=f/rn;return .03-.011*Math.pow(p,.8)});for(let h=0;h<rn;h++)t.cone({bone:"neck"+h,tag:"neck",a:n[o[h]],b:n[o[h+1]],ra:c[h],rb:c[h+1],k:.02});t.ell({bone:"neck"+Math.round(rn*.3),tag:"throat",c:[0,.232,.087],r:[.021,.028,.027],axis:T([0,.6,1]),k:.021}),t.ell({bone:"neck"+Math.round(rn*.55),tag:"nape",c:[0,.248,.04],r:[.0166,.02,.0204],k:.022});let l={bone:"head"};t.ell({...l,tag:"cranium",c:mn([0,.004,-.01]),r:[.0185,.021,.031],k:.014}),t.ell({...l,tag:"crown",c:mn([0,.012,.006]),r:[.0145,.0105,.022],axis:T([0,-.25,1]),k:.016}),t.ell({...l,tag:"forehead",c:mn([0,.0115,.022]),r:[.0115,.0115,.016],axis:T([0,-.45,1]),k:.012}),t.ell({...l,tag:"chin",c:mn([0,-.02,.006]),r:[.012,.012,.026],axis:T([0,.25,1]),k:.012});for(let h of[1,-1])t.ell({...l,tag:"cheek",c:mn([.011*h,-.009,.01]),r:[.009,.012,.02],k:.008}),t.ell({...l,tag:"brow",c:mn([.013*h,.009,.004]),r:[.007,.006,.014],k:.006}),dn(t,Os,On,h,{bone:"head"});t.ell({...l,tag:"bill",c:mn([0,.001,.042]),r:[.0085,.0105,.022],axis:T([0,-.08,1]),k:.007}),t.cone({...l,tag:"bill",a:mn([0,.004,.054]),b:mn([0,.0028,.0808]),ra:.0068,rb:.001,k:.007}),t.cone({...l,tag:"bill",a:mn([0,-.004,.05]),b:mn([0,.0018,.0802]),ra:.0052,rb:.001,k:.006}),t.ell({...l,tag:"bristles",c:mn([0,.0098,.035]),r:[.0078,.004,.013],axis:T([0,-.2,1]),k:.005});let u={bone:"jaw",part:"jaw"};t.ell({...u,tag:"mandible",c:mn([0,-.0098,.038]),r:[.0075,.0052,.028],axis:T([0,.08,1]),k:.004}),t.cone({...u,tag:"mandible",a:mn([0,-.0082,.05]),b:mn([0,-6e-4,.0772]),ra:.0052,rb:9e-4,k:.004}),t.ell({...u,tag:"gonys",c:mn([0,-.0135,.02]),r:[.0095,.0068,.02],k:.006});for(let h of[1,-1]){let f=h>0?"L":"R",p="leg"+f,d=y=>n[y+f],m=d("knee"),b=d("ankle");i({bone:"tibia"+f,group:p,tag:"thigh",c:Tt(m,b,.22),ydir:G(b,m),r:[.017,.03,.02],k:.02}),t.cone({bone:"tibia"+f,group:p,tag:"trousers",a:Tt(m,b,.3),b:Tt(m,b,.8),ra:.014,rb:.0075,k:.01}),t.cone({bone:"tibia"+f,group:p,tag:"shank",a:Tt(m,b,.7),b,ra:.0055,rb:.0045,k:.004}),t.cone({bone:"tarsus"+f,group:p,tag:"tarsus",a:b,b:d("mtp"),ra:.0044,rb:.0036,k:.003}),t.sphere({bone:"tarsus"+f,group:p,tag:"pad",c:E(d("mtp"),[0,-.0015,.001]),rad:.0045,k:.003});for(let y of[1,2,3,4]){let _=d("mtp"),g=n[`t${y}m${f}`],A=n[`t${y}t${f}`],k=y===1?.0032:.0028;t.cone({bone:`toe${y}a${f}`,group:p,tag:"toe",a:_,b:g,ra:k,rb:.0024,k:.0025}),t.cone({bone:`toe${y}b${f}`,group:p,tag:"toe",a:g,b:Tt(g,A,.72),ra:.0024,rb:.0017,k:.002}),t.cone({bone:`toe${y}b${f}`,group:p,tag:"claw",a:Tt(g,A,.65),b:A,ra:.0015,rb:3e-4,k:.001})}}for(let h of[1,-1]){let f=h>0?"L":"R",p="wing"+f,d=n["shoulder"+f],m=n["elbow"+f],b=n["wrist"+f],y=n["handTip"+f],_=T(Kt(G(m,d),G(b,m)));_[1]<0&&(_=$(_,-1));let g=(A,k,S,R,I,C,w,X=.008)=>{let P=T(G(k,A)),tt=$(T(Kt(_,P)),h),z=E(Tt(A,k,.5),$(tt,C));return i({bone:S,group:p,tag:w,c:z,ydir:P,xdir:_,r:[R,Math.hypot(...G(k,A))*.58,I],k:X})};g(d,m,"humerus"+f,.01,.026,.009,"arm",.012),g(m,b,"ulna"+f,.0085,.026,.011,"arm"),g(b,y,"hand"+f,.0055,.012,.004,"hand",.006),g(Tt(m,b,.08),b,"ulna"+f,.0065,.009,-.009,"patagium",.009),t.sphere({bone:"hand"+f,group:p,tag:"wrist",c:b,rad:.0065,k:.006})}}var Os,mn,fc=qt(()=>{Kr();de();De();Os={c:[.0185,5e-4,.003],r:.0056,back:.0016,yaw:1.08,pitch:.05,lid:45e-5,R:.0047,d:6e-4,off:0,tilt:0,irisZ:.0036,irisR:.0044},mn=t=>[t[0]+On[0],t[1]+On[1],t[2]+On[2]]});var Bs,vd=qt(()=>{Kr();Bs=uc()});function Yx(t,e,n){let i=1e9;for(let r of vi.centres)i=Math.min(i,Math.hypot(t-r[0],e-r[1],n-r[2]));return 1-M(vi.R-vi.B,vi.R+vi.B,i)}function Sd(t,e,n){let i=rr.band,r=n.res,s=n.eyePatches?vi.centres.map(a=>({c:a,R:vi.R,B:vi.B,h:vi.h*Math.max(1,r)})):[];return{jobs:[[{name:"body",part:"body",bmin:[-.19,-.004,-.15],bmax:[.19,.3,.14],h:.0017*r,F:4,clip:(a,o,c)=>pc(a,o,c)<i}],[{name:"head",part:"body",bmin:[-.035,.225,.015],bmax:[.035,.335,.192],h:86e-5*r,F:6,clip:(a,o,c)=>pc(a,o,c)>-i,patches:s},{name:"jaw",part:"jaw",bmin:[-.014,.262,.1],bmax:[.014,.296,.19],h:68e-5*r,F:6,rigidBone:"jaw"}]],fade(a,o,c,l,u){let h=pc(a,o,c);if(l==="body")return 1-M(-i,i,h);if(l==="head"){let f=M(-i-.0015,i-.0015,h);if(s.length){let p=Yx(a,o,c);f*=u?p:1-p}return f}return 1}}}var rr,pc,vi,wd=qt(()=>{vd();fc();Kr();De();de();rr=(()=>{let t=T(G(Bs.occiput,Bs["neck"+(rn-1)]));return{c:Tt(Bs["neck"+(rn-1)],Bs.occiput,.55),d:t,band:.004}})(),pc=(t,e,n)=>(t-rr.c[0])*rr.d[0]+(e-rr.c[1])*rr.d[1]+(n-rr.c[2])*rr.d[2],vi={R:.0085,B:.0018,h:35e-5,centres:[1,-1].map(t=>_e(Os,On,t).c)}});function Td(t={}){let e=t.wear||0,n=t.morph||"american",i=bt(1250070),r=bt(1644829),s=bt(2761760),a=o=>et(o,s,e*.35);return{body:a(i),under:a(r),head:a(bt(1381656)),grey:bt(9211018),greyUnder:bt(10132120),bill:bt(1315860),leg:bt(1513242),claw:bt(921104),ring:bt(1841949),gape:t.age==="juvenile"?bt(12090488):bt(2763310),juvGape:t.age==="juvenile",hooded:n==="hooded",irid:(n==="carrion"?.45:.55)*(t.gloss??1)*(1-.5*e)}}function Ad(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,regionNames:a,weights:o,nV:c,params:l}=t,{BONES:u,J:h}=n,f=Td(l),p=new Float32Array(c*3),d=new Float32Array(c*4),m=new Float32Array(c*4),b=new Float32Array(c),y=new Float32Array(c).fill(1),_=new Float32Array(c).fill(1),g=u.map(Q=>Q.name),A=Q=>e.prims.filter(at=>at.tag===Q),k=A("bill"),S=A("bristles"),R=e.forPart("jaw"),I=A("eyesocket"),C=A("claw"),w=[...A("tarsus"),...A("toe"),...A("pad"),...A("shank")],X=(Q,at)=>{let ut=1e9;for(let pt of Q)ut=Math.min(ut,Gt.dist(pt,at[0],at[1],at[2]));return ut},P=On,tt=n.AXIAL.points,z=Q=>{let at=1e9,ut=[0,0,-1];for(let pt=0;pt<tt.length-1;pt++){let Ct=tt[pt],B=tt[pt+1],xt=G(B,Ct),mt=zt(xt,xt),H=te(zt(G(Q,Ct),xt)/mt,0,1),lt=E(Ct,$(xt,H)),_t=Math.hypot(Q[0]-lt[0],Q[1]-lt[1],Q[2]-lt[2]);_t<at&&(at=_t,ut=T(xt))}return ut};for(let Q=0;Q<c;Q++){let at=[i[Q*3],i[Q*3+1],i[Q*3+2]],ut=[r[Q*3],r[Q*3+1],r[Q*3+2]],pt=g[o.dominant[Q]]||"",Ct=a[s[Q]],B=f.body,xt=kt.FEATHER,mt=.0035,H=.55,lt=.012,_t=f.irid,ft=z(at),U=[at[0]-P[0],at[1]-P[1],at[2]-P[2]],N=ut[1];if(Ct==="jaw"||pt==="jaw")xt=kt.KERATIN,B=f.bill,mt=0,H=.5,lt=0,_t=0,ft=[0,0,1],X(k,at)<6e-4&&U[2]<.06&&(xt=f.juvGape?kt.DARK_SKIN:kt.KERATIN,B=f.gape,H=.2);else if(pt==="head"||Ct==="head"){B=f.head,lt=.006,_t=f.irid*.35,H=.45,mt=.0022,ft=T([0,-.25,-1]),Math.abs(U[0])>.006&&(ft=T([U[0]*8,-.3,-1]));let v=X(k,at),O=X(S,at),ot=X(R,at);v<4e-4&&U[2]>.028?(xt=kt.KERATIN,B=f.bill,mt=0,H=.55,_t=0,ft=[0,0,1]):O<.0012&&U[2]>.02?(xt=kt.FUR,B=f.head,mt=.0035,ft=T([U[0]*2,-.05,1]),_t=0):ot<.001&&U[2]>.02&&(xt=f.juvGape?kt.DARK_SKIN:kt.KERATIN,B=f.gape,mt=0,H=.2,_t=0);for(let nt of I){let Mt=Gt.dist(nt,at[0],at[1],at[2]);Math.abs(Mt)<9e-4?(xt=kt.DARK_SKIN,B=f.ring,mt=0):Math.abs(Mt)<.0025&&(mt=Math.min(mt,8e-4),lt=.003)}U[2]>.018&&(lt=.0035)}else if(/^(tarsus|toe)/.test(pt)||pt.startsWith("tibia")&&X(w,at)<8e-4){if(xt=kt.SCALES,B=f.leg,mt=0,H=.35,lt=.0022,_t=0,ft=[0,-1,0],X(C,at)<4e-4&&(xt=kt.KERATIN,B=f.claw,H=.65,lt=0),/^toe/.test(pt)){let v=u[o.dominant[Q]];ft=T(G(v.tail,v.head))}}else if(pt.startsWith("tibia")||pt.startsWith("femur"))B=f.under,mt=.004,lt=.008,_t=f.irid*.2,H=.4,ft=[0,-1,-.2];else if(/^(humerus|ulna|hand)/.test(pt)){let v=u[o.dominant[Q]],O=T(G(v.tail,v.head)),ot=T(Kt(G(h[v.side==="R"?"elbowR":"elbowL"],h[v.side==="R"?"shoulderR":"shoulderL"]),G(h[v.side==="R"?"wristR":"wristL"],h[v.side==="R"?"elbowR":"elbowL"])));ot[1]<0&&(ot=$(ot,-1));let nt=v.side==="R"?-1:1;ft=$(T(Kt(ot,O)),nt),lt=.009,mt=.0025,zt(ut,ot)<0&&(B=f.under,_t=f.irid*.25)}else{let v=M(-.2,.5,N);if(B=et(f.under,f.body,v),_t=f.irid*Dt(.2,.7,v)*Dt(.45,1,v),H=Dt(.22,.6,v),lt=at[1]>.2&&at[2]>.03?.008:.012,mt=Dt(.004,.003,v),f.hooded){let ot=(1-M(.17,.2,at[1]+.25*Math.max(0,at[2]-.03))*M(.03,.06,at[2]))*M(-.105,-.08,at[2]);ot>0&&(B=et(B,et(f.greyUnder,f.grey,v),ot),_t=Dt(_t,.05,ot))}pt==="chest"&&at[2]>.04&&N<.2&&(ft=T(E(ft,[0,-.8,0])))}let Rt=pe(at[0]*40,at[1]*40,at[2]*40,3)-.5;B=[B[0]*(1+.1*Rt),B[1]*(1+.1*Rt),B[2]*(1+.08*Rt)];let At=G(ft,$(ut,zt(ft,ut))),Ft=T(Math.hypot(...At)>1e-6?At:Kt(ut,[1,0,0]));p.set(Ft,Q*3),d[Q*4]=B[0],d[Q*4+1]=B[1],d[Q*4+2]=B[2],d[Q*4+3]=xt,b[Q]=mt,m[Q*4]=H,m[Q*4+1]=lt,m[Q*4+2]=0,m[Q*4+3]=xt===kt.FEATHER?_t:0}return{comb:p,tint:d,pattern:_,mark:y,furLen:b,surf:m,patternColor:new Float32Array(c*4)}}function Ed(t){let e=Td(t);return(n,i,r,s,a,o)=>{let c=o>0,l=n.endsWith("Covert"),u=c?e.body:et(e.under,bt(2763312),.35);n==="primary"&&a>.3&&(u=et(u,e.under,.3)),e.hooded&&l&&n!=="tailCovert"&&(u=c?e.body:e.under);let h=1+.06*Math.sin(i*12.9898+r*3.1+s*2.1);return{rgb:[u[0]*h,u[1]*h,u[2]*h],gloss:c?.5:.1,irid:c?e.irid*(l?.7:.5):0}}}var kd=qt(()=>{qe();de();Be();Kr()});var Cd={};qn(Cd,{EYE_JUV:()=>Rd,EYE_LOOK:()=>mc,default:()=>jx});var jx,mc,Rd,Id=qt(()=>{Kr();fc();wd();kd();hc();qr();Be();jx={id:"crow",name:"Crow",latin:"Corvus brachyrhynchos",group:"birds",plan:"bird",covering:"feathers",variants:[{id:"american",name:"American crow",latin:"Corvus brachyrhynchos"},{id:"carrion",name:"Carrion crow",latin:"Corvus corone"},{id:"hooded",name:"Hooded crow",latin:"Corvus cornix"}],variation(t,e){let n=e.sex||(t()<.5?"male":"female"),i=e.age||"adult",r=i==="juvenile",s=()=>(t()+t()+t()-1.5)/1.5,a=e.variant||(t()<.75?"american":"carrion"),o=(n==="male"?1.03:.97)*(1+.045*s())*(r?.95:1)*(a==="american"?1:1.06),c=(a==="carrion"?1.06:1)*(1+.06*s())*(n==="male"?1.03:1);return{sex:n,age:i,size:o,morph:a,variant:a,warps:[{type:"legs",k:1+.04*s(),top:.12},{type:"scaleAbout",c:[0,.292,.135],k:c,r0:.03,r1:.06},{type:"scaleAbout",c:On,k:(1+.03*s())*(r?1.06:1),r0:.03,r1:.06},{type:"girth",k:1+.05*s()+(r?.05:0),cy:.16,z0:-.08,z1:.1,fade:.04}],wear:Math.max(0,.25*s()+(r?.4:.1)),gloss:1+.12*s()-(r?.4:0),tailK:r?.88:1+.03*s()}},rig:()=>_d(),sculpt:(t,e)=>Md(t,e),regions:Sd,coat:Ad,surfaces:t=>Xr({...t,wing:jr,feathers:qi,tail:{bindFan:.2},colour:Ed(t.params)}),eyeSpecs:t=>[1,-1].map(e=>({side:e,spec:Os,headOrigin:On,bone:"head",look:t.age==="juvenile"?Rd:mc})),motion:bd,render:{markColor:bt(1184276),strandDensity:900,clumpDensity:1.4,shellScale:1,finWidth:.3,featherEdge:.4}},mc={pupil:"round",lids:"bird",iris:{inner:bt(1182729),mid:bt(2760216),hi:bt(4863270),outer:bt(1051401)},sclera:{visible:!1,color:[.02,.02,.02]},lidColor:bt(1841949),pupilSize:[.36,.52]},Rd={...mc,iris:{inner:bt(3818576),mid:bt(8228e3),hi:bt(10924994),outer:bt(3949906)}}});function Ps(){let t={nose:Ye([0,-.005,.19]),occiput:Ye([0,-.01,-.085]),neckMid:[0,.945,.425],neckBase:[0,.7,.355],chestMid:[0,.8,.2],thoraxRear:[0,.81,-.02],lumbarMid:Si([0,.83,-.2]),lumbosacral:Si([0,.845,-.34]),tailBase:Si([0,.83,-.56]),scapTopL:[.055,.87,.26],shoulderL:[.095,.64,.405],elbowL:[.088,.495,.3],wristL:[.074,.28,.345],mcpL:[.07,.085,.35],fcoffinL:[.07,.032,.385],ftoeL:[.07,.003,.43],hipL:Si([.085,.745,-.38]),kneeL:Si([.1,.54,-.285]),hockL:Si([.074,.33,-.49]),mtpL:Si([.068,.085,-.455]),hcoffinL:Si([.068,.031,-.42]),htoeL:Si([.068,.003,-.377]),jawHinge:Ye([0,-.045,-.035]),jawTip:Ye([0,-.062,.17]),earBaseL:Ye([.034,.03,-.055]),earTipL:[0,0,0]},e=[0,Math.cos(Zr),-Math.sin(Zr)],n=[.85,.52*e[1]-.1,.52*e[2]-.14],i=Math.hypot(...n),r=[.034,.03,-.055];return t.earTipL=Ye([r[0]+.145*n[0]/i,r[1]+.145*n[1]/i,r[2]+.145*n[2]/i]),Tn(t,"tailBase",[-45,-62,-72,-78,-80,-80],[.04,.04,.04,.04,.04,.04]),t}function Zx(){let t=ln({tailSegs:Jr,ears:!0,jaw:!0});for(let e of t)e[0]==="fpaw{S}"&&(e[2]="fcoffin{S}",e[4]={region:"limb",group:"F{S}"}),e[0]==="hpaw{S}"&&(e[2]="hcoffin{S}",e[4]={region:"limb",group:"H{S}"});return t.push(["fhoof{S}","fcoffin{S}","ftoe{S}","fpaw{S}",{region:"foot",group:"F{S}"}],["hhoof{S}","hcoffin{S}","htoe{S}","hpaw{S}",{region:"foot",group:"H{S}"}]),t}function Fd(t=Ps()){let e=hn({front:{tCore:.55,aCore:.055,aBody:-.1,midX:0},hind:{tCore:.5,aCore:.022,aBody:-.08,midX:.008}});for(let n of Object.values(e))n.bones.push((n.front?"fhoof":"hhoof")+n.S),n.distal.push((n.front?"fhoof":"hhoof")+n.S);return ze({joints:t,unit:.92/.76,headOrigin:Ue,bones:Zx(),axial:{points:["nose","occiput","neckMid","neckBase","chestMid","thoraxRear","lumbarMid","lumbosacral","tailBase",...Array.from({length:Jr},(n,i)=>"tail"+(i+1))],bones:["head","neck2","neck1","chest","spine3","spine2","spine1","pelvis",...Array.from({length:Jr},(n,i)=>"tail"+i)],blend:{1:[-.03,.12,6],3:[-.12,.12,2]},bodyTail:0},limbs:e,appendages:[{group:"earL",bone:"earL",blend:[-.002,.004]},{group:"earR",bone:"earR",blend:[-.002,.004]}],webTags:["flankfold","thighfront","scapmuscle","pectoral","forearmweb"]})}var Jr,Zr,sn,Bn,Ld,Ue,Ye,eo,Kx,Jx,gn,Si,$r=qt(()=>{Ln();fi();Jr=6,Zr=50*Math.PI/180,sn=[0,-Math.sin(Zr),Math.cos(Zr)],Bn=[0,Math.cos(Zr),Math.sin(Zr)],Ld=[0,1.2,.5],Ue=[0,Ld[1]+.09*sn[1]-.035*Bn[1],Ld[2]+.09*sn[2]-.035*Bn[2]],Ye=t=>[Ue[0]+t[0],Ue[1]+t[1]*Bn[1]+t[2]*sn[1],Ue[2]+t[1]*Bn[2]+t[2]*sn[2]],eo=t=>[t[0],t[1]*Bn[1]+t[2]*sn[1],t[1]*Bn[2]+t[2]*sn[2]],Kx=.1,Jx=(t,e,n)=>{let i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)},gn=t=>t-Kx*Jx(-.1,-.25,t),Si=t=>[t[0],t[1],gn(t[2])]});function Od(t,e,n={}){let i=e.J,r=n.age==="juvenile",s=n.neck??0,a=g=>{let A=T(g.ydir),k=g.lateral||Nd,S=T(Kt(k,A));return t.ell({...g,axis:S,up:A,r:[g.r[0],g.r[1],g.r[2]]})},o={bone:"head"},c=g=>t.ell({...o,...g,c:Ye(g.c),axis:g.axisL?T(eo(g.axisL)):sn,up:g.upL?T(eo(g.upL)):Bn});t.ell({tag:"ribcage",bone:"spine3",c:[0,.665,.055],r:[.155,.195,.345],axis:T([0,.05,1]),k:0}),t.ell({tag:"girth",bone:"chest",c:[0,.64,.26],r:[.13,.165,.13],k:.05}),t.ell({tag:"abdomen",bone:"spine2",c:[0,.67,-.19],r:[.16,.165,.25],axis:T([0,.14,-1]),k:.06}),t.ell({tag:"flank",bone:"spine1",c:[0,.73,gn(-.29)],r:[.14,.125,.16],k:.07}),t.ell({tag:"withers",bone:"chest",c:[0,.86,.24],r:[.035,.055,.14],axis:T([0,-.2,1]),k:.08}),t.ell({tag:"back",bone:"spine3",c:[0,.845,-.02],r:[.085,.045,.27],k:.07}),t.ell({tag:"loin",bone:"spine1",c:[0,.855,-.25],r:[.095,.045,.2],k:.07}),t.ell({tag:"pelvis",bone:"pelvis",c:[0,.8,gn(-.41)],r:[.138,.12,.15],k:.05}),t.ell({tag:"croup",bone:"pelvis",c:[0,.855,gn(-.4)],r:[.095,.05,.16],axis:T([0,-.1,1]),k:.06});for(let g of[1,-1])t.sphere({tag:"hippoint",bone:"pelvis",c:[.105*g,.835,gn(-.29)],rad:.025,k:.07}),t.ell({tag:"rump",bone:"pelvis",c:[.065*g,.77,gn(-.5)],r:[.07,.11,.07],k:.05});t.ell({tag:"brisket",bone:"chest",c:[0,.575,.31],r:[.075,.085,.08],k:.05});for(let g of[1,-1])t.ell({tag:"pectoral",bone:"chest",c:[.048*g,.585,.365],r:[.04,.06,.035],k:.045});let l=i.neckBase,u=i.neckMid,h=i.occiput,f=T(G(u,l)),p=T(G(h,u)),d=1+.3*s,m=[0,.6,-1];t.ell({tag:"neck",bone:"neck1",c:E(Tt(l,u,.15),[0,.012,-.012]),r:[.07*d,.1*d,.1],axis:f,up:m,k:.06}),t.ell({tag:"neck",bone:"neck1",c:E(Tt(l,u,.65),[0,-.01,.005]),r:[.05*d,.085*d,.1],axis:f,up:m,k:.05}),t.ell({tag:"neck",bone:"neck2",c:E(Tt(u,h,.5),[0,-.02,.01]),r:[.043*(1+.2*s),.066*(1+.2*s),.075],axis:p,up:m,k:.045}),t.ell({tag:"crest",bone:"neck1",c:E(Tt(l,u,.55),[0,.03+.01*s,-.04]),r:[.03+.02*s,.03+.015*s,.12],axis:f,k:.05});let b=Ye([0,-.068,-.045]);t.cone({tag:"throat",bone:"neck1",a:[0,.67,.36],b:E(Tt([0,.67,.36],b,.55),[0,0,0]),ra:.04*d,rb:.04*d,k:.05}),t.cone({tag:"throat",bone:"neck2",a:Tt([0,.67,.36],b,.5),b,ra:.04*d,rb:.032,k:.045}),c({tag:"cranium",c:[0,0,-.035],r:[.049,.04,.062],k:.03}),c({tag:"poll",c:[0,-.005,-.07],r:[.036,.038,.035],k:.03}),c({tag:"forehead",c:[0,.014,.02],r:[.046,.022,.058],k:.025}),c({tag:"face",c:[0,.006,.1],r:[.031,.021,.09],k:.025}),c({tag:"lowerface",c:[0,-.024,.085],r:[.034,.037,.085],k:.03}),c({tag:"muzzle",c:[0,-.014,.16],r:[.027,.027,.032],k:.02}),c({tag:"nose",c:[0,-.006,.182],r:[.024,.021,.015],k:.012}),c({tag:"upperlip",c:[0,-.034,.17],r:[.018,.012,.022],k:.012});for(let g of[1,-1])c({tag:"cheek",c:[.031*g,-.04,-.01],r:[.024,.036,.05],k:.025}),t.cone({...o,tag:"mandible",a:Ye([.027*g,-.068,-.045]),b:Ye([.017*g,-.052,.12]),ra:.014,rb:.01,k:.02}),c({tag:"brow",c:[.043*g,.022,-.002],r:[.014,.01,.022],k:.015}),c({tag:"nostrilwing",c:[.019*g,-.012,.18],r:[.011,.015,.016],k:.01}),dn(t,zs,Ue,g,{orbit:{r:[.017,.012,.01],at:[0,.001,.016],k:.007}}),c({tag:"preorbital",c:[.045*g,-.004,.034],r:[.004,.0035,.011],axisL:[-.35*g,-.15,1],k:.004,carve:!0}),c({tag:"nostril",c:[.014*g,-.01,.194],r:[.0045,.009,.007],axisL:[.3*g,-.2,1],upL:[.5*g,1,0],k:.003,carve:!0});let y={bone:"jaw",group:"jaw",part:"jaw"};t.ell({...y,tag:"chin",c:Ye([0,-.051,.15]),r:[.02,.014,.028],axis:sn,up:Bn,k:0}),t.ell({...y,tag:"lowerlip",c:Ye([0,-.043,.172]),r:[.019,.01,.018],axis:sn,up:Bn,k:.01});for(let g of[1,-1])t.cone({...y,tag:"mandible",a:Ye([.014*g,-.051,.115]),b:Ye([.01*g,-.047,.158]),ra:.009,rb:.011,k:.012});let _=1;for(let g of["L","R"]){let A=g==="L"?1:-1,k=i["earBase"+g],S=i["earTip"+g],R=T(G(S,k)),I=T(E($(eo([0,.3,1]),.8),[.5*A,0,0])),C=T(Kt(R,I)),w={bone:"ear"+g,group:"ear"+g,thin:!0};a({...w,tag:"ear",c:Tt(k,S,.45),ydir:R,lateral:C,r:[.045*_,.074,.011],k:.012}),a({...w,tag:"eartip",c:Tt(k,S,.8),ydir:R,lateral:C,r:[.028,.035,.008],k:.012}),a({...w,tag:"earinner",c:E(Tt(k,S,.5),$(I,.009)),ydir:R,lateral:C,r:[.036,.068,.008],k:.004,carve:!0}),t.sphere({...o,tag:"earbase",c:E(k,$(R,-.006)),rad:.017,k:.02})}for(let g of["L","R"]){let A=g==="L"?1:-1,k=[A,0,0],S=mt=>[mt[0]*A,mt[1],mt[2]],R="F"+g,I=i["scapTop"+g],C=i["shoulder"+g],w=i["elbow"+g],X=i["wrist"+g],P=i["mcp"+g],tt=i["fcoffin"+g],z=i["ftoe"+g];a({tag:"scapmuscle",bone:"scapula"+g,group:R,c:E(Tt(I,C,.45),S([.032,0,-.01])),ydir:G(C,I),lateral:k,r:[.04,.14,.08],k:.08,bias:.002}),t.sphere({tag:"shoulderpoint",bone:"humerus"+g,group:R,c:E(C,S([.008,0,0])),rad:.032,k:.05}),t.cone({tag:"upperarm",bone:"humerus"+g,group:R,a:E(C,[0,0,-.01]),b:w,ra:.043,rb:.042,k:.05}),a({tag:"triceps",bone:"humerus"+g,group:R,c:E(Tt(C,w,.55),S([.005,.01,-.05])),ydir:G(w,C),lateral:k,r:[.05,.09,.06],k:.05}),t.sphere({tag:"olecranon",bone:"radius"+g,group:R,c:E(w,[0,.012,-.038]),rad:.027,k:.03}),t.cone({tag:"forearm",bone:"radius"+g,group:R,a:E(w,[0,0,-.005]),b:X,ra:.04,rb:.02,k:.03}),a({tag:"forearmmuscle",bone:"radius"+g,group:R,c:E(Tt(w,X,.22),S([.004,0,.006])),ydir:G(X,w),lateral:k,r:[.04,.094,.044],k:.03}),t.cone({tag:"forearmweb",bone:"radius"+g,group:R,a:E(w,S([-.02,.035,-.01])),b:E(Tt(w,X,.3),S([-.01,0,0])),ra:.03,rb:.022,k:.035}),a({tag:"knee",bone:"metacarpus"+g,group:R,c:E(X,[0,0,.002]),ydir:[0,1,0],lateral:k,r:[.021,.028,.02],k:.012}),t.sphere({tag:"accessory",bone:"metacarpus"+g,group:R,c:E(X,[0,.014,-.017]),rad:.011,k:.01}),t.cone({tag:"cannon",bone:"metacarpus"+g,group:R,a:E(X,[0,-.01,0]),b:E(P,[0,.01,0]),ra:.0135,rb:.012,k:.01}),t.cone({tag:"tendon",bone:"metacarpus"+g,group:R,a:E(X,[0,-.015,-.012]),b:E(P,[0,.015,-.013]),ra:.009,rb:.01,k:.01}),a({tag:"fetlock",bone:"metacarpus"+g,group:R,c:E(P,[0,0,-.004]),ydir:[0,1,.3],lateral:k,r:[.016,.02,.019],k:.01}),Dd(t,"fpaw"+g,"fhoof"+g,R,P,tt,z,1);let Q="H"+g,at=i["hip"+g],ut=i["knee"+g],pt=i["hock"+g],Ct=i["mtp"+g],B=i["hcoffin"+g],xt=i["htoe"+g];a({tag:"thigh",bone:"femur"+g,group:Q,c:E(Tt(at,ut,.42),S([.02,0,-.03])),ydir:G(ut,at),lateral:k,r:[.055,.17,.11],k:.06,bias:.004}),t.cone({tag:"thighfront",bone:"femur"+g,group:Q,a:S([.1,.8,gn(-.28)]),b:E(ut,S([0,.03,.02])),ra:.06,rb:.038,k:.06}),t.cone({tag:"hamstring",bone:"femur"+g,group:Q,a:S([.06,.79,gn(-.53)]),b:E(Tt(ut,pt,.3),[0,0,-.045]),ra:.06,rb:.032,k:.05}),a({tag:"flankfold",bone:"femur"+g,group:Q,c:S([.1,.6,gn(-.23)]),ydir:[-.1,.3,.12],lateral:k,r:[.03,.08,.045],k:.06}),t.sphere({tag:"stifle",bone:"tibia"+g,group:Q,c:E(ut,S([.005,.005,.016])),rad:.032,k:.04}),a({tag:"gaskin",bone:"tibia"+g,group:Q,c:E(Tt(ut,pt,.3),S([.004,0,-.022])),ydir:G(pt,ut),lateral:k,r:[.04,.094,.05],k:.035}),t.cone({tag:"shin",bone:"tibia"+g,group:Q,a:Tt(ut,pt,.1),b:pt,ra:.03,rb:.018,k:.03}),t.cone({tag:"achilles",bone:"tibia"+g,group:Q,a:E(Tt(ut,pt,.45),[0,0,-.04]),b:E(pt,[0,.035,-.032]),ra:.014,rb:.011,k:.018}),t.sphere({tag:"calcaneus",bone:"metatarsus"+g,group:Q,c:E(pt,[0,.035,-.031]),rad:.015,k:.014}),a({tag:"hock",bone:"metatarsus"+g,group:Q,c:E(pt,[0,.005,-.004]),ydir:[0,1,.2],lateral:k,r:[.02,.034,.024],k:.014}),t.cone({tag:"cannon",bone:"metatarsus"+g,group:Q,a:E(pt,[0,-.02,.002]),b:E(Ct,[0,.01,0]),ra:.0145,rb:.012,k:.01}),t.cone({tag:"tendon",bone:"metatarsus"+g,group:Q,a:E(pt,[0,-.02,-.014]),b:E(Ct,[0,.015,-.013]),ra:.009,rb:.01,k:.01}),a({tag:"fetlock",bone:"metatarsus"+g,group:Q,c:E(Ct,[0,0,-.004]),ydir:[0,1,.3],lateral:k,r:[.016,.02,.019],k:.01}),Dd(t,"hpaw"+g,"hhoof"+g,Q,Ct,B,xt,.95)}for(let g=0;g<Jr;g++){let A=i["tail"+g],k=i["tail"+(g+1)],S=g/Jr,R=T(G(k,A)),I=.03+.018*Math.sin(Math.PI*Math.min(1,.25+S*.95));a({tag:"tail",bone:"tail"+g,c:Tt(A,k,.5),ydir:R,lateral:Nd,r:[I,.034,.016-.004*S],k:g===0?.04:.012,thin:!0})}return t.cone({tag:"tailroot",bone:"tail0",a:i.tail0,b:i.tail2,ra:.03,rb:.022,k:.04}),n.antlers&&Qx(t,n.antlers),t}function Dd(t,e,n,i,r,s,a,o){t.cone({tag:"pastern",bone:e,group:i,a:r,b:s,ra:.013*o,rb:.014*o,k:.008});for(let u of[1,-1])t.cone({tag:"dewclaw",bone:e,group:i,a:E(r,[.009*u,-.012,-.012]),b:E(r,[.011*u,-.03,-.022]),ra:.0055,rb:.003,k:.004});let c=T(G(a,s)),l=E(s,[0,-.012,-.012]);for(let u of[1,-1])t.cone({tag:"hoof",bone:n,group:i,a:E(l,[.0085*u*o,.004,0]),b:E(a,[.006*u*o,.002,-.004]),ra:.0135*o,rb:.005*o,k:.006});t.cone({tag:"coronet",bone:n,group:i,a:E(s,[0,.008,-.006]),b:E(s,$(c,.01)),ra:.016*o,rb:.015*o,k:.008}),t.sphere({tag:"heelbulb",bone:n,group:i,c:E(s,[0,-.012,-.018]),rad:.012*o,k:.008}),t.ell({tag:"cleft",bone:n,group:i,c:E(Tt(s,a,.75),[0,-.006,0]),r:[.0012,.02,.035],axis:c,k:.002,carve:!0}),t.ell({tag:"sole",bone:n,group:i,c:[s[0],-.2+.0015,(s[2]+a[2])*.5],r:[.2,.2,.2],k:.002,carve:!0})}function Hs(t){let e=[];for(let n of[1,-1]){let i=Ie((t.seed||1)*31+(n>0?7:13)),r=()=>1+(i()-.5)*.12,s=Ye([t.burr[0]*n,t.burr[1],t.burr[2]]),a=t.beam*r(),o;if(t.spike)o=[[0,0,0],[.12*n,.5,-.12],[.2*n,.97,-.08]].map(u=>$(u,a));else{let u=t.spread*r(),h=t.rise,f=t.curl;o=[[0,0,0],[.13*u*n,.24*h,-.12],[.38*u*n,.33*h,-.08],[.54*u*n,.37*h,.08*f],[.5*u*n,.4*h,.28*f],[.32*u*n,.43*h,.44*f]].map(p=>$(p,a))}o=o.map(u=>E(s,u));let c=Ud(o,t.spike?8:16),l=[];if(!t.spike)for(let[u,h,f]of t.tines){let p=xc(c,u),d=T(G(xc(c,Math.min(1,u+.03)),xc(c,Math.max(0,u-.03)))),m=T(Kt(d,[0,1,0])),b=m[0]*n<0?-1:1,y=h*r(),_=E(p,[0,.5*y,0]),g=E(E(p,[0,.95*y,0]),$(m,b*f*y*.25)),A=E(g,[0,.05*y,.12*y]);l.push({pts:Ud([p,_,g,A],6),t:u})}e.push({s:n,burr:s,beam:c,tines:l})}return e}function Ud(t,e){let n=[],i=t.length-1;for(let r=0;r<=e;r++){let s=r/e*i,a=Math.min(i-1,Math.floor(s)),o=s-a,c=t[Math.max(0,a-1)],l=t[a],u=t[a+1],h=t[Math.min(i,a+2)],f=o*o,p=f*o;n.push([0,1,2].map(d=>.5*(2*l[d]+(-c[d]+u[d])*o+(2*c[d]-5*l[d]+4*u[d]-h[d])*f+(-c[d]+3*l[d]-3*u[d]+h[d])*p)))}return n}function xc(t,e){let n=Math.max(0,Math.min(1,e))*(t.length-1),i=Math.min(t.length-2,Math.floor(n));return Tt(t[i],t[i+1],n-i)}function Qx(t,e){let n={bone:"head",group:"axial",part:"antler"},i=e.base;for(let r of Hs(e)){let{beam:s,tines:a,burr:o}=r,c=T(G(s[1],s[0]));t.cone({...n,tag:"burr",a:E(o,$(c,-.012)),b:E(o,$(c,.004)),ra:i*1.12,rb:i*1.1,k:.004});let l=s.length-1;for(let u=0;u<l;u++){let h=u/l,f=(u+1)/l,p=d=>i*(1-.55*Math.pow(d,1.3))*(e.spike?1-.55*d:1);t.cone({...n,tag:"beam",a:s[u],b:s[u+1],ra:p(h),rb:Math.max(.0025,p(f)*(u===l-1?.45:1)),k:.004})}for(let u of a){let h=u.pts,f=h.length-1,p=i*(.75-.4*u.t);for(let d=0;d<f;d++){let m=d/f,b=(d+1)/f;t.cone({...n,tag:"tine",a:h[d],b:h[d+1],ra:Math.max(.0025,p*(1-.8*m)),rb:Math.max(.0022,p*(1-.8*b)),k:d===0?.008:.003})}}}}var $x,gc,bc,zs,Nd,no=qt(()=>{$r();de();De();$x=[.05,.006,0],gc=(()=>{let t=18*Math.PI/180;return T(E([Math.cos(t),0,0],$(sn,Math.sin(t))))})(),bc={c:G(Ye($x),Ue),r:.015,back:.003,yaw:Math.atan2(gc[0],gc[2]),pitch:Math.asin(gc[1]),lid:.0017,R:.019,d:.009,off:-6e-4,tilt:0,irisZ:.0082,irisR:.0116};bc.tilt=(()=>{let t=0,e=-2;for(let n=-1.6;n<=1.6;n+=.005){let i=_e({...bc,tilt:n},Ue,1),r=i.x[0]*sn[0]+i.x[1]*sn[1]+i.x[2]*sn[2];r>e&&(e=r,t=n)}return t-.18})();zs=bc,Nd=[1,0,0]});function tb(t,e,n){let i=1e9;for(let r of wi.centres)i=Math.min(i,Math.hypot(t-r[0],e-r[1],n-r[2]));return 1-M(wi.R-wi.B,wi.R+wi.B,i)}function eb(t){let e=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let r of Hs(t)){for(let s of[...r.beam,...r.tines.flatMap(a=>a.pts)])for(let a=0;a<3;a++)e[a]=Math.min(e[a],s[a]),n[a]=Math.max(n[a],s[a]);for(let s=0;s<3;s++)e[s]=Math.min(e[s],r.burr[s]),n[s]=Math.max(n[s],r.burr[s])}let i=t.base*1.6+.01;return{bmin:e.map(r=>r-i),bmax:n.map(r=>r+i)}}function Pd(t,e,n){let i=sr.band,r=n.res,s=n.eyePatches?wi.centres.map(c=>({c,R:wi.R,B:wi.B,h:wi.h*Math.max(1,r)})):[],a=[{name:"head",part:"body",bmin:[-.2,Ue[1]-.22,Ue[2]-.2],bmax:[.2,Ue[1]+.24,Ue[2]+.2],h:.003*r,F:6,clip:(c,l,u)=>Vs(c,l,u)>-i,patches:s},{name:"jaw",part:"jaw",bmin:[-.04,Ue[1]-.24,Ue[2]+.02],bmax:[.04,Ue[1]-.02,Ue[2]+.2],h:.0029*r,F:6,rigidBone:"jaw"}],o=[[{name:"body",part:"body",bmin:[-.26,-.01,-.84],bmax:[.26,1.3,.66],h:.0064*r,F:4,clip:(c,l,u)=>Vs(c,l,u)<i}],a];if(e.antlers){let c=eb(e.antlers);o.push([{name:"antler",part:"antler",...c,h:.0035*Math.pow(r,.85),F:6,rigidBone:"head"}])}return{jobs:o,fade(c,l,u,h,f){let p=Vs(c,l,u);if(h==="body")return 1-M(-i,i,p);if(h==="head"){let d=M(-i,i,p);if(s.length){let m=tb(c,l,u);d*=f?m:1-m}return d}return 1}}}var Bd,sr,Vs,wi,yc=qt(()=>{no();$r();De();de();Bd=Ps(),sr={c:[0,Bd.occiput[1]-.1,Bd.occiput[2]-.02],d:T([0,1,.35]),band:.013},Vs=(t,e,n)=>(t-sr.c[0])*sr.d[0]+(e-sr.c[1])*sr.d[1]+(n-sr.c[2])*sr.d[2],wi={R:.024,B:.004,h:9e-4,centres:[1,-1].map(t=>_e(zs,Ue,t).c)}});function hb(t){let e=_c[t.age==="juvenile"?"fawn":t.coat]||_c.winter,n=t.coatShade||0,i=t.coatLightness||0,r=a=>{let o=bt(a);return[o[0]*(1+.07*n+i),o[1]*(1+.01*n+i),o[2]*(1-.08*n+i)]},s={};for(let a of["body","dorsal","side","head","forehead","face","legs"])s[a]=r(e[a]);return s.fur=e.fur,s.white=bt(ib),s.spot=bt(rb),s.nose=bt(sb),s.band=bt(ab),s.hoof=bt(ob),s.earRim=bt(cb),s.earIn=bt(lb),s}function zd(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,regionNames:a,weights:o,nV:c,params:l,lists:u}=t,{BONES:h}=n,f=n.J,p=Ie(4243+(l.coatSeed||0)),d=hb(l),m=l.age==="juvenile",b=l.sex==="male"&&!m,{dominant:y,axialS:_,skinIndex:g,skinWeight:A,limbMember:k}=o,S=o.axialLengths,R=j=>[i[j*3],i[j*3+1],i[j*3+2]],I=j=>[r[j*3],r[j*3+1],r[j*3+2]],C=S[1],w=S[3],X=S[8],P=e.prims.filter(j=>j.tag==="eyesocket"),tt=e.forPart("jaw"),z=e.forPart("body").filter(j=>j.bone==="head"&&!j.carve),Q=e.prims.filter(j=>j.tag==="nostril"),at=e.prims.filter(j=>j.tag==="preorbital"),ut=h.map(j=>/^(scapula|humerus|radius|metacarpus|fpaw|fhoof|femur|tibia|metatarsus|hpaw|hhoof)/.test(j.name)),pt=j=>j.startsWith("tail")?+j.slice(4):-1,Ct=j=>{let K=G(j,Ue);return[K[0],zt(K,Bn),zt(K,sn)]},B=a.map(j=>j),xt=B.indexOf("jaw"),mt=B.indexOf("antler"),H=B.indexOf("head"),lt=new Array(c);for(let j=0;j<c;j++){let K=u[j],Z=R(j),V=1e9,wt="";for(let W of K){if(W.carve)continue;let It=Gt.dist(W,Z[0],Z[1],Z[2]);It<V&&(V=It,wt=W.tag)}lt[j]=wt}let _t=new Uint8Array(c),ft=new Float32Array(c),U=new Int16Array(c).fill(-1);for(let j=0;j<c;j++){let K=h[y[j]].name,Z=R(j),V=-1,wt=0;for(let It=0;It<4;It++){let D=g[j*4+It],F=A[j*4+It];ut[D]&&F>wt&&(wt=F,V=D)}U[j]=V,ft[j]=V>=0?M(.15,.85,k[j]):0;let W=pt(K);s[j]===mt?_t[j]=8:s[j]===xt?_t[j]=6:K.startsWith("ear")?_t[j]=5:W>=0&&_[j]>X+.01||lt[j]==="tail"?_t[j]=4:_[j]<C+.01||s[j]===H&&Vs(Z[0],Z[1],Z[2])>.015?_t[j]=2:_[j]<w?_t[j]=1:_t[j]=0,_t[j]>=2&&(ft[j]=0)}let N=j=>{let K=h[y[j]],Z=T(G(K.tail,K.head)),wt=T(Kt([1,0,0],Z));return zt(I(j),wt)},Rt=nb(Ye([0,-.068,-.045]),[0,.64,.39],.45),At=T([0,-.35,1]),Ft=(j,K,Z,V)=>zt(K,At)<.1?1:Math.hypot(j[0]/Z,(j[1]-Rt[1])/V,(j[2]-Rt[2])/.06)*.03-.03,v=j=>{let K=R(j),Z=_t[j],V=I(j),wt=(pe(K[0]*70,K[1]*70,K[2]*70,2)-.5)*.012,W=1;if(Z===2||Z===6){let It=Ct(K),D=Math.abs(It[0]);Z===6&&(W=-.006);let F=Math.max(Math.abs(It[2]-.158)-.011-.004*M(0,-.03,It[1]),-.03-It[1]);W=Math.min(W,F),It[1]<-.036&&It[2]>.12&&(W=Math.min(W,(It[1]+.036)*.5-.002));for(let it of P){let St=Gt.dist(it,K[0],K[1],K[2]);W=Math.min(W,Math.abs(St+5e-4)-.0075)}return W=Math.min(W,Ft(K,V,.034,.04)),D>.05&&It[2]<.1&&(W=Math.max(W,.02)),W+wt*.5}if(Z===1||Z===0){W=Math.min(W,Ft(K,V,.036,.045));let It=Z===0?K[1]-(.5+.05*M(.1,gn(-.35),K[2])+.06*M(gn(-.2),gn(-.45),K[2]))+.06*(V[1]+.5)+.12*M(.1,.24,K[2]):1;ft[j]<.5&&(W=Math.min(W,It)),Z===0&&K[2]<gn(-.5)&&(W=Math.min(W,Math.abs(K[0])-.04*M(.72,.6,K[1])+(K[1]>.72?1:0)));let D=ft[j];if(D>0){let F=K[0]>=0?1:-1,it=V[0]*F,St=h[U[j]].name,q=/femur|tibia|metatarsus|hpaw|hhoof/.test(St),rt=q?.5:.26,ct=q?.36:.12,J=it+.35;W=Math.min(W,Dt(1,J*.05,D)+(K[1]>rt?(K[1]-rt)*.5:0)+(K[1]<ct?(ct-K[1])*.5:0)),/metacarpus|metatarsus|fpaw|hpaw/.test(St)&&K[1]<.075&&K[1]>.035&&(W=Math.min(W,.012-(.075-K[1])*.5*M(-.2,.3,V[2])))}return W+wt}if(Z===4){let It=N(j);return Math.min(It+.25,.012-Math.abs(V[0])*.02)+wt*.5}return 1},O=null;m&&(O=wa({pos:i,nrm:r,nV:c,R:p,cell:.05,spacing:2.6,gap:.006,radius:j=>{let K=R(j),Z=I(j);if(_t[j]>0||ft[j]>.3||Z[1]<0||K[2]<gn(-.52)||K[2]>.3)return 0;let V=Math.abs(K[0]),wt=Math.min(Math.abs(V-.035),Math.abs(V-.075));return K[1]<.66||wt>.012&&p()<.55?0:.006+.002*p()}}));let ot=new Float32Array(c*3),nt=[0,.03,.02];for(let j=0;j<c;j++){let K=R(j),Z=I(j),V=_t[j],wt=h[y[j]],W;if(V===5||V===8)W=T(G(wt.tail,wt.head));else if(V===2||V===6){let D=Ct(K),F=[D[0]-nt[0],(D[1]-nt[1])*.4-.04,D[2]-nt[2]+.05];W=T(E($(Bn,F[1]),E($(sn,F[2]),[F[0],0,0]))),D[2]<-.06&&(W=T(E(W,[0,-.6,-.8])))}else if(V===4)W=T(G(wt.tail,wt.head)),W=T(E(W,[0,0,0]));else{let D=o.segT[j*2]|0,F=n.AXIAL.points[D],it=n.AXIAL.points[Math.min(D+1,n.AXIAL.points.length-1)];W=T(G(it,F)),V===0&&(W=T(E(W,[0,-.45*Math.abs(Z[0]),0]))),V===1&&(W=T(E(W,[0,-.6,.05])));let St=ft[j];if(St>0&&U[j]>=0){let q=h[U[j]],rt=T(G(q.tail,q.head));/hoof/.test(q.name)?rt=[0,-1,.1]:rt=T(E(rt,[0,-.3,0])),W=T(E($(W,1-St),$(rt,St)))}}let It=G(W,$(Z,zt(W,Z)));ye(It)<1e-4&&(It=Kt(Z,[1,0,0])),It=T(It),ot[j*3]=It[0],ot[j*3+1]=It[1],ot[j*3+2]=It[2]}let Mt=l.antlers,Lt=Mt?[1,-1].map(j=>Ye([Mt.burr[0]*j,Mt.burr[1],Mt.burr[2]])):[],Yt=new Float32Array(c).fill(1),yt=new Float32Array(c),Vt=new Float32Array(c*3),Xt=new Float32Array(c).fill(1),vt=new Float32Array(c),ht=new Float32Array(c*4),Nt=new Float32Array(c*4),Y=d.fur;for(let j=0;j<c;j++){let K=R(j),Z=I(j),V=_t[j],wt=lt[j],W,It=kt.FUR,D=Y,F=1,it=.5,St=v(j),q=U[j],rt=q>=0?h[q].name:"";if(V===0||V===1){let Et=te(Z[1],-1,1);W=et(d.body,d.dorsal,M(.35,.95,Et)*.85),W=et(W,d.side,M(0,-.6,Et)*.6),V===1&&(W=et(W,d.head,.25)),D=Y*(V===1?1.1:1),V===0&&K[2]>.3&&K[1]<.66&&(W=et(W,d.dorsal,.35*M(.3,.42,K[2])));let Pt=ft[j];if(Pt>0){let Jt=et(W,d.legs,M(.55,.3,K[1]));if(K[1]<.35&&(Jt=et(Jt,d.dorsal,.25*M(.1,.8,Z[2]))),W=et(W,Jt,Pt),D=Dt(D,Dt(.004,Y*.8,M(.2,.55,K[1])),Pt),/tibia|metatarsus/.test(rt)){let ce=K[0]>=0?1:-1,jt=f["hock"+h[q].side],ie=Math.hypot((K[1]-jt[1]-.015)/.028,(K[2]-jt[2]+.012)/.02);ie<1.2&&Z[0]*ce<-.2&&(W=et(W,b?bt(3023384):bt(6968384),M(1.2,.7,ie)),D=Math.max(D,.02*M(1.2,.5,ie)));let ne=Math.hypot((K[1]-(jt[1]-.12))/.018,(K[2]-jt[2]-.004)/.012);ne<1.3&&Z[0]*ce>.3&&(W=et(W,ne<.7?bt(4864554):bt(14209216),M(1.3,.9,ne)),D=Math.max(D,.012))}}let Bt=/hoof|paw/.test(rt)?f[(rt[0]==="f"?"fcoffin":"hcoffin")+h[q].side]:null;Bt&&db.has(wt)&&(wt==="dewclaw"||K[1]<Bt[1]+.006+.35*(K[2]-Bt[2]))&&(It=kt.KERATIN,D=0,it=.5,W=d.hoof,wt==="heelbulb"&&(W=et(W,bt(3814448),.5)),St=1)}else if(V===4){let Et=N(j);W=et(d.dorsal,d.body,M(.3,.9,Math.abs(Z[0]))),D=.02+.03*M(.2,.9,Math.abs(Z[0]))+.015*M(.2,-.5,Et),pt(h[y[j]].name)>=4&&(W=et(W,bt(3812384),.4*M(.2,.9,Et)))}else if(V===5){let Et=e.prims.find(ie=>ie.tag==="ear"&&ie.bone===(K[0]>0?"earL":"earR")),Pt=[Et.P[9],Et.P[10],Et.P[11]],Bt=zt(Z,Pt);W=et(d.head,d.face,.4),D=.005;let Jt=h[y[j]],se=T(G(Jt.tail,Jt.head)),ce=zt(G(K,Jt.head),se)/Math.max(1e-4,ye(G(Jt.tail,Jt.head))),jt=1-Math.abs(Bt);W=et(W,d.earRim,M(.55,.9,jt)*.7+.5*M(.8,1,ce)),Bt>.25&&(D=.011*M(.95,.5,ce),W=et(W,d.earIn,M(.25,.6,Bt)*.85*M(1,.75,ce)))}else if(V===8){It=kt.KERATIN,D=0,it=.35;let Et=1e9;for(let se of Lt)Et=Math.min(Et,ye(G(K,se)));let Pt=M(.02,.01,Gt.evalList(e.forPart("antler").filter(se=>se.tag==="tine"||se.tag==="beam"),K[0],K[1],K[2])+.012);W=et(bt(Ws.burr),bt(Ws.beam),M(.012,.05,Et));let Bt=M(.1,.35,Et);W=et(W,bt(Ws.tip),Bt*.45),wt==="tine"&&(W=et(W,bt(Ws.tip),.2)),Mt&&Mt.velvet&&(It=kt.FUR,D=.003,W=bt(Ws.velvet),it=.3);let Jt=ge(K[0]*300,K[1]*90,K[2]*300);W=$(W,.85+.3*Jt),St=1}else{let Et=Ct(K);W=et(d.head,d.face,M(-.02,.1,Et[2])*.6),D=.0045;let Pt=M(.015,.035,Et[1])*M(.09,0,Et[2])*M(-.1,-.04,Et[2]);if(W=et(W,d.forehead,Pt*(b?.9:.55)),W=et(W,d.forehead,M(.012,.024,Et[1])*M(.02,.1,Et[2])*M(.17,.12,Et[2])*.35*M(.02,0,Math.abs(Et[0]))),Et[2]<-.07&&(W=et(W,d.body,M(-.07,-.11,Et[2]))),Et[2]>.168&&Et[1]>-.03&&wt!=="upperlip"||wt==="nose"&&Et[2]>.16){let Bt=M(.168,.176,Et[2]);Bt>.5?(It=kt.NOSE,D=0,W=d.nose,it=.8,St=1):W=et(W,d.band,Bt*2)}if(V===6||Et[1]<-.035){let Bt=Math.hypot((Math.abs(Et[0])-.014)/.01,(Et[2]-.145)/.014);Bt<1&&Math.abs(Et[0])>.006&&(W=et(W,d.band,M(1,.6,Bt)),St=Math.max(St,.004))}for(let Bt of P){let Jt=Gt.dist(Bt,K[0],K[1],K[2]);Math.abs(Jt)<.0035&&(F=Math.min(F,Math.abs(Jt)-.002)),Math.abs(Jt)<.0014?(It=kt.DARK_SKIN,D=0,St=Math.max(St,.003)):Math.abs(Jt)<.0035&&(D=Math.min(D,.0015))}for(let Bt of at){let Jt=Gt.dist(Bt,K[0],K[1],K[2]);Jt<.003&&(W=bt(3024418),D=.001,F=Math.min(F,Jt-.002),St=Math.max(St,.003))}for(let Bt of Q){let Jt=Gt.dist(Bt,K[0],K[1],K[2]);Jt<.0025&&(It=kt.NOSE,W=d.nose,D=0,F=Math.min(F,Jt-.0015),St=1)}if(V!==6){let Bt=Gt.evalList(tt,K[0],K[1],K[2]);Bt<.0012&&Et[2]>.1?(It=kt.MOUTH,D=0,St=1):Bt<.0035&&Et[2]>.1&&(F=Math.min(F,Bt-.0028),D=Math.min(D,.0015))}else{let Bt=Gt.evalList(z,K[0],K[1],K[2]);Bt<0?(It=kt.MOUTH,D=0,St=1):Bt<.003&&(F=Math.min(F,Bt-.0025),D=Math.min(D,.0015))}Et[2]>.13&&(D=Math.min(D,.003))}let ct=.02,J=d.white,gt=1,dt=ct;if(It===kt.FUR&&V!==8&&(dt=Math.min(ct,St)),O&&(V===0||V===1)&&It===kt.FUR){let[Et]=Ta(O,K,Z,1+.2*(ge(K[0]*60,K[1]*60,K[2]*60)-.5));Et<dt&&(dt=Math.min(ct,Et),J=d.spot,gt=.92)}dt<0&&It===kt.FUR&&V!==2&&V!==6&&(D=Math.max(D,V===4?D:Y*1.3));let Ot=pe(K[0]*7,K[1]*7,K[2]*7,3)-.5;It===kt.FUR&&V!==8&&(W=[W[0]*(1+.14*Ot),W[1]*(1+.12*Ot),W[2]*(1+.1*Ot)]),Yt[j]=dt,yt[j]=gt,Vt[j*3]=J[0],Vt[j*3+1]=J[1],Vt[j*3+2]=J[2],Xt[j]=F,vt[j]=D,ht[j*4]=W[0],ht[j*4+1]=W[1],ht[j*4+2]=W[2],ht[j*4+3]=It,Nt[j*4]=it}Fn(vt,o.neighbors,2,j=>ht[j*4+3]!==kt.FUR);let st=new Float32Array(c*4);for(let j=0;j<c;j++)st[j*4]=Vt[j*3],st[j*4+1]=Vt[j*3+1],st[j*4+2]=Vt[j*3+2],st[j*4+3]=yt[j];return{comb:ot,tint:ht,pattern:Yt,mark:Xt,furLen:vt,patternColor:st,surf:Nt,stats:{spots:O?O.spots.length:0},region:_t,ventral:new Float32Array(c)}}var nb,_c,ib,rb,sb,ab,ob,cb,lb,Ws,db,Hd=qt(()=>{$r();yc();qe();de();Be();nb=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],_c={summer:{body:10121040,dorsal:8542782,side:11042398,head:9333840,forehead:6834740,face:9337448,legs:10386524,fur:.007},winter:{body:9995888,dorsal:8022614,side:11048831,head:9602677,forehead:6574656,face:10722708,legs:10390126,fur:.012},fawn:{body:9658430,dorsal:8146996,side:10513996,head:9201222,forehead:7227952,face:9204834,legs:10122838,fur:.008}},ib=15723232,rb=15656144,sb=1710618,ab=1972760,ob=2499104,cb=3812902,lb=15591388,Ws={burr:6179382,beam:8283728,tip:14208180,velvet:7033925};db=new Set(["hoof","heelbulb","dewclaw"])});function ro(t){return t._deer||(t._deer={ear:[{sw:0,v:0,target:0,tNext:.4},{sw:0,v:0,target:0,tNext:1.1}],alarm:0,flag:0,flagV:0,flagT:0,idleT:6+t.rand()*6,graze:{checkIn:2+t.rand()*3,t:-1,dur:2,look:new Wt},flee:null,dirs:null}),t._deer}function fb(t){let e=ub.occiput,n=[];for(let i of Hs(t)){for(let r=2;r<i.beam.length;r+=2)n.push(i.beam[r]);n.push(i.beam[i.beam.length-1]);for(let r of i.tines)n.push(r.pts[r.pts.length-1],r.pts[Math.floor(r.pts.length/2)])}return n.map(i=>new Wt(i[0]-e[0],i[1]-e[1],i[2]-e[2]))}function gb(t,e,n){let i=t.params.antlers;if(!i)return;let r=t.cfg,s=t.bone.head;if(!s||!t.bindQ||!t.bindQ.head||t.lod>=2&&t.P.groundW<.01&&!(e.aLift>0))return;e.aPts||(e.aPts=fb(i),e.aLift=0,e.aReach=Math.max(...e.aPts.map(p=>p.length())));let a=Ut().setFromMatrixPosition(s.matrixWorld),o=r.s;if(a.y-t.terrainH(a.x,a.z)>e.aReach*o+.05&&e.aLift<1e-4)return;Wd.setFromRotationMatrix(s.matrixWorld).multiply(pb.copy(t.bindQ.head).invert());let c=0,l=null,u=0,h=(i.base*.8+.01)*o;for(let p of e.aPts){let d=Ut().copy(p).multiplyScalar(o).applyQuaternion(Wd),m=Ut().copy(a).add(d),b=t.terrainH(m.x,m.z)+h-m.y;if(b<=u)continue;let y=Math.hypot(d.x,d.z);y<.001||(u=b,l=Ut().crossVectors(d,Ut(0,1,0)).normalize(),c=Math.asin(Zt(b/Math.max(y,b+.001),0,1))*1.05)}if(e.aLift=c>e.aLift?c:Math.max(c,e.aLift-n*1.2),l)e.aAx=(e.aAx||new Wt).copy(l);else{if(e.aLift<1e-4)return;l=e.aAx||Ut(1,0,0)}if(e.aLift<1e-4)return;let f=Ce(e.aAx,e.aLift);for(let p of["head","jaw","earL","earR"]){let d=t.bone[p];if(!d)continue;let m=Ut().setFromMatrixPosition(d.matrixWorld).sub(a).applyQuaternion(f).add(a);Qr.setFromRotationMatrix(d.matrixWorld).premultiply(f),d.matrixWorld.compose(m,Qr,Gd)}}function xb(t,e){let n=ro(t),i=t.P,r=t.cfg;gb(t,n,e);let s=1-i.eyelid;if(r.hasEars&&t.lod<2){let b=Zt(n.alarm+(i.lookW>0&&i.look?.3:0),0,1);for(let y=0;y<2;y++){let _=n.ear[y],g=y===0?1:-1,A=y===0?t.bone.earL:t.bone.earR;if(!A)continue;if(_.tNext-=e*(1+1.5*b),_.tNext<=0){_.tNext=.6+t.rand()*2.4;let C=t.rand();_.target=C<.25?-.25*g:C<.5?0:(.3+.9*t.rand())*g}let k=_.target*s*(1-Zt(i.earFlat,0,1)),S=14;if(_.v+=(S*S*(k-_.sw)-2*S*_.v)*e,_.sw+=_.v*e,Math.abs(_.sw)<1e-4)continue;let R=Ut().setFromMatrixPosition(A.matrixWorld);Qr.setFromRotationMatrix(A.matrixWorld);let I=Ut(0,1,0).applyQuaternion(Qr);Qr.premultiply(Ce(I,_.sw)),A.matrixWorld.compose(R,Qr,Gd)}}let a=n.flag;if(a<.001)return;let o=t.tail,c=o.n,l=t.fr,u=Ut(0,1,0).applyQuaternion(l.qPel),h=Ut(0,0,-1).applyQuaternion(l.qPel),f=Ut(1,0,0).applyQuaternion(l.qPel),p=Ut().copy(f),d=Ut().copy(o.p[0]),m=t.lod>=2?0:Math.sin(t.time*be*1.3)*.35;for(let b=0;b<c;b++){let y=b/Math.max(1,c-1),_=$t(.95,1.75,Math.pow(y,.8)),g=Ut().subVectors(o.p[b+1],o.p[b]).normalize(),A=g.dot(h),k=g.dot(u),S=g.dot(f),R=Math.atan2(k,A),I=R+(_-R)*a,C=S*(1-a)+m*y*.5*a,w=Math.sqrt(Math.max(0,1-C*C)),X=Ut().copy(h).multiplyScalar(Math.cos(I)*w).addScaledVector(u,Math.sin(I)*w).addScaledVector(f,C).normalize(),P=Ut().copy(d);d.addScaledVector(X,o.len[b]),p.addScaledVector(X,-p.dot(X)).normalize(),t.setBoneF(t.tailNames[b],P,X,p)}}function bb(t,e,n){let i=n.engine,r=ro(i),s=i.cfg,a=1/s.unit,o=i.speed/s.sq,c=L(4.2,6.5,o)*t.gaitW;for(let y of n.oneshots)y.stopping&&y.w<.3||(y.name==="hit"||y.name==="flee"||y.name==="jump"?c=1:y.name==="stomp"?c=Math.max(c,L(.6,1.2,y.t)*.9):y.name==="attack"&&(c=Math.max(c,.6)));i.air.active&&(c=1),i.input.alarm&&(c=1),r.alarm=c>r.alarm?c:Math.max(c,r.alarm-e*.5);let l=n.postures.reduce((y,_)=>Math.max(y,_.w),0),u=Zt(r.alarm,0,1)*(1-l),h=u>r.flag?9:5;r.flagV+=(h*h*(u-r.flag)-2*h*r.flagV)*e,r.flag=Zt(r.flag+r.flagV*e,0,1),r.flag>.3&&(x(t,"earFlat",.25,L(5,9,o)*r.flag),x(t,"tailIdle",0,r.flag));let f=i.gait,p=L(.12,.6,o)*(1-L(1.4,1.9,o))*t.gaitW;if(p>.001){let y=i.phase-f.off[0],_=.5+.5*Math.cos(4*Math.PI*(y-.1));t.headRaise-=.03*a*p*_,t.headPitch+=.05*p*(_-.5)}let d=n.oneshots.find(y=>y.name==="eat"||y.name==="drink"),m=r.graze;if(d&&!d.stopping&&d.w>.9){if(m.t<0&&(m.checkIn-=e,m.checkIn<=0)){m.t=0,m.dur=1.4+i.rand()*1.8;let y=i.heading+(i.rand()-.5)*2.6,_=10*s.k;m.look.set(i.pos.x+Math.sin(y)*_,i.pos.y+.8*s.s,i.pos.z+Math.cos(y)*_)}}else d||(m.t=-1,m.checkIn=1.5+i.rand()*2);if(m.t>=0&&(m.t+=e,m.t>m.dur&&(m.t=-1,m.checkIn=(d&&d.name==="drink"?3:2.2)+i.rand()*4)),m.t>=0&&d){let y=Gs(L(0,.35,m.t)*(1-L(m.dur-.45,m.dur,m.t)))*Gs(d.w);x(t,"headW",0,y),x(t,"headReach",0,y),x(t,"headPitch",-.05,y),x(t,"headYaw",0,y),x(t,"headOmega",1.4,y),x(t,"headRaise",.02*a,y),t.look=m.look,x(t,"lookW",1,y),x(t,"earFlat",-.12,y),x(t,"earTwitch",.3,y),d.name==="eat"?x(t,"jaw",.05+.05*Math.max(0,Math.sin(m.t*7.5)),y):x(t,"jaw",.02,y)}let b=r.flee;b&&(b.t+=e,b.t>=b.dur?r.flee=null:(b.next-=e,b.next<=0&&(b.side=-b.side,b.next=.9+i.rand()*.7),i.wantSpeed=Math.max(i.wantSpeed,b.speed*s.sq*L(0,.4,b.t)),i.wantHeading=b.h0+b.side*b.amp*L(.5,1.2,b.t)));for(let y of n.postures){if(y.name!=="sleep")continue;let _=Gs(Zt(y.w,0,1))*L(1,3,y.t);x(t,"roll",y.side*.1,_),x(t,"bend",y.side*.45,_),x(t,"tailCurl",0,_),x(t,"tailSide",y.side*.3,_),x(t,"earFlat",.6,_)}for(let y of n.postures){if(y.name!=="death")continue;let _=Gs(Zt(y.w,0,1))*L(.3,1,y.t);x(t,"earFlat",1,_),x(t,"earTwitch",0,_),i.params.antlers?(x(t,"headRoll",0,_),x(t,"headPitch",.05,_),t.headPos.y+=.09*s.s*_):t.headPos.y+=.018*s.s*_}if(n.oneshots.some(y=>!y.stopping&&y.name!=="eat"&&y.name!=="drink"&&y.name!=="hit"))for(let y of n.oneshots)(y.name==="eat"||y.name==="drink")&&(y.stopping=!0);if(i.idleVariants!==!1&&n.idle.w>.98&&!Vd(n)&&!i.input.look&&!i.input.follow){if(r.idleT-=e,r.idleT<=0){r.idleT=7+i.rand()*9;let y=i.rand();y<.35?n.play("stomp"):y<.7&&n.play("alert")}}else Vd(n)&&(r.idleT=Math.max(r.idleT,4))}function Mc(t){return{...t,kind:"posture",apply(e,n,i,r){let s=Zt(i.t-(i.ts??i.t),0,.1);i.ts=i.t,i.shift=i.target>0?0:Math.min(.3,(i.shift||0)+s*.8);let a=Zt((n-i.shift)/(1-i.shift),0,1);t.apply(e,a,i,r)}}}function Ab(t){let e=Mc(t);return{...e,apply(n,i,r,s){e.apply(n,i,r,s);let a=1/s.engine.cfg.unit,o=Gs(Zt(i,0,1))*L(.6,1.6,r.t);x(n,"headRaise",.06*a,o),x(n,"headPitch",-.1,o),x(n,"earFlat",-.15,o),x(n,"earTwitch",.6,o),x(n,"tailIdle",.4,o)}}}var Qr,Gd,Gs,Vd,ub,Wd,pb,mb,yb,_b,Mb,io,vb,Sb,wb,Tb,Xd,qd=qt(()=>{Kn();ai();gi();no();$r();Qr=new we,Gd=new Wt(1,1,1),Gs=t=>t*t*(3-2*t);Vd=t=>t.postures.length>0||t.oneshots.some(e=>!e.stopping),ub=Ps();Wd=new we,pb=new we,mb=new Ze;yb={kind:"oneshot",fade:.25,start(t,e){let n=e.engine;t.leg=t.opts.leg??(n.rand()<.5?0:1);let i=t.opts.count??(n.rand()<.5?2:3);t.hits=Array.from({length:i},(a,o)=>1.15+o*.42),t.done=t.hits.map(()=>!1),t.dur=t.hits[i-1]+.75;let r=n.heading+(n.rand()-.5)*1.2,s=8*n.cfg.k;t.look=t.opts.target?t.opts.target.clone():new Wt(n.pos.x+Math.sin(r)*s,n.pos.y+.6*n.cfg.s,n.pos.z+Math.cos(r)*s)},update(t,e,n){let i=n.engine;return t.hits.forEach((r,s)=>{if(!t.done[s]&&t.t>=r){t.done[s]=!0;let a=i.legs[t.leg];i.emit("footstep",{foot:a.def.key,position:a.plant.clone(),speed:0,strength:1,stomp:!0})}}),t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=r.cfg.s,a=1/r.cfg.unit,o=n.t;x(t,"gaitW",0,e),x(t,"legGait",0,e),t.look=n.look,x(t,"lookW",1,e),x(t,"earFlat",-.15,e),x(t,"earTwitch",.2,e),x(t,"headRaise",.035*a,e);let c=Math.sin(Math.PI*Zt((o-.25)/.6,0,1));x(t,"headRaise",-.22*a,e*c*c),x(t,"headPitch",.35,e*c),x(t,"lookW",0,e*c);let l=0;for(let p of n.hits)l=Math.max(l,L(p-.3,p-.1,o)*(1-L(p-.07,p,o)));let u=r.legs[n.leg],h=e*L(.8,.95,o)*(1-L(n.hits[n.hits.length-1],n.hits[n.hits.length-1]+.3,o)),f=Ut().copy(u.plant);f.y+=.13*s*l,f.addScaledVector(r.forward(r.heading,Ut()),.02*s*l),t.legs[n.leg].target.copy(f),fe(t,n.leg,"reach",1,h),x(t,"dropF",.04+.05*(1-l),h)}},_b={kind:"oneshot",fade:.35,start(t,e){let n=e.engine;t.dur=t.opts.duration??2.5+n.rand()*2;let i=n.heading+(n.rand()-.5)*2,r=12*n.cfg.k;t.look=t.opts.target?t.opts.target.clone():new Wt(n.pos.x+Math.sin(i)*r,n.pos.y+.5*n.cfg.s,n.pos.z+Math.cos(i)*r)},update(t){return t.t>=t.dur},apply(t,e,n,i){let r=1/i.engine.cfg.unit,s=e*L(0,.3,n.t);x(t,"headRaise",.07*r,s),x(t,"neckReach",-.02*r,s),x(t,"headPitch",-.12,s),t.look=n.look,x(t,"lookW",1,s),x(t,"earFlat",-.2,s),x(t,"earTwitch",.2,s),x(t,"tailLift",.35,s),x(t,"breathRate",1.4,s)}},Mb={kind:"oneshot",fade:.25,start(t,e){let n=e.engine,i=ro(n);t.dur=t.opts.duration??4;let r=n.heading;t.opts.from&&(r=Math.atan2(n.pos.x-t.opts.from.x,n.pos.z-t.opts.from.z)),t.opts.heading!==void 0&&(r=t.opts.heading),i.flee={t:0,dur:t.dur,h0:r,side:n.rand()<.5?-1:1,next:1,amp:.35,speed:t.opts.speed??(n.cfg.gears.bound||11*n.cfg.sq)/n.cfg.sq}},update(t,e,n){return t.t>=t.dur?(ro(n.engine).flee=null,!0):!1},apply(t,e){x(t,"earFlat",.5,e)}},io=[.5,.66,.82,.98],vb={...ue.attack,kind:"oneshot",needsStand:!0,start(t,e){let n=e.engine,i=L(1.5,4,n.speed/n.cfg.sk),r=t.opts.style||(n.params.antlers?"antler":"strike");if(t.strikeMode=r!=="antler"&&i<.3,t.strikeMode){t.style="strike",t.dur=1.72,t.run=i,t.hits=io.map(()=>!1),t.target=t.opts.target?t.opts.target.clone():null;return}t.tune={...t.tune,style:"headbutt"},ue.attack.start.call(this,t,e)},update(t,e,n){if(!t.strikeMode)return ue.attack.update.call(this,t,e,n);let i=n.engine;return io.forEach((r,s)=>{if(!t.hits[s]&&t.t>=r+.08){t.hits[s]=!0;let a=i.legs[s&1],o=new Wt().setFromMatrixPosition(i.bone["fhoof"+a.def.S].matrixWorld),c=t.target?t.target.clone().sub(i.pos).setY(0).normalize():i.forward(i.heading,new Wt);i.emit("attackHit",{position:o,direction:c,style:"strike"})}}),t.t>=t.dur},apply(t,e,n,i){let r=n.t;if(!n.strikeMode){ue.attack.apply.call(this,t,e,n,i);let h=L(0,.35,r)*(1-L(.75,1.1,r)),f=L(.35,.55,r)*(1-L(.65,1,r));x(t,"headPitch",.95,h*e),x(t,"headRoll",.2*Math.sin((r-.4)*8),f*e),x(t,"earFlat",1,e),t.fwd*=1-.65*e;return}let s=i.engine,a=s.cfg;n.target&&(t.look=n.target,x(t,"lookW",1,e)),x(t,"earFlat",1,e*L(0,.15,r)),x(t,"earTwitch",0,e);let o=L(.05,.42,r)*(1-L(1.05,1.42,r)),c=Math.min(1,L(0,.2,r)*(1-L(1.5,1.7,r)));x(t,"gaitW",0,c*e),x(t,"legGait",0,c*e),x(t,"dropF",-1,o*e),x(t,"dropH",.22,o*e),x(t,"headRaise",.03/a.unit,o*e);let l=s.forward(s.heading,Ut()),u=s.left(s.heading,Ut());for(let h=0;h<2;h++){let f=s.legs[h],p=f.def,d=0;for(let _=h;_<io.length;_+=2)d=Math.max(d,Math.pow(Math.sin(Math.PI*Zt((r-io[_]+.06)/.22,0,1)),2));fe(t,h,"tuck",1,o*(1-d)*e),t.legs[h].extend=.2;let m=Ut().copy(s.fr.shC).addScaledVector(l,.42*p.len).addScaledVector(u,p.s*p.cx);m.y-=.55*p.len;let b=d*o*e,y=(1-o)*c*e;t.legs[h].target.copy(f.plant).lerp(m,b/Math.max(.001,b+y)),fe(t,h,"reach",1,Math.max(b,y))}}},Sb={...ue.jump,kind:"oneshot",airborne:!0,start(t,e){let n=t.opts,i=t.tune||{};if(n.height||n.distance){let r=n.height??i.height,s=i.height?r/i.height:1;t.tune={...i,height:r,distance:n.distance??(i.distance??3.8)*Math.sqrt(s)*(s>1?1.3:1)}}ue.jump.start.call(this,t,e)},apply(t,e,n,i){if(ue.jump.apply.call(this,t,e,n,i),n.phase==="air"){let r=L(0,.26,n.t-n.tAir),s=2*n.vy/9.81,a=Zt((n.t-n.tAir)/s,0,1),o=L(.62,.92,a);t.legs.forEach((c,l)=>{c.tuck=Math.min(c.tuck,r)*(1-(l<2?.75:.35)*o)})}}},wb={...ue.hit,kind:"oneshot"};Tb={...He.death,kind:"posture",apply(t,e,n,i){He.death.apply(t,e,n,i);let r=n.t,s=Zt((r-.3)/.55,0,1),a=s*s;for(let o=0;o<4;o++)fe(t,o,"fold",0,e*(1-a)),t.legs[o].side*=L(.6,1.15,r)}};Xd={pose:xb,update:bb,actions:{stomp:yb,alert:_b,flee:Mb,attack:vb,hit:wb,jump:Sb,death:Tb,lie:Mc(He.lie),sit:Ab(He.lie),sleep:Mc(He.sleep)}}});var Yi,Yd,jd=qt(()=>{qd();Yi=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s}),Yd={maxSpeed:13.5,accel:[4.5,6.5],decel:8,turnRate:1.5,latAccelMax:5,gears:{walk:1.1,trot:2.9,gallop:7,bound:11.5},gallopBlend:[3.8,7.5],gaits:[Yi("walk",0,.85,.72,[.25,.75,0,.5],{liftF:.06,liftH:.05,bobF:.015,bobH:.015,flex:0,lat:.02,fold:.7,heel:30,tail:0,drop:0}),Yi("walk",1.5,1.15,.62,[.25,.75,0,.5],{liftF:.085,liftH:.065,bobF:.03,bobH:.03,flex:0,lat:.025,fold:.9,heel:40,tail:.1,drop:.02}),Yi("trot",2.1,1.85,.45,[.51,.01,0,.5],{liftF:.12,liftH:.09,bobF:.03,bobH:.03,flex:.01,lat:0,fold:1.2,heel:50,tail:.3,drop:.03}),Yi("trot",3.8,2.15,.41,[.51,.01,0,.5],{liftF:.14,liftH:.11,bobF:.035,bobH:.035,flex:.015,lat:0,fold:1.3,heel:55,tail:.4,drop:.035}),Yi("gallop",4.8,2.35,.3,[.4,.52,0,.12],{liftF:.14,liftH:.12,bobF:.015,bobH:.04,flex:.12,lat:0,fold:1.35,heel:45,tail:.6,drop:.08}),Yi("gallop",8,2.55,.25,[.4,.52,0,.12],{liftF:.16,liftH:.14,bobF:.015,bobH:.045,flex:.17,lat:0,fold:1.4,heel:40,tail:.8,drop:.1}),Yi("bound",10,2.5,.21,[.45,.5,0,.06],{liftF:.2,liftH:.17,bobF:.02,bobH:.055,flex:.27,lat:0,fold:1.45,heel:40,tail:1,drop:.12}),Yi("bound",13.5,2.6,.18,[.45,.5,0,.06],{liftF:.22,liftH:.19,bobF:.02,bobH:.06,flex:.3,lat:0,fold:1.5,heel:40,tail:1,drop:.13})],feet:{front:{type:"unguligrade",contact:.95,curl:75,flex:4,sink:16,hoofFlex:20,swingBack:.12},hind:{type:"unguligrade",contact:.95,curl:75,flex:4,sink:10,hoofFlex:20,swingBack:.03}},stance:{width:1,gallopWidth:.8,sprawl:0,crouch:0,scuff:[10,20,0]},body:{chest:{y:.66,hh:.26,hw:.19},mid:{y:.67,hh:.22,hw:.18},pelvis:{y:.74,hh:.3,hw:.2},back:.08},head:{carriage:[[0,0,0,0],[1.2,-.07,.04,.05],[3,-.01,.02,0],[6,-.1,.08,.06],[12,-.16,.12,.1]],stab:[[0,0],[1.2,.1],[3,.4],[6,.3],[12,.35]],neckBend:45,neckPivot:.6,yaw:.9,pitchUp:.6,pitchDown:.9,mouth:"jawTip"},tail:{carriage:[[0,[-45,-62,-72,-78,-80,-80]],[1.5,[-40,-58,-68,-74,-78,-80]],[3.5,[-25,-45,-58,-66,-72,-76]],[7,[0,-20,-35,-45,-52,-58]]],stiffness:1.1,sway:4,flick:.6,wag:0,swish:.45,curl:0,balance:0,radius:[.035,.03]},ears:{rest:[0,0],mobility:1.1,speedFlatten:.35,flattenSpeeds:[5,12],twitch:1.3,prick:.55},breath:{rate:.28,amp:.006,pant:!1,pantRate:1.5,pantAmp:.015,heatSpeed:11},actions:{attack:{style:"headbutt",kick:"rear"},eat:{style:"graze",dropF:0,dropH:0,pitch:.75,ahead:.25},drink:{dropF:0,dropH:0,pitch:.7,ahead:.25},jump:{height:1.1,distance:3.8,land:[.14,.14]},sit:{down:"front",up:"hind"},lie:{down:"front",up:"hind"},sleep:{style:"curl",down:"front",up:"hind"},fold:{front:{z:-.24,k:1.5,beta:.9}}},hooks:Xd}});var Jd={};qn(Jd,{EYE_LOOK:()=>Kd,default:()=>Rb});function kb(t,e,n){let i=[.024,.042,-.022];if(e==="yearling")return t()<.6?{spike:!0,beam:.11+.07*t(),base:.0105,burr:i,seed:Math.floor(t()*1e6),points:2}:{spike:!1,beam:.2+.05*t(),base:.012,spread:.85+.1*n(),rise:1.15,curl:.8,burr:i,tines:[[.45,.07+.03*t(),.2]],seed:Math.floor(t()*1e6),points:4};let r=e==="mature",s=r?.44+.08*t():.33+.07*t(),a=[];return(r?t()<.9:t()<.6)&&a.push([.09,.04+.05*t(),.15]),a.push([.37,(r?.13:.1)+.05*t(),.3]),(r||t()<.55)&&a.push([.6,(r?.11:.08)+.04*t(),.3]),r&&t()<.65&&a.push([.8,.06+.04*t(),.25]),{spike:!1,beam:s,base:r?.022:.018,spread:(r?1.2:1.08)+.1*n(),rise:1+.12*n(),curl:1+.12*n(),burr:i,tines:a,seed:Math.floor(t()*1e6),points:2*(a.length+1)}}var Eb,Rb,Kd,Zd=qt(()=>{$r();no();yc();Hd();Be();jd();Eb=(t,e)=>{let n=t()*e.reduce((i,[,r])=>i+r,0);for(let[i,r]of e)if(n-=r,n<=0)return i;return e[e.length-1][0]};Rb={id:"deer",name:"White-tailed deer",latin:"Odocoileus virginianus",group:"hooves",plan:"quadruped",covering:"fur",variants:[{id:"summer",name:"White-tailed deer (summer coat)",latin:"Odocoileus virginianus"},{id:"winter",name:"White-tailed deer (winter coat)",latin:"Odocoileus virginianus"}],variation(t,e){let n=e.sex||(t()<.5?"male":"female"),i=e.age||(t()<.12?"juvenile":"adult"),r=i==="juvenile",s=()=>(t()+t()+t()-1.5)/1.5,a=e.variant==="summer"||e.variant==="winter"?e.variant:t()<.5?"summer":"winter",o=r?"fawn":n==="male"?Eb(t,[["yearling",30],["prime",35],["mature",35]]):"adult",c={yearling:.97,prime:1.05,mature:1.12}[o]||1,l=(n==="male"?c:.98)*(1+.04*s())*(r?.52:1),u=n==="male"&&!r?kb(t,o,s):null;u&&(u.velvet=a==="summer"&&t()<.75);let h=s();return{sex:n,age:i,ageClass:o,size:l,coat:a,antlers:u,variant:a,neck:n==="male"&&!r?(o==="mature"?.7:o==="prime"?.45:.15)*(a==="winter"?1:.5):0,coatShade:s(),coatLightness:.06*s(),coatSeed:Math.floor(t()*1e6),minThick:.004,warps:[{type:"legs",k:(1+.03*s()-.02*h)*(r?1.22:1),top:.5},{type:"length",k:(1+.03*s()+({prime:.02,mature:.04}[o]||0))*(r?.86:1),z0:-.5,z1:.35},{type:"girth",k:1+.045*h+({yearling:.02,prime:.05,mature:.08}[o]||0),cy:.68,z0:-.55,z1:.42},r?{type:"scaleAbout",c:Ue,k:1.28,r0:.1,r1:.26}:{type:"scaleAbout",c:Ue,k:1+.025*s(),r0:.2,r1:.5}]}},rig:()=>Fd(),sculpt:(t,e,n)=>Od(t,e,n),regions:Pd,coat:zd,eyeSpecs:()=>[1,-1].map(t=>({side:t,spec:zs,headOrigin:Ue,bone:"head",look:Kd})),motion:Yd,render:{markColor:bt(1841174),strandDensity:1e3,clumpDensity:1,shellScale:1,finWidth:.45}},Kd={pupil:"bar",lids:"mammal",iris:{inner:bt(1445128),mid:bt(2759184),hi:bt(4204570),outer:bt(919557)},sclera:{color:[.5,.45,.4],visible:!1},lidColor:[.02,.018,.016],pupilSize:[.12,.38]}});var ar,or,ji,$d,Qd,vc=qt(()=>{ar=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s}),or={lengths:[.19,.22,.15],tilt:46,bind:{elev:-5,pitch:0,alpha:50,elbow:95,wrist:100,bend:0,twist:0},fold:{elev:-84,pitch:2,alpha:100,elbow:152,wrist:160,bend:0,twist:0},glide:{elev:3,pitch:6,alpha:2,elbow:18,wrist:16,bend:3,twist:1},flap:{freq:2.72,amp:84,mid:4,down:.56,upFlex:30,upWrist:36,sweep:10,twist:12},power:{freq:3.2,amp:98,mid:6,down:.52,upFlex:46,upWrist:56,sweep:16,twist:16},glideShare:.6,soar:.8,fingerLift:12,groundLift:45,skin:.04},ji={primaries:[{u:.05,len:.33,width:.066,spread:78,fold:8,droop:.008},{u:.15,len:.345,width:.066,spread:70,fold:7,droop:.008},{u:.26,len:.36,width:.065,spread:62,fold:6,droop:.008},{u:.37,len:.38,width:.064,spread:54,fold:5.5,emarg:.35,droop:.008},{u:.48,len:.405,width:.062,spread:46,fold:5,emarg:.8,droop:.008},{u:.59,len:.43,width:.06,spread:38,fold:4,emarg:1,bend:2,droop:.008},{u:.7,len:.45,width:.058,spread:30,fold:3,emarg:1,bend:3,droop:.008},{u:.8,len:.45,width:.055,spread:21,fold:2,emarg:1,bend:4,droop:.008},{u:.9,len:.43,width:.052,spread:12,fold:1,emarg:1,bend:5,droop:.008},{u:1,len:.35,width:.046,spread:3,fold:.5,emarg:1,bend:5,droop:.008}],secondaries:[{u:.03,len:.32,width:.072,spread:84,fold:144},{u:.11,len:.325,width:.072,spread:86,fold:144},{u:.19,len:.325,width:.072,spread:88,fold:144.5},{u:.27,len:.325,width:.072,spread:90,fold:145},{u:.35,len:.322,width:.072,spread:92,fold:145},{u:.43,len:.318,width:.072,spread:94,fold:145.5},{u:.51,len:.312,width:.071,spread:96,fold:146},{u:.59,len:.304,width:.07,spread:99,fold:146},{u:.67,len:.295,width:.069,spread:104,fold:146.5},{u:.75,len:.29,width:.068,spread:112,fold:147},{u:.84,len:.28,width:.068,spread:124,fold:147.5},{u:.93,len:.265,width:.068,spread:140,fold:148}],rectrices:[{x:.004,len:.31,width:.075,fan:4,fold:.5,bend:0},{x:.008,len:.305,width:.074,fan:13,fold:1,bend:-1},{x:.012,len:.298,width:.073,fan:23,fold:1.5,bend:-2},{x:.016,len:.29,width:.072,fan:33,fold:2,bend:-3},{x:.02,len:.28,width:.07,fan:43,fold:2.5,bend:-4},{x:.024,len:.268,width:.068,fan:53,fold:3,bend:-5}],coverts:{primary:.32,secondary:.46,tail:.5}},$d={reach:.1,drop:.5,neck:.4,body:[.95,1,.82],back:.1,legs:.3,fan:.6},Qd={gears:{walk:.4,hop:1.1,run:2.2,fly:11.2},maxSpeed:19,ground:{maxSpeed:3,accel:[1.8,3],decel:4,turnRate:3},gaits:[ar("walk",0,.8,.74,[0,.5],{lift:.05,bob:.008,sway:.02,pitch:0,headBob:.25,wings:.05,tail:.3}),ar("walk",.35,1,.7,[0,.5],{lift:.055,bob:.01,sway:.022,pitch:-4,headBob:.25,wings:.1,tail:.4}),ar("walk",.6,1.2,.66,[0,.5],{lift:.06,bob:.012,sway:.02,pitch:-8,headBob:.2,wings:.15,tail:.4}),ar("hop",.9,1.5,.36,[0,0],{lift:.04,bob:.006,hop:.06,sway:0,pitch:-14,headBob:.1,wings:0,tail:.5}),ar("hop",1.3,1.7,.34,[0,0],{lift:.045,bob:.006,hop:.07,sway:0,pitch:-18,headBob:.05,wings:0,tail:.5}),ar("run",1.7,2.2,.46,[0,.5],{lift:.05,bob:.01,sway:.012,pitch:-20,headBob:.05,wings:0,tail:.5}),ar("run",2.8,2.6,.4,[0,.5],{lift:.055,bob:.012,sway:.01,pitch:-26,headBob:0,wings:0,tail:.5})],feet:{spread:[0,20,0,-22],curl:10,grip:1,pad:.016,toeClear:.0075,sitPad:.011,hock:.02},body:{tilt:48,belly:{y:.26,hh:.13,hw:.2}},head:{bob:.25,yaw:1.8,pitchUp:.5,pitchDown:1,saccade:1,cock:.25,jawRest:0},tail:{pitch:-4,walkBob:4,sway:4,flick:.5,fanRest:.04,soarFan:.35,flight:2.4},wing:or,feathers:ji,flight:{minSpeed:7,cruise:11.2,maxSpeed:19,climb:[2.2,-6],bankMax:45,turnRate:1.2,clearance:3,glideRatio:12,sustained:!0,legTuck:{back:.82,down:.07,side:.5},shape:$d},takeoff:{crouch:.3,jump:2.4,angle:25,beats:5,open:.8},landing:{approach:8,flare:.8,touch:1},actions:{attack:{style:"talons",mantle:1},eat:{style:"tear",rate:.8},drink:{},jump:{height:.3,distance:.8},sleep:{style:"sink"},preen:{spot:[.035,.27,.19],pitch:.9}},variants:{golden:{wing:{glide:{...or.glide,elev:3,bend:10}},flight:{shape:{...$d,reach:0}}}}}});function Lb(t,e,n,i,r){let s=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=Math.hypot(...s),o=s.map(p=>p/a),c=r[0]*o[0]+r[1]*o[1]+r[2]*o[2],l=r.map((p,d)=>p-c*o[d]),u=Math.hypot(...l);l=l.map(p=>p/u);let h=(n*n+a*a-i*i)/(2*n*a),f=Math.sqrt(Math.max(0,1-h*h));return t.map((p,d)=>p+o[d]*n*h+l[d]*n*f)}function wc(){let t=(i,r,s)=>[je[0]+i,je[1]+r,je[2]+s],e={synsacrum:Sc,tailBase:$n(-.06,.05),tailTip:null,neckBase:$n(.19,-.03),occiput:t(0,-.026,-.058),bill:t(0,-.046,.109),jawHinge:t(0,-.027,-.002),jawTip:t(0,-.04,.094),shoulderL:$n(.2,.045,.056),hipL:$n(0,.015,.055),ankleL:[.064,.108,-.03],mtpL:[.05,.016,0]};e.tailTip=[0,e.tailBase[1]-.042*Math.sin(38*Math.PI/180),e.tailBase[2]-.042*Math.cos(38*Math.PI/180)],e.kneeL=Lb(e.hipL,e.ankleL,Cb,Ib,[0,0,1]);let n=(i,r,s,a,o=!1)=>{let c=r*Math.PI/180,l=e.mtpL,u=o?[Math.sin(c),0,-Math.cos(c)]:[Math.sin(c),0,Math.cos(c)];e[`t${i}mL`]=[l[0]+u[0]*s,.011,l[2]+u[2]*s],e[`t${i}tL`]=[l[0]+u[0]*(s+a),.0085,l[2]+u[2]*(s+a)]};return n(3,3,.046,.05),n(2,-24,.036,.048),n(4,28,.037,.04),n(1,-8,.03,.05,!0),Vr(e,an,tu(1,.15),tu(1,.7),.35),Wr(e,or),Gi(e,or,ji,{bindFan:.2}),e}function nu(){let t=wc(),e=Array.from({length:an-1},(i,r)=>"neck"+(an-1-r)),n=Array.from({length:an},(i,r)=>"neck"+(an-1-r));return ze({joints:t,unit:.5,headOrigin:je,bones:zr({neckSegs:an,jaw:!0,primaries:ji.primaries.length,secondaries:ji.secondaries.length,rectrices:ji.rectrices.length}),axial:{points:["bill","occiput",...e,"neckBase","synsacrum","tailBase","tailTip"],bones:["head",...n,"chest","pelvis","tail"],blend:Object.fromEntries([[1,[-.2,.1]],...Array.from({length:an-1},(i,r)=>[2+r,[-.03,.03]]),[1+an,[-.45,.03]]])},limbs:Hr({leg:{tCore:.95,aCore:.07,aBody:-.05,midX:.012},wing:{tCore:.4,aCore:.16,aBody:-.24,midX:.02}}),appendages:[],webTags:["flankfold","scapular"]})}var an,Xs,je,tu,so,ao,Sc,$n,eu,kk,Cb,Ib,ts=qt(()=>{Ln();nr();vc();an=4,Xs=48,je=[0,.595,.205],tu=(t,e)=>{let n=Math.hypot(t,e);return[0,t/n,e/n]},so=Math.cos(Xs*Math.PI/180),ao=Math.sin(Xs*Math.PI/180),Sc=[0,.285,-.03],$n=(t,e,n=0)=>[n,Sc[1]+t*ao+e*so,Sc[2]+t*so-e*ao],eu=[0,ao,so],kk=[0,so,-ao],Cb=.098,Ib=.1595});function su(t,e,n={}){let i=e.J,r=n.variant==="golden",s=y=>{let _=T(y.ydir),g=y.xdir||[1,0,0];g=T(G(g,$(_,zt(g,_))));let A=Kt(g,_);return t.ell({...y,axis:A,up:_})},a={bone:"chest"},o={bone:"pelvis"},c=eu;t.ell({...a,tag:"breast",c:$n(.13,-.02),r:[.077,.074,.135],axis:c,k:0}),t.ell({...a,tag:"mantle",c:$n(.08,.032),r:[.076,.058,.15],axis:c,k:.04}),t.ell({...o,tag:"belly",c:$n(-.01,-.03),r:[.062,.058,.13],axis:ru(Xs-8),k:.04}),t.ell({...o,tag:"rump",c:$n(-.07,.03),r:[.052,.046,.085],axis:ru(Xs-6),k:.035});let l=T(G(i.tailTip,i.tailBase));t.ell({bone:"tail",tag:"undertail",c:E(i.tailTip,[0,-.018,.01]),r:[.038,.026,.1],axis:$(l,-1),k:.03}),t.ell({bone:"tail",tag:"uppertail",c:E(i.tailTip,[0,.012,-.004]),r:[.038,.018,.07],axis:$(l,-1),k:.024});for(let y of[1,-1])t.ell({...o,tag:"flankfold",c:$n(.01,-.036,.042*y),r:[.032,.054,.1],axis:c,k:.04}),t.ell({...a,tag:"scapular",c:$n(.13,.045,.05*y),r:[.036,.028,.11],axis:c,k:.032});let u=["neckBase",...Array.from({length:an-1},(y,_)=>"neck"+(_+1)),"occiput"],h=u.map((y,_)=>{let g=_/an;return .054-.012*Math.pow(g,.8)});for(let y=0;y<an;y++)t.cone({bone:"neck"+y,tag:"neck",a:i[u[y]],b:i[u[y+1]],ra:h[y],rb:h[y+1],k:.04});let f=y=>{let _=y*an,g=Math.min(an-1,Math.floor(_));return{bone:"neck"+g,p:Tt(i[u[g]],i[u[g+1]],_-g)}},p=f(.4),d=f(.6);t.ell({bone:p.bone,tag:"throat",c:E(p.p,[0,-.004,.024]),r:[.04,.05,.034],axis:T([0,.6,1]),k:.04}),t.ell({bone:d.bone,tag:"nape",c:E(d.p,[0,.01,-.026]),r:[.04,.046,.038],k:.04});let m={bone:"head"};t.ell({...m,tag:"cranium",c:$e([0,-.005,-.028]),r:[.035,.032,.05],k:.02}),t.ell({...m,tag:"crown",c:$e([0,.013,-.006]),r:[.026,.012,.042],axis:T([0,-.12,1]),k:.016}),t.ell({...m,tag:"hackles",c:$e([0,-.008,-.062]),r:[.034,.03,.032],k:.02}),t.ell({...m,tag:"forehead",c:$e([0,.014,.022]),r:[.019,.015,.024],axis:T([0,-.35,1]),k:.012}),t.ell({...m,tag:"chin",c:$e([0,-.034,-.012]),r:[.026,.024,.044],axis:T([0,.15,1]),k:.02});for(let y of[1,-1])t.ell({...m,tag:"cheek",c:$e([.019*y,-.016,-.008]),r:[.017,.02,.032],k:.014}),t.ell({...m,tag:"lore",c:$e([.013*y,-.008,.026]),r:[.011,.013,.02],axis:T([0,-.1,1]),k:.01}),s({...m,tag:"brow",c:$e([.0225*y,.0138,.01]),ydir:[.25*y,1,.12],xdir:[1,0,0],r:[.0095,.0055,.023],k:.005}),dn(t,qs,je,y,{bone:"head"});t.ell({...m,tag:"cere",c:$e([0,.003,.036]),r:[.0148,.0135,.016],axis:T([0,-.1,1]),k:.008}),t.ell({...m,tag:"bill",c:$e([0,-.0095,.055]),r:[.0128,.0205,.036],axis:T([0,-.1,1]),k:.008}),t.ell({...m,tag:"bill",c:$e([0,-.012,.082]),r:[.0095,.018,.021],axis:T([0,-.45,1]),k:.008}),t.ell({...m,tag:"bill",c:$e([0,-.02,.1]),r:[.0074,.016,.012],axis:T([0,-.95,.3]),k:.006}),t.cone({...m,tag:"bill",a:$e([0,-.029,.1055]),b:$e([0,-.0465,.108]),ra:.006,rb:.0012,k:.004});for(let y of[1,-1])t.ell({...m,tag:"nostril",c:$e([.0118*y,.003,.044]),r:[.003,.0028,.005],axis:T([0,.2,1]),k:.002,carve:!0});let b={bone:"jaw",part:"jaw"};t.ell({...b,tag:"mandible",c:$e([0,-.035,.045]),r:[.0125,.0072,.046],axis:T([0,-.08,1]),k:.006}),t.cone({...b,tag:"mandible",a:$e([0,-.036,.072]),b:$e([0,-.0395,.095]),ra:.007,rb:.0018,k:.005}),t.ell({...b,tag:"gonys",c:$e([0,-.039,.02]),r:[.016,.008,.03],k:.008});for(let y of[1,-1]){let _=y>0?"L":"R",g="leg"+_,A=I=>i[I+_],k=A("knee"),S=A("ankle"),R=A("mtp");s({bone:"tibia"+_,group:g,tag:"thigh",c:Tt(k,S,.25),ydir:G(S,k),r:[.036,.058,.032],k:.04}),t.cone({bone:"tibia"+_,group:g,tag:"trousers",a:Tt(k,S,.3),b:Tt(k,S,.96),ra:.029,rb:.021,k:.02}),r?t.cone({bone:"tarsus"+_,group:g,tag:"boot",a:Tt(S,R,.05),b:Tt(S,R,.66),ra:.017,rb:.0115,k:.006}):t.cone({bone:"tarsus"+_,group:g,tag:"cuff",a:S,b:Tt(S,R,.42),ra:.02,rb:.0135,k:.01}),t.cone({bone:"tarsus"+_,group:g,tag:"tarsus",a:S,b:R,ra:.0115,rb:.0098,k:.006}),t.sphere({bone:"tarsus"+_,group:g,tag:"pad",c:E(R,[0,-.001,.003]),rad:.0105,k:.005});for(let I of[1,2,3,4]){let C=R,w=i[`t${I}m${_}`],X=i[`t${I}t${_}`],P=I===1||I===2,tt=I===1?.0105:.0092;t.cone({bone:`toe${I}a${_}`,group:g,tag:"toe",a:C,b:w,ra:tt,rb:.0082,k:.005}),t.cone({bone:`toe${I}b${_}`,group:g,tag:"toe",a:w,b:Tt(w,X,.5),ra:.0082,rb:.0068,k:.004});let z=E(Tt(w,X,.42),[0,.004,0]),Q=E(Tt(w,X,.78),[0,.0035,0]),at=E(X,[0,-.0035,0]),ut=P?.0062:.0054;t.cone({bone:`toe${I}b${_}`,group:g,tag:"claw",a:z,b:Q,ra:ut,rb:ut*.62,k:.002}),t.cone({bone:`toe${I}b${_}`,group:g,tag:"claw",a:Q,b:at,ra:ut*.62,rb:8e-4,k:.0015})}}for(let y of[1,-1]){let _=y>0?"L":"R",g="wing"+_,A=i["shoulder"+_],k=i["elbow"+_],S=i["wrist"+_],R=i["handTip"+_],I=T(Kt(G(k,A),G(S,k)));I[1]<0&&(I=$(I,-1));let C=(w,X,P,tt,z,Q,at,ut=.016)=>{let pt=T(G(X,w)),Ct=$(T(Kt(I,pt)),y),B=E(Tt(w,X,.5),$(Ct,Q));return s({bone:P,group:g,tag:at,c:B,ydir:pt,xdir:I,r:[tt,Math.hypot(...G(X,w))*.58,z],k:ut})};C(A,k,"humerus"+_,.019,.05,.018,"arm",.024),C(k,S,"ulna"+_,.015,.052,.022,"arm"),C(S,R,"hand"+_,.012,.026,.008,"hand",.012),C(Tt(k,S,.08),S,"ulna"+_,.011,.016,-.02,"patagium",.014),t.sphere({bone:"hand"+_,group:g,tag:"wrist",c:S,rad:.0135,k:.012})}}var qs,$e,iu,ru,Tc=qt(()=>{ts();de();De();qs={c:[.0242,0,.004],r:.0118,back:.0038,yaw:.9,pitch:.06,lid:.0014,R:.0096,d:.0012,off:-5e-4,tilt:.12,irisZ:.0074,irisR:.0082},$e=t=>[t[0]+je[0],t[1]+je[1],t[2]+je[2]],iu=t=>t*Math.PI/180,ru=t=>[0,Math.sin(iu(t)),Math.cos(iu(t))]});var Ys,au=qt(()=>{ts();Ys=wc()});function Fb(t,e,n){let i=1e9;for(let r of Ti.centres)i=Math.min(i,Math.hypot(t-r[0],e-r[1],n-r[2]));return 1-M(Ti.R-Ti.B,Ti.R+Ti.B,i)}function ou(t,e,n){let i=cr.band,r=n.res,s=n.eyePatches?Ti.centres.map(p=>({c:p,R:Ti.R,B:Ti.B,h:Ti.h*Math.max(1,r)})):[],[a,o,c]=je,l=.0038*r,u=.0018*r,h=i+2*l,f=i+.003+2*u;return{jobs:[[{name:"body",part:"body",bmin:[-.44,-.006,-.28],bmax:[.44,.62,.26],h:l,F:4,clip:(p,d,m)=>Ac(p,d,m)<h}],[{name:"head",part:"body",bmin:[a-.1,o-.23,c-.18],bmax:[a+.1,o+.06,c+.125],h:u,F:6,clip:(p,d,m)=>Ac(p,d,m)>-f,patches:s},{name:"jaw",part:"jaw",bmin:[a-.022,o-.05,c-.02],bmax:[a+.022,o-.015,c+.1],h:.0012*r,F:6,rigidBone:"jaw"}]],fade(p,d,m,b,y){let _=Ac(p,d,m);if(b==="body")return 1-M(-i,i,_);if(b==="head"){let g=M(-i-.003,i-.003,_);if(s.length){let A=Fb(p,d,m);g*=y?A:1-A}return g}return 1}}}var cr,Ac,Ti,cu=qt(()=>{au();Tc();ts();De();de();cr=(()=>{let t=T(G(Ys.occiput,Ys["neck"+(an-1)]));return{c:Tt(Ys["neck"+(an-1)],Ys.occiput,.65),d:t,band:.008}})(),Ac=(t,e,n)=>(t-cr.c[0])*cr.d[0]+(e-cr.c[1])*cr.d[1]+(n-cr.c[2])*cr.d[2],Ti={R:.0205,B:.0035,h:6e-4,centres:[1,-1].map(t=>_e(qs,je,t).c)}});function lu(t={}){let e=t.variant==="golden",n=t.age==="juvenile",i=t.warm||0,r=t.wear||0,s=o=>et(o,bt(5915696),r*.25+i*.1);if(e)return{golden:e,juv:n,body:s(bt(n?3351835:3811870)),under:s(bt(n?3023128:3417627)),head:bt(3811870),nape:et(bt(12618302),bt(14263888),t.goldK??.5),face:bt(3351835),covertEdge:bt(9071176),white:bt(15131094),mottle:0,tail:bt(4865588),tailBar:bt(7235164),tailBase:bt(15592162),tailBand:bt(1972760),bill:bt(5001816),billTip:bt(1315862),cere:bt(15253568),gape:bt(14200896),leg:bt(15253568),boot:s(bt(6965808)),claw:bt(1447446),ring:bt(4864554),hoodWhite:!1,whiteTail:!1};let a=n?et(bt(3025448),bt(12098136),t.billAge||0):bt(15516783);return{golden:e,juv:n,body:s(bt(n?3811870:2825750)),under:s(bt(n?3812128:2759957)),head:n?bt(3023384):bt(15921386),nape:n?bt(3811870):bt(15921386),face:n?bt(3812384):bt(15658214),covertEdge:bt(4864040),white:bt(14735560),mottle:n?t.mottle??.5:0,tail:n?bt(4864556):bt(16052972),tailBar:bt(4864556),tailBase:bt(16052972),tailBand:bt(2760214),bill:a,billTip:a,cere:n?et(bt(8022608),bt(14201936),t.billAge||0):bt(15582298),gape:n?bt(9075296):bt(15253600),leg:bt(n?15251520:15775792),boot:null,claw:bt(1447446),ring:n?bt(5917240):bt(14205048),hoodWhite:!n,whiteTail:!n}}function hu(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,regionNames:a,weights:o,nV:c,params:l}=t,{BONES:u,J:h}=n,f=lu(l),p=new Float32Array(c*3),d=new Float32Array(c*4),m=new Float32Array(c*4),b=new Float32Array(c),y=new Float32Array(c).fill(1),_=new Float32Array(c).fill(1),g=new Float32Array(c*4),A=u.map(ft=>ft.name),k=(...ft)=>e.prims.filter(U=>ft.includes(U.tag)),S=k("bill"),R=k("cere"),I=k("nostril"),C=e.forPart("jaw"),w=k("eyesocket"),X=k("claw"),P=k("tarsus","toe","pad"),tt=k("cuff","boot","trousers"),z=(ft,U)=>{let N=1e9;for(let Rt of ft)N=Math.min(N,Gt.dist(Rt,U[0],U[1],U[2]));return N},Q=je,at=n.AXIAL.points,ut=ft=>{let U=1e9,N=[0,0,-1];for(let Rt=0;Rt<at.length-1;Rt++){let At=at[Rt],Ft=at[Rt+1],v=G(Ft,At),O=zt(v,v),ot=te(zt(G(ft,At),v)/O,0,1),nt=E(At,$(v,ot)),Mt=Math.hypot(ft[0]-nt[0],ft[1]-nt[1],ft[2]-nt[2]);Mt<U&&(U=Mt,N=T(v))}return N},pt=h.neckBase,Ct=G(h.occiput,h.neckBase),B=zt(Ct,Ct),xt=ft=>zt(G(ft,pt),Ct)/B,mt=E(h.occiput,[0,-.008,.01]),H=.1-((l.hood??.26)-.26)*.15,lt=T(G(h.tailTip,h.tailBase)),_t=(l.seed||1)*.37;for(let ft=0;ft<c;ft++){let U=[i[ft*3],i[ft*3+1],i[ft*3+2]],N=[r[ft*3],r[ft*3+1],r[ft*3+2]],Rt=A[o.dominant[ft]]||"",At=a[s[ft]],Ft=f.body,v=kt.FEATHER,O=.006,ot=.35,nt=.022,Mt=ut(U),Lt=[U[0]-Q[0],U[1]-Q[1],U[2]-Q[2]],Yt=N[1],yt=0;if(At==="jaw"||Rt==="jaw")v=kt.KERATIN,Ft=et(f.bill,f.billTip,M(.05,.085,Lt[2])),O=0,ot=f.golden||f.juv?.26:.4,nt=0,Mt=[0,0,1],Lt[2]<.012&&(v=kt.SKIN,Ft=f.gape,ot=.35);else if(Rt==="head"||At==="head"){Ft=f.head,nt=.0055,ot=.3,O=.006,Mt=T([0,-.2,-1]),Math.abs(Lt[0])>.01&&(Mt=T([Lt[0]*6,-.35,-1])),f.golden?Ft=f.face:f.juv&&(Ft=et(f.head,f.face,M(0,-.03,Lt[1]))),Lt[2]<-.04&&(O=.009);let Nt=z(S,U),Y=z(R,U),st=z(I,U),j=z(C,U),K=Math.min(Nt,Y)<.003&&Lt[2]>.024;K&&Nt<Y-5e-4&&Lt[2]>.045?(v=kt.KERATIN,O=0,ot=f.golden||f.juv?.26:.4,Mt=[0,0,1],nt=0,Ft=et(f.bill,f.billTip,M(.07,.098,Lt[2]))):K?(v=kt.SKIN,Ft=f.cere,O=0,ot=.45,Mt=[0,0,1],nt=0,st<.0025&&(Ft=$(f.cere,.25))):j<.0015&&Lt[2]>0?(v=kt.SKIN,Ft=f.gape,O=0):Lt[2]>.012&&Lt[1]<.004&&Math.abs(Lt[0])<.022&&(O=.0025,nt=.004,Mt=T([Lt[0]*4,-.1,-1]));for(let Z of w){let V=Gt.dist(Z,U[0],U[1],U[2]);Math.abs(V)<.0012?(v=kt.SKIN,Ft=f.ring,O=0,ot=.4):Math.abs(V)<.004&&(O=Math.min(O,.0015),nt=.004)}}else if(/^(tarsus|toe)/.test(Rt)||Rt.startsWith("tibia")&&z(P,U)<.001){let Nt=z(tt,U),Y=z(P,U);if(Nt<Y-.0015&&/^tarsus/.test(Rt))Ft=f.boot||f.under,O=.007,nt=.012,ot=.3,Mt=[0,-1,.1],yt=.5;else if(v=kt.SCALES,Ft=f.leg,O=0,ot=.4,nt=.006,Mt=[0,-1,0],z(X,U)<8e-4&&(v=kt.KERATIN,Ft=f.claw,ot=.7,nt=0),/^toe/.test(Rt)){let st=u[o.dominant[ft]];Mt=T(G(st.tail,st.head)),nt=.0045}}else if(Rt.startsWith("tibia")||Rt.startsWith("femur"))Ft=f.golden?et(f.under,f.boot,.5):f.under,O=.009,nt=.016,ot=.28,Mt=[0,-1,-.15],yt=.7;else if(/^(humerus|ulna|hand)/.test(Rt)){let Nt=u[o.dominant[ft]],Y=Nt.side==="R"?"R":"L",st=T(G(Nt.tail,Nt.head)),j=T(Kt(G(h["elbow"+Y],h["shoulder"+Y]),G(h["wrist"+Y],h["elbow"+Y])));j[1]<0&&(j=$(j,-1));let K=Y==="R"?-1:1;Mt=$(T(Kt(j,st)),K),nt=.018,O=.005;let Z=zt(N,j);Z<0?(Ft=f.under,yt=1):f.golden&&(Ft=et(f.body,f.covertEdge,.22*M(.2,.8,Z)))}else if(Rt==="tail"){let Nt=M(-.2,.5,Yt);if(Ft=et(f.under,f.body,Nt),nt=.02,O=.006,f.whiteTail){let Y=zt(G(U,h.tailBase),lt)+(pe(U[0]*70+_t,U[1]*70,U[2]*70,2)-.5)*.012;Ft=et(Ft,f.tail,M(.02,.036,Y))}else yt=.6}else{let Nt=M(-.2,.5,Yt);Ft=et(f.under,f.body,Nt),nt=.024,O=.007,yt=1-Nt*.7,Rt==="chest"&&Yt<.2&&(Mt=T(E(Mt,[0,-.7,0])))}if((Rt.startsWith("neck")||Rt==="chest"||Rt==="head"||At==="head")&&v===kt.FEATHER){let Nt=xt(U),Y=(pe(U[0]*60+_t,U[1]*60,U[2]*60,3)-.5)*.35,st=l.hood??.26,j=M(st,st+.1,Nt+Y);if(f.hoodWhite){let K=Math.hypot(U[0]-mt[0],U[1]-mt[1],U[2]-mt[2])+Y*.05;j=M(H+.008,H-.004,K),Ft=et(Ft,et(f.head,bt(13947596),.3*M(-.1,-.7,N[1])*M(.9,1.2,Nt)),j)}else if(f.golden){let K=M(.45,.8,Nt+Y*.5)*M(-.25,.45,-.8*N[2]+.6*N[1])*M(.035,0,Lt[2]);Ft=et(Ft,f.nape,K)}else Rt!=="head"&&At!=="head"&&(Ft=et(Ft,f.head,j*.7));j>.5&&Rt!=="head"&&At!=="head"&&(O=.008,nt=.012),yt*=1-M(.2,.5,Nt)}if(f.mottle>0&&yt>0&&v===kt.FEATHER){let Nt=pe(U[0]*48+_t*3,U[1]*48,U[2]*48,4),st=(.68-.2*f.mottle*yt-Nt)*.04;_[ft]=te(st,-.02,.02),g[ft*4]=f.white[0],g[ft*4+1]=f.white[1],g[ft*4+2]=f.white[2],g[ft*4+3]=.6*yt}let Vt=pe(U[0]*18,U[1]*18,U[2]*18,3)-.5,Xt=v===kt.FEATHER?.3:.08;Ft=[Ft[0]*(1+Xt*Vt),Ft[1]*(1+Xt*Vt),Ft[2]*(1+Xt*.9*Vt)];let vt=G(Mt,$(N,zt(Mt,N))),ht=T(Math.hypot(...vt)>1e-6?vt:Kt(N,[1,0,0]));p.set(ht,ft*3),d[ft*4]=Ft[0],d[ft*4+1]=Ft[1],d[ft*4+2]=Ft[2],d[ft*4+3]=v,b[ft]=O,m[ft*4]=ot,m[ft*4+1]=nt,m[ft*4+2]=0,m[ft*4+3]=v===kt.FEATHER?.03:0}return{comb:p,tint:d,pattern:_,mark:y,furLen:b,surf:m,patternColor:g}}function du(t){let e=lu(t),n=e.mottle;return(i,r,s,a,o,c)=>{let l=c>0,u=i.endsWith("Covert"),h=d=>{let m=Math.sin(d*12.9898+r*78.233+s*3.1)*43758.5453;return m-Math.floor(m)},f=l?$(e.body,.68):et(e.under,bt(4865590),.3);if(i==="rectrix"||i==="tailCovert")if(e.whiteTail)f=l?e.tail:et(e.tail,bt(13158080),.3);else if(e.golden&&e.juv)f=a<.62?e.tailBase:et(e.tailBase,e.tailBand,M(.62,.7,a));else if(e.golden){let d=M(.35,.5,Math.sin(a*5*Math.PI+.6)*.5+.5)*(1-M(.8,.95,a));f=et(e.tail,e.tailBar,d*(l?.8:.6))}else{f=e.tail;let d=(1-M(.35,.85,a))*n*(.4+.6*h(Math.floor(a*9)+o));f=et(f,e.white,te(d,0,.8)),f=et(f,bt(2760214),M(.85,.97,a)*.6)}else i==="primary"||i==="secondary"?(l||(f=et(f,bt(5918792),.25)),f=et(f,bt(1446157),M(.7,1,a)*.35),e.golden&&i==="secondary"&&l&&(f=et(f,e.tailBar,.25*(Math.sin(a*14)*.5+.5)*(1-a))),e.golden&&e.juv&&i==="primary"&&r<6&&(f=et(f,e.tailBase,(1-M(.2,.45,a))*.9)),!e.golden&&e.juv&&!l&&(f=et(f,e.white,n*.5*(1-M(.3,.6,a))*(.5+.5*h(o*3))))):u&&(e.golden&&l&&(f=et($(e.body,.8),e.covertEdge,M(.6,1,a)*.45)),!e.golden&&e.juv&&!l&&(f=et(f,e.white,n*.7)),!e.golden&&e.juv&&l&&(f=et(f,e.white,n*.25*M(.6,1,a)*h(1))));let p=1+.07*Math.sin(r*12.9898+s*3.1+a*2.1);return{rgb:[f[0]*p,f[1]*p,f[2]*p],gloss:l?.25:.2,irid:0}}}var uu=qt(()=>{qe();de();Be();ts()});var pu={};qn(pu,{default:()=>Nb,eyeLook:()=>fu});function fu(t={}){let e=t.variant==="golden",n=t.age==="juvenile",i;return!e&&!n?i={inner:bt(14272632),mid:bt(15918752),hi:bt(16446152),outer:bt(11046984)}:e&&!n?i={inner:bt(5911572),mid:bt(9067048),hi:bt(11565628),outer:bt(3810320)}:i={inner:bt(2364424),mid:bt(4860948),hi:bt(6964260),outer:bt(1839112)},{...Db,iris:i,lidColor:e||n?bt(4864554):bt(13152368)}}var Nb,Db,mu=qt(()=>{ts();Tc();cu();uu();vc();qr();Be();Nb={id:"eagle",name:"Eagle",latin:"Haliaeetus leucocephalus",group:"birds",plan:"bird",covering:"feathers",variants:["bald","golden"],variation(t,e){let n=()=>(t()+t()+t()-1.5)/1.5,i=e.variant==="golden"?"golden":"bald",r=e.sex||(t()<.5?"male":"female"),s=e.age||(t()<.3?"juvenile":"adult"),a=s==="juvenile",o=(r==="female"?1.04:.94)*(1+.035*n())*(i==="golden"?.96:1),c=(r==="female"?1.03:.98)*(1+.05*n())*(i==="golden"?.94:1);return{sex:r,age:s,size:o,variant:i,warps:[{type:"legs",k:1+.035*n(),top:.24},{type:"scaleAbout",c:[je[0],je[1]-.012,je[2]+.045],k:c,r0:.05,r1:.1},{type:"scaleAbout",c:je,k:(1+.03*n())*(i==="golden"?.95:1),r0:.06,r1:.12},{type:"girth",k:1+.035*n()+(a?.01:0),cy:.32,z0:-.14,z1:.1,fade:.06}],wear:Math.max(0,.3*n()+(a?.35:.1)),warm:.5+.5*n(),mottle:a?.55+.35*n():0,billAge:a?Math.max(0,.25*n()):1,goldK:.5+.4*n(),hood:.26+.07*n()}},rig:()=>nu(),sculpt:(t,e,n)=>su(t,e,n),regions:ou,coat:hu,surfaces:t=>Xr({...t,wing:or,feathers:ji,tail:{bindFan:.2},colour:du(t.params),thickness:9e-4}),eyeSpecs:t=>[1,-1].map(e=>({side:e,spec:qs,headOrigin:je,bone:"head",look:fu(t)})),motion:Qd,render:{markColor:bt(1709071),strandDensity:700,clumpDensity:1.2,shellScale:1,finWidth:.3}},Db={pupil:"round",lids:"bird",sclera:{visible:!1,color:[.02,.02,.02]},pupilSize:[.34,.5]}});function kc(t={}){let e=Ec(t.muzzle||1,t.headW||1),n=t.ear||1,i=e(oo.base),r=t.headW||1,s={nose:e([0,-.014,.16]),occiput:e([0,.02,-.095]),neckMid:[0,.378,.27],neckBase:[0,.335,.245],chestMid:[0,.338,.14],thoraxRear:[0,.345,.03],lumbarMid:[0,.35,-.065],lumbosacral:[0,.345,-.135],tailBase:[0,.336,-.19],scapTopL:[.022,.372,.2],shoulderL:[.038,.283,.252],elbowL:[.034,.19,.184],wristL:[.029,.067,.19],mcpL:[.028,.019,.197],ftoeL:[.028,.0085,.222],hipL:[.036,.3,-.168],kneeL:[.046,.18,-.118],hockL:[.035,.078,-.212],mtpL:[.033,.019,-.205],htoeL:[.033,.0085,-.18],jawHinge:e([0,-.034,-.03]),jawTip:e([0,-.057,.127]),earBaseL:i,earTipL:[i[0]+oo.dir[0]*n*on*r,i[1]+oo.dir[1]*n*on,i[2]+oo.dir[2]*n*on]},a=(t.tail||1)*.4,o=[1.06,1.06,1.05,1.03,1.01,.99,.97,.95,.94,.94],c=o.reduce((l,u)=>l+u,0);return Tn(s,"tailBase",[-12,-18,-23,-26,-28,-29,-29,-28,-27,-26],o.map(l=>l/c*a)),s}function gu(t={}){let e=kc(t);return ze({joints:e,unit:Ub/.76,headOrigin:vn,bones:ln({tailSegs:Ki,ears:!0,jaw:!0}),axial:{points:["nose","occiput","neckMid","neckBase","chestMid","thoraxRear","lumbarMid","lumbosacral","tailBase",...Array.from({length:Ki},(n,i)=>"tail"+(i+1))],bones:["head","neck2","neck1","chest","spine3","spine2","spine1","pelvis",...Array.from({length:Ki},(n,i)=>"tail"+i)],blend:{1:[-.08,.17,3]},bodyTail:0},limbs:hn({front:{tCore:.55,aCore:.04,aBody:-.07,midX:0},hind:{tCore:.52,aCore:.022,aBody:-.045,midX:.008}}),appendages:[{group:"earL",bone:"earL",blend:[-.003,.006]},{group:"earR",bone:"earR",blend:[-.003,.006]}],webTags:["flankfold","thighfront","scapmuscle"]})}var Ki,vn,on,Ub,lr,Ec,oo,js=qt(()=>{Ln();fi();Ki=10,vn=[0,.418,.352],on=.66,Ub=.4,lr=.035,Ec=(t=1,e=1)=>n=>[vn[0]+n[0]*e*on,vn[1]+n[1]*on,vn[2]+on*(n[2]>lr?lr+(n[2]-lr)*t:n[2])],oo={base:[.046,.048,-.034],dir:[.05,.118,-.006]}});function xu(t,e,n={}){let i=e.J,r=Ks(n),s=n.muzzle||1,a=n.headW||1,o=n.ruff??1,c=n.juv||0,l=n.slim??1,u=Ec(s,a),h=S=>[S[0]*a*on,S[1]*on,S[2]*on],f=S=>_e(r,vn,S),p=S=>{let R=T(S.ydir),I=S.lateral||Ob,C=T(Kt(I,R));return t.ell({...S,axis:C,up:R,r:[S.r[0],S.r[1],S.r[2]]})},d=S=>[S[0]*l,S[1],S[2]];t.ell({tag:"ribcage",bone:"spine3",c:[0,.296,.1],r:d([.048,.082,.125]),axis:T([0,.12,-1]),k:0}),t.ell({tag:"brisket",bone:"chest",c:[0,.24,.185],r:d([.031,.042,.065]),axis:T([0,-.35,1]),k:.035}),t.ell({tag:"pectoral",bone:"chest",c:[0,.272,.25],r:d([.034,.042,.034]),k:.03}),t.ell({tag:"withers",bone:"chest",c:[0,.372,.172],r:d([.026,.03,.075]),axis:T([0,-.1,1]),k:.035}),t.ell({tag:"back",bone:"spine3",c:[0,.37,.03],r:d([.034,.028,.1]),k:.035}),t.ell({tag:"abdomen",bone:"spine2",c:[0,.308,-.045],r:d([.04,.05,.095]),axis:T([0,.3,-1]),k:.04}),t.ell({tag:"loin",bone:"spine1",c:[0,.362,-.085],r:d([.031,.027,.085]),k:.03}),t.ell({tag:"flank",bone:"spine1",c:[0,.318,-.115],r:d([.033,.034,.055]),k:.03}),t.ell({tag:"pelvis",bone:"pelvis",c:[0,.333,-.17],r:d([.036,.046,.065]),k:.035}),t.ell({tag:"croup",bone:"pelvis",c:[0,.36,-.165],r:d([.028,.022,.06]),k:.025});for(let S of[1,-1])t.ell({tag:"rump",bone:"pelvis",c:[.022*S*l,.31,-.212],r:[.022,.038,.028],k:.025});t.ell({tag:"cape",bone:"chest",c:[0,.362,.2],r:[.04*l,.036,.075],axis:T([0,.25,1]),k:.04}),t.cone({tag:"neck",bone:"neck1",a:[0,.312,.228],b:[0,.37,.278],ra:.043,rb:.035,k:.035}),t.cone({tag:"neck",bone:"neck2",a:[0,.37,.278],b:[0,.41,.315],ra:.035,rb:.03,k:.025}),t.ell({tag:"nape",bone:"neck1",c:[0,.4,.265],r:[.024,.018,.058],axis:T([0,.55,1]),k:.025}),t.ell({tag:"throat",bone:"neck2",c:[0,.34,.31],r:[.025,.032,.036],axis:T([0,.8,.6]),k:.04});let m=.8+.2*o;t.ell({tag:"ruff",bone:"neck1",c:[0,.335,.27],r:[.042*m,.048*m,.05],axis:T([0,.6,1]),k:.045}),t.ell({tag:"ruff",bone:"neck2",c:[0,.36,.312],r:[.028*m,.026*m,.03],axis:T([0,.8,1]),k:.042});let b={bone:"head"};t.ell({...b,tag:"cranium",c:u([0,.016+.008*c,-.035]),r:h([.05+.004*c,.047+.01*c,.065]),k:.04}),t.ell({...b,tag:"forehead",c:u([0,.03+.005*c,.018]),r:h([.033,.028,.04]),axis:T([0,-.3,1]),k:.025});for(let S of[1,-1])t.ell({...b,tag:"brow",c:u([.029*S,.036,.03]),r:h([.015,.008,.014]),k:.012}),t.ell({...b,tag:"zygomatic",c:u([.052*S,0,-.004]),r:h([.016,.022,.042]),axis:T([-.3*S,0,1]),k:.025}),t.ell({...b,tag:"cheek",c:u([.038*S,-.026,-.004]),r:h([.024,.027,.04]),k:.025}),t.ell({...b,tag:"cheekruff",c:u([.064*S,-.034,-.035]),r:h([.036*m,.044,.05]),axis:T([.4*S,-.1,1]),k:.03}),t.ell({...b,tag:"mastoid",c:u([.034*S,-.018,-.064]),r:h([.024,.03,.03]),k:.03}),t.ell({...b,tag:"lip",c:u([.0145*S,-.0435,.083]),r:h([.0088,.0118,.058]),axis:T([-.17*S,-.06,1]),k:.012}),t.ell({...b,tag:"whisker",c:u([.012*S,-.026,.125]),r:h([.0105,.011,.022]),k:.012}),t.ell({...b,tag:"jowl",c:u([.021*S,-.0485,.006]),r:h([.0105,.0095,.036]),axis:T([-.2*S,-.06,1]),k:.014}),t.ell({...b,tag:"buccal",c:u([.027*S,-.036,.035]),r:h([.011,.014,.036]),axis:T([-.35*S,-.05,1]),k:.014});t.cone({...b,tag:"nasal",a:u([0,.027,.052]),b:u([0,.004,.145]),ra:.0125*a,rb:.0078*a,k:.014}),t.ell({...b,tag:"muzzle",c:u([0,-.018,.088]),r:h([.02,.023,.064]),axis:T([0,-.12,1]),k:.016}),t.ell({...b,tag:"nose",c:u([0,-.006,.152]),r:h([.0135,.0105,.01]),axis:T([0,.4,1]),k:.006}),t.ell({...b,tag:"philtrum",c:u([0,-.029,.147]),r:h([.008,.011,.008]),k:.007});for(let S of[1,-1]){let R=f(S);p({...b,tag:"orbit",c:((C,w,X)=>E(E(E(R.c,$(R.x,C)),$(R.y,w)),$(R.z,X)))(-.0015*S,-4e-4,.0142),ydir:R.y,lateral:R.x,r:[.0135,.0094,.0068],k:.006,carve:!0}),t.sphere({...b,tag:"eyelid",c:R.c,rad:r.r+r.lid,k:.004}),t.lens({...b,tag:"eyesocket",c:E(R.c,$(R.y,r.off)),x:R.x,y:R.y,z:R.z,R:r.R,d:r.d,zMin:-.0015,zMax:.018,k:.0016,carve:!0}),t.sphere({...b,tag:"nostril",c:u([.0072*S,-.009,.161]),rad:.0023,k:.0014,carve:!0}),t.cone({...b,tag:"canine",a:u([.0085*S,-.036,.118]),b:u([.008*S,-.047,.116]),ra:.0022,rb:7e-4,k:.0014})}let y={bone:"jaw",group:"jaw",part:"jaw"};t.cone({...y,tag:"mandible",a:u([0,-.05,-.015]),b:u([0,-.054,.108]),ra:.0078,rb:.0038,k:0});for(let S of[1,-1])t.cone({...y,tag:"mandible",a:u([.025*S,-.044,-.03]),b:u([.004*S,-.052,.105]),ra:.0058,rb:.0033,k:.013});t.ell({...y,tag:"chin",c:u([0,-.055,.1]),r:h([.0085,.0068,.011]),k:.01});let _=n.ear||1;for(let S of["L","R"]){let R=S==="L"?1:-1,I=i["earBase"+S],C=i["earTip"+S],w=T(G(C,I)),X=T([.45*R,.1,1]),P=T(Kt(w,X)),tt={bone:"ear"+S,group:"ear"+S,thin:!0},z=at=>Tt(I,C,at),Q=_*(1+.1*c);p({...tt,tag:"ear",c:z(.2),ydir:w,lateral:P,r:[.034*Q,.032*_,.0068],k:.009}),p({...tt,tag:"ear",c:z(.52),ydir:w,lateral:P,r:[.023*Q,.03*_,.0048],k:.009}),p({...tt,tag:"ear",c:z(.83),ydir:w,lateral:P,r:[.009*Q,.021*_,.0034],k:.007}),p({...tt,tag:"earinner",c:E(z(.34),$(X,.0062)),ydir:w,lateral:P,r:[.023*Q,.031*_,.0045],k:.003,carve:!0}),p({...tt,tag:"earinner",c:E(z(.66),$(X,.0045)),ydir:w,lateral:P,r:[.012*Q,.023*_,.0032],k:.0022,carve:!0})}let g=n.boneK||1;for(let S of["L","R"]){let R=S==="L"?1:-1,I=[R,0,0],C=N=>[N[0]*R,N[1],N[2]],w="F"+S,X=i["scapTop"+S],P=i["shoulder"+S],tt=i["elbow"+S],z=i["wrist"+S],Q=i["mcp"+S],at=i["ftoe"+S];p({tag:"scapmuscle",bone:"scapula"+S,group:w,c:E(Tt(X,P,.5),C([.004,0,0])),ydir:G(P,X),lateral:I,r:[.014,.055,.032],k:.035,bias:.002}),t.cone({tag:"upperarm",bone:"humerus"+S,group:w,a:P,b:tt,ra:.021,rb:.015,k:.035}),p({tag:"triceps",bone:"humerus"+S,group:w,c:E(Tt(P,tt,.55),[0,0,-.016]),ydir:G(tt,P),lateral:I,r:[.016,.04,.019],k:.028}),t.sphere({tag:"olecranon",bone:"radius"+S,group:w,c:E(tt,[0,.004,-.012]),rad:.0095,k:.011}),t.cone({tag:"forearm",bone:"radius"+S,group:w,a:tt,b:z,ra:.0155*g,rb:.0095*g,k:.014}),p({tag:"forearmmuscle",bone:"radius"+S,group:w,c:E(Tt(tt,z,.25),C([.0015,0,.002])),ydir:G(z,tt),lateral:I,r:[.0135,.036,.0155],k:.016}),t.sphere({tag:"wrist",bone:"metacarpus"+S,group:w,c:E(z,[0,0,-.0015]),rad:.0095*g,k:.007}),t.sphere({tag:"carpalpad",bone:"metacarpus"+S,group:w,c:E(z,[0,-.004,-.0095]),rad:.0045,k:.005}),t.cone({tag:"pastern",bone:"metacarpus"+S,group:w,a:z,b:Q,ra:.0088*g,rb:.009*g,k:.007}),t.sphere({tag:"dewclaw",bone:"metacarpus"+S,group:w,c:E(Tt(z,Q,.3),C([-.008,0,.001])),rad:.003,k:.003});let ut=T(G(at,Q)),pt=n.pawK||1;p({tag:"paw",bone:"fpaw"+S,group:w,c:E(E(Q,$(ut,.011)),[0,-.003,0]),ydir:ut,lateral:I,r:[.0145*pt,.02*pt,.0095],k:.008}),t.sphere({tag:"pad",bone:"fpaw"+S,group:w,c:E(Q,[0,-.0125,.006]),rad:.0065*pt,k:.006});let Ct=[-.0105,-.0036,.0036,.0105].map(N=>N*pt),B=[-.0055,0,0,-.0055].map(N=>N*pt);for(let N=0;N<4;N++)t.sphere({tag:"toe",bone:"fpaw"+S,group:w,c:[at[0]+Ct[N]*R,.0061*pt,at[2]-.0045+B[N]],rad:.0058*pt,k:.004});for(let N=0;N<4;N++)t.cone({tag:"claw",bone:"fpaw"+S,group:w,a:[at[0]+Ct[N]*R*.95,.0055,at[2]+B[N]],b:[at[0]+Ct[N]*R*.95,.002,at[2]+.0055+B[N]],ra:.0016,rb:6e-4,k:.001});let xt="H"+S,mt=i["hip"+S],H=i["knee"+S],lt=i["hock"+S],_t=i["mtp"+S],ft=i["htoe"+S];p({tag:"thigh",bone:"femur"+S,group:xt,c:E(Tt(mt,H,.4),C([.002,0,-.016])),ydir:G(H,mt),lateral:I,r:[.022,.078,.05],k:.03,bias:.002}),t.cone({tag:"thighfront",bone:"femur"+S,group:xt,a:C([.021,.325,-.1]),b:E(H,C([-.002,.029,0])),ra:.02,rb:.0125,k:.035}),t.cone({tag:"hamstring",bone:"femur"+S,group:xt,a:C([.024,.325,-.212]),b:E(Tt(H,lt,.28),[0,0,-.016]),ra:.024,rb:.0145,k:.024}),p({tag:"breeches",bone:"femur"+S,group:xt,c:E(Tt(mt,H,.62),C([.003,-.005,-.045])),ydir:G(H,mt),lateral:I,r:[.016,.043,.016],k:.02}),p({tag:"flankfold",bone:"femur"+S,group:xt,c:C([.026,.26,-.08]),ydir:[-.03,.16,.1],lateral:I,r:[.0105,.043,.021],k:.035}),t.sphere({tag:"stifle",bone:"tibia"+S,group:xt,c:E(H,C([.001,.004,.003])),rad:.009,k:.022}),t.cone({tag:"shin",bone:"tibia"+S,group:xt,a:E(Tt(H,lt,.06),C([0,0,.002])),b:lt,ra:.0122*g,rb:.0085*g,k:.017}),p({tag:"calf",bone:"tibia"+S,group:xt,c:E(Tt(H,lt,.3),C([.001,.005,-.0145])),ydir:G(lt,H),lateral:I,r:[.0132,.038,.016],k:.019}),t.cone({tag:"achilles",bone:"tibia"+S,group:xt,a:E(Tt(H,lt,.5),[0,.005,-.018]),b:E(lt,[0,.006,-.0155]),ra:.0062,rb:.0058,k:.008}),t.sphere({tag:"calcaneus",bone:"metatarsus"+S,group:xt,c:E(lt,[0,.006,-.013]),rad:.0078,k:.0065}),t.sphere({tag:"hock",bone:"metatarsus"+S,group:xt,c:lt,rad:.0102*g,k:.0065}),t.cone({tag:"metatarsus",bone:"metatarsus"+S,group:xt,a:lt,b:_t,ra:.0088*g,rb:.0086*g,k:.0065});let U=T(G(ft,_t));p({tag:"paw",bone:"hpaw"+S,group:xt,c:E(E(_t,$(U,.01)),[0,-.003,0]),ydir:U,lateral:I,r:[.013*pt,.0185*pt,.009],k:.008}),t.sphere({tag:"pad",bone:"hpaw"+S,group:xt,c:E(_t,[0,-.0125,.005]),rad:.006*pt,k:.006});for(let N=0;N<4;N++)t.sphere({tag:"toe",bone:"hpaw"+S,group:xt,c:[ft[0]+Ct[N]*.92*R,.0058*pt,ft[2]-.0045+B[N]],rad:.0054*pt,k:.004});for(let N=0;N<4;N++)t.cone({tag:"claw",bone:"hpaw"+S,group:xt,a:[ft[0]+Ct[N]*.88*R,.005,ft[2]+B[N]],b:[ft[0]+Ct[N]*.88*R,.002,ft[2]+.005+B[N]],ra:.0015,rb:6e-4,k:.001})}let A=n.tailBrush??1,k=S=>A*(S<.15?.021+(.027-.021)*(S/.15):S<.55?.027+(.033-.027)*((S-.15)/.4):.033-.017*Math.pow((S-.55)/.45,1.8));t.cone({tag:"tailroot",bone:"tail0",a:[0,.342,-.175],b:i.tail1,ra:.02,rb:k(.1),k:.022});for(let S=0;S<Ki;S++)t.cone({tag:"tail",bone:"tail"+S,a:i["tail"+S],b:i["tail"+(S+1)],ra:k(S/Ki),rb:k((S+1)/Ki),k:.008,thin:S>=Ki-1});return t}var Wn,Ks,Ob,Rc=qt(()=>{js();de();De();Wn={c:[.035,.022,.035],r:.0098,back:.0021,yaw:.2,pitch:.05,lid:.0012,R:.012,d:.0062,off:-6e-4,tilt:24*Math.PI/180,irisZ:.006,irisR:.0082},Ks=(t={})=>{let e=t.eyeK||1;return{...Wn,c:[Wn.c[0]*(t.headW||1)*on,Wn.c[1]*on,Wn.c[2]*on],r:Wn.r*e,back:Wn.back*e,lid:Wn.lid*e,R:Wn.R*e,d:Wn.d*e,off:Wn.off*e,irisZ:Wn.irisZ*e,irisR:Wn.irisR*e}},Ob=[1,0,0]});function Pb(t,e,n,i,r,s){let a=1e9;for(let o of t)a=Math.min(a,Math.hypot(i-o[0],r-o[1],s-o[2]));return 1-M(e-n,e+n,a)}function bu(t,e,n){let i=n.res,r=Math.max(hr.band,1.6*.003*i),s=e.eyeK||1,a=Cc.R*s,o=Cc.B*s,c=Bb(e),l=n.eyePatches?c.map(f=>({c:f,R:a,B:o,h:Cc.h*Math.max(1,i)})):[],u=t.J.nose[2]+.02,h=e.headW||1;return{jobs:[[{name:"body",part:"body",bmin:[-.11,-.02,-.62],bmax:[.11,.52,.42],h:.003*i,F:4,clip:(f,p,d)=>Js(f,p,d)<r}],[{name:"head",part:"body",bmin:[-.08,.3,.22],bmax:[.08,.58,u],h:.00142*i,F:6,clip:(f,p,d)=>Js(f,p,d)>-r,patches:l},{name:"jaw",part:"jaw",bmin:[-.035*h,.34,.31],bmax:[.035*h,.41,u],h:.00135*i,F:6,rigidBone:"jaw"}]],fade(f,p,d,m,b){let y=Js(f,p,d);if(m==="body")return 1-M(-r,r,y);if(m==="head"){let _=M(-r,r,y);if(l.length){let g=Pb(c,a,o,f,p,d);_*=b?g:1-g}return _}return 1}}}var co,hr,Js,Bb,Cc,Ic=qt(()=>{js();Rc();De();de();co=kc(),hr=(()=>{let t=T(G(co.occiput,co.neckMid));return{c:Tt(co.neckMid,co.occiput,.75),d:t,band:.0065}})(),Js=(t,e,n)=>(t-hr.c[0])*hr.d[0]+(e-hr.c[1])*hr.d[1]+(n-hr.c[2])*hr.d[2],Bb=t=>[1,-1].map(e=>_e(Ks(t),vn,e).c),Cc={R:.017,B:.003,h:7e-4}});function Lc(t){let e=yu[t.variant]||yu.red,n=t.coatWarmth||0,i=t.coatLightness||0,r=t.juv||0,s=bt(zb).map(o=>o*(t.variant==="silver"?.45:1)),a={ag:e.ag};for(let[o,c]of Object.entries(e)){if(o==="ag")continue;let l=bt(c),u=/white|belly|earInner|tailTip/.test(o)?.25:1;l=[l[0]*(1+(.1*n+i)*u),l[1]*(1+(.01*n+i)*u),l[2]*(1-(.12*n-i)*u)];let h=/white|earInner|tailTip/.test(o)?.6:/stocking|earBack/.test(o)?.7:/head|muzzleTop/.test(o)?.45:.15;r>0&&(l=et(l,s,r*(1-h))),a[o]=l}return a.lid=et(a.head,a.tear,.25).map(o=>o*.85),a}function _u(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,weights:a,nV:o,params:c}=t,{BONES:l,AXIAL:u}=n,h=n.J,f=a.axialLengths,p=Lc(c),d=p.ag,m=c.juv||0,b=c.headW||1,y=c.muzzle||1,_=c.ruff??1,g=c.bib??1,A=c.stockings??1,k=c.tailTip??1,S=c.tear??1,R=c.variant||"red",I=(c.coatSeed||0)%997,{dominant:C,axialS:w,skinIndex:X,skinWeight:P,limbMember:tt,limbWhich:z}=a,Q=q=>[i[q*3],i[q*3+1],i[q*3+2]],at=q=>[r[q*3],r[q*3+1],r[q*3+2]],ut=f[1],pt=f[3],Ct=f[8],xt=f[f.length-1]-Ct,mt=e.prims.filter(q=>q.tag==="eyesocket"),H=e.prims.find(q=>q.tag==="nose"),lt=e.prims.filter(q=>q.tag==="canine"),_t=e.forPart("jaw").filter(q=>q.tag!=="canine"),U=e.forPart("body").filter(q=>q.bone==="head"&&!q.carve&&q.tag!=="canine"),N=e.prims.filter(q=>q.tag==="ear"),Rt=l.map(q=>/^(scapula|humerus|radius|metacarpus|fpaw|femur|tibia|metatarsus|hpaw)/.test(q.name)),At=l.map(q=>/^(fpaw|hpaw)/.test(q.name)),Ft=l.map(q=>/^(scapula|humerus|radius|metacarpus|fpaw)/.test(q.name)),v=h.elbowL[1],O=h.hockL[1],ot=h.kneeL[1],nt=h.thoraxRear[1],Mt=h.shoulderL[2],Lt=h.hipL[2],Yt=q=>{let rt=(q[0]-vn[0])/b/on,ct=(q[1]-vn[1])/on,J=(q[2]-vn[2])/on;return J>lr&&(J=lr+(J-lr)/y),[rt,ct,J]},yt=new Uint8Array(o),Vt=new Float32Array(o),Xt=new Int16Array(o).fill(-1),vt=new Float32Array(o),ht=new Float32Array(o);for(let q=0;q<o;q++){let rt=l[C[q]].name,ct=Q(q),J=-1,gt=0;for(let Ot=0;Ot<4;Ot++){let Et=X[q*4+Ot],Pt=P[q*4+Ot];Rt[Et]&&Pt>gt&&(gt=Pt,J=Et)}Xt[q]=J;let dt=tt[q];Vt[q]=J>=0?M(.15,.85,dt):0,vt[q]=J>=0?4*dt*(1-dt):0,s[q]===2?yt[q]=6:rt.startsWith("ear")?yt[q]=5:w[q]>Ct+.012&&rt.startsWith("tail")?(yt[q]=4,ht[q]=te((w[q]-Ct)/xt,0,1)):w[q]<ut+.006||s[q]===1&&Js(ct[0],ct[1],ct[2])>.012?yt[q]=2:w[q]<pt?yt[q]=1:yt[q]=0,yt[q]>=2&&(Vt[q]=0,vt[q]=0)}let Nt=q=>{let rt=at(q),ct=Q(q),J=z[q];return J<0||vt[q]<=0?0:J<=1?vt[q]*Math.max(M(.15,-.55,rt[2])*M(v+.1,v+.05,ct[1]),M(.2,-.6,rt[1])):vt[q]*M(.35,-.45,rt[1]+.35*Math.abs(rt[2]))},Y=new Float32Array(o),st=v+.13*g;for(let q=0;q<o;q++){let rt=Q(q),ct=at(q),J=yt[q],gt=0;if(J===0)gt=M(-.45,-.85,ct[1]),rt[2]>Mt-.05&&(gt=Math.max(gt,M(st,st-.035,rt[1]+.012*(pe(rt[0]*40,rt[1]*40,rt[2]*40,2)-.5))*M(.042,.018,Math.abs(rt[0]))*M(-.3,.35,ct[2]))),gt*=M(nt-.02,nt-.08,rt[1]);else if(J===1)gt=M(.4,-.05,ct[1]+.65*Math.abs(ct[0])-.45*Math.max(0,ct[2]));else if(J===2||J===6){let Ot=Yt(rt);gt=M(-.028,-.05,Ot[1])*M(-.1,-.6,ct[1])+(J===6?.8:0)}let dt=Vt[q];if(dt>0){let Ot=rt[0]>=0?1:-1,Pt=M(.1,-.6,ct[0]*Ot)*.75*M(ot-.01,ot+.05,rt[1])*(Ft[Xt[q]]?.4:1)+M(-.3,-.85,ct[1])*.4*M(ot-.02,ot+.04,rt[1]);gt=Dt(gt,Pt,dt)}gt=Math.max(gt,Nt(q)*.6*M(-.1,-.5,ct[1])),Y[q]=te(gt,0,1)}let j=new Float32Array(o*3);for(let q=0;q<o;q++){let rt=Q(q),ct=at(q),J=yt[q],gt,dt=l[C[q]];if(J===5)gt=T(G(dt.tail,dt.head));else if(J===2||J===6){let Et=Yt(rt),Pt=T(G(Et,[0,-.01,.165]));gt=T(E(Pt,[0,-.2,-.5])),Et[2]<.01&&Math.abs(Et[0])>.03&&(gt=T(E(gt,[Math.sign(Et[0])*.7,-.6,-.7])))}else{let Et=a.segT[q*2]|0,Pt=u.points[Et],Bt=u.points[Math.min(Et+1,u.points.length-1)];gt=T(G(Bt,Pt)),J===0&&(gt=T(E(gt,[0,-.45*Math.abs(ct[0]),0]))),J===1&&(gt=T(E(gt,[0,-.55,0])));let Jt=Vt[q];if(Jt>0&&Xt[q]>=0){let se=l[Xt[q]],ce=T(G(se.tail,se.head));At[Xt[q]]?ce=T(E(ce,[0,0,.4])):ce=T(E(ce,[0,-.2,-.3])),gt=T(E($(gt,1-Jt),$(ce,Jt)))}}let Ot=G(gt,$(ct,zt(gt,ct)));ye(Ot)<1e-4&&(Ot=Kt(ct,[1,0,0])),Ot=T(Ot),j[q*3]=Ot[0],j[q*3+1]=Ot[1],j[q*3+2]=Ot[2]}let K=new Float32Array(o),Z=new Float32Array(o*4),V=new Float32Array(o).fill(1),wt=new Float32Array(o*4),W=(q,rt,ct)=>Math.exp(-(((Math.abs(q[0])-rt[0])/ct[0])**2+((q[1]-rt[1])/ct[1])**2+((q[2]-rt[2])/ct[2])**2)),It=(q,rt,ct)=>{let J=[Math.abs(q[0]),q[1],q[2]],gt=G(ct,rt),dt=te(zt(G(J,rt),gt)/zt(gt,gt),0,1);return{d:ye(G(J,E(rt,$(gt,dt)))),t:dt}},D=q=>{let rt=l[C[q]],ct=T(G(rt.tail,rt.head));return T([0,-ct[2],ct[1]])},F=R==="cross";for(let q=0;q<o;q++){let rt=Q(q),ct=at(q),J=yt[q],gt,dt=.02,Ot=0,Et=kt.FUR,Pt=1,Bt=.4,Jt=pe(rt[0]*12+I,rt[1]*12,rt[2]*12,3)-.5,se=ge(rt[0]*70+I,rt[1]*70,rt[2]*70)-.5;if(J===0||J===1){let jt=ct[1],ie=Y[q],ne=M(-.1,.7,jt+.3*Jt);if(gt=et(p.lowFlank,p.flank,M(-.4,.2,jt+.25*Jt)),gt=et(gt,p.back,ne*.85),Ot=Dt(d.flank,d.back,ne),J===0){let he=Math.exp(-(((rt[2]-Mt+.01)/.05)**2))*M(-.3,.3,ct[0]*(rt[0]>=0?1:-1));gt=et(gt,p.shoulder,he*.6);let Qt=M(Lt+.02,Lt-.05,rt[2])*M(-.2,-.8,ct[2])*M(nt+.02,nt-.06,rt[1]);if(gt=et(gt,p.rump,Qt*.6),F){let me=M(.4,.8,jt+.15*Jt)*M(Lt-.06,Lt+.02,rt[2]),Ae=Math.exp(-(((rt[2]-Mt-.035+.02*Jt)/.05)**2))*M(v+.02,nt-.04,rt[1]),re=te(Math.max(me,Ae),0,1);gt=et(gt,p.dark,re*.92),Ot=Dt(Ot,.3,re)}gt=et(gt,p.belly,ie);let oe=M(Mt-.06,Mt+.01,rt[2])*ie;gt=et(gt,p.white,oe),Ot*=1-ie,dt=Dt(.017,.024,M(.1,.85,jt))*(1+.1*se),dt=Dt(dt,.014,M(.3,.9,ie)),dt=Math.max(dt,.022*oe),rt[2]<Lt&&(dt=Math.max(dt,.024*Qt))}else gt=et(gt,p.white,M(.2,.65,ie+.15*Jt)),Ot*=1-M(.2,.6,ie),dt=Dt(.026,.024,ie)*(.85+.15*_)*(1+.1*se),F&&(gt=et(gt,p.dark,M(.6,.95,jt)*.6));let ae=Vt[q];if(ae>0){let he=Xt[q],Qt=he>=0&&Ft[he],oe=rt[0]>=0?1:-1,me=M(-.2,.5,ct[0]*oe),Ae=et(gt,p.belly,M(.2,.7,Y[q])*(1-me)),re,Fe=.012*Jt;if(Qt){let cn=v+.01*A+.02*M(-.2,.8,ct[2]);re=M(cn+.012,cn-.012,rt[1]+Fe),re=Math.max(re,.8*M(.4,.85,ct[2])*M(v+.075,v+.03,rt[1])*A)}else{let cn=O+.012+.03*A*M(.1,.8,ct[2]);re=M(cn+.012,cn-.012,rt[1]+Fe),re=Math.max(re,.85*M(.35,.8,ct[2])*M(ot-.01,O+.03,rt[1])*A)}re=te(re*1,0,1),Ae=et(Ae,et(p.stockingEdge,p.stocking,M(.3,.9,re)),re);let ke=Dt(.007,.018,M(Qt?v-.06:O,Qt?v+.06:ot+.04,rt[1]));Qt?ke=Math.max(ke,.009*M(-.2,-.8,ct[2])*M(v-.1,v-.02,rt[1])):ke=Math.max(ke,.024*M(-.1,-.7,ct[2])*M(ot-.04,ot+.05,rt[1])),he>=0&&At[he]&&(ke=.005,Ae=p.stocking),gt=et(gt,Ae,ae),Ot=Dt(Ot,d.leg*(1-re),ae),dt=Dt(dt,ke,ae)}Bt=.45}else if(J===4){let jt=ht[q],ie=zt(ct,D(q)),ne=M(-.45,.55,ie+.3*Jt);gt=et(p.tailUnder,p.tail,ne),Ot=d.tail*(.55+.45*ne)*M(.02,.2,jt);let ae=Math.exp(-(((jt-.14)/.05)**2))*M(.2,.75,ie);gt=et(gt,p.gland,ae*.75);let he=1-.17*k,Qt=Math.exp(-(((jt-he+.06)/.07)**2));gt=et(gt,p.dark,Qt*.35);let oe=k>0?M(he-.02,he+.04,jt+.035*Jt):0;gt=et(gt,p.tailTip,oe),Ot*=1-oe,dt=Dt(.024,.04,M(0,.35,jt))*(1-.35*M(.88,1,jt)),Bt=.4}else if(J===5){let jt=N[rt[0]>0?0:3],ie=[jt.P[9],jt.P[10],jt.P[11]],ne=[jt.P[6],jt.P[7],jt.P[8]],ae=[jt.P[3],jt.P[4],jt.P[5]],he=zt(ct,ie),Qt=G(rt,[jt.P[0],jt.P[1],jt.P[2]]),oe=zt(Qt,ne)/.095,me=Math.abs(zt(Qt,ae))/(.022*Math.max(.25,1-oe));he>.25?(gt=et(p.head,p.earInner,M(.25,.7,he)*(1-M(.75,1.05,me))),dt=.012*(1-M(.4,1,oe))):(gt=et(p.earBack,p.head,M(.12,-.05,oe)*.9),dt=.005),Ot=0}else{let jt=Yt(rt);gt=p.head,Ot=d.head;let ie=M(.05,.1,jt[2])*M(-.1,.5,ct[1]);gt=et(gt,p.muzzleTop,ie*.6);let ne=M(.035,.065,jt[2])*M(-.018,-.032,jt[1]-.06*(jt[2]-.1))*M(.1,.5,Math.abs(ct[0])),ae=M(-.01,-.03,jt[1]+.25*(jt[2]-.02)+.01*Jt)*M(.075,.02,jt[2])*M(.012,.03,Math.abs(jt[0])),he=M(-.03,-.05,jt[1])*M(-.1,-.6,ct[1]),Qt=M(-.034,-.055,jt[1])*M(.08,.03,jt[2]),oe=te(Math.max(ne,ae,he,Qt,J===6?.85:0),0,1);gt=et(gt,p.white,oe),Ot*=1-oe;let me=It(jt,[.025,.012,.05],[.017,-.018,.085]),Ae=Math.exp(-((me.d/(.0045+.003*me.t))**2))*S*(1-.6*m);gt=et(gt,p.tear,Ae*.85);let re=M(-.015,-.06,jt[2])*M(.03,.05,Math.abs(jt[0]))*M(.015,-.015,jt[1]);if(dt=Dt(.009,.0035,M(.02,.1,jt[2])),jt[1]>.03&&jt[2]<.02&&(dt=.009),dt=Math.max(dt,.024*(.8+.2*_)*re),J===6&&(dt=Dt(.004,.012,M(.08,0,jt[2]))),J===2&&(dt=Dt(dt,.024,M(-.05,-.075,jt[1])*M(.06,0,jt[2]))),J===2&&jt[2]<-.07){let Re=M(-.07,-.11,jt[2]);dt=Dt(dt,.02,Re)}for(let Re of mt){let ii=Gt.dist(Re,rt[0],rt[1],rt[2]);Math.abs(ii)<.0032&&(Pt=Math.min(Pt,Math.abs(ii)-.0013)),Math.abs(ii)<.0011?(Et=kt.DARK_SKIN,dt=0):Math.abs(ii)<.0032&&(dt=Math.min(dt,.001))}let Fe=Gt.dist(H,rt[0],rt[1],rt[2]);Fe<.0015&&jt[2]>.138?(Et=kt.NOSE,gt=bt(1709590),dt=0):Fe<.0035&&jt[2]>.13&&(Pt=Math.min(Pt,Fe-.0022),dt=Math.min(dt,.0015));let ke=M(.012,.03,jt[2]),cn=ct[0]*Math.sign(jt[0]||1);if(s[q]!==2){let Re=Gt.evalList(_t,rt[0],rt[1],rt[2]),ii=jt[2]>.025?cn<.55||ct[1]>.3:cn<.2&&ct[1]>-.5;Re<-4e-4&&ii?(Et=kt.MOUTH,gt=bt(7222328),dt=0):Re<-4e-4?dt=Math.min(dt,Math.max(0,-Re-.0015)):Re<.006&&(Pt=Math.min(Pt,Dt(1,Re-.0018,ke)),dt=Math.min(dt,Dt(dt,Dt(0,.003,M(.002,.006,Re)),ke)))}else{let Re=Gt.evalList(U,rt[0],rt[1],rt[2]),ii=cn<.45||ct[1]>.35;Re<0&&ii?(Et=kt.MOUTH,gt=bt(7222328),dt=0):Re<0?dt=Math.min(dt,Math.max(0,-Re-.0015)):Re<.005&&(Pt=Math.min(Pt,Dt(1,Re-.0015,ke)),dt=Math.min(dt,Dt(dt,Dt(0,.003,M(.0015,.005,Re)),ke)))}for(let Re of lt)Gt.dist(Re,rt[0],rt[1],rt[2])<8e-4&&(Et=kt.KERATIN,gt=bt(15261900),dt=0,Pt=1);Bt=.3}m>0&&Et===kt.FUR&&(dt=Dt(dt,Math.max(dt*.8,J===2||J===6?.008:.016),m),Ot*=1-.8*m);let ce=pe(rt[0]*6+5+I,rt[1]*6,rt[2]*6,2)-.5;Et===kt.FUR&&(gt=[gt[0]*(1+.14*Jt+.1*ce+.06*se),gt[1]*(1+.12*Jt+.06*se),gt[2]*(1+.1*Jt-.08*ce+.06*se)]),V[q]=Pt,K[q]=dt,Z[q*4]=gt[0],Z[q*4+1]=gt[1],Z[q*4+2]=gt[2],Z[q*4+3]=Et,wt[q*4+2]=Et===kt.FUR?te(Ot*(.85+.3*se),0,1):0,wt[q*4+3]=Et===kt.FUR?Bt:0,Et===kt.KERATIN&&(wt[q*4]=.7),Et===kt.NOSE&&(wt[q*4]=.55)}Fn(K,a.neighbors,3,q=>Z[q*4+3]>0);let it=new Float32Array(o).fill(1),St=new Float32Array(o*4);return{comb:j,tint:Z,pattern:it,mark:V,furLen:K,patternColor:St,surf:wt,region:yt,ventral:Y,tailT:ht}}var yu,zb,Mu=qt(()=>{js();Ic();qe();de();Be();yu={red:{back:11819050,flank:12872242,lowFlank:13204034,head:13267510,muzzleTop:11823668,shoulder:12937778,white:15526114,belly:14209738,stocking:1643535,stockingEdge:3810328,earBack:1972244,earInner:15129803,tail:10770988,tailUnder:12616784,tailTip:15789026,gland:3810840,tear:4074014,rump:13208152,dark:2759700,ag:{back:.35,flank:.1,head:.05,leg:0,tail:.55}},cross:{back:9066036,flank:10250820,lowFlank:9069640,head:11038782,muzzleTop:8016436,shoulder:9329206,white:13617340,belly:3814448,stocking:1380880,stockingEdge:2760728,earBack:1709330,earInner:13616306,tail:7227954,tailUnder:9069640,tailTip:15262424,gland:2759700,tear:2759700,rump:9069640,dark:1972760,ag:{back:.55,flank:.45,head:.15,leg:0,tail:.7}},silver:{back:9342090,flank:8026230,lowFlank:3025962,head:6184026,muzzleTop:2104860,shoulder:7631471,white:5920854,belly:1973274,stocking:1183760,stockingEdge:1578516,earBack:1315344,earInner:6973542,tail:2368032,tailUnder:1841688,tailTip:15394526,gland:1315344,tear:1315344,rump:3815478,dark:1446930,ag:{back:.85,flank:.8,head:.6,leg:.1,tail:.3}},urban:{back:8276526,flank:9857098,lowFlank:10123874,head:10118208,muzzleTop:9067066,shoulder:8802863,white:14209736,belly:11051160,stocking:1840914,stockingEdge:3811870,earBack:1972244,earInner:14076600,tail:7226928,tailUnder:9333328,tailTip:14736080,gland:2759700,tear:3810840,rump:10123874,dark:2759700,ag:{back:.6,flank:.55,head:.15,leg:0,tail:.65}}},zb=8021072});function fo(t){return t._fox||(t._fox={ear:[{sw:0,v:0,target:0,tNext:.5},{sw:0,v:0,target:0,tNext:1.3}],listen:0,tiltPh:t.rand()*be,idleT:6+t.rand()*6}),t._fox}function Wb(t,e){let n=(t*.55+e)%2,i=n<1?1:-1,r=n%1,s=L(0,.3,r);return $t(-i,i,s)}function Eu(t,e,n,i,r,s){if(e<=0)return;let a=Wb(n,s);x(t,"lookW",0,e),x(t,"headPitch",.4,e),x(t,"headRaise",-.008/uo(i),e),x(t,"neckReach",.014/uo(i),e),t.headRoll+=.42*a*e,t.headYaw+=.1*a*e,x(t,"earFlat",-.25,e),x(t,"earTwitch",0,e),x(t,"tailIdle",.2,e),r.listen=Math.max(r.listen,e)}function Gb(t,e,n){let i=n.engine,r=fo(i),s=i.cfg;r.listen=0;for(let c of n.oneshots){let l=ho(c.w);if(!(l<=0)&&c.name==="hit"){let u=l*(1-L(.45,.75,c.t)*.6);x(t,"tailLift",-.7,u),x(t,"tailStiff",1.5,u),x(t,"tailIdle",0,u)}}for(let c of n.postures)if(c.name==="death"){let l=ho(Zt(c.w,0,1))*L(.3,1,c.t);x(t,"earFlat",1.1,l),x(t,"earTwitch",0,l),x(t,"headRoll",c.side*.8,l),t.headPos.y+=.035*s.s*l}let a=wu(n,"sit");if(a){let c=ho(Zt(a.w,0,1))*L(.4,1.4,a.t);x(t,"tailSide",a.side*1.5,c),x(t,"tailCurl",a.side*2.2,c),x(t,"tailStiff",.8,c),x(t,"headRaise",.012/uo(i),c)}let o=wu(n,"sleep");if(o&&o.tune.style!=="lateral"){let c=ho(Zt(o.w,0,1))*L(1.2,3.2,o.t);x(t,"bend",o.side*1.8,c),x(t,"tailSide",o.side*3.6,c),x(t,"tailCurl",0,c),x(t,"tailStiff",.6,c),x(t,"headYaw",o.side*1.5,c),x(t,"flex",.25,c),t.headPos.y+=.032*s.s*c,t.headPos.addScaledVector(i.fr.F,-.1*s.s*c).addScaledVector(i.fr.Lf,o.side*.05*s.s*c)}i.idleVariants!==!1&&n.idle.w>.98&&!Su(n)&&!i.input.look&&!i.input.follow?(r.idleT-=e,r.idleT<=0&&(r.idleT=8+i.rand()*10,n.play("listen",{paw:i.rand()<.45}))):Su(n)&&(r.idleT=Math.max(r.idleT,4))}function Xb(t,e){let n=fo(t),i=t.P,r=t.cfg;if(t.lod>=2||!r.hasEars)return;let s=1-i.eyelid*.8,a=1-L(.5,3,t.speed/r.sq),o=n.listen;for(let c=0;c<2;c++){let l=n.ear[c],u=c===0?1:-1,h=c===0?t.bone.earL:t.bone.earR;if(!h)continue;l.tNext-=e*(1+1.5*o),l.tNext<=0&&(l.tNext=.8+t.rand()*3,l.target=o>.3?(t.rand()-.5)*.5:t.rand()<.35?0:(t.rand()-.2)*1.4*u);let f=l.target*a*s*(1-Math.max(0,i.earFlat)*(1-o))*(1-L(.25,.7,Math.abs(i.roll)))*(1-Zt(i.headW,0,1)),p=17;if(l.v+=(p*p*(f-l.sw)-2*p*l.v)*e,l.sw+=l.v*e,Math.abs(l.sw)<1e-4)continue;let d=Vb.setFromMatrixPosition(h.matrixWorld);lo.setFromRotationMatrix(h.matrixWorld),vu.set(0,1,0).applyQuaternion(lo),lo.premultiply(Ce(vu,l.sw)),h.matrixWorld.compose(d,lo,Hb)}}function ku(t){return{kind:"oneshot",fade:.15,needsStand:!0,airborne:!0,start(e,n){let i=n.engine;e.run=t?0:L(1.2,3,i.speed/i.cfg.sq),e.delay=e.run>.5?0:(e.opts.listen??Yb)*i.cfg.sq,e.ph=i.rand()*2,e.dur=1/0,e.run>.5&&(e.lunge={...e,tune:{style:"bite-lunge"}},ue.attack.start(e.lunge,n))},update(e,n,i){if(e.lunge)return e.lunge.t=e.t,ue.attack.update.call(ue.attack,e.lunge,n,i);if(e.t<e.delay)return!1;e.leap||(e.leap={...e,t:0,tune:jb,opts:{target:e.opts.target}},ue.jump.start(e.leap,i));let r=e.leap;return r.t=e.t-e.delay,ue.jump.update(r,n,i),e.phase=r.phase,e.landT!==void 0&&e.t-e.landT>1.25},onLand(e,n){if(e.lunge)return ue.attack.onLand.call(ue.attack,e.lunge,n);if(!e.leap)return;ue.jump.onLand(e.leap,n),e.landT=e.t;let i=n.engine,r=i.legs[0].contact.clone().lerp(i.legs[1].contact,.5),s=e.opts.target?e.opts.target.clone().sub(i.pos).setY(0).normalize():i.forward(i.heading,new Wt);i.emit("attackHit",{position:r,direction:s,style:"pounce"})},apply(e,n,i,r){let s=r.engine,a=i.t,o=s.cfg,c=o.s;if(i.lunge)return ue.attack.apply(e,n,i.lunge,r);let l=fo(s),u=n*(1-L(i.delay-.35,i.delay-.05,a));Eu(e,u,a,s,l,i.ph),i.opts.target&&(e.look=i.opts.target,x(e,"lookW",.5,n*(1-u)));let h=L(i.delay-.45,i.delay-.1,a)*(i.leap&&i.leap.phase!=="crouch"?0:1)*n;x(e,"dropH",.3,h),x(e,"dropF",.12,h),x(e,"headPitch",.35,h),x(e,"earFlat",-.2,n*(i.landT===void 0?1:1-L(.4,.9,a-i.landT)));let f=i.leap;if(f){if(ue.jump.apply(e,n,f,r),f.phase==="air"){let p=2*f.vy/9.81,d=Zt((f.t-f.tAir)/p,0,1),m=L(0,.1,f.t-f.tAir)*n,b=i.air||(i.air={});b.pitch=$t(.35,-.8,L(.1,.7,d)),b.flex=$t(-.15,.25,L(.2,.8,d)),b.tail=$t(.2,1.1,L(.2,.85,d)),b.head=$t(-.1,.35,L(.2,.75,d))-.9*b.pitch,b.ext=L(.1,.5,d)*(1-L(.8,1,d)),b.jaw=.3*L(.6,.95,d),b.x=d,Au(e,b,m),x(e,"jawOmega",25,n),Tu(e,s,L(.05,.4,d)*m,d)}else if(f.phase==="land"){let p=f.t-f.tLand;i.air&&Au(e,i.air,n*(1-L(0,.3,p)));let d=(1-L(.45,.8,p))*n;Tu(e,s,d,1);let m=L(.03,.42,p)*(1-L(.7,1.15,p))*n;if(!i.plungeAt){let b=new Wt().copy(s.fr.shC).addScaledVector(s.forward(s.heading,Ut()),.1*c),y={cfg:o,fr:s.fr,heading:s.heading,legs:[{plant:b},{plant:b}]};i.plungeAt=q0(y,new Wt,1.1,(_,g)=>s.terrainH(_,g),.55),i.plungeAt.y+=.012*c}if(m>0){let b=i.plungeAt;e.headPos.lerp(b,m/Math.max(.001,e.headW+m)),x(e,"headW",1,m),x(e,"headReach",1,m),x(e,"headPitch",1.1,m),x(e,"headOmega",2.2,m)}x(e,"jaw",.3*(1-L(.1,.3,p))+.05*L(.35,.6,p)*(1-L(.9,1.1,p)),n),x(e,"jawOmega",30,n),x(e,"dropF",.45,d),x(e,"dropH",.15,d),x(e,"tailLift",.5,(1-L(.2,.8,p))*n)}}}}}function Tu(t,e,n,i){if(n<=0)return;let r=e.cfg.s,s=e.forward(e.heading,Ut()),a=e.left(e.heading,Ut());for(let o=0;o<2;o++){let c=e.legs[o].def,l=Ut().copy(e.fr.shC).addScaledVector(s,$t(.14,.1,i)*r).addScaledVector(a,c.s*c.cx*.5),u=e.terrainH(l.x,l.z);l.y=Math.max(u+.004*r,$t(e.fr.shC.y-.12*r,u+.004*r,L(.45,1,i))),t.legs[o].target.lerp(l,n/Math.max(.001,t.legs[o].reach+n)),fe(t,o,"reach",1,n)}}function Au(t,e,n){if(!(n<=0)){x(t,"pitch",e.pitch,n),x(t,"flex",e.flex,n),x(t,"tailLift",e.tail,n),x(t,"tailStiff",1.4,n),x(t,"tailIdle",0,n),x(t,"headPitch",e.head,n),x(t,"jaw",e.jaw,n);for(let i=2;i<4;i++)t.legs[i].extend=$t(t.legs[i].extend,1,e.ext*n)}}var lo,Hb,Vb,vu,ho,uo,Su,wu,qb,Yb,jb,Kb,Jb,Zb,Ru,Cu=qt(()=>{Kn();ai();gi();lo=new we,Hb=new Wt(1,1,1),Vb=new Wt,vu=new Wt,ho=t=>t*t*(3-2*t),uo=t=>t.cfg.unit,Su=t=>t.postures.some(e=>e.target>0)||t.oneshots.some(e=>!e.stopping),wu=(t,e)=>t.postures.find(n=>n.name===e&&n.w>0);qb={kind:"oneshot",fade:.35,start(t,e){t.dur=t.opts.loop?1/0:t.opts.duration??3.2+e.engine.rand()*1.6,t.ph=e.engine.rand()*2,t.paw=t.opts.paw?e.engine.rand()<.5?0:1:-1},update(t){return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=fo(r),a=r.cfg.s;if(Eu(t,e,n.t,r,s,n.ph),x(t,"speedScale",.3,e),n.paw>=0){let o=e*L(.3,.8,n.t)*(1-L(n.dur-.7,n.dur-.2,n.t)),c=n.paw,l=r.legs[c],u=Ut().copy(l.plant).addScaledVector(r.forward(r.heading,Ut()),-.012*a);u.y+=.07*a,t.legs[c].target.lerp(u,o/Math.max(.001,t.legs[c].reach+o)),fe(t,c,"reach",1,o),x(t,"side",-(c===0?1:-1)*.004/uo(r),o)}}},Yb=1.4,jb={height:.55,distance:1.2,land:[.55,.3]};Kb=ku(!1),Jb=ku(!0);Zb={...ue.hit,kind:"oneshot",fade:.12},Ru={update:Gb,pose:Xb,actions:{attack:Kb,pounce:Jb,listen:qb,hit:Zb,death:{...He.death,kind:"posture",fadeOut:1.2}}}});var dr,Iu,Lu=qt(()=>{Cu();dr=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s}),Iu={hooks:Ru,maxSpeed:13,accel:[5,9],decel:9,turnRate:2.8,latAccelMax:11,gears:{walk:.8,trot:2,canter:3.6,gallop:8},gallopBlend:[3.4,6.5],gaits:[dr("walk",0,1.1,.72,[.25,.75,0,.5],{liftF:.032,liftH:.027,bobF:.003,bobH:.003,flex:0,lat:.05,fold:1,heel:35,tail:0,drop:0,width:.85}),dr("walk",.85,1.55,.63,[.25,.75,0,.5],{liftF:.04,liftH:.032,bobF:.005,bobH:.005,flex:0,lat:.05,fold:1.2,heel:42,tail:.12,drop:0,width:.7}),dr("trot",1.2,2.45,.47,[.53,.03,0,.5],{liftF:.053,liftH:.045,bobF:.009,bobH:.009,flex:.02,lat:.015,fold:1.45,heel:50,tail:.3,drop:.003,width:.5}),dr("trot",2.8,2.95,.39,[.53,.03,0,.5],{liftF:.064,liftH:.054,bobF:.012,bobH:.012,flex:.03,lat:.01,fold:1.6,heel:58,tail:.4,drop:.006,width:.48}),dr("canter",3.6,3.1,.35,[.3,.45,0,.3],{liftF:.085,liftH:.075,bobF:.012,bobH:.018,flex:.2,lat:0,fold:1.8,heel:62,tail:.6,drop:.01,width:.75}),dr("gallop",6,3.55,.27,[.52,.42,0,.1],{liftF:.105,liftH:.095,bobF:.016,bobH:.024,flex:.34,lat:0,fold:1.9,heel:68,tail:.8,drop:.016,width:1}),dr("gallop",12,4.1,.21,[.52,.42,0,.1],{liftF:.125,liftH:.115,bobF:.016,bobH:.026,flex:.44,lat:0,fold:2,heel:72,tail:.9,drop:.026,width:1})],feet:{front:{type:"digitigrade",curl:55},hind:{type:"digitigrade",curl:65}},stance:{width:1,gallopWidth:.6,sprawl:0,crouch:0,scuff:[11,18,0]},body:{chest:{y:.305,hh:.112,hw:.068},pelvis:{y:.31,hh:.11,hw:.076},back:.036},head:{carriage:[[0,.09,-.02,-.02],[.8,-.008,.01,.16],[2,-.045,.026,.3],[4.2,-.04,.032,.25],[8,-.037,.043,.18]],stab:[[0,0],[.7,.22],[1.5,.3],[4,.34],[8,.6]],neckBend:42,neckPivot:.6,yaw:1.3,pitchUp:.6,pitchDown:.75},tail:{carriage:[[0,[-24,-32,-38,-41,-43,-43,-42,-40,-37,-33]],[.8,[-14,-20,-24,-27,-28,-28,-27,-25,-22,-19]],[2,[-8,-10,-12,-13,-13,-12,-11,-9,-7,-5]],[4.2,[-5,-7,-7,-7,-6,-5,-4,-3,-2,-1]],[8,[-3,-4,-4,-3,-2,-1,0,1,1,2]]],stiffness:.85,sway:6,flick:0,wag:0,swish:0,curl:0,balance:.65,radius:[.05,.052]},ears:{rest:[0,0],mobility:1.2,speedFlatten:.5,twitch:1.2,prick:.5},breath:{rate:.35,amp:.012,pant:!0,pantRate:4,pantAmp:.05,heatSpeed:5},actions:{attack:{style:"pounce"},eat:{style:"tear",dropF:.3,dropH:.1,ahead:.75},drink:{dropF:.34,dropH:.12,ahead:.75},jump:{height:.6,distance:2},sit:{dropH:.9},lie:{},sleep:{style:"curl"}}}});var Nu={};qn(Nu,{EYE_LOOK:()=>Nc,KIT_EYE:()=>Fu,default:()=>$b});function Qb(t){return{...t.juv?Fu:Nc,lidColor:Lc(t).lid}}var Fc,$b,Nc,Fu,Du=qt(()=>{js();Rc();Ic();Mu();Lu();de();Fc=[["red","Red fox",.7],["cross","Cross fox",.12],["silver","Silver fox",.08],["urban","Urban fox (dark winter coat)",.1]],$b={id:"fox",name:"Red fox",latin:"Vulpes vulpes",group:"paws",plan:"quadruped",covering:"fur",variants:Fc.map(([t,e])=>({id:t,name:e,latin:"Vulpes vulpes"})),variation(t,e){let n=e.sex||(t()<.5?"male":"female"),i=e.age||"adult",r=i==="juvenile"?1:0,s=n==="male",a=()=>(t()+t()+t()-1.5)/1.5,o=Ie(Math.imul((e.seed??1)+1013904242,2654435761)^1541459225);for(let d=0;d<3;d++)o();let c=e.variant&&Fc.some(d=>d[0]===e.variant)?e.variant:null;if(c)o();else{let d=o();c="red";for(let[m,,b]of Fc){if(d<b){c=m;break}d-=b}}let l=(s?1.04:.96)*(1+.04*a())*(r?.55:1),u=1+.03*a()-.1*r,h=(s?1.03:.98)*(1+.02*a()),f=Math.floor(t()*1e6),p=(d,m)=>c==="silver"?d:m;return{sex:n,age:i,size:l,variant:c,juv:r,muzzle:(s?1.02:.99)*(1+.04*a())*(r?.7:1),headW:(s?1.05:.98)*(1+.025*a())*(r?1.06:1),ear:(1+.05*a())*(r?1.12:1),eyeK:r?1.18:1,tail:(1+.05*a())*(r?.72:1),tailBrush:(1+.07*a())*(r?.75:1),ruff:(s?1.1:.9)+.12*a()-.2*r,slim:(s?1.04:.97)*(1+.03*a())*(r?1.08:1),boneK:r?1.12:1,pawK:r?1.15:1,bib:1+.25*a(),stockings:p(1,Math.max(.2,1+.45*a())),tailTip:o()<.08&&c==="red"?0:.75+.5*o(),tear:.7+.5*o(),coatWarmth:1.3*a(),coatLightness:.16*a(),coatSeed:f,minThick:.0022,warps:[{type:"legs",k:u,top:.25},{type:"length",k:1+.03*a()-.05*r,z0:-.19,z1:.24},{type:"scaleAbout",c:vn,k:h*(r?1.3:1),r0:.05,r1:.12},...r?[[.028,.2],[-.028,.2],[.033,-.2],[-.033,-.2]].map(([d,m])=>({type:"scaleAbout",c:[d,.015,m],k:1.18,r0:.018,r1:.04})):[]]}},rig:t=>gu(t),sculpt:(t,e,n)=>xu(t,e,n),regions:bu,coat:_u,eyeSpecs:t=>{let e=Qb(t);return[1,-1].map(n=>({side:n,spec:Ks(t),headOrigin:vn,bone:"head",look:e}))},motion:Iu,render:{markColor:[.012,.01,.009],strandDensity:1400,clumpDensity:.9}},Nc={pupil:"slit",lids:"mammal",iris:{inner:[.5,.26,.04],mid:[.62,.32,.06],hi:[.8,.5,.14],outer:[.19,.065,.012]},sclera:{color:[.2,.15,.11],visible:!1},lidColor:[.45,.14,.035],pupilSize:[.12,.75]},Fu={...Nc,iris:{inner:[.1,.13,.17],mid:[.2,.25,.32],hi:[.36,.42,.5],outer:[.06,.07,.09]}}});function Uu(t,e,n,i,r){let s=G(e,t),a=ye(s),o=T(s),c=G(r,$(o,zt(r,o)));c=T(c);let l=Math.max(-1,Math.min(1,(n*n+a*a-i*i)/(2*n*a)));return E(t,E($(o,l*n),$(c,Math.sqrt(1-l*l)*n)))}function Dc(t={}){let e={tailBase:[0,.021,-.052],lumbosacral:[0,.037,-.03],lumbarMid:[0,.042,-.017],thoraxRear:[0,.045,-.004],chestMid:[0,.047,.009],neckBase:[0,.049,.018],neckMid:[0,.0505,.023],occiput:[0,.052,.028],nose:[0,.0505,.088],jawHinge:[0,.0395,.03],jawTip:[0,.0405,.086],scapTopL:[.013,.054,.012],shoulderL:[.0175,.034,.016],wristL:[.025,.0055,.011],mcpL:[.025,.0036,.0225],ftoeL:[.025,.0011,.0395],hipL:[.0105,.028,-.044]},n=Zs.tilt*Math.PI/180;e.hockL=[Zs.x,.0056+.0377*Math.sin(n),e.hipL[2]-Zs.hockBack],e.mtpL=[Zs.x,.0056,e.hockL[2]+.0377*Math.cos(n)],e.htoeL=[Zs.x,.0012,e.mtpL[2]+.0606],e.kneeL=Uu(e.hipL,e.hockL,po.fem,po.tib,[.12+mo*1.6,0,1]),e.elbowL=Uu(e.shoulderL,e.wristL,po.hum,po.rad,[.08+mo*1.6,0,-1]);let i=Ge(es);return e.eyeBaseL=i,e.eyeTopL=[i[0],i[1]+.008,i[2]],e.throatBase=[0,.044,.036],e.throatTip=[0,.03,.046],e.tongueBase=[0,.0425,.079],e.tongueTip=[0,.0435,.046],e}function Bu(t={}){let e=Dc(t);return ze({joints:e,unit:Ou,headOrigin:En,bones:ln({tailSegs:0,ears:!1,jaw:!0,extra:[["eye{S}","eyeBase{S}","eyeTop{S}","head",{region:"head",group:"eye{S}"}],["throat","throatBase","throatTip","head",{region:"head",group:"throat"}],["tongue","tongueBase","tongueTip","jaw",{region:"jaw",group:"tongue"}]]}),axial:{points:["nose","occiput","neckMid","neckBase","chestMid","thoraxRear","lumbarMid","lumbosacral","tailBase"],bones:["head","neck2","neck1","chest","spine3","spine2","spine1","pelvis"],blend:{1:[We(-.0084),We(.0084),.5],2:[We(-.0042),We(.0042)],3:[We(-.0042),We(.0042)]}},limbs:ty(t),appendages:[{group:"eyeL",bone:"eyeL",blend:[We(-.0014),We(.0021)]},{group:"eyeR",bone:"eyeR",blend:[We(-.0014),We(.0021)]},{group:"throat",bone:"throat",blend:[We(-.00105),We(.0021)]}],webTags:["groin","thighweb","armpit"]})}function ty(t={}){let e=hn({front:{tCore:.75,aCore:We(.0035),aBody:We(.0021),midX:We(28e-5)},hind:{}}),n=t.hindField||{tCore:.15,aCore:We(.0035),aBody:We(7e-4),midX:We(28e-5)},i=t.segField||{tCore:0,aCore:We(.003),aBody:We(5e-4),midX:We(28e-5)};for(let r of["L","R"]){let s=r==="L"?1:-1;if(t.splitHind!==!0){e["H"+r]={side:s,S:r,front:!1,bones:["femur"+r,"tibia"+r,"metatarsus"+r,"hpaw"+r],proximal:["femur"+r],distal:["hpaw"+r],field:{a:"hip"+r,b:"knee"+r,top:"femur"+r,...n}};continue}e["H"+r]={side:s,S:r,front:!1,bones:["femur"+r],proximal:["femur"+r],distal:[],field:{a:"hip"+r,b:"knee"+r,top:"femur"+r,...n}},e["H"+r+"s"]={side:s,S:r,front:!1,bones:["tibia"+r],proximal:["tibia"+r],distal:[],field:{a:"knee"+r,b:"hock"+r,top:"tibia"+r,...i}},e["H"+r+"f"]={side:s,S:r,front:!1,bones:["metatarsus"+r,"hpaw"+r],proximal:["metatarsus"+r],distal:["hpaw"+r],field:{a:"hock"+r,b:"mtp"+r,top:"metatarsus"+r,...i}}}return e}var En,Ge,po,mo,Zs,es,Ou,We,ur=qt(()=>{Ln();fi();de();En=[0,.06,.049],Ge=t=>[t[0]+En[0],t[1]+En[1],t[2]+En[2]],po={hum:.026,rad:.022,fem:.064,tib:.071},mo=.25;Zs={x:.035,hockBack:.0175,tilt:4.4},es=[.0152,.0012,-2e-4];Ou=.3,We=t=>t/Ou});function Pu(t,e,n,i,r,s,a,o,c){let l=T(G(n,e)),u=T(G(i,e)),h=T(E(l,u)),f=T(Kt(l,u));t.fin({tag:a,bone:o,group:c,o:E(e,$(h,r)),u:h,v:f,poly:[[0,-.02],[s,-.02],[s,.02],[0,.02]],t:.0026,round:.0012,k:6e-4,carve:!0})}function ny(t,e,n){let i=t.prims.filter(o=>o.part==="body"),r=o=>Gt.evalList(i,e[0]+n[0]*o,e[1]+n[1]*o,e[2]+n[2]*o),s=-.02,a=.02;for(let o=0;o<40;o++){let c=.5*(s+a);r(c)<0?s=c:a=c}return E(e,$(n,.5*(s+a)))}function Uc(t={}){let e=t.sex==="male",n=(t.tympanum||(e?.0105:.0074))*(t.variant==="common-frog"?.78:1);return{c:[.0262,-.0085,-.0235],n:T([1,.12,-.25]),r:n}}function zu(t,e,n={}){let i=e.J,r=n.sex==="male",s=n.variant==="common-frog",a=n.plump||1,o=d=>{let m=T(d.ydir),b=d.lateral||ey,y=T(Kt(b,m));return t.ell({...d,axis:y,up:m,r:[d.r[0],d.r[1],d.r[2]]})},c=T([0,.22,1]);t.ell({tag:"trunk",bone:"spine2",c:[0,.0375,-.012],r:[.032*a,.0205,.037],axis:c,k:0}),t.ell({tag:"chest",bone:"chest",c:[0,.041,.012],r:[.026*a,.0185,.02],axis:c,k:.012}),t.ell({tag:"shoulders",bone:"chest",c:[0,.049,.015],r:[.024,.012,.016],k:.012}),t.ell({tag:"belly",bone:"spine2",c:[0,.027,-.016],r:[.031*a,.0135,.03],axis:T([0,.3,1]),k:.014}),t.ell({tag:"hump",bone:"pelvis",c:[0,.041,-.033],r:[.022,.0165,.017],k:.012}),t.ell({tag:"rump",bone:"pelvis",c:[0,.027,-.046],r:[.0175,.0155,.0135],axis:T([0,.5,1]),k:.012}),t.ell({tag:"vent",bone:"pelvis",c:[0,.016,-.059],r:[.004,.0022,.004],k:.002,carve:!0});let l={bone:"head"},u=n.headWidth||1;t.ell({...l,tag:"cranium",c:Ge([0,-.01,-.008]),r:[.0268*u,.0105,.03],k:.012}),t.ell({...l,tag:"snout",c:Ge([0,-.0115,.013]),r:[.019*u,.0088,.027],k:.01});for(let d of[1,-1]){t.cone({...l,tag:"canthus",a:Ge([.0105*d,-.0028,.006]),b:Ge([.0052*d,-.0045,.0305]),ra:.0028,rb:.0018,k:.005}),t.ell({...l,tag:"cheek",c:Ge([.0205*d*u,-.0145,-.017]),r:[.0095,.0092,.0145],k:.009}),t.ell({...l,tag:"lipwall",c:Ge([.0165*d*u,-.0142,.002]),r:[.0075,.0048,.028],axis:T([-.32*d,0,1]),k:.008}),t.ell({...l,tag:"temple",c:Ge([.02*d*u,-.0065,-.028]),r:[.009,.008,.011],k:.008}),t.sphere({...l,tag:"naris",c:Ge([.0056*d,-.0048,.0318]),rad:.0019,k:.0025}),t.sphere({...l,tag:"nostril",c:Ge([.0058*d,-.0035,.0322]),rad:9e-4,k:6e-4,carve:!0});let m=Uc(n),b=[m.c[0]*d,m.c[1],m.c[2]],y=[m.n[0]*d,m.n[1],m.n[2]],_=ny(t,Ge(b),y);t.ell({...l,tag:"tympanum",c:E(_,$(y,.0019-35e-5)),r:[m.r,m.r,.0019],axis:y,k:.0012,carve:!0});let g=Ge([.0142*d,.0012,-.0095]),A=Ge([.0228*d,-.001,-.0245]),k=Ge([.0268*d,-.0075,-.037]),S=[.024*d,.037,.018];t.cone({...l,tag:"stfold",a:g,b:A,ra:.0017,rb:.0021,k:.004}),t.cone({...l,tag:"stfold",a:A,b:k,ra:.0021,rb:.002,k:.004}),t.cone({tag:"stfold",bone:"chest",a:k,b:S,ra:.002,rb:.0015,k:.005});let R=t.prims.length;dn(t,$s,En,d,{bone:"eye"+(d>0?"L":"R"),orbit:{r:[.0085,.006,.004],at:[0,-.001,.007],k:.003}});for(let C of t.prims.slice(R))C.group="eye"+(d>0?"L":"R");let I=Ge([es[0]*d,es[1],es[2]]);t.ell({tag:"eyebase",bone:"eye"+(d>0?"L":"R"),group:"eye"+(d>0?"L":"R"),c:E(I,[5e-4*d,-.004,-5e-4]),r:[.0075,.005,.0082],k:.006})}t.ell({...l,tag:"palate",c:Ge([0,-.028,.005]),r:[.05,.0115,.06],axis:T([0,.04,1]),k:8e-4,carve:!0});let h={bone:"jaw",group:"jaw",part:"jaw"};t.ell({...h,tag:"mandible",c:Ge([0,-.0185,.004]),r:[.0232*u,.0066,.028],k:0}),t.ell({...h,tag:"chin",c:Ge([0,-.0188,.0255]),r:[.0105,.0055,.0068],k:.006});for(let d of[1,-1])t.ell({...h,tag:"jawcorner",c:Ge([.0195*d*u,-.0188,-.017]),r:[.0062,.0062,.0105],k:.006});let f={bone:"throat",group:"throat"};if(t.ell({...f,tag:"throat",c:[0,.0355,.036],r:[.0205,.0082,.019],k:.012}),t.ell({...f,tag:"gular",c:[0,.0335,.022],r:[.0195,.0095,.012],k:.012}),t.cone({bone:"tongue",group:"tongue",part:"tongue",tag:"tongue",a:i.tongueBase,b:Tt(i.tongueBase,i.tongueTip,.82),ra:.0028,rb:.0048,k:0}),t.ell({bone:"tongue",group:"tongue",part:"tongue",tag:"tonguetip",c:Tt(i.tongueBase,i.tongueTip,.88),r:[.0068,.0032,.0055],k:.003}),s)for(let d of[1,-1]){let m=[Ge([.0125*d,5e-4,-.012]),[.0165*d,.059,.013],[.0175*d,.0565,-.008],[.0165*d,.054,-.026],[.0135*d,.047,-.042]],b=["head","chest","spine3","spine2"];for(let y=0;y<4;y++)t.cone({tag:"dlfold",bone:b[y],a:m[y],b:m[y+1],ra:.0016,rb:.0016,k:.004})}let p=(r?1.18:1)*(n.armK||1);for(let d of["L","R"]){let m=d==="L"?1:-1,b=[m,0,0],y=U=>[U[0]*m,U[1],U[2]],_="F"+d,g=i["shoulder"+d],A=i["elbow"+d],k=i["wrist"+d],S=i["mcp"+d],R=i["ftoe"+d];o({tag:"armpit",bone:"humerus"+d,group:_,c:E(Tt(g,A,.3),y([-.003,.002,.002])),ydir:G(A,g),lateral:b,r:[.0075,.012,.0075],k:.01}),t.cone({tag:"upperarm",bone:"humerus"+d,group:_,a:g,b:A,ra:.0062*p,rb:.0048*p,k:.008}),t.cone({tag:"forearm",bone:"radius"+d,group:_,a:A,b:k,ra:.0048*p,rb:.0031,k:.003}),o({tag:"forearmmuscle",bone:"radius"+d,group:_,c:Tt(A,k,.3),ydir:G(k,A),lateral:b,r:[.0046*p,.0085,.0048*p],k:.003});let I=T(G(S,k)),C=[0,1,0];o({tag:"palm",bone:"metacarpus"+d,group:_,c:Tt(k,S,.55),ydir:I,lateral:T(Kt(I,C)),r:[.0045,.0068,.0022],k:.003});let w=T(G(R,S)),X=[[-.95,.0105,1],[-.62,.0135,1],[-.3,.0184,1],[.08,.0128,1]];for(let U=0;U<4;U++){let[N,Rt]=X[U],At=T([m*Math.sin(N),w[1],Math.cos(N)]),Ft=E(S,$(At,-.001)),v=E(Ft,$(At,Rt));v[1]=.0014,t.cone({tag:"finger",bone:"fpaw"+d,group:_,a:Ft,b:v,ra:.0017,rb:.0011,k:.0015}),t.sphere({tag:"fingertip",bone:"fpaw"+d,group:_,c:v,rad:.00135,k:.001}),U===0&&r&&t.ell({tag:"nuptial",bone:"fpaw"+d,group:_,c:Tt(Ft,v,.3),r:[.0022,.0022,.003],axis:At,k:.002})}let P="H"+d,tt=n.splitHind!==!0?P:P+"s",z=n.splitHind!==!0?P:P+"f",Q=i["hip"+d],at=i["knee"+d],ut=i["hock"+d],pt=i["mtp"+d],Ct=i["htoe"+d];o({tag:"groin",bone:"femur"+d,group:P,c:E(Tt(Q,at,.22),y([-.002,.004,0])),ydir:G(at,Q),lateral:b,r:[.0095,.016,.0095],k:.012,bias:.001}),t.cone({tag:"thigh",bone:"femur"+d,group:P,a:Q,b:at,ra:.0105,rb:.0058,k:.004}),o({tag:"thighmuscle",bone:"femur"+d,group:P,c:E(Tt(Q,at,.42),y([.0015,.0022,0])),ydir:G(at,Q),lateral:b,r:[.0128,.026,.0118],k:.0025}),t.sphere({tag:"kneecap",bone:"tibia"+d,group:tt,c:at,rad:.0046,k:.005}),t.cone({tag:"shank",bone:"tibia"+d,group:tt,a:at,b:ut,ra:.0056,rb:.0036,k:.006}),o({tag:"calf",bone:"tibia"+d,group:tt,c:E(Tt(at,ut,.36),y([.0012,6e-4,0])),ydir:G(ut,at),lateral:b,r:[.0066,.0185,.0064],k:.006}),n.foldSlots!==!1&&Pu(t,at,Q,ut,.0045,.038,"kneefold","tibia"+d,P),n.foldSlots!==!1&&Pu(t,ut,at,pt,.0035,.024,"anklefold","metatarsus"+d,P),t.sphere({tag:"heel",bone:"metatarsus"+d,group:z,c:ut,rad:.0038,k:.004}),t.cone({tag:"tarsus",bone:"metatarsus"+d,group:z,a:ut,b:pt,ra:.0036,rb:.0031,k:.004});let B=T(G(Ct,pt)),xt=T(Kt(B,[0,1,0])),mt=$(xt,zt(xt,[m,0,0])>0?-1:1),H=[[-.08,.021],[.1,.031],[.28,.043],[.52,.07],[.74,.042]],lt=U=>{let N=Math.cos(U),Rt=Math.sin(U);return T(E($(B,N),$(mt,-Rt)))},_t=E(pt,$(B,.004)),ft=[];t.ell({tag:"sole",bone:"hpaw"+d,group:z,c:E(pt,$(B,.009)),r:[.0052,.0028,.0105],axis:B,k:.003});for(let U=0;U<5;U++){let[N,Rt]=H[U],At=lt(N),Ft=E(_t,$(At,.004)),v=E(Ft,$(At,Rt-.008));v[1]=.0017,ft.push({b:Ft,tip:v,d:At}),t.cone({tag:"toe",bone:"hpaw"+d,group:z,a:E(pt,$(At,.002)),b:v,ra:.0024,rb:.0013,k:.002}),t.sphere({tag:"toetip",bone:"hpaw"+d,group:z,c:v,rad:.0015,k:8e-4})}{let U=[pt[0],pt[1]-.0024,pt[2]],N=T(G([Ct[0],.0019,Ct[2]],U)),Rt=T(Kt([0,1,0],N)),At=nt=>{let Mt=G(nt,U);return[zt(Mt,N),zt(Mt,Rt)]},Ft=[At(E(pt,$(B,-.002)))],v=[.92,.9,.86,.7,.92],O=ft.map((nt,Mt)=>At(Tt(nt.b,nt.tip,v[Mt]))),ot=[0,1,2,3,4].sort((nt,Mt)=>Math.atan2(O[nt][1],O[nt][0])-Math.atan2(O[Mt][1],O[Mt][0]));for(let nt=0;nt<ot.length;nt++){let Mt=ot[nt];if(Ft.push(O[Mt]),nt<ot.length-1){let Lt=ot[nt+1],Yt=[(O[Mt][0]+O[Lt][0])*.5,(O[Mt][1]+O[Lt][1])*.5];Ft.push([Yt[0]*.8,Yt[1]*.8])}}t.fin({tag:"web",bone:"hpaw"+d,group:z,o:U,u:N,v:Rt,poly:Ft,t:.0014,k:.0018,thin:!0})}}return t}var $s,ey,go=qt(()=>{ur();de();De();qe();$s={c:es,r:.0079,back:0,yaw:1,pitch:.42,lid:.0013,R:.0081,d:9e-4,off:6e-4,tilt:6*Math.PI/180,irisZ:.0052,irisR:.0071},ey=[1,0,0]});function iy(t,e,n){let i=1e9;for(let r of Ai.centres)i=Math.min(i,Math.hypot(t-r[0],e-r[1],n-r[2]));return 1-M(Ai.R-Ai.B,Ai.R+Ai.B,i)}function Vu(t,e,n){let i=Bc.band,r=n.res,s=n.eyePatches?Ai.centres.map(c=>({c,R:Ai.R,B:Ai.B,h:Ai.h*Math.max(1,r)})):[],a=Hu.tongueBase,o=Hu.tongueTip;return{jobs:[[{name:"body",part:"body",bmin:[-.115,-.004,-.085],bmax:[.115,.075,.07],h:9e-4*r,F:4,clip:(c,l,u)=>Oc(c,l,u)<i}],[{name:"head",part:"body",bmin:[-.042,.02,0],bmax:[.042,.078,.095],h:68e-5*r,F:6,clip:(c,l,u)=>Oc(c,l,u)>-i,patches:s},{name:"jaw",part:"jaw",bmin:[-.036,.027,.018],bmax:[.036,.05,.094],h:95e-5*r,F:6,rigidBone:"jaw"},{name:"tongue",part:"tongue",bmin:[-.012,.034,o[2]-.012],bmax:[.012,.052,a[2]+.006],h:.0011*r,F:4,rigidBone:"tongue"}]],fade(c,l,u,h,f){let p=Oc(c,l,u);if(h==="body")return 1-M(-i,i,p);if(h==="head"){let d=M(-i,i,p);if(s.length){let m=iy(c,l,u);d*=f?m:1-m}return d}return 1}}}var Hu,Bc,Oc,Ai,Wu=qt(()=>{ur();go();ur();De();de();Hu=Dc(),Bc={z:.0125,y:.027,band:.0016},Oc=(t,e,n)=>Math.min(n-Bc.z+.1*(e-.05),e-Bc.y),Ai={R:.0098,B:.0014,h:3e-4,centres:[1,-1].map(t=>_e($s,En,t).c)}});function sy(t){let e=Gu[t.colour]||Gu.green,n=t.coatWarmth||0,i=t.coatLightness||0,r=t.coatGreen||0,s=o=>{let c=bt(o);return[c[0]*(1+.12*n+i-.1*r),c[1]*(1+.03*n+i+.06*r),c[2]*(1-.14*n+i-.12*r)]},a={};for(let[o,c]of Object.entries(e))a[o]=["belly","throatF","throatM"].includes(o)?bt(c):s(c);return a}function qu(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,weights:a,nV:o,params:c}=t,{BONES:l}=n,u=sy(c),h=c.sex==="male",f=c.variant==="common-frog",p=c.age==="juvenile",{dominant:d,skinIndex:m,skinWeight:b,limbMember:y}=a,_=v=>[i[v*3],i[v*3+1],i[v*3+2]],g=v=>[r[v*3],r[v*3+1],r[v*3+2]],A=Ie((c.coatSeed||1)*31+7),k=l.map(v=>/^(humerus|radius|metacarpus|fpaw|femur|tibia|metatarsus|hpaw)/.test(v.name)),S=v=>e.prims.filter(O=>O.tag===v),R=S("eyesocket"),I=S("eyelid"),C=S("tympanum"),w=S("stfold"),X=S("dlfold"),P=S("nostril"),tt=e.forPart("jaw"),z=e.prims.filter(v=>v.part==="body"&&v.bone==="head"&&!v.carve),Q=S("web"),at=new Uint8Array(o),ut=new Int16Array(o).fill(-1),pt=new Float32Array(o);for(let v=0;v<o;v++){let O=l[d[v]].name,ot=-1,nt=0,Mt=0;for(let Yt=0;Yt<4;Yt++){let yt=m[v*4+Yt],Vt=b[v*4+Yt];k[yt]&&(Mt+=Vt,Vt>nt&&(nt=Vt,ot=yt))}ut[v]=ot,pt[v]=ot>=0?M(.25,.75,Mt):0;let Lt=t.regionNames[s[v]];Lt==="jaw"?at[v]=2:Lt==="tongue"?at[v]=3:O.startsWith("eye")?at[v]=5:O==="throat"?at[v]=4:O==="head"||O==="neck2"||O==="neck1"?at[v]=1:pt[v]>.5?at[v]=6:at[v]=0}let Ct=v=>{let O=g(v),ot=_(v),nt=at[v];if(nt===2||nt===3||nt===4||nt===6||pt[v]>.3||O[1]<-.25)return 0;let Mt=M(-.2,.6,O[1]),Lt=(f?.0034:.0028)*(.7+.5*Mt);return(nt===1||nt===5)&&(Lt*=f?.55:.6),nt===1&&ot[2]>En[2]+.02&&(Lt*=.6),Lt*(c.mottleSize||1)},B=c.mottle??.7,xt=wa({pos:i,nrm:r,nV:o,radius:v=>A()<B?Ct(v):0,R:A,spacing:f?1.35:1.5,gap:.002,cell:.012});for(let v of xt.spots)v.el=1+.8*A(),v.c=T([A()-.5,(A()-.5)*.3,1]);let mt=f?.0105:.0125,H=l.map(()=>A()),lt=Uc(c),_t=new Float32Array(o*3),ft=new Float32Array(o*4),U=new Float32Array(o),N=new Float32Array(o).fill(1),Rt=new Float32Array(o).fill(1),At=new Float32Array(o*4),Ft=new Float32Array(o*4);for(let v=0;v<o;v++){let O=_(v),ot=g(v),nt=at[v],Mt=G(O,En),Lt=pt[v],Yt=O[0]>=0?1:-1,yt,Vt=kt.WET_SKIN,Xt=1,vt=1,ht=.85,Nt=.0012,Y=u.mottle,st=.9,j=[0,0,-1];if(ut[v]>=0&&Lt>.3){let W=l[ut[v]];j=T(G(W.tail,W.head))}let K=G(j,$(ot,zt(j,ot)));ye(K)<1e-4&&(K=Kt(ot,[1,0,0])),K=T(K),_t[v*3]=K[0],_t[v*3+1]=K[1],_t[v*3+2]=K[2];let Z=ot[1],V=Math.max(M(-.25,-.6,Z)*M(.03,.015,O[1]),M(-.45,-.85,Z));if(nt===3)yt=ry,Vt=kt.MOUTH;else if(nt===0||nt===6||nt===5||nt===1||nt===4||nt===2){if(yt=et(u.flank,u.back,M(-.1,.55,Z)),yt=et(yt,u.belly,V),Nt=Dt(9e-4,.0017,M(-.2,.7,Z)),ht=Dt(.72,.9,M(-.3,.5,Z)),nt===1||nt===5||nt===2||nt===4||nt===0){let W=(nt===4?.4:1)*M(-.05,-.022,Mt[2]),It=u.head,D=M(-.012,-.018,Mt[1])*M(-.03,-.02,Mt[1]);It=et(It,u.lip,D*.8+M(.02,.035,Mt[2])*.2),yt=et(yt,It,W*M(-.5,.3,Z)),Nt=Dt(8e-4,.0011,M(-.2,.6,Z))}if(nt===4||nt===2||nt===1&&Z<-.3){let W=h?u.throatM:u.throatF,It=nt===4?M(.2,-.4,Z):M(-.2,-.6,Z);yt=et(yt,W,It),Nt=Dt(Nt,6e-4,It),ht=Dt(ht,.7,It)}if(nt===0&&(Nt=Dt(Nt,6e-4,V)),Lt>0&&ut[v]>=0){let W=l[ut[v]],It=/fpaw|hpaw/.test(W.name),D=/metacarpus|fpaw/.test(W.name),F=Math.max(Z,.9*ot[0]*Yt),it=M(-.3,.4,F)*(1-(It?.3:0)),St=et(u.belly,u.leg,M(-.8,-.35,F));if(/femur/.test(W.name)&&(St=et(St,et(u.belly,u.flank,.4),M(-.2,-.7,F)*.6)),It&&(St=et(u.web,u.leg,.5)),D&&(St=et(St,u.belly,.25)),yt=et(yt,St,Lt),Nt=Dt(Nt,It?6e-4:.0011,Lt),/femur|tibia|metatarsus|humerus|radius/.test(W.name)){let q=T(G(W.tail,W.head)),ct=zt(G(O,W.head),q)/mt+H[W.index]+.25*(pe(O[0]*300,O[1]*300,O[2]*300,2)-.5),J=Math.abs(ct-Math.floor(ct)-.5),gt=(f?.2:.17)+.05*(pe(O[0]*120,O[1]*120,O[2]*120,2)-.5),dt=(J-gt)*mt;it>.25&&(vt=Math.min(vt,dt+(1-it)*.002),Y=u.band)}}if(Lt>.5&&ut[v]>=0&&/hpaw/.test(l[ut[v]].name)){let W=1e9;for(let It of Q)W=Math.min(W,Gt.dist(It,O[0],O[1],O[2]));W<4e-4&&(yt=et(u.web,u.leg,.2),Nt=5e-4,ht=.75)}if(nt===1||nt===0){for(let It of C){let D=[It.P[0],It.P[1],It.P[2]],F=ye(G(O,D)),it=lt.r;if(F<it+.002){let St=M(it+.0012,it-4e-4,F),q=u.tymp;h&&(q=et(q,et(u.tymp,u.flank,.6),M(it*.55,it*.8,F)*(1-M(it*.85,it,F)))),q=et(q,et(u.tymp,u.head,.35),h?M(it*.3,it*.1,F):0),yt=et(yt,q,St),Nt=Dt(Nt,5e-4,St),ht=Dt(ht,.95,St),Math.abs(F-it)<.0012&&(Xt=Math.min(Xt,Math.abs(F-it)-4e-4+(h?3e-4:0)))}}let W=1e9;for(let It of w)W=Math.min(W,Gt.dist(It,O[0],O[1],O[2]));W<.0015&&(yt=et(yt,et(yt,u.lip,.4),M(.0015,0,W)*.5))}if(nt===1){let W=Gt.evalList(tt,O[0],O[1],O[2]);W<.0012&&(Xt=Math.min(Xt,W-2e-4)),W<-.0022?(yt=Xu,Vt=kt.MOUTH):W<-4e-4&&(yt=u.lipline)}else if(nt===2){let W=Gt.evalList(z,O[0],O[1],O[2]);W<-.0022?(yt=Xu,Vt=kt.MOUTH):W<-4e-4?yt=u.lipline:W<.0014&&(Xt=Math.min(Xt,W-6e-4)),yt=Vt===kt.MOUTH||yt===u.lipline?yt:et(yt,u.belly,M(-.3,.2,Z)*.35)}if(nt===5||nt===1)for(let W of R){let It=Gt.dist(W,O[0],O[1],O[2]);It<.0018&&It>-.003&&(yt=et(yt,u.lip,M(.0018,3e-4,It)*.35),Math.abs(It)<7e-4&&(Xt=Math.min(Xt,Math.abs(It)-35e-5)))}for(let W of P){let It=Gt.dist(W,O[0],O[1],O[2]);It<9e-4&&(Xt=Math.min(Xt,It-4e-4))}if(f){if(nt===1||nt===5||nt===0){let It=Math.abs(Mt[0]),D=(Mt[2]+.004)/-.042;if(It>.012&&D>-.1&&D<1.15){let F=Dt(-.002,-.014,te(D,0,1)),it=.0065+.003*Math.sin(Math.PI*te(D,0,1)),St=Math.max(Math.abs(Mt[1]-F)-it,-D*.02,(D-1)*.02,(.2-zt(ot,[Yt,.1,0]))*.01);St<vt&&(vt=St,Y=u.mask,st=.95)}}let W=1e9;for(let It of X)W=Math.min(W,Gt.dist(It,O[0],O[1],O[2]));if(W<.002&&(yt=et(yt,u.fold,M(.002,0,W)*.7)),V>.3&&nt===0){let It=pe(O[0]*700,O[1]*700,O[2]*700,2);yt=et(yt,u.speckle,M(.58,.68,It)*V*.6)}}if(nt!==2&&nt!==4&&pt[v]<.6){let[W]=Ta(xt,O,ot,1);W+=.0022*(pe(O[0]*420,O[1]*420,O[2]*420,3)-.5),W<vt&&(vt=W,Y=nt===0||nt===6?u.mottle:et(u.mottle,u.head,.25),st=f?.85:.6)}if(!h&&!f&&(nt===4||nt===2)&&Z<-.2){let W=pe(O[0]*260,O[1]*260,O[2]*260,3);yt=et(yt,et(yt,[.25,.25,.2],.5),M(.55,.65,W)*.6)}}else yt=u.back;p&&(yt=et(yt,et(yt,u.head,.6),.3));let wt=pe(O[0]*60,O[1]*60,O[2]*60,3)-.5;yt=[yt[0]*(1+.16*wt),yt[1]*(1+.13*wt),yt[2]*(1+.1*wt)],ft[v*4]=yt[0],ft[v*4+1]=yt[1],ft[v*4+2]=yt[2],ft[v*4+3]=Vt,U[v]=0,N[v]=te(Xt,-.01,.01),Rt[v]=te(vt,-.01,.01),At[v*4]=Y[0],At[v*4+1]=Y[1],At[v*4+2]=Y[2],At[v*4+3]=Vt===kt.WET_SKIN?st:0,Ft[v*4]=ht,Ft[v*4+1]=Nt*(c.bumpK||1),Ft[v*4+2]=0,Ft[v*4+3]=0}return{comb:_t,tint:ft,pattern:Rt,mark:N,furLen:U,patternColor:At,surf:Ft,region:at}}var Gu,ry,Xu,Yu=qt(()=>{ur();go();qe();de();Be();Gu={green:{head:6981184,lip:8954962,back:6054456,flank:8422494,mottle:3355935,belly:15262408,throatF:14736066,throatM:14073660,leg:7237188,band:3420703,tymp:6969400,web:5920832,lipline:2763288},olive:{head:7829070,lip:9210972,back:6970430,flank:9075802,mottle:3944480,belly:14999238,throatF:14472894,throatM:13613124,leg:6706752,band:3155481,tymp:7035454,web:5917754,lipline:2761752},pale:{head:10262628,lip:11578488,back:9602138,flank:11049070,mottle:6181430,belly:15525584,throatF:15130826,throatM:14206048,leg:9206870,band:5655088,tymp:8022086,web:8023120,lipline:4866088},temporaria:{head:8810574,lip:10258534,back:8086854,flank:9797214,mottle:3351834,belly:14866100,throatF:15131350,throatM:12897492,leg:8021062,band:3351834,tymp:4140320,web:6968898,lipline:3023384,mask:3548699,fold:10783844,speckle:11563574}},ry=bt(14195338),Xu=bt(13208190)});function xn(t){return t._fb||(t._fb={blinkWait:2+t.rand()*4,blinkAge:-1,blink:0,pumpPh:0,pumpRate:1.6,pumpAmp:1,sac:0,retract:0,tongueX:0,croakT:12+t.rand()*20,idleT:10+t.rand()*10,f:{retract:0,lid:0,sac:0,pump:1,tongue:0,flip:0,aim:new Wt,aimW:0},eyeLen:null}),t._fb}function cy(t,e){let n=xn(t),i=n.f,r=t.cfg,s=r.s,a=t.lod>=2,o=Zt(Math.max(i.retract,n.blink),0,1);if(n.retract+=(o-n.retract)*(1-Math.exp(-e*30)),n.retract>1e-4)for(let u of["L","R"]){let h=t.bone["eye"+u];h&&(Ei.setFromRotationMatrix(h.matrixWorld),li.setFromMatrixPosition(h.matrixWorld),li.addScaledVector(Ut(0,1,0).applyQuaternion(Ei),-ay*s*n.retract).addScaledVector(Ut(0,0,1).applyQuaternion(Ei),-.0012*s*n.retract),h.matrixWorld.compose(li,Ei,fr))}let c=t.bone.throat;if(c){n.pumpPh+=e*be*n.pumpRate;let u=a?0:(.5+.5*Math.sin(n.pumpPh))*n.pumpAmp*i.pump;n.sac+=(i.sac-n.sac)*(1-Math.exp(-e*(i.sac>n.sac?9:6)));let h=n.sac;(u>1e-4||h>1e-4)&&(Ei.setFromRotationMatrix(c.matrixWorld),li.setFromMatrixPosition(c.matrixWorld),fr.set(1+.05*u+.35*h,1+.14*u+.8*h,1+.05*u+.3*h),c.matrixWorld.compose(li,Ei,fr),fr.set(1,1,1))}let l=t.bone.tongue;if(l&&(i.flip>1e-4||i.tongue>1e-4)){Ei.setFromRotationMatrix(l.matrixWorld),li.setFromMatrixPosition(l.matrixWorld);let u=Ut(1,0,0).applyQuaternion(Ei);xo.copy(Ce(u,i.flip*pr)).multiply(Ei);let h=t.J.tongueBase.distanceTo(t.J.tongueTip),f=Ut(0,0,1).applyQuaternion(t.headPose.quaternion);f.y=Math.min(f.y,0)-.25,f.normalize();let p=Ut().copy(li).addScaledVector(f,h*2.2);if(i.aimW>0){let g=Ut().subVectors(i.aim,li),A=g.length(),k=L(.35,.7,g.dot(f)/Math.max(A,1e-6))*i.aimW;p.lerp(i.aim,k)}p.y=Math.max(p.y,t.terrainH(p.x,p.z)+.009*s);let d=Ut().subVectors(p,li),m=d.length();d.multiplyScalar(1/Math.max(m,1e-6));let b=Ut(0,1,0).applyQuaternion(xo),y=L(.5,.95,i.flip);if(y>0){let g=Ut().crossVectors(b,d),A=g.length(),k=Math.atan2(A,b.dot(d));A>.001?g.multiplyScalar(1/A):g.copy(u),xo.premultiply(Ce(g,Math.min(k,1)*y))}let _=Zt(m/h,1,oy);fr.set(1-.25*i.tongue,1+(_-1)*i.tongue,1-.2*i.tongue),l.matrixWorld.compose(li,xo,fr),fr.set(1,1,1)}n.tongueX=i.tongue,i.retract=0,i.lid=0,i.sac=0,i.pump=1,i.tongue=0,i.flip=0,i.aimW=0}function ly(t,e){let n=t.bone.tongue,i=t.J,r=i.tongueBase.distanceTo(i.tongueTip),s=n.matrixWorld.elements;return e.set(s[12]+s[4]*r,s[13]+s[5]*r,s[14]+s[6]*r)}function hy(t,e,n){let i=n.engine,r=xn(i),s=i.cfg,a=i.speed/s.sq;t.tailGround=0,t.tailSide=0,t.tailLift=0;for(let l of i.legs){let u=l.def;l.idleOff.x=-u.s*s.stance.sprawl*u.len*.35}if(!r.planted){r.planted=!0;for(let l of i.legs)l.state==="stance"&&(i.neutralContact(l.def,0,0,l.plant,l),l.contact.copy(l.plant))}if(x(t,"dropF",-.3,n.idle.w),x(t,"headPitch",-.05,n.idle.w),t.headYaw-=.8*Zt(i.yawRate*.22,-.4,.4),!(t.eyelid>.9)&&i.lod<2&&(r.blinkWait-=e,r.blinkAge<0&&r.blinkWait<=0&&(r.blinkAge=0,r.blinkWait=3+i.rand()*7)),r.blinkAge>=0){r.blinkAge+=e;let l=r.blinkAge;r.blink=l<.09?L(0,.09,l):l<.16?1:1-L(.16,.36,l),l>.36&&(r.blinkAge=-1,r.blink=0)}else r.blink=0;t.eyelid=Math.max(t.eyelid,.85*Math.max(r.blink,r.f.retract*.8));let c=i.air.active?1:0;if(r.pumpRate=$t(1.5,2.6,L(.2,1.2,a))*(.9+.2*Math.sin(i.time*.13)),r.pumpAmp=(1-c)*(1-.6*L(.2,1,a))*(t.breathRate>.1?1:0),t.gaitW>.5&&a>.25&&i.legs[0].state==="swing"&&i.legs[2].state==="swing"&&(r.f.retract=Math.max(r.f.retract,.35)),i.idleVariants!==!1&&n.idle.w>.98&&!Pc(n)&&!i.input.look&&!i.input.follow?(r.croakT-=e,r.croakT<=0&&(r.croakT=18+i.rand()*30,i.params.sex==="male"&&i.params.age!=="juvenile"&&n.play("croak"))):Pc(n)&&(r.croakT=Math.max(r.croakT,6)),n.oneshots.some(l=>!l.stopping&&!["eat","croak","hit","blink"].includes(l.name)))for(let l of n.oneshots)(l.name==="eat"||l.name==="croak")&&(l.stopping=!0);r.fleeAfter>0&&(r.fleeAfter-=e,r.fleeAfter<=0&&!Pc(n)&&n.play("hop",{distance:.35}))}function ju(t){return{kind:"oneshot",airborne:!0,fade:.08,start(r,s){let a=s.engine,o=a.cfg,c=o.s;r.run=0,r.v0=a.speed,r.tc=$t(t.crouch,.08,r.run)*o.sq;let l=(r.opts.height??t.height)*c*$t(1,.7,r.run);r.vy=Math.sqrt(2*9.81*l),r.T=2*r.vy/9.81;let u=(r.opts.distance??t.distance)*c;if(r.opts.target){let h=r.opts.target;u=Zt(Math.hypot(h.x-a.pos.x,h.z-a.pos.z),.05*c,u*2)}r.vh=Math.max(a.speed,$t(u/r.T,a.speed,r.run)),r.tp=Math.min(t.push*o.sq,r.tc*.7),r.LD=$t(t.land,.2,r.run)*o.sq,r.L0=r.vy*r.tp/2,r.phase=a.speed/o.sq>.08?"settle":"crouch",r.ts=0,r.dur=1/0,r.A=[0,1,2,3].map(()=>new Wt),r.Bp=[0,1,2,3].map(()=>new Wt),r.end=[0,1,2,3].map(()=>new Wt),r.last=[0,1,2,3].map(()=>new Wt)},update(r,s,a){r.dt=s;let o=a.engine;if(r.phase==="settle")return r.still=o.speed<.02*o.cfg.sq&&o.legs.every(c=>c.state==="stance")?(r.still||0)+s:0,(r.still>.35||r.t>2)&&(r.phase="crouch",r.ts=r.t,r.C=null),!1;if(r.phase==="crouch"&&r.t-r.ts>=r.tc){r.phase="air",r.tAir=r.t;{let l=Math.max(0,r.t-r.ts-s-(r.tc-r.tp));r.L0=l<=r.tp?r.vy*l*l/(2*r.tp):r.vy*(r.tp/2+l-r.tp)}o.takeOff(r.vy,r.vh),r.run>.5&&(o.phase=(-o.gait.f*r.T%1+1)%1);let c=Ut().copy(o.pos).addScaledVector(o.forward(o.heading,Ut()),r.vh*r.T);r.P0=o.pos.clone(),r.Pl=c.clone(),r.F=o.forward(o.heading,new Wt),r.Lf=o.left(o.heading,new Wt);for(let l=0;l<4;l++){let u=o.legs[l].def;if(r.A[l].copy(r.C?r.C[l]:o.legs[l].contact),o.neutralContact(u,0,0,r.Bp[l],o.legs[l]),r.Bp[l].sub(o.pos).add(c),r.run>.5){let h=o.gait,f=Math.min(o.speed*h.D/h.f*.5,u.leadMax);u.front||r.Bp[l].addScaledVector(r.F,f)}r.Bp[l].y=o.terrainH(r.Bp[l].x,r.Bp[l].z)}}if(r.phase==="land"&&(o.speed*=Math.exp(-s*16),1-L(.35*r.LD,.95*r.LD,r.t-r.tLand)>.02))for(let l of o.legs)l.state==="stance"&&(o.neutralContact(l.def,0,0,l.plant,l),l.contact.copy(l.plant));return r.phase==="land"&&r.t-r.tLand>r.LD?!0:(r.phase==="air"&&r.t-r.tAir>3&&o.touchDown(),!1)},onLand(r,s){r.phase="land",r.tLand=r.t;let a=s.engine;a.hipY.v*=.3,a.shY.v*=.4;for(let o=0;o<4;o++)r.end[o].copy(r.last[o])},apply(r,s,a,o){let c=o.engine,l=c.cfg,u=l.s,h=xn(c),f=a.t;if(a.phase==="settle"){x(r,"speedScale",0,s);return}if(a.phase==="crouch"){f-=a.ts;let _=L(0,a.tc,f)*(1-a.run*.7)*s,g=Zt(f-(a.tc-a.tp),0,a.tp),A=g/a.tp;x(r,"dropF",$t(.15,-.3,A),_),x(r,"dropH",$t(.1,-.2,A),_);let k=L($t(.2,0,a.run)*a.tc,.9*a.tc,f)*s,S=a.vy*g*g/(2*a.tp),R=L(a.tc-a.tp-.1*l.sq,a.tc-.3*a.tp,f)*s;a.C||(a.C=c.legs.map(I=>I.contact.clone()));for(let I=0;I<4;I++)r.legs[I].target.copy(a.C[I]),I<2&&(r.legs[I].target.y+=S*.9),fe(r,I,"reach",1,R);x(r,"pitch",t.pitch*.3*A*(1-.5*a.run),k),x(r,"flex",-.12*A,k),x(r,"gaitW",0,k),x(r,"legGait",0,k),x(r,"speedScale",0,s*(1-L(0,.2,A))),r.lift+=S*s,a.run<.5&&g>0&&(c.speed=Math.max(c.speed,a.vh*A)),h.f.retract=Math.max(h.f.retract,.6*A*s);return}r.lift+=a.L0*s*(a.phase==="land"?1-L(0,.6*a.LD,f-a.tLand):1);let p=(f-a.tAir+(a.dt||1/60))/a.T,d=0;a.phase==="land"&&(d=L(0,.8*a.LD,f-a.tLand));let m=a.phase==="land"?1-L(.35*a.LD,.95*a.LD,f-a.tLand):1;x(r,"gaitW",0,s*m),x(r,"legGait",0,s*m);let b=n(a,c)+a.L0*(1-L(.55,.95,p));for(let _=0;_<4;_++){let g=r.legs[_],A=a.phase==="land"?e(a,c,_,d):i(a,c,_,p,b);g.target.copy(A),a.phase==="air"&&a.last[_].copy(A),fe(r,_,"reach",1,s*m)}let y=Zt(p,0,1);if(a.phase==="air")x(r,"pitch",$t(.3,-.28,L(.1,.95,y))*t.pitch*(1-.5*a.run),s),x(r,"flex",-.12*Math.sin(pr*y),s),h.f.retract=Math.max(h.f.retract,.7*s);else{let _=(f-a.tLand)/a.LD,g=Math.sin(pr*Math.min(1,_*1.4))*(1-_)*s;x(r,"speedScale",0,s*(1-L(.7,1,_))),x(r,"dropF",.35,g),x(r,"dropH",.2,g),x(r,"pitch",-.28*t.pitch*(1-L(0,.6,_))*(1-.5*a.run),s),h.f.retract=Math.max(h.f.retract,.7*(1-L(.3,.8,_))*s)}}};function e(r,s,a,o){let c=Ut().copy(r.end[a]).sub(r.Pl).add(s.pos).addScaledVector(r.F,s.speed*(r.dt||.016666666666666666)),l=r.end[a].y-s.terrainH(r.end[a].x,r.end[a].z),u=c.lerp(s.neutralContact(s.legs[a].def,0,0,Ut(),s.legs[a]),o);return u.y=s.terrainH(u.x,u.z)+Math.max(0,l)*(1-L(0,1,o)),a>=2&&(u.y+=Math.sin(pr*o)*.01*s.cfg.s*(1-r.run)),u}function n(r,s){if(!s.air.active)return 0;let a=s.air.t+(r.dt||1/60);return Math.max(0,r.vy*a-4.905*a*a)}function i(r,s,a,o,c){let l=a<2,u=s.cfg.s,h=s.legs[a].def,f=r.A[a],p=r.Bp[a];if(r.run>.5){let k=Ut().copy(s.legs[a].contact);k.y+=c*(l?.9:.75*L(0,.3,o));let S=(l?s.fr.shC.y:s.fr.hipC.y)-(l?.62:.55)*h.len;return k.y=ja(k.y,S,.05*s.cfg.k),k}let d=Zt(o,0,1),m=Ut().copy(r.P0).lerp(r.Pl,d);if(l){let k=L(0,.92,o),S=Ut().subVectors(f,r.P0).lerp(Ut().subVectors(p,r.Pl),k),R=Ut().copy(m).add(S).addScaledVector(r.F,t.reachF*u*Math.sin(pr*k));return R.y=$t(f.y,p.y,k)+c*.9*(1-L(.7,1,o))+Math.sin(pr*k)*t.arcF*u,R}let b=Ut().copy(s.fr.hipC).addScaledVector(r.Lf,h.s*h.cx*.6),y=Ut().copy(r.F).multiplyScalar(-1),_=Ut().copy(b).addScaledVector(y,h.len*t.ext).addScaledVector(r.Lf,h.s*.12*h.len);_.y=b.y-h.len*.28;let g=Ut().copy(p);g.y+=c*.6+.02*u;let A=Ut().copy(f).lerp(_,L(0,.3,o)).lerp(g,L(t.fold,1,o));return A.y=Math.max(A.y,s.terrainH(A.x,A.z)+.004*u*L(0,.25,o)),A}}function Ku(t,e){let n=t-e,i=Qn(n,-.04,.02,.2,.28),r=Qn(n,0,.07,.13,.22),s=Qn(n,.03,.08,.11,.2);return{gape:i,flip:r,ext:s}}function Ju(t,e,n,i){!n||i<=0||(e.f.aim.copy(n),e.f.aimW=1)}var pr,Ei,xo,fr,li,t6,e6,n6,Qn,ay,oy,Pc,dy,uy,fy,py,my,Zu,gy,xy,by,yy,$u,Qu=qt(()=>{Kn();ai();gi();pr=Math.PI,Ei=new we,xo=new we,fr=new Wt(1,1,1),li=new Wt,t6=new Wt(1,0,0),e6=new Wt(0,1,0),n6=new Wt(0,0,1),Qn=(t,e,n,i,r)=>L(e,n,t)*(1-L(i,r,t)),ay=.0048,oy=1.9;Pc=t=>t.postures.length>0||t.oneshots.some(e=>!e.stopping);dy={kind:"oneshot",fade:.1,needsStand:!0,start(t,e){let n=e.engine;t.dur=.9,t.hit=!1,t.t0=.28,t.target=t.opts.target?t.opts.target.clone():null,t.run=L(.3,.8,n.speed/n.cfg.sq)},update(t,e,n){let i=n.engine;if(!t.hit&&t.t>=t.t0+.09){t.hit=!0;let r=ly(i,new Wt),s=t.target?t.target.clone().sub(i.headPose.position).normalize():i.forward(i.heading,new Wt);i.emit("attackHit",{position:r,direction:s,style:"tongue"})}return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=n.t,o=xn(r);n.target&&(t.look=n.target,x(t,"lookW",1,e));let c=Qn(a,.12,.3,.42,.75)*e*(1-n.run);x(t,"fwd",.012/s.unit,c),x(t,"dropF",-.25,c),x(t,"pitch",-.06,c);let l=Ku(a,n.t0);x(t,"jaw",.42,l.gape*e),x(t,"jawOmega",45,e),o.f.flip=Math.max(o.f.flip,l.flip*e),o.f.tongue=Math.max(o.f.tongue,l.ext*e),Ju(r,o,n.target,e),o.f.retract=Math.max(o.f.retract,.5*Qn(a,.2,.28,.4,.55)*e)}};uy={kind:"oneshot",fade:.2,start(t){t.dur=t.opts.loop?1/0:t.opts.duration??2.6,t.fade=.3},update(t){return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=xn(r),o=n.opts.loop?n.t%2.6:n.t,c=Qn(o,.05,.3,.55,.9)*e;x(t,"fwd",.01/s.unit,c),x(t,"dropF",.3,c),x(t,"headPitch",.12,c);let l=Ku(o,.35);x(t,"jaw",.45,l.gape*e),x(t,"jawOmega",45,e),a.f.flip=Math.max(a.f.flip,l.flip*e),a.f.tongue=Math.max(a.f.tongue,.7*l.ext*e);let u=r.forward(r.heading,Ut()),h=Ut().copy(r.headPose.position).addScaledVector(u,.1*s.s);h.y=r.terrainH(h.x,h.z),Ju(r,a,h,1);let f=Math.max(Qn(o,.9,1.05,1.25,1.45),Qn(o,1.6,1.75,1.95,2.15));a.f.retract=Math.max(a.f.retract,f*e),x(t,"jaw",.05,Qn(o,.7,.8,2.2,2.4)*e*.5),a.f.pump=$t(1,1.8,Qn(o,.8,1,2.2,2.5)*e),x(t,"lookW",0,e)}},fy={kind:"oneshot",fade:.4,start(t,e){let n=e.engine;t.notes=t.opts.notes??3+Math.floor(n.rand()*4),t.period=.95,t.dur=t.opts.loop?1/0:.5+t.notes*t.period+.6,t.said=-1},update(t,e,n){let i=Math.floor((t.t-.5)/t.period);return t.t>.5&&i>t.said&&(t.opts.loop||i<t.notes)&&(t.said=i,n.engine.emit("vocalize",{kind:"croak"})),t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=xn(r),a=n.t,o=L(.2,.5,a)*(n.opts.loop?1:1-L(n.dur-.7,n.dur-.2,a)),c=((a-.5)%n.period+n.period)%n.period,l=a>.5?L(0,.18,c)*(1-L(.55,.85,c)):0;s.f.sac=Math.max(s.f.sac,(.35+.65*l)*o*e),s.f.pump=0,x(t,"dropF",-.25,o*e),x(t,"headPitch",-.08,o*e),x(t,"breathRate",.01,o*e),x(t,"breathAmp",3,o*e),r.breath=$t(r.breath,-pr/2,l*o*e*.2),x(t,"lookW",0,o*e)}},py={kind:"oneshot",fade:.05,start(t){t.dur=.4},update(t){return t.t>=t.dur},apply(t,e,n,i){xn(i.engine).f.retract=Math.max(xn(i.engine).f.retract,Qn(n.t,0,.09,.16,.36))}},my={kind:"posture",fadeIn:.6,fadeOut:.5,apply(t,e,n,i){let r=i.engine;x(t,"gaitW",0,e),x(t,"legGait",0,e),x(t,"dropF",-.55,e),x(t,"dropH",.1,e),x(t,"headRaise",.004/r.cfg.unit,e),x(t,"headPitch",-.1,e)}},Zu={kind:"posture",fadeIn:.8,fadeOut:.6,apply(t,e,n,i){let r=i.engine;x(t,"gaitW",0,e),x(t,"legGait",0,e),x(t,"dropF",.95,e),x(t,"dropH",1,e),x(t,"groundW",1,e),x(t,"headRaise",-.003/r.cfg.unit,e),x(t,"headPitch",.08,e),x(t,"breathRate",.7,e)}},gy={kind:"posture",fadeIn:1.2,fadeOut:.8,apply(t,e,n,i){Zu.apply(t,e,n,i);let r=L(.8,2.2,n.t)*e;x(t,"eyelid",1,r),xn(i.engine).f.retract=Math.max(xn(i.engine).f.retract,.6*r),xn(i.engine).f.pump=$t(1,.5,r),x(t,"breathRate",.5,r),x(t,"lookW",0,r)}},xy={kind:"oneshot",fade:.6,start(t){t.dur=t.opts.loop?1/0:t.opts.duration??5},update(t){return t.t>=t.dur},apply(t,e,n,i){x(t,"gaitW",0,e),x(t,"dropH",1,e),x(t,"dropF",.2,e),x(t,"groundW",1,e),x(t,"eyelid",.3,e),xn(i.engine).f.pump=$t(1,.6,e)}},by={...ue.hit,kind:"oneshot",start(t,e){t.opts={...t.opts,strength:(t.opts.strength??1)*.15},ue.hit.start(t,e),e.engine.rand()<.5&&(xn(e.engine).fleeAfter=.9)},apply(t,e,n,i){let r=n.t,s=L(0,.08,r)*Math.exp(-Math.max(0,r-.08)*5)*e;x(t,"roll",n.lx*.12,s),x(t,"bend",-n.lx*.15,s),x(t,"dropF",.4,s),x(t,"dropH",.15,s),x(t,"headPitch",.08,s),xn(i.engine).f.retract=Math.max(xn(i.engine).f.retract,s)}},yy={kind:"posture",fadeIn:.3,fadeOut:1.6,apply(t,e,n,i){let r=i.engine,s=n.t,a=r.cfg,o=L(0,.5,s),c=L(.3,1.4,s),l=a.s;x(t,"gaitW",0,e),x(t,"legGait",0,e),x(t,"bodyOmega",1.4,e),x(t,"dropF",$t(.4,1,o),e),x(t,"dropH",$t(.3,1,o),e),x(t,"groundW",1,e),x(t,"flex",-.1*c,e),x(t,"headPitch",.15,e),x(t,"headLimp",.6,e),x(t,"jaw",.08,o*e),x(t,"eyelid",.6,o*e),x(t,"breathAmp",0,e),x(t,"breathRate",0,e),x(t,"lookW",0,e);let u=xn(r);u.f.pump=0,u.f.retract=Math.max(u.f.retract,.5*o*e)}},$u={pose:cy,update:hy,actions:{hop:ju({height:.06,distance:.3,crouch:.16,push:.09,land:.34,pitch:.7,ext:.65,fold:.45,reachF:.01,arcF:.008}),jump:ju({height:.22,distance:1,crouch:.22,push:.12,land:.45,pitch:1,ext:.55,fold:.62,reachF:.03,arcF:.01}),croak:fy,blink:py,attack:dy,eat:uy,sit:my,lie:Zu,sleep:gy,drink:xy,hit:by,death:yy}}});var Qs,tf,ef=qt(()=>{Qu();ur();Qs=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s}),tf={maxSpeed:1.6,stride:{gallop:0},accel:[2.5,4],decel:5,turnRate:2.2,latAccelMax:5,gears:{crawl:.06,hop:.6},gallopBlend:[.4,1.2],flexBlend:[.2,.8],reachDuty:1,hooks:$u,gaits:[Qs("crawl",0,.8,.8,[.55,.05,0,.5],{liftF:.008,liftH:.01,bobF:.001,bobH:.0015,flex:.02,lat:.04,fold:.15,heel:12,tail:0,drop:0}),Qs("crawl",.12,1.2,.72,[.55,.05,0,.5],{liftF:.01,liftH:.012,bobF:.0015,bobH:.002,flex:.03,lat:.05,fold:.15,heel:16,tail:0,drop:0}),Qs("hop",.3,1.4,.34,[.5,.53,0,0],{liftF:.012,liftH:.02,bobF:.01,bobH:.012,flex:.08,lat:0,fold:.2,heel:30,tail:0,drop:-.004}),Qs("hop",.8,1.8,.28,[.48,.51,0,0],{liftF:.016,liftH:.026,bobF:.016,bobH:.018,flex:.12,lat:0,fold:.2,heel:40,tail:0,drop:-.006}),Qs("hop",1.6,2.1,.22,[.46,.49,0,0],{liftF:.02,liftH:.03,bobF:.02,bobH:.022,flex:.14,lat:0,fold:.2,heel:45,tail:0,drop:-.008})],feet:{front:{type:"plantigrade",contact:.45,curl:12,flex:4,heelStrike:0,toeOut:0,lead:.3,liftBehind:.5,retract:.4},hind:{type:"plantigrade",zfold:!0,swingFlat:.7,contact:.35,curl:20,flex:0,heelStrike:0,toeOut:0,lead:.25,liftBehind:.38,retract:.4}},stance:{width:1,gallopWidth:1,sprawl:mo,crouch:0,scuff:[10,20,0]},body:{chest:{y:.04,hh:.025,hw:.03},pelvis:{y:.03,hh:.023,hw:.048},mid:{y:.032,hh:.024,hw:.039},rump:{z:-.05,y:.026,hh:.016,hw:.032},back:.02},head:{carriage:[[0,0,0,0],[.5,-.002,.002,.04],[1.6,-.004,.004,.08]],stab:[[0,0],[.5,.05],[1.6,.1]],neckBend:10,neckPivot:.5,yaw:.14,pitchUp:.12,pitchDown:.15},tail:{radius:[.01,.01]},breath:{rate:.22,amp:.018,pant:!1,heatSpeed:99},actions:{attack:{style:"bite-lunge"},eat:{style:"tear"},jump:{height:.35,distance:1.1},idle:{shift:.12,restep:!1},sit:{},lie:{},sleep:{style:"curl"}}}});var rf={};qn(rf,{EYE_BULLFROG:()=>zc,EYE_TEMPORARIA:()=>nf,default:()=>My});function _y(t,e){let n=e.sex||(t()<.5?"male":"female"),i=e.age||"adult",r=i==="juvenile",s=()=>(t()+t()+t()-1.5)/1.5,a=()=>2*t()-1,o=e.variant||"bullfrog",c=o==="common-frog",l;c?l="temporaria":o==="bullfrog-pale"?l="pale":l=n==="male"?t()<.75?"green":"olive":t()<.45?"green":"olive";let u=c?.55*(1+.08*s())*(n==="female"?1.03:.97):(n==="male"?.92:1)*(1+.07*s());r&&(u*=.42);let h=n==="male";return{sex:n,age:i,size:u,variant:o,colour:l,tympanum:(h?.0102:.0073)*(1+.07*s())*(r?.8:1),headWidth:(1+.035*s())*(r?1.04:1),plump:(1+.05*s())*(n==="female"?1.03:.98)*(r?.95:1),armK:1+.05*s(),mottle:c?.55+.35*t():.35+.5*t(),mottleSize:.8+.45*t(),minThick:8e-4,warps:[{type:"legs",k:1+.03*s(),top:.02},{type:"length",k:1+.03*s()-(r?.05:0),z0:-.05,z1:.02},{type:"scaleAbout",c:En,k:(1+.03*s())*(r?1.22:1)*(c?.96:1),r0:.02,r1:.045}],coatWarmth:(c?1.2:.8)*a(),coatLightness:.12*a(),coatGreen:c?.6*a():.5*a()+(h?.3:0),coatSeed:Math.floor(t()*1e6)}}var My,zc,nf,sf=qt(()=>{ur();go();Wu();Yu();ef();My={id:"frog",name:"True frog",latin:"Lithobates catesbeianus / Rana temporaria",group:"others",plan:"quadruped",covering:"skin",variants:[{id:"bullfrog",name:"American bullfrog",latin:"Lithobates catesbeianus"},{id:"bullfrog-pale",name:"American bullfrog (pale morph)",latin:"Lithobates catesbeianus"},{id:"common-frog",name:"Common frog",latin:"Rana temporaria"}],variation:_y,rig:t=>Bu(t),sculpt:(t,e,n)=>zu(t,e,n),regions:Vu,coat:qu,eyeSpecs:t=>[1,-1].map(e=>({side:e,spec:$s,headOrigin:En,bone:e>0?"eyeL":"eyeR",look:t.variant==="common-frog"?nf:zc})),motion:tf,render:{markColor:[.02,.018,.01]}},zc={pupil:"bar",lids:"bird",blink:!1,iris:{inner:[.42,.26,.05],mid:[.62,.4,.09],hi:[.9,.66,.22],outer:[.1,.06,.015]},sclera:{color:[.05,.04,.02],visible:!1},lidColor:[.2,.22,.12],pupilSize:[.16,.44]},nf={...zc,iris:{inner:[.24,.12,.03],mid:[.44,.25,.06],hi:[.68,.46,.16],outer:[.06,.035,.015]},lidColor:[.2,.15,.09]}});function ia(t={}){let e=t.ear==="lop",n=t.age==="juvenile",i=n?Math.max(.6,t.earLift??.5):t.earLift??.5,r=na(t),s={nose:Hc([0,-.024,.205],n),occiput:Pn([0,-.045,-.1]),neckMid:[0,.8,.472],neckBase:[0,.64,.35],chestMid:[0,.668,.17],thoraxRear:[0,.692,.015],lumbarMid:[0,.702,-.1],lumbosacral:[0,.707,-.215],tailBase:[0,.71,-.4],scapTopL:[.055,.745,.265],shoulderL:[.088,.53,.372],elbowL:[.083,.405,.245],wristL:[.07,.21,.252],mcpL:[.064,.07,.256],fcoffinL:[.064,.03,.279],ftoeL:[.064,.002,.323],hipL:[.078,.63,-.36+r],kneeL:[.093,.45,-.24+r],hockL:[.066,.25,-.44+r],mtpL:[.06,.075,-.442+r],hcoffinL:[.06,.031,-.419+r],htoeL:[.06,.002,-.374+r],jawHinge:Pn([0,-.045,-.02]),jawTip:Hc([0,-.078,.185],n),earBaseL:Pn(e?[bo[0],bo[1]-.006,bo[2]-.01]:bo),beardTop:Hc([0,-.094,.115],n),udderTop:[0,.44,-.34+r],udderBot:[0,.3,-.325+r]},a=s.earBaseL,o=(n?.82:1)*(t.variant==="boer"?.9:1);if(s.earTipL=e?[a[0]+.1*o,a[1]-.225*o,a[2]-.05*o]:Pn([Vc.erect[0]-.02*i,Vc.erect[1]-.03+.11*i,Vc.erect[2]+.02*i]),n&&!e)for(let c=0;c<3;c++)s.earTipL[c]=a[c]+(s.earTipL[c]-a[c])*1.15;return s.beardTip=[s.beardTop[0],s.beardTop[1]-Math.max(.03,t.beard||0),s.beardTop[2]-.01],Tn(s,"tailBase",[28,42,55,62,66],[.035,.032,.03,.028,.026]),s}function vy(){let t=ln({tailSegs:mr,ears:!0,jaw:!0});for(let e of t)e[0]==="fpaw{S}"&&(e[2]="fcoffin{S}",e[4]={region:"limb",group:"F{S}"}),e[0]==="hpaw{S}"&&(e[2]="hcoffin{S}",e[4]={region:"limb",group:"H{S}"});return t.push(["udder","udderTop","udderBot","pelvis",{region:"torso",group:"udder"}]),t.push(["beard","beardTop","beardTip","jaw",{region:"jaw",group:"jaw"}]),t.push(["fhoof{S}","fcoffin{S}","ftoe{S}","fpaw{S}",{region:"foot",group:"F{S}"}],["hhoof{S}","hcoffin{S}","htoe{S}","hpaw{S}",{region:"foot",group:"H{S}"}]),t}function lf(t={},e=ia(t)){let n=hn({front:{tCore:.5,aCore:.05,aBody:-.15,midX:0},hind:{tCore:.45,aCore:.022,aBody:-.11,midX:.008}});for(let i of Object.values(n))i.bones.push((i.front?"fhoof":"hhoof")+i.S),i.distal.push((i.front?"fhoof":"hhoof")+i.S);return ze({joints:e,unit:1.03,headOrigin:Ke,bones:vy(),axial:{points:["nose","occiput","neckMid","neckBase","chestMid","thoraxRear","lumbarMid","lumbosacral","tailBase",...Array.from({length:mr},(i,r)=>"tail"+(r+1))],bones:["head","neck2","neck1","chest","spine3","spine2","spine1","pelvis",...Array.from({length:mr},(i,r)=>"tail"+r)],blend:{1:[-.05,.14,4.5],3:t.variant==="boer"?[-.11,.11,0]:[-.15,.15,0]},bodyTail:0},limbs:n,appendages:[{group:"earL",bone:"earL",blend:t.ear==="lop"?af:[-.002,.004]},{group:"earR",bone:"earR",blend:t.ear==="lop"?af:[-.002,.004]},{group:"udder",bone:"udder",blend:[-.004,.02]}],webTags:["flankfold","thighfront","scapmuscle","pectoral","forearmweb"]})}var mr,af,yo,Je,kn,of,Ke,Pn,ta,Wc,cf,Hc,ea,bo,Vc,na,ra=qt(()=>{Ln();fi();mr=5,af=[-.03,.05],yo=42*Math.PI/180,Je=[0,-Math.sin(yo),Math.cos(yo)],kn=[0,Math.cos(yo),Math.sin(yo)],of=[0,.975,.59],Ke=[0,of[1]+.07*Je[1],of[2]+.07*Je[2]],Pn=t=>[Ke[0]+t[0],Ke[1]+t[1]*kn[1]+t[2]*Je[1],Ke[2]+t[1]*kn[2]+t[2]*Je[2]],ta=.78,Wc=(t,e)=>e&&t>.02?.02+(t-.02)*ta:t,cf=(t,e)=>e&&t>.02?.02+(t-.02)/ta:t,Hc=(t,e)=>Pn([t[0],t[1],Wc(t[2],e)]),ea=t=>[t[0],t[1]*kn[1]+t[2]*Je[1],t[1]*kn[2]+t[2]*Je[2]],bo=[.048,.026,-.06],Vc={erect:[.2,.015,-.02]},na=(t={})=>t.age==="juvenile"?.095:.07});function qc(t){let e=t.horns;if(!e||e.len<.06)return null;let n=e.base>.02,i=te(.45*e.base,.0075,.0135),r=M(2.4,3,i/aa(t));return{S:i,s0:.012+.5*i,amp:n?.075:.06,tEnd:n?.62:.5,geo:r}}function _o(t,e){if((t.tierRes??1.3)<2.5||!e||e.length<6||t.horns.len<.06)return-1;let n=aa(t),i=1;for(;i<e.length-3&&(e[i].t<.3||e[i].r>1.3*n)&&e[i].t<.75;)i++;return i}function gr(t,e){let n=t.horns;if(!n||n.len<=0)return[];let i=(t.tierRes??1.3)>=1.9?.8*Yc(t):0,r=Pn([.021*e,.035,-.052]),s=T([0,.15+.35*(n.upright||0),-1]),a=[0,s[2],-s[1]],o=Math.max(8,Math.round(20*Math.min(1.6,n.len/.2))),c=[],l=r.slice(),u=n.len/o;for(let h=0;h<=o;h++){let f=h/o,p=n.curve*Math.pow(f,1.15),d=[e*(n.spread*(.35+1.1*f)),s[1]*Math.cos(p)+a[1]*Math.sin(p),s[2]*Math.cos(p)+a[2]*Math.sin(p)],m=Math.max(i,n.base*Math.pow(1-.92*f,.85)+.0015);c.push({p:l.slice(),r:m,t:f}),l=E(l,$(T(ea(d)),u))}return c}function jc(t,e){return t.ear==="lop"?T(E([-.9*e,0,0],$(ea([0,0,1]),.4))):T([.25*e,-.3,1])}function ff(t,e,n={}){let i=e.J,r=n.age==="juvenile",s=na(n),a=n.sex==="male",o=a&&!r,c=n.heavy??(o?1:0),l=Ie(5311+(n.coatSeed||0)),u=n.roman||0,h=B=>{let xt=T(B.ydir),mt=B.lateral||hf,H=T(Kt(mt,xt));return t.ell({...B,axis:H,up:xt,r:[B.r[0],B.r[1],B.r[2]]})},f={bone:"head"},p=B=>Pn([B[0],B[1],Wc(B[2],r)]),d=B=>r&&B.c[2]>.02?[B.r[0],B.r[1],B.r[2]*ta]:B.r,m=B=>t.ell({...f,...B,c:p(B.c),r:d(B),axis:B.axisL?T(ea(B.axisL)):Je,up:B.upL?T(ea(B.upL)):kn}),b=1+.12*c;t.ell({tag:"ribcage",bone:"spine3",c:[0,.585,.105],r:[.122*b,.18,.25],axis:T([0,.08,1]),k:0}),t.ell({tag:"girth",bone:"chest",c:[0,.575,.28],r:[.1*b,.15,.12],k:.08});let y=!a&&!r?(n.udder??.5)*(n.variant==="boer"?.7:1):0,_=!a&&!r&&n.variant!=="boer"?1:0;t.ell({tag:"abdomen",bone:"spine2",c:[0,.57-.015*y,-.085],r:[.14*b,.19-.02*c+.02*y,.165],axis:T([0,.1,-1]),k:.09}),_&&t.ell({tag:"abdomen",bone:"spine2",c:[0,.43-.008*y,-.02],r:[.1,.075+.012*y,.125],k:.08}),t.ell({tag:"flank",bone:"spine1",c:[0,.62,-.19],r:[.12*b,.12,.11],k:.09}),t.ell({tag:"withers",bone:"chest",c:[0,.735,.22],r:[.045,.05,.15],axis:T([0,-.12,1]),k:.09}),t.ell({tag:"back",bone:"spine3",c:[0,.72,.05],r:[.09*b,.05,.2],k:.1}),t.ell({tag:"loin",bone:"spine1",c:[0,.725,-.13],r:[.1*b,.045,.12],k:.1}),t.ell({tag:"pelvis",bone:"pelvis",c:[0,.645,-.3],r:[.115*b,.115,.105],k:.05}),t.ell({tag:"croup",bone:"pelvis",c:[0,.715,-.29],r:[.085*b,.045,.11],axis:T([0,-.25,1]),k:.05});for(let B of[1,-1])t.sphere({tag:"hippoint",bone:"pelvis",c:[.095*B*b,.715,-.195],rad:.021,k:.05}),t.sphere({tag:"pinbone",bone:"pelvis",c:[.045*B,.69,-.362],rad:.022,k:.04}),t.ell({tag:"rump",bone:"pelvis",c:[.05*B,.6,-.335],r:[.055,.1,.055],k:.06});t.ell({tag:"brisket",bone:"chest",c:[0,.482,.272],r:[.075,.07,.07],k:.05});for(let B of[1,-1])t.ell({tag:"pectoral",bone:"chest",c:[.042*B,.475,.3],r:[.04,.055,.026],k:.05});t.ell({tag:"pectoral",bone:"chest",c:[0,.525,.325],r:[.075,.065,.065],k:.05,bias:.03});let g={bone:"udder",group:"udder",part:"udder"};if(!a&&!r&&(n.udder??.5)>.05){let B=n.udder??.5;for(let xt of[1,-1]){t.ell({...g,tag:"udder",c:[.025*xt,.35-.03*B,-.338+s],r:[.032+.013*B,.047+.03*B,.052+.022*B],k:.03});let mt=[.033*xt,.315-.055*B,-.322+s],H=E(mt,[.01*xt,-.035-.01*B,.013]);t.cone({...g,tag:"teat",a:mt,b:H,ra:.0105,rb:.0078,k:.012})}t.ell({...g,tag:"udder",c:[0,.43,-.345+s],r:[.045,.085,.072],k:.035})}if(a&&!r){let B=-.385+s;t.cone({...g,tag:"scrotum",a:[0,.575,B+.012],b:[0,.448,B-.002],ra:.034,rb:.021,k:.02}),t.ell({...g,tag:"scrotum",c:[0,.392,B-.004],r:[.03,.05,.036],k:.03});for(let xt of[1,-1])t.ell({...g,tag:"scrotum",c:[.013*xt,.375,B-.006],r:[.022,.05,.04],axis:T([0,.12,1]),k:.02});t.ell({tag:"sheath",bone:"spine2",c:[0,.375,-.02],r:[.017,.02,.045],axis:T([0,.3,1]),k:.03})}let A=i.neckBase,k=i.neckMid,S=i.occiput,R=T(G(k,A)),I=T(G(S,k)),C=B=>[0,-B[2],B[1]],w=B=>[0,B[2],-B[1]],X=T(E(R,I)),P=1+.3*c;t.ell({tag:"neck",bone:"neck1",c:E(A,[0,.008,.006]),r:[.072*P,.1,.095],axis:R,up:[0,1,-.6],k:.07}),t.ell({tag:"neck",bone:"neck1",c:E(Tt(A,k,.72),[0,0,.012]),r:[.052*P,.075*(1+.15*c),.1],axis:R,up:[0,1,-.6],k:.07}),t.ell({tag:"neck",bone:"neck2",c:E(k,[0,0,.018]),r:[.047*P,.064*(1+.15*c),.075],axis:X,up:[0,1,-.6],k:.07}),t.ell({tag:"neck",bone:"neck2",c:E(Tt(k,S,.39),[0,0,.028]),r:[.042*P,.052*(1+.15*c),.08],axis:I,up:[0,1,-.6],k:.06}),c>.05&&t.ell({tag:"crest",bone:"neck1",c:E(Tt(A,k,.9),$(w(R),.045)),r:[.05+.02*c,.035+.025*c,.13],axis:T(E(R,[0,.1,0])),k:.07});let tt=E(k,$(C(X),.07));if(t.cone({tag:"throat",bone:"neck1",a:E(E(A,$(R,-.02)),$(C(R),.07)),b:tt,ra:.038,rb:.031,k:.045}),t.cone({tag:"throat",bone:"neck2",a:E(tt,$(X,-.01)),b:Pn([0,-.105+(r?.015:0),-.06]),ra:.03,rb:.027,k:.04}),r||t.ell({tag:"throat",bone:"neck2",c:Pn([0,-.13,.036]),r:[.02,.015,.022],k:.03}),n.wattles)for(let B of[1,-1]){let xt=Pn([.018*B,-.128,-.068]),mt=E(xt,[.006*B,-.052,-.006]);t.cone({tag:"wattle",bone:"neck2",part:"wattle",a:xt,b:mt,ra:.0065,rb:.0095,k:.008})}let z=r?1:0;m({tag:"cranium",c:[0,.012+.004*z,-.042],r:[.055,.041+.01*z,.058],k:.03}),m({tag:"poll",c:[0,-.014,-.068],r:[.035,.037,.03],k:.03});let Q=[0,-.29,1];m({tag:"forehead",c:[0,.026,.012],r:[.062,.018,.07],axisL:Q,k:.025}),m({tag:"face",c:[0,-.004,.105],r:[.029,.023,.095],axisL:Q,k:.025}),u>.05&&m({tag:"face",c:[0,0+.013*u,.105],r:[.022+.004*u,.016+.012*u,.07],axisL:Q,k:.03}),m({tag:"lowerface",c:[0,-.042+.004*z,.082],r:[.035,.043-.006*z,.088],k:.03}),m({tag:"muzzle",c:[0,-.032,.17],r:[.031+.003*u,.027,.03],k:.024}),m({tag:"upperlip",c:[0,-.053,.181],r:[.025,.014,.021],k:.016});for(let B of[1,-1])m({tag:"maxilla",c:[.026*B,-.03,.045],r:[.018,.033,.065],axisL:[.18*B,0,1],k:.03}),z?m({tag:"cheek",c:[.012*B,-.055,-.02],r:[.02,.028,.03],k:.03}):(m({tag:"cheek",c:[.035*B,-.072,0],r:[.012,.056,.045],k:.05}),m({tag:"parotid",c:[.022*B,-.072,-.085],r:[.024,.05,.05],k:.035})),t.cone({...f,tag:"mandible",a:p([.029*B-.004*B*z,-.124+.022*z,-.045+.01*z]),b:p([.013*B,-.083,.17]),ra:.014-.002*z,rb:.0085,k:.025+.012*z}),m({tag:"buccal",c:[.022*B,-.073+.005*z,.085],r:[.012,.019-.004*z,.07],axisL:[-.14*B,.14,1],k:.025}),m({tag:"brow",c:[.048*B,.017,-.005],r:[.012,.008,.016],k:.015}),m({tag:"nostrilwing",c:[.02*B,-.026,.177],r:[.012,.014,.014],k:.013}),dn(t,sa,Ke,B,{orbit:{r:[.016,.012,.01],at:[0,.001,.017],k:.007}}),m({tag:"nostril",c:[.018*B,-.026,.199],r:[.0026,.0105,.0065],axisL:[-.4*B,.15,1],upL:[.5*B,1,0],k:.0025,carve:!0});m({tag:"intermandible",c:[0,-.094+.008*z,.068+.012*z],r:[.018,.012-.003*z,.062-.012*z],axisL:[0,.18,1],k:.02});let at={bone:"jaw",group:"jaw",part:"jaw"};t.ell({...at,tag:"chin",c:p([0,-.086,.168]),r:[.017,.013,.02],axis:Je,up:kn,k:0}),t.ell({...at,tag:"lowerlip",c:p([0,-.071,.182]),r:[.02,.0105,.015],axis:Je,up:kn,k:.012});for(let B of[1,-1])t.cone({...at,tag:"mandible",a:p([.009*B,-.085,.115]),b:p([.008*B,-.084,.152]),ra:.006,rb:.0065,k:.015});let ut=n.beard||0;if(ut>.01){let B=p([0,-.094,.12]),xt=T([0,-1,-.05]),mt=4;for(let H of[-1,0,1]){let lt=ut*(H===0?1:.78),_t=U=>E(E(B,$(xt,lt*U)),[H*(.006+.008*U),0,-.024*U-.004*Math.abs(H)]),ft=U=>(.0045+.0015*Math.min(1,ut/.15))*(1-.5*U);for(let U=0;U<mt;U++){let N=U/mt,Rt=(U+1)/mt;t.cone({...at,bone:"beard",part:"beard",tag:"beard",thin:!0,a:_t(N),b:_t(Rt),ra:ft(N),rb:ft(Rt),k:.008})}}t.ell({...at,tag:"beard",c:p([0,-.093,.13]),r:[.019,.013,.026*(r?ta:1)],axis:Je,up:kn,k:.016})}let pt=n.ear==="lop";for(let B of["L","R"]){let xt=B==="L"?1:-1,mt=i["earBase"+B],H=i["earTip"+B],lt=T(G(H,mt)),_t=Math.hypot(...G(H,mt)),ft=jc(n,xt),U=T(Kt(lt,ft)),N=T(Kt(U,lt)),Rt={bone:"ear"+B,group:"ear"+B,thin:!0},At=pt&&r?.82:1,Ft=pt?.05*(r?.88:1):.029;if(pt){let v=[xt,0,0],O=U[2]>=0?U:$(U,-1),ot=T(E(O,$(v,.5)));t.cone({...Rt,tag:"ear",a:E(mt,$(lt,.004)),b:E(Tt(mt,H,.28),$(v,.003*At)),ra:.0115*At,rb:.0062*At,k:.018*At}),h({...Rt,tag:"ear",c:E(Tt(mt,H,.44),$(O,.002)),ydir:lt,lateral:O,r:[Ft*.84,_t*.32,.0075*At],k:.016}),h({...Rt,tag:"ear",c:E(Tt(mt,H,.69),$(v,.0015*At)),ydir:lt,lateral:ot,r:[Ft,_t*.28,.0072*At],k:.018}),h({...Rt,tag:"eartip",c:E(Tt(mt,H,.86),$(v,.002*At)),ydir:lt,lateral:ot,r:[Ft*.8,_t*.15,.0065*At],k:.016}),t.cone({...Rt,tag:"ear",a:E(Tt(mt,H,.14),$(O,Ft*.4)),b:E(Tt(mt,H,.64),E($(ot,Ft*.86),$(v,.003*At))),ra:.003*At,rb:.0055*At,k:.01*At}),h({...Rt,tag:"earinner",c:E(Tt(mt,H,.55),$(N,.0068)),ydir:lt,lateral:O,r:[Ft*.6,_t*.28,.0052],k:.004,carve:!0})}else t.cone({...Rt,tag:"ear",a:E(mt,$(lt,.004)),b:Tt(mt,H,.27),ra:.011,rb:.0105,k:.014}),h({...Rt,tag:"ear",c:Tt(mt,H,.44),ydir:lt,lateral:U,r:[Ft,_t*.42,.0085],k:.014}),h({...Rt,tag:"eartip",c:Tt(mt,H,.78),ydir:lt,lateral:U,r:[Ft*.5,_t*.24,.0065],k:.012}),h({...Rt,tag:"earinner",c:E(Tt(mt,H,.6),$(N,.0085)),ydir:lt,lateral:U,r:[Ft*.66,_t*.28,.0045],k:.008,carve:!0});t.sphere({...f,tag:"earbase",c:E(mt,$(lt,-.006)),rad:.016,k:.02})}for(let B of[1,-1]){let xt=gr(n,B),mt=_o(n,xt);for(let lt=0;lt+1<xt.length;lt++)(mt<0||lt<mt)&&t.cone({bone:"head",part:"horn",group:"axial",tag:"horn",a:xt[lt].p,b:xt[lt+1].p,ra:xt[lt].r,rb:xt[lt+1].r,k:.004}),mt>=0&&lt>=mt-2&&t.cone({bone:"head",part:"horntip",group:"axial",tag:"horn",a:xt[lt].p,b:xt[lt+1].p,ra:xt[lt].r*(lt<=mt?.96:1),rb:xt[lt+1].r*(lt+1<=mt?.96:1),k:.004});if(xt.length){let lt=1;for(;lt+1<xt.length&&Math.hypot(...G(xt[lt].p,xt[0].p))<.025;)lt++;t.ell({bone:"head",part:"horn",group:"axial",tag:"horn",c:Tt(xt[0].p,xt[lt].p,.5),r:[xt[0].r*.75,xt[0].r*1.15,Math.hypot(...G(xt[lt].p,xt[0].p))*.8],axis:T(G(xt[lt].p,xt[0].p)),up:Je,k:.004})}let H=qc(n);if(xt.length&&H&&H.geo>.01){let lt=n.horns.len,_t=xt.length-1,ft=U=>{let N=te(U/lt,0,1)*_t,Rt=Math.min(_t-1,Math.floor(N)),At=N-Rt;return{p:Tt(xt[Rt].p,xt[Rt+1].p,At),r:xt[Rt].r+(xt[Rt+1].r-xt[Rt].r)*At,t:N/_t}};for(let U=H.s0;U<H.tEnd*lt;U+=H.S){let N=ft(U),Rt=ft(U-.35*H.S),At=ft(U+.6*H.S),Ft=H.amp*H.geo*(1-M(.55*H.tEnd,H.tEnd,N.t));if(Ft<.01)continue;let v={bone:"head",part:"horn",group:"axial",tag:"horn",k:.0015};t.cone({...v,a:Rt.p,b:N.p,ra:Rt.r*(1+.15*Ft),rb:N.r*(1+Ft)}),t.cone({...v,a:N.p,b:At.p,ra:N.r*(1+Ft),rb:At.r*(1+.1*Ft)})}}n.horns&&n.horns.len>0&&t.sphere({...f,tag:"hornboss",c:Pn([.021*B,.03,-.05]),rad:Math.min(.016,n.horns.base*.9),k:.015})}if(o&&(n.mane||0)>.05){let B=n.mane,xt=t.prims.filter(_t=>(_t.part||"body")==="body"&&!_t.carve),mt=(_t,ft)=>{let U=0;for(;U<.25&&Gt.evalList(xt,_t[0]+ft[0]*U,_t[1]+ft[1]*U,_t[2]+ft[2]*U)<0;)U+=.002;return E(_t,$(ft,U-.012))},H=[mt(Tt(k,S,.75),w(I)),mt(Tt(k,S,.35),w(I)),mt(Tt(A,k,.85),w(R)),mt(Tt(A,k,.4),w(R)),[0,.765,.2],[0,.745,.08]],lt=["neck2","neck2","neck1","neck1","spine3","spine3"];for(let _t=0;_t<H.length;_t++)t.ell({tag:"mane",bone:lt[_t],c:H[_t],r:[.028*B+.01,.022*B+.006,.055],axis:_t+1<H.length?T(G(H[_t],H[_t+1])):[0,0,1],k:.03})}let Ct=1+.12*c;for(let B of["L","R"]){let xt=B==="L"?1:-1,mt=[xt,0,0],H=yt=>[yt[0]*xt,yt[1],yt[2]],lt="F"+B,_t=i["scapTop"+B],ft=i["shoulder"+B],U=i["elbow"+B],N=i["wrist"+B],Rt=i["mcp"+B],At=i["fcoffin"+B],Ft=i["ftoe"+B];h({tag:"scapmuscle",bone:"scapula"+B,group:lt,c:E(Tt(_t,ft,.45),H([.03,0,-.01])),ydir:G(ft,_t),lateral:mt,r:[.022*Ct,.1,.062],k:.06}),t.cone({tag:"upperarm",bone:"humerus"+B,group:lt,a:Tt(ft,U,.25),b:U,ra:.036*Ct,rb:.032*Ct,k:.04}),h({tag:"triceps",bone:"humerus"+B,group:lt,c:E(Tt(ft,U,.55),H([.005,.01,-.045])),ydir:G(U,ft),lateral:mt,r:[.03*Ct,.07,.048],k:.05}),t.sphere({tag:"olecranon",bone:"radius"+B,group:lt,c:E(U,[0,.012,-.034]),rad:.024,k:.025}),t.cone({tag:"forearm",bone:"radius"+B,group:lt,a:E(U,[0,0,-.005]),b:N,ra:.034*Ct,rb:.019,k:.025}),h({tag:"forearmmuscle",bone:"radius"+B,group:lt,c:E(Tt(U,N,.25),H([.004,0,.006])),ydir:G(N,U),lateral:mt,r:[.032*Ct,.075,.035*Ct],k:.025}),t.cone({tag:"forearmweb",bone:"radius"+B,group:lt,a:E(U,H([-.02,.03,-.01])),b:E(Tt(U,N,.3),H([-.01,0,0])),ra:.028,rb:.02,k:.03}),h({tag:"knee",bone:"metacarpus"+B,group:lt,c:E(N,[0,0,.002]),ydir:[0,1,0],lateral:mt,r:[.021,.026,.021],k:.012}),t.cone({tag:"cannon",bone:"metacarpus"+B,group:lt,a:E(N,[0,-.01,0]),b:E(Rt,[0,.01,0]),ra:.0145,rb:.0135,k:.01}),t.cone({tag:"tendon",bone:"metacarpus"+B,group:lt,a:E(N,[0,-.015,-.012]),b:E(Rt,[0,.015,-.013]),ra:.009,rb:.011,k:.01}),h({tag:"fetlock",bone:"metacarpus"+B,group:lt,c:E(Rt,[0,0,-.004]),ydir:[0,1,.3],lateral:mt,r:[.019,.02,.021],k:.01}),df(t,"fpaw"+B,lt,Rt,xt),t.cone({tag:"pastern",bone:"fpaw"+B,group:lt,a:Rt,b:At,ra:.0155,rb:.0165,k:.01}),uf(t,"fhoof"+B,lt,At,Ft,1,xt);let v="H"+B,O=i["hip"+B],ot=i["knee"+B],nt=i["hock"+B],Mt=i["mtp"+B],Lt=i["hcoffin"+B],Yt=i["htoe"+B];h({tag:"thigh",bone:"femur"+B,group:v,c:E(Tt(O,ot,.42),H([.02,0,-.025])),ydir:G(ot,O),lateral:mt,r:[.032*Ct,.13,.095],k:.06}),t.cone({tag:"thighfront",bone:"femur"+B,group:v,a:H([.075,.66,-.3+s]),b:E(ot,H([0,.03,.02])),ra:.048,rb:.03,k:.05}),t.cone({tag:"hamstring",bone:"femur"+B,group:v,a:H([.045,.64,-.345]),b:E(Tt(ot,nt,.3),[0,0,-.04]),ra:.045,rb:.026,k:.04}),h({tag:"flankfold",bone:"femur"+B,group:v,c:H([.09,.47,-.2+s]),ydir:[-.1,.3,.12],lateral:mt,r:[.024,.07,.038],k:.05}),t.sphere({tag:"stifle",bone:"tibia"+B,group:v,c:E(ot,H([.004,.005,.014])),rad:.027,k:.035}),h({tag:"gaskin",bone:"tibia"+B,group:v,c:E(Tt(ot,nt,.3),H([.004,0,-.024])),ydir:G(nt,ot),lateral:mt,r:[.037*Ct,.085,.048],k:.03}),t.cone({tag:"shin",bone:"tibia"+B,group:v,a:Tt(ot,nt,.1),b:nt,ra:.026,rb:.018,k:.025}),t.cone({tag:"achilles",bone:"tibia"+B,group:v,a:E(Tt(ot,nt,.45),[0,0,-.035]),b:E(nt,[0,.03,-.03]),ra:.012,rb:.01,k:.015}),t.sphere({tag:"calcaneus",bone:"metatarsus"+B,group:v,c:E(nt,[0,.028,-.028]),rad:.014,k:.012}),h({tag:"hock",bone:"metatarsus"+B,group:v,c:E(nt,[0,.004,-.002]),ydir:[0,1,.25],lateral:mt,r:[.02,.03,.022],k:.015}),t.cone({tag:"cannon",bone:"metatarsus"+B,group:v,a:E(nt,[0,-.016,.002]),b:E(Mt,[0,.01,0]),ra:.015,rb:.0135,k:.01}),t.cone({tag:"tendon",bone:"metatarsus"+B,group:v,a:E(nt,[0,-.016,-.013]),b:E(Mt,[0,.015,-.013]),ra:.009,rb:.011,k:.01}),h({tag:"fetlock",bone:"metatarsus"+B,group:v,c:E(Mt,[0,0,-.004]),ydir:[0,1,.3],lateral:mt,r:[.019,.02,.021],k:.01}),df(t,"hpaw"+B,v,Mt,xt),t.cone({tag:"pastern",bone:"hpaw"+B,group:v,a:Mt,b:Lt,ra:.015,rb:.016,k:.01}),uf(t,"hhoof"+B,v,Lt,Yt,.95,xt)}for(let B=0;B<mr;B++){let xt=B/mr,mt=(B+1)/mr,H=i["tail"+B],lt=i["tail"+(B+1)],_t=.024-.016*xt,ft=.024-.016*mt;t.cone({tag:B===0?"tailhead":"tail",bone:"tail"+B,a:H,b:lt,ra:_t*.72,rb:ft*.72,k:B===0?.03:.012});let U=T(G(lt,H)),N=(xt+mt)*.5,Rt=Math.hypot(...G(lt,H));t.ell({tag:"tailhair",bone:"tail"+B,c:Tt(H,lt,.55),r:[.015+.01*N,.0095+.002*N,Rt*.95],axis:U,up:T(Kt(U,hf)),k:.02})}return t}function df(t,e,n,i,r){for(let s of[1,-1])t.sphere({tag:"dewclaw",bone:e,group:n,c:E(i,[.009*s*r,-.006,-.021]),rad:.0055,k:.004})}function uf(t,e,n,i,r,s,a){let o=(i[2]+r[2])*.5;for(let c of[1,-1]){let l=i[0]+.0105*c*s,u=[l,i[1]+.008,i[2]-.004],h=[l-.002*c,.006,r[2]-.004],f=[l,.008,i[2]-.016];t.cone({tag:"hoof",bone:e,group:n,a:u,b:h,ra:.0115*s,rb:.0055*s,k:.006}),t.cone({tag:"hoof",bone:e,group:n,a:f,b:[h[0],.006,o+.004],ra:.011*s,rb:.009*s,k:.008}),t.sphere({tag:"heelbulb",bone:e,group:n,c:[l,.013,i[2]-.02],rad:.0105*s,k:.008})}t.cone({tag:"coronet",bone:e,group:n,a:E(i,[0,.012,-.01]),b:E(i,[0,.006,.008]),ra:.017*s,rb:.017*s,k:.008}),t.ell({tag:"cleft",bone:e,group:n,c:[i[0],.006,o+.012],r:[.0022,.02,.03],k:.002,carve:!0}),t.ell({tag:"sole",bone:e,group:n,c:[i[0],-.1+.001,o],r:[.1,.1,.1],k:.002,carve:!0})}var Sy,Gc,Xc,sa,hf,aa,Yc,Mo=qt(()=>{ra();de();De();qe();Sy=[.057,-.004,0],Gc=(()=>{let t=24*Math.PI/180;return T(E([Math.cos(t),0,0],$(Je,Math.sin(t))))})(),Xc={c:G(Pn(Sy),Ke),r:.0145,back:.003,yaw:Math.atan2(Gc[0],Gc[2]),pitch:Math.asin(Gc[1]),lid:.0017,R:.0132,d:.0052,off:-6e-4,tilt:0,irisZ:.0081,irisR:.0112};Xc.tilt=va(Xc,Ke,Je)-.38;sa=Xc,hf=[1,0,0],aa=(t,e=t.tierRes??1.3)=>te((t.horns?.base||.012)*.13,.0025,.0039)*Math.min(e,3);Yc=t=>aa(t,(t.tierRes??1.3)>3.5?2.25:2)});function wy(t,e,n){let i=1e9;for(let r of ki.centres)i=Math.min(i,Math.hypot(t-r[0],e-r[1],n-r[2]));return 1-M(ki.R-ki.B,ki.R+ki.B,i)}function gf(t,e,n){let i=n.res,r=Math.max(xr.band,.0059*i*1.2),s=Ke,a=n.eyePatches||i<=2?ki.centres.map(h=>({c:h,R:ki.R,B:ki.B,h:ki.h*Math.max(1,i)})):[],o=[{name:"head",part:"body",bmin:[-.3,.6,.33],bmax:[.3,s[1]+.14,s[2]+.24],h:.0028*i*(e.ear==="lop"?e.sex==="male"&&e.age!=="juvenile"?i===2?1.13:1.12:1.06:1),F:6,clip:(h,f,p)=>Kc(h,f,p)>-r,patches:a},{name:"jaw",part:"jaw",bmin:[-.06,s[1]-.27,s[2]-.09],bmax:[.06,s[1]-.03,s[2]+.22],h:.0028*i,F:6,rigidBone:"jaw"}];(e.beard||0)>.01&&o.push({name:"beard",part:"beard",bmin:[-.07,s[1]-.46,s[2]-.16],bmax:[.07,s[1]-.06,s[2]+.18],h:.0034*(i===2?1.6:i),F:6,rigidBone:"beard"}),e.wattles&&o.push({name:"wattle",part:"wattle",bmin:[-.06,s[1]-.2,s[2]-.18],bmax:[.06,s[1]+.03,s[2]+.02],h:.0022*i,F:6,rigidBone:"neck2"});let c=e.age!=="juvenile",l=e.sex==="male",u=na(e);if(c&&(l||(e.udder??.5)>.05)&&o.push({name:"udder",part:"udder",bmin:[-.11,.17,-.44+u],bmax:[.11,l?.62:.56,-.2+u],h:(l?.005:.0042)*i,F:6,rigidBone:"udder"}),e.horns&&e.horns.len>0){let h=aa(e,i),f=Yc(e),p=(m,b,y,_)=>{let g=[1e9,1e9,1e9],A=[-1e9,-1e9,-1e9];for(let k of[1,-1]){let S=gr(e,k),R=_o(e,S);S.forEach((I,C)=>{if(R>=0&&(C<y(R)||C>_(R,S.length)))return;let w=I.r*1.25+2*b+.004;for(let X=0;X<3;X++)g[X]=Math.min(g[X],I.p[X]-w),A[X]=Math.max(A[X],I.p[X]+w)})}o.push({name:m,part:m,bmin:g,bmax:A,h:b,F:6,rigidBone:"head"})},d=_o(e,gr(e,1))>=0;p("horn",h,()=>0,(m,b)=>d?m:b),d&&p("horntip",f,m=>m-2,(m,b)=>b)}return{jobs:[[{name:"body",part:"body",bmin:[-.26,-.01,-.66],bmax:[.26,1,.7],h:.0059*i,F:4,clip:(h,f,p)=>Kc(h,f,p)<r}],o],fade(h,f,p,d,m){let b=Kc(h,f,p);if(d==="body")return 1-M(-r,r,b);if(d==="head"){let y=M(-r,r,b);if(a.length){let _=wy(h,f,p);y*=m?_:1-_}return y}return 1}}}var hi,pf,mf,xr,Kc,ki,xf=qt(()=>{Mo();ra();De();de();hi=ia(),pf=T([0,hi.occiput[1]-hi.neckMid[1],hi.occiput[2]-hi.neckMid[2]]),mf=Math.atan2(pf[1],pf[2])-Math.PI/4,xr={c:[0,hi.neckMid[1]+.3*(hi.occiput[1]-hi.neckMid[1]),hi.neckMid[2]+.3*(hi.occiput[2]-hi.neckMid[2])],d:[0,Math.sin(mf),Math.cos(mf)],band:.014},Kc=(t,e,n)=>(t-xr.c[0])*xr.d[0]+(e-xr.c[1])*xr.d[1]+(n-xr.c[2])*xr.d[2],ki={R:.024,B:.004,h:.0011,centres:[1,-1].map(t=>_e(sa,Ke,t).c)}});function Ry(t){let e=bf[t.coat]||bf.saanen,n=t.coatShade||0,i=t.coatLightness||0,r=s=>{let a=bt(s);return[a[0]*(1+.06*n+i),a[1]*(1+i),a[2]*(1-.06*n+i)]};return{base:r(e.base),dorsal:r(e.dorsal),belly:r(e.belly),head:r(e.head),mark:bt(e.mark),masks:new Set(e.masks),pink:e.pink||0,skinPink:bt(Ty),noseDark:bt(Ay),hoof:bt(Ey),hoofPale:bt(ky),horn:bt(t.hornColor||10387544),hornDark:bt(5917238)}}function yf(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,regionNames:a,weights:o,nV:c,params:l,lists:u}=t,{BONES:h}=n,f=n.J,p=Ie(7331+(l.coatSeed||0)),d=Ry(l),m=1-M(.12,.3,.2126*d.horn[0]+.7152*d.horn[1]+.0722*d.horn[2]),b=l.age==="juvenile",y=l.sex==="male"&&!b,_=l.shaggy||0,{dominant:g,axialS:A,skinIndex:k,skinWeight:S,limbMember:R}=o,I=o.axialLengths,C=D=>[i[D*3],i[D*3+1],i[D*3+2]],w=D=>[r[D*3],r[D*3+1],r[D*3+2]],X=I[1],P=I[3],tt=I[8],z=T(G(f.occiput,f.neckBase)),Q=T([0,z[2],-z[1]]),at=e.prims.filter(D=>D.tag==="eyesocket"),ut=e.forPart("jaw").filter(D=>D.tag!=="beard"),pt=e.forPart("body").filter(D=>D.bone==="head"&&!D.carve),Ct=e.prims.filter(D=>D.tag==="nostril"),B=h.map(D=>/^(scapula|humerus|radius|metacarpus|fpaw|fhoof|femur|tibia|metatarsus|hpaw|hhoof)/.test(D.name)),xt=h.map(D=>/^(scapula|humerus|radius|metacarpus|fpaw|fhoof)/.test(D.name)),mt=D=>{let F=G(D,Ke);return[F[0],zt(F,kn),cf(zt(F,Je),b)]},H=D=>a[s[D]],lt=e.forPart("udder").filter(D=>D.tag==="scrotum"&&!D.carve),_t=.0065,ft=f.beardTop,U=G(f.beardTip,f.beardTop),N=Math.max(1e-6,zt(U,U)),Rt=D=>zt(G(D,ft),U)/N,At=[gr(l,1),gr(l,-1)],Ft=qc(l),v=At.map(D=>D.map((F,it)=>T(G(D[Math.min(it+1,D.length-1)].p,D[Math.max(it-1,0)].p)))),O=D=>{let F=D[0]>=0?0:1,it=At[F],St=v[F],q=0,rt=1e9,ct=[0,1,0];for(let J=0;J+1<it.length;J++){let gt=it[J].p,dt=it[J+1].p,Ot=G(dt,gt),Et=te(zt(G(D,gt),Ot)/zt(Ot,Ot),0,1),Pt=ye(G(D,E(gt,$(Ot,Et))));Pt<rt&&(rt=Pt,q=it[J].t+(it[J+1].t-it[J].t)*Et,ct=E($(St[J],1-Et),$(St[J+1],Et)))}return{t:q,dir:T(ct)}},ot=D=>{let F=h[g[D]],it=T(G(F.tail,F.head)),St=jc(l,i[D*3]>=0?1:-1);return T(G(St,$(it,zt(St,it))))},nt=new Array(c);for(let D=0;D<c;D++){let F=u[D],it=C(D),St=1e9,q="";for(let rt of F){if(rt.carve)continue;let ct=Gt.dist(rt,it[0],it[1],it[2]);ct<St&&(St=ct,q=rt.tag)}nt[D]=q}let Mt=new Uint8Array(c),Lt=new Float32Array(c),Yt=new Int16Array(c).fill(-1);for(let D=0;D<c;D++){let F=h[g[D]].name,it=C(D),St=H(D),q=-1,rt=0;for(let ct=0;ct<4;ct++){let J=k[D*4+ct],gt=S[D*4+ct];B[J]&&gt>rt&&(rt=gt,q=J)}Yt[D]=q,Lt[D]=q>=0?M(.15,.85,R[D]):0,St==="horn"||St==="horntip"?Mt[D]=7:St==="jaw"||St==="beard"?Mt[D]=6:F.startsWith("ear")?Mt[D]=5:F.startsWith("tail")&&A[D]>tt+.01?Mt[D]=4:A[D]<X+.01?Mt[D]=2:A[D]<P?Mt[D]=1:Mt[D]=0,Mt[D]>=2&&(Lt[D]=0)}let yt=[];if(d.masks.has("patches")||d.masks.has("spots")){let D=d.masks.has("spots"),F=D?10+Math.floor(p()*10):4+Math.floor(p()*4);for(let it=0;it<F;it++){if(D){yt.push({c:[(p()*2-1)*.18,.55+p()*.25,-.35+p()*.55],r:.02+.03*p()});continue}let St=p()<.35,q=St?.1+.05*p():.07+.06*p(),rt=.75+.25*p(),ct=q/rt,J=Dt(-.44+ct,.14-ct,p());if(St)yt.push({c:[0,.72+.05*p(),J],r:q,ez:rt});else{let gt=p()<.5?1:-1;yt.push({c:[gt*(.11+.04*p()),.56+.2*p(),J],r:q,ez:rt})}}!D&&p()<.7&&yt.push({c:Vt([0,.02,.05]),r:.1,head:!0,t:.3+.35*p()})}function Vt(D){return[Ke[0]+D[0],Ke[1]+D[1]*kn[1]+D[2]*Je[1],Ke[2]+D[1]*kn[2]+D[2]*Je[2]]}let Xt=D=>{let F=C(D),it=w(D),St=Mt[D],q=d.masks;if(St===7)return 1;let rt=(pe(F[0]*45,F[1]*45,F[2]*45,2)-.5)*(St===2||St===5||St===6?.005:.02),ct=1,J=Yt[D],gt=Lt[D];if(St===2||St===6||St===5){let dt=mt(F),Ot=Math.abs(dt[0]);if(q.has("stripes")&&(St===2||St===6)){let Bt=te(dt[2],-.015,.165),Jt=(Bt- -.015)/(.165- -.015),se=Dt(-.018,-.03,Jt),ce=Math.hypot(Ot,dt[1]-se),jt=Math.atan2(Ot,dt[1]-se),ie=Dt(.95,.72,Jt),ne=Dt(.2,.26,Jt),ae=Math.max(-.015-dt[2],dt[2]-.165,0),he=(Math.abs(jt-ie)-ne)*ce;ct=Math.min(ct,ae>0?Math.hypot(Math.max(he,0),ae):he)}if(q.has("facecentre")&&St===2&&dt[1]>-.02&&(ct=Math.min(ct,Math.max(Ot-.016*(1-.35*te(dt[2]/.16,0,1)),-.03-dt[2],dt[2]-.17))),q.has("muzzle")&&(St===2||St===6)&&(ct=Math.min(ct,.155-dt[2]+(dt[1]>-.02?.01:0))),q.has("ears")&&St===5&&l.ear!=="lop"){let Et=h[g[D]],Pt=G(Et.tail,Et.head),Bt=zt(G(F,Et.head),Pt)/zt(Pt,Pt);ct=Math.min(ct,(.62-Bt)*.06)}q.has("boerhead")&&(ct=Math.min(ct,-.02))}if(q.has("boerhead")&&St!==5){let dt=A[D];ct=Math.min(ct,dt-.5*(I[2]+P)+(pe(F[0]*20,F[1]*20,F[2]*20,2)-.5)*.05+.1*M(.1,.5,Lt[D])*M(.44,.38,F[1]))}if(St===0||St===1){if(q.has("dorsal")&&(ct=Math.min(ct,Math.abs(F[0])-.012-.006*M(.3,-.4,F[2])+(1-M(.7,.95,it[1]))*.05)),q.has("belly")){let dt=F[1]-.43,Ot=1;if(J>=0){let Et=xt[J];Ot=F[1]-.5+.12*M(-.2,.7,it[2]*(Et?1:-1))}ct=Math.min(ct,Dt(dt,Ot,M(.1,.6,gt)))}if(q.has("rear")&&(ct=Math.min(ct,(F[2]+.02+.22*(F[1]-.6))*.9+(pe(F[0]*6,F[1]*6,F[2]*6,3)-.5)*.12+(ge(F[0]*90,F[1]*90,F[2]*90)-.5)*.012)),q.has("tailpatch")){let dt=f.tailBase[2];ct=Math.min(ct,Math.max(F[1]-.72,Math.hypot(F[0]*1.1,(F[1]-.63)*.9)-.075,F[2]-(dt+.07)))}}if(St===4&&((q.has("rear")||q.has("dorsal"))&&(ct=-.01),q.has("tailpatch")&&(ct=Math.min(ct,zt(it,[0,1,0])<0?-.01:.01))),gt>.2&&J>=0){let dt=xt[J],Ot=dt?.3:.34;q.has("legs")&&(ct=Math.min(ct,F[1]-Ot)),q.has("rear")&&!dt&&(ct=Math.min(ct,-.01))}if(St!==7&&yt.length){let dt=(pe(F[0]*9,F[1]*9,F[2]*9,3)-.5)*.08,Ot=(pe(F[0]*4.5+3.1,F[1]*4.5,F[2]*4.5,3)-.5)*.12+(pe(F[0]*28,F[1]*28,F[2]*28,2)-.5)*.02;for(let Et of yt)ct=Math.min(ct,Et.head?(A[D]-Dt(I[2],P,Et.t))*.8+dt*.6:Math.hypot(F[0]-Et.c[0],(F[1]-Et.c[1])*1.1,(F[2]-Et.c[2])*(Et.ez||.85))-Et.r+(Et.ez?Ot:dt))}return ct+rt},vt=new Float32Array(c);for(let D=0;D<c;D++){let F=w(D),it=Mt[D],St=C(D),q=0;it===0?q=M(-.2,-.8,F[1])*M(.55,.42,St[1]):it===1&&(q=M(0,-.7,F[1])*.5);let rt=Lt[D];if(rt>0){let ct=St[0]>=0?1:-1;q=Dt(q,M(.1,-.7,F[0]*ct)*.6*M(.25,.45,St[1]),rt)}vt[D]=q}let ht=new Float32Array(c);if(y&&(l.mane||0)>.05)for(let D=0;D<c;D++){if(Mt[D]!==0&&Mt[D]!==1||H(D)!=="body"&&H(D)!=="head")continue;let F=w(D),it=A[D],St=te(F[1],-1,1),q=M(P+.06,P-.02,it),rt=M(.12,.95,Math.max(St,zt(F,Q))),ct=(1-M(.02,.1,Math.abs(i[D*3])))*M(-.1,.4,St);ht[D]=Dt(ct,rt,q)*(1-M(I[4]-.06,I[5]+.06,it))*M(X,X+.08,it)*M(.58,.66,i[D*3+1])}let Nt=new Float32Array(c*3),Y=[0,.03,-.02];for(let D=0;D<c;D++){let F=C(D),it=w(D),St=Mt[D],q=nt[D],rt=h[g[D]],ct;if(St===5)ct=T(G(rt.tail,rt.head));else if(St===7)ct=O(F).dir;else if(q==="beard"||q==="wattle")ct=[0,-1,-.1];else if(St===2||St===6){let gt=mt(F),dt=[gt[0]-Y[0],(gt[1]-Y[1])*.4,gt[2]-Y[2]+.05];ct=T(E($(kn,dt[1]-.03),E($(Je,dt[2]),[dt[0],0,0]))),gt[2]<-.05&&(ct=T(E(ct,[0,-.6,-.8])))}else if(St===4)ct=T(G(rt.tail,rt.head));else{let gt=o.segT[D*2]|0,dt=n.AXIAL.points[gt],Ot=n.AXIAL.points[Math.min(gt+1,n.AXIAL.points.length-1)];ct=T(G(Ot,dt)),St===0&&(ct=T(E(ct,[0,-.5*Math.abs(it[0]),0]))),St===1&&(ct=T(E(ct,[0,-.6,.1]))),ht[D]>0&&(ct=T(E(ct,[(F[0]>=0?.45:-.45)*ht[D],.1*ht[D],0])));let Et=Lt[D];if(Et>0&&Yt[D]>=0){let Pt=h[Yt[D]],Bt=T(G(Pt.tail,Pt.head));/hoof/.test(Pt.name)?Bt=[0,-1,.1]:Bt=T(E(Bt,[0,-.3,0])),ct=T(E($(ct,1-Et),$(Bt,Et)))}}let J=G(ct,$(it,zt(ct,it)));ye(J)<1e-4&&(J=Kt(it,[1,0,0])),J=T(J),Nt[D*3]=J[0],Nt[D*3+1]=J[1],Nt[D*3+2]=J[2]}let st=new Float32Array(c).fill(1),j=new Float32Array(c),K=new Float32Array(c*3),Z=new Float32Array(c).fill(1),V=new Float32Array(c),wt=new Float32Array(c*4),W=new Float32Array(c*4);for(let D=0;D<c;D++){let F=C(D),it=w(D),St=Mt[D],q=nt[D],rt,ct=kt.FUR,J=.012,gt=1,dt=.5,Ot=1,Et=Xt(D),Pt=Yt[D],Bt=Pt>=0?h[Pt].name:"",Jt=d.pink>0&&Et>0;if(St===0||St===1){let ne=te(it[1],-1,1);rt=et(d.base,d.dorsal,M(.3,.95,ne)*.8),rt=et(rt,d.belly,vt[D]*(d.masks.has("belly")?.5:1)),J=Dt(.009,.011,vt[D]);let ae=St===1?M(-.1,.5,zt(it,Q)):0,he=M(X+.06*ae,X+.08+.06*ae,A[D]);St===1&&(J=Dt(.0035+.0015*(1-ae),.009,M(X+.06*ae,X+.04+.08*ae,A[D])));let Qt=M(.7,.97,ne);J+=((y?.007:0)*Qt+_*.035*(.4+.6*M(-.3,.6,-ne+.8)))*he;let oe=Lt[D];if(oe>0){let me=xt[Pt]?0:M(.1,-.8,it[2])*M(.33,.47,F[1]),Ae=Dt(.003,.008,M(.1,.45,F[1]))+(y?.03:.006)*me+_*.04*M(.15,.5,F[1]);J=Dt(J,Ae,oe),!b&&xt[Pt]&&Math.abs(F[1]-.21)<.022&&it[2]>.5&&(rt=et(rt,[.08,.065,.055],.5),J=Math.min(J,.003))}if(ht[D]>0&&(J=Dt(J,Math.max(J,.022+.028*l.mane),ht[D])),q==="udder"||q==="teat"){let me=te((f.udderTop[1]-F[1])/(f.udderTop[1]-f.udderBot[1]),0,1.3),Ae=et(et(d.skinPink,[.03,.025,.022],d.pink>0?.1:.45),[.8,.78,.75],d.pink>0?.2:0),re=.56+(pe(F[0]*26+7.7,F[1]*26,F[2]*26,2)-.5)*.24,Fe=M(re-.04,re+.14,me),ke=M(.004,-.004,Et),cn=et(rt,d.mark,ke),Re=et(Ae,$(d.mark,1.6),ke*(d.mark[0]+d.mark[1]<.2?.75:0));ct=kt.SKIN,dt=Dt(.2,.35,Fe),Ot=0,q==="teat"?(J=0,rt=Re):(rt=et(cn,Re,.3*M(.1,re,me)+.7*Fe),J=Dt(Dt(.006,.0025,M(.15,re,me)),0,Fe))}if(q==="scrotum"&&(J=Dt(.005,_t,M(.42,.49,F[1]))),/hoof|paw/.test(Bt)&&Cy.has(q)){let me=f[(Bt[0]==="f"?"fcoffin":"hcoffin")+h[Pt].side];if(q==="dewclaw"||F[1]<me[1]+.006+.35*(F[2]-me[2])){ct=kt.KERATIN,J=0,dt=.5;let Ae=d.pink>0&&Et>0&&l.coat!=="boer"?1:d.masks.has("legs")&&d.mark[0]>.5?.7:0;rt=et(d.hoof,d.hoofPale,Ae),q==="heelbulb"&&(rt=et(rt,[.1,.08,.07],.4))}}}else if(St===4){rt=et(d.base,d.dorsal,.5);let ne=te((A[D]-tt)/Math.max(.05,I[I.length-1]-tt),0,1);J=Dt(.012,.045,M(.05,.9,ne))+.02*_*ne}else if(St===5){let ne=zt(it,ot(D));rt=d.head,J=.004,ne>.3&&(l.ear!=="lop"?(J=.0025,rt=Jt?et(rt,d.skinPink,.35):et(rt,[.1,.08,.07],.3)):(J=.003,rt=Jt?et(rt,d.skinPink,.2):rt))}else if(St===7){let ne=O(F),ae=ne.t;ct=kt.KERATIN,J=0,dt=m>.5?-Dt(.55,.25,M(.15,.85,ae)):Dt(.08,.4,M(.15,.85,ae))*(1-.6*m),rt=et(d.hornDark,d.horn,M(0,.5,ae)),rt=et(rt,$(d.horn,1.15),M(.7,1,ae)*.5);let he=(l.horns?.len||.2)*ae,Qt=Math.pow(.5+.5*Math.sin(he*2*Math.PI/.009),3);if(rt=$(rt,1-.1*Qt*(1-M(.5,.9,ae))),Ft){let Ae=(he-Ft.s0)/Ft.S,re=Ae-Math.floor(Ae),Fe=(Ae>-.6?1:0)*(1-M(.55*Ft.tEnd,Ft.tEnd+.08,ae)),ke=Math.exp(-(((re-.66)/.11)**2)),cn=Math.exp(-((Math.min(re,1-re)/.12)**2));rt=$(rt,1+Fe*(.06*cn-Dt(.16,.3,m)*ke))}let oe=zt(F,ne.dir),me=G(F,$(ne.dir,oe));rt=$(rt,.9+.2*ge(me[0]*300,me[1]*300,me[2]*300+oe*60))}else{rt=d.head,J=.005;let ne=mt(F);if(q==="beard"){let re=Rt(F);J=Dt(.008,.028+.1*Math.min(l.beard||0,.2),M(-.15,.4,re)),rt=et(d.head,d.base,.3)}y&&q!=="beard"&&(J=Math.max(J,.005+.012*M(.06,-.05,ne[2])*M(-.005,.03,ne[1]))),q==="wattle"&&(J=.006);let ae=M(.155,.185,ne[2])*(q==="beard"?0:1);ae>0&&(rt=et(rt,Jt||d.pink&&Et>0?d.skinPink:d.noseDark,ae*.45),J=Dt(J,.0025,ae)),ne[2]<-.08&&(rt=et(rt,d.base,M(-.08,-.14,ne[2])));for(let re of at){let Fe=Math.abs(Gt.dist(re,F[0],F[1],F[2]));Fe<.0025&&(gt=Math.min(gt,Fe-(Jt?8e-4:.0016))),Fe<.0014?(Jt?(ct=kt.SKIN,rt=et(d.skinPink,d.noseDark,.45)):ct=kt.DARK_SKIN,J=0):Fe<.012&&(J=Math.min(J,Dt(.0012,J,M(.0014,.012,Fe))))}let he=Jt?bt(12363167):d.noseDark,Qt=kt.SKIN,oe=Jt?1:.84;if(q!=="beard"&&a[s[D]]!=="jaw"){let re=Math.hypot(ne[0]/.025,(ne[1]+.028)/.019);if(ne[2]>.175&&zt(it,Je)>.2&&re<oe)ct=Qt,J=0,rt=he,Jt||(dt=Dt(.6,.3,M(.5,oe,re)),Ot=0);else if(!Jt&&ne[2]>.165&&re<1.3){let ke=M(oe,1.3,re);rt=et(he,Et<0?d.mark:rt,ke),Ot=ke,J=Math.min(J,8e-4+.0025*ke)}else ne[2]>.15&&re<1.8&&(J=Math.min(J,.0015+.004*M(1,1.8,re)))}for(let re of Ct)Gt.dist(re,F[0],F[1],F[2])<.0012&&(ct=Qt,rt=Jt?bt(8019544):$(he,.35),J=0,Jt||(dt=.3,Ot=0));let me=()=>{Jt?(ct=kt.SKIN,rt=bt(11047824)):ct=kt.DARK_SKIN,J=0},Ae=ne[1]>-.08;if(q!=="beard")if(a[s[D]]!=="jaw"){let re=Gt.evalList(ut,F[0],F[1],F[2]);ne[2]>.1&&(re<-.004?(ct=kt.MOUTH,J=0):Ae&&(re<.0015?me():re<.006&&(J=Math.min(J,Dt(.0012,J,(re-.0015)/.0045)))))}else{let re=Gt.evalList(pt,F[0],F[1],F[2]);re<-.004?(ct=kt.MOUTH,J=0):Ae&&(re<.0015||q==="lowerlip"&&re<.004?me():re<.006&&(J=Math.min(J,Dt(.0012,J,(re-.0015)/.0045))))}}let se=.02,ce=ct===kt.KERATIN?se:te(Et,-se,se),jt=ct===kt.FUR||ct===kt.SKIN&&q!=="teat";ct===kt.FUR&&rt[0]+rt[1]+rt[2]<.12&&(dt=J<.02?.64:.52);let ie=pe(F[0]*7,F[1]*7,F[2]*7,3)-.5;if(ct===kt.FUR&&(rt=[rt[0]*(1+.12*ie),rt[1]*(1+.1*ie),rt[2]*(1+.08*ie)]),q==="beard"||q==="mane"||J>.03){let ne=[Nt[D*3],Nt[D*3+1],Nt[D*3+2]],ae=zt(F,ne),he=G(F,$(ne,ae)),Qt=ge(he[0]*160,he[1]*160,he[2]*160+ae*4);rt=$(rt,.82+.36*Qt)}st[D]=ce,j[D]=jt?Ot:0,K[D*3]=d.mark[0],K[D*3+1]=d.mark[1],K[D*3+2]=d.mark[2],Z[D]=gt,V[D]=J,wt[D*4]=rt[0],wt[D*4+1]=rt[1],wt[D*4+2]=rt[2],wt[D*4+3]=ct,W[D*4]=dt}{let F=[...e.forPart("body"),...e.forPart("udder")].filter(it=>!it.carve&&(it.group==="axial"||it.group==="udder"||it.group[0]==="H")).filter(it=>{let St=it.P;return St[1]<.7&&St[2]<.1&&St[2]>-.55});for(let it=0;it<c;it++){let St=C(it);if(St[1]>.56||St[1]<.18||St[2]>.06||St[2]<-.5||Math.abs(St[0])>.16)continue;let q=w(it),rt=0;for(let J=1;J<=4;J++){let gt=.015*J,dt=Gt.evalList(F,St[0]+q[0]*gt,St[1]+q[1]*gt,St[2]+q[2]*gt);rt+=Math.max(0,gt-dt)/gt/J}let ct=te(1-.55*rt,.35,1);for(let J=0;J<3;J++)wt[it*4+J]*=ct,K[it*3+J]*=ct}}if(lt.length)for(let D=0;D<c;D++){if(H(D)!=="body"||wt[D*4+3]!==kt.FUR||V[D]<=_t)continue;let F=C(D);if(F[1]<.3||F[1]>.62||F[2]>-.1||F[2]<-.5||Math.abs(F[0])>.12)continue;let it=Gt.evalList(lt,F[0],F[1],F[2]);V[D]=Dt(_t,V[D],M(.006,.045,it))}if(b)for(let D=0;D<c;D++)wt[D*4+3]===kt.FUR&&Mt[D]<=1&&(V[D]=Math.max(V[D],Dt(.005,.012,M(X,X+.08,A[D]))));Fn(V,o.neighbors,2,D=>wt[D*4+3]!==kt.FUR);let It=new Float32Array(c*4);for(let D=0;D<c;D++)It[D*4]=K[D*3],It[D*4+1]=K[D*3+1],It[D*4+2]=K[D*3+2],It[D*4+3]=j[D];return{comb:Nt,tint:wt,pattern:st,mark:Z,furLen:V,patternColor:It,surf:W,stats:{patches:yt.length},region:Mt,ventral:vt}}var bf,Ty,Ay,Ey,ky,Cy,_f=qt(()=>{ra();Mo();qe();de();Be();bf={saanen:{base:15657949,dorsal:15262932,belly:15986918,head:15723744,mark:15657949,masks:[],pink:1},chamoisee:{base:9465678,dorsal:8281920,belly:2761504,head:9070664,mark:2235675,masks:["stripes","facecentre","dorsal","legs","belly","ears","muzzle"]},coublanc:{base:14866886,dorsal:14208696,belly:15130575,head:10128508,mark:1973276,masks:["rear","stripes","legsHind"]},toggenburg:{base:9067051,dorsal:8015654,belly:10119738,head:8278823,mark:15328214,masks:["stripes","legs","ears","muzzle","tailpatch"]},britishalpine:{base:2961461,dorsal:2632495,belly:3289910,head:2961461,mark:15328472,masks:["stripes","legs","ears","muzzle","tailpatch"]},pied:{base:15723488,dorsal:15328728,belly:15986919,head:15723488,mark:2038811,masks:["patches"],pink:.7},piedbrown:{base:15723488,dorsal:15328728,belly:15986919,head:15723488,mark:8014374,masks:["patches"],pink:.7},nubianred:{base:8145456,dorsal:7225641,belly:9658687,head:8145456,mark:15130060,masks:["spots"]},nubiantan:{base:11569756,dorsal:10386256,belly:12820852,head:11109464,mark:2827296,masks:["dorsal"]},nubianblack:{base:2762276,dorsal:2367519,belly:3288362,head:2762276,mark:14207924,masks:["spots"]},boer:{base:15789542,dorsal:15460318,belly:15987178,head:15789542,mark:7616799,masks:["boerhead"],pink:.4}},Ty=14262410,Ay=3813420,Ey=3880498,ky=13153172;Cy=new Set(["hoof","heelbulb","dewclaw"])});function Af(t){return t._goat||(t._goat={cud:0,cudOn:t.rand()<.6,cudT:6+t.rand()*10,chewPh:0,grind:0,ear:[{a:0,age:9,next:2+t.rand()*4},{a:0,age:9,next:3+t.rand()*5}],tailT:1+t.rand()*2,tailAge:9,idleT:5+t.rand()*6}),t._goat}function Ly(t,e){let n=Af(t),i=t.bone.udder;if(i){let a=t.params?.sex==="male",o=i.matrixWorld.elements,c=t.J.udderTop.y/.44,l=(a?.125:.168+.065*(t.params?.udder||0))*c,u=Math.hypot(o[4],o[5],o[6])||1,h=L(.2,.75,1+o[5]/u);n.udSide=(n.udSide||0)+(h-(n.udSide||0))*(1-Math.exp(-e*6));let f=Ut().setFromMatrixPosition(i.matrixWorld);Oe.setFromRotationMatrix(i.matrixWorld),n.udSide>.001&&(ns.setFromUnitVectors(Ut(0,1,0).applyQuaternion(Oe),Ut(0,-1,0)).slerp(Mf,1-.55*n.udSide),Oe.premultiply(ns),f.addScaledVector(Ut(0,1,0).applyQuaternion(Oe),-(.05+.05*(t.params?.udder||0))*c*n.udSide));let p=Math.max(t.P.groundW,t.P.dropH>0?.6*Math.min(1,t.P.dropH):0)*(a?.08:.1+.14*(t.params?.udder||0))*t.cfg.s*(1-n.udSide),d=f.y+Ut(0,1,0).applyQuaternion(Oe).y*l;p=Math.max(p,t.terrainH(f.x,f.z)+.02*t.cfg.s-d),n.udLift=(n.udLift||0)+(p-(n.udLift||0))*(1-Math.exp(-e*12)),(n.udLift>1e-5||n.udSide>.001)&&(f.y+=Math.max(0,n.udLift),i.matrixWorld.compose(f,Oe,is))}let r=t.bone.beard;if(r&&(t.params?.beard||0)>.01){let a=Ut().setFromMatrixPosition(r.matrixWorld);Oe.setFromRotationMatrix(r.matrixWorld),t.bone.head&&(Jc.setFromRotationMatrix(t.bone.head.matrixWorld).multiply(n.beardRel||(n.beardRel=Fy(t))),Oe.slerp(Jc,.75));let o=n.beardLen??(n.beardLen=t.J.beardTop.distanceTo(t.J.beardTip));wf(t,n.beardSt||(n.beardSt={}),a,Oe,o,e,.04*t.cfg.s),r.matrixWorld.compose(a,Oe,is)}if(t.params?.ear==="lop"&&t.lod<2){let a=Jc.setFromRotationMatrix(t.bone.head.matrixWorld).multiply(n.headInv||(n.headInv=t.bindQ.head.clone().invert())),o=Ut(1,0,0).applyQuaternion(a),c=Math.atan2(-o.z,o.x),l=vf.f*(1-L(.35,.7,Math.abs(o.y)));for(let u=0;u<2&&l>.001;u++){let h=u===0?"L":"R",f=t.bone["ear"+h];if(!f)continue;let p=n["hang"+h]||(n["hang"+h]=Ut(0,1,0).applyQuaternion(t.bindQ["ear"+h]).clone()),d=Ut().copy(p).applyAxisAngle(Ut(0,1,0),c);Oe.setFromRotationMatrix(f.matrixWorld);let m=Ut(0,1,0).applyQuaternion(Oe);ns.setFromUnitVectors(m,d);let b=2*Math.acos(Math.min(1,Math.abs(ns.w)));ns.slerp(Mf,1-Math.min(l,b>1e-4?vf.max/b:1)),f.matrixWorld.compose(Ut().setFromMatrixPosition(f.matrixWorld),Oe.premultiply(ns),is)}for(let u=0;u<2;u++){let h=u===0?"L":"R",f=t.bone["ear"+h];if(!f)continue;let p=n["lop"+h]||(n["lop"+h]={}),d=Ut().setFromMatrixPosition(f.matrixWorld);Oe.setFromRotationMatrix(f.matrixWorld);let m=p.len??(p.len=t.J["earBase"+h].distanceTo(t.J["earTip"+h]));wf(t,p,d,Oe,m,e,.02*t.cfg.s)&&f.matrixWorld.compose(d,Oe,is)}}if(t.lod>=2)return;let s=t.bone.jaw;if(s&&n.grind>.001){let a=Ut().setFromMatrixPosition(s.matrixWorld);Oe.setFromRotationMatrix(s.matrixWorld);let o=Ut(0,0,1).applyQuaternion(Oe),c=.07*n.grind*Math.sin(n.chewPh);s.matrixWorld.compose(a,Ce(o,c).multiply(Oe),is)}for(let a=0;a<2;a++){let o=n.ear[a];if(o.age>.5)continue;let c=a===0?t.bone.earL:t.bone.earR;if(!c)continue;let l=Math.sin(Math.min(1,o.age/.45)*Tf*2)*Math.exp(-o.age*5)*(a===0?1:-1),u=Ut().setFromMatrixPosition(c.matrixWorld);Oe.setFromRotationMatrix(c.matrixWorld);let h=Ut(0,1,0).applyQuaternion(Oe),f=Ut(0,0,1).applyQuaternion(Oe);Oe.premultiply(Ce(h,.5*l*o.a)).premultiply(Ce(f,.35*l*o.a)),c.matrixWorld.compose(u,Oe,is)}}function wf(t,e,n,i,r,s,a){let o=Ut(0,1,0).applyQuaternion(i),c=0;if(n.y-t.terrainH(n.x,n.z)<r+a+.02*t.cfg.s)for(let h of[1.12,.8,.5]){let f=Ut().copy(n).addScaledVector(o,r*h),p=t.terrainH(f.x,f.z)+a;f.y<p&&(c=Math.max(c,Math.asin(Zt((p-f.y)/(r*h),0,1))*1.35))}let l=28,u=Math.min(s,.05);if(e.v=(e.v||0)+(l*l*(c-(e.lift||0))-2*l*(e.v||0))*u,e.lift=Math.max(0,(e.lift||0)+e.v*u),e.lift>1e-4){let h=Ut().crossVectors(o,Ut(0,1,0));h.lengthSq()>1e-8&&i.premultiply(Ce(h.normalize(),e.lift))}return e.lift>1e-4}function Fy(t){return t.bindQ.head.clone().invert().multiply(t.bindQ.beard)}function Ny(t,e,n){let i=n.engine,r=Af(i),s=i.cfg;if(i.params?.age==="juvenile"&&i.wantSpeed>.8*s.maxSpeed&&(t.speedScale*=.8*s.maxSpeed/i.wantSpeed),i.params?.age==="juvenile"){let _=0;for(let A of n.oneshots)_=Math.max(_,A.w||0);for(let A of n.postures)_=Math.max(_,A.w||0);let g=1-_;t.headRaise-=.045/s.unit*g,t.neckReach+=.025/s.unit*g,t.headPitch+=.1*g}let a=i.speed/s.sq,o=1-L(.1,.6,a);r.cudT-=e,r.cudT<=0&&(r.cudOn=!r.cudOn,r.cudT=r.cudOn?18+i.rand()*22:8+i.rand()*14);let c=n.postures.some(_=>_.name==="lie")?1:0,l=n.oneshots.some(_=>!_.stopping&&_.name!=="hit"&&_.name!=="headshake")?0:1,u=n.postures.some(_=>_.name==="sleep"||_.name==="death")?1:0,h=r.cudOn&&l&&!u?Math.max(o*n.idle.w,c):0;r.cud+=(h-r.cud)*(1-Math.exp(-e*3));let f=1.3*(1-.8*L(.85,1,r.chewPh/be%40/40));r.chewPh+=e*be*f;let p=r.cud*(.5+.5*Math.sin(r.chewPh));r.grind=r.cud,r.cud>.001&&(t.jaw=Math.max(t.jaw,.015*p),t.jawOmega=Math.max(t.jawOmega,18),x(t,"eyelid",.25,r.cud*.6)),r.tailT-=e,r.tailT<=0&&(r.tailT=2+i.rand()*5,r.tailAge=0),r.tailAge+=e;let d=r.tailAge<.8?Math.sin(Tf*r.tailAge/.8):0;d>0&&(t.tailWag=Math.max(t.tailWag,.9*d*(1-t.groundW)),x(t,"tailLift",.25,d*.5));for(let _ of r.ear)_.age+=e,_.next-=e*(.5+.5*o),_.next<=0&&(_.next=2.5+i.rand()*7,_.age=0,_.a=(.7+.5*i.rand())*(1-t.eyelid*.8)*(i.params?.ear==="lop"?.3:1));let m=n.postures.reduce((_,g)=>g.name==="death"?Math.max(_,g.w):_,0),b=Math.max(L(.3,1,Math.abs(t.roll)),m*L(.3,1,m));b>0&&(x(t,"earFlat",1.1,b),x(t,"earTwitch",0,b));let y=i.params?.ear==="lop"?.03:0;m>0&&t.headW>0&&(t.headPos.y+=(.035+y+.12*(i.params?.horns?.len||0))*s.s*b),m>0&&(t.headRoll*=1-.45*m),i.params?.ear==="lop"&&(t.earTwitch*=.25,t.earSwivel*=.3,t.earFlat*=.3),t.tailSide*=.2;for(let _ of n.oneshots){if(_.name!=="eat"&&_.name!=="drink"||_.stopping||!(_.w>0&&_.w<1))continue;let g=_.tune?.pitch??1.3,A=Math.min(1,3*_.w)-_.w;t.headPitch+=A*(g-t.headPitch)}if(n.oneshots.some(_=>!_.stopping&&["attack","jump","bleat","browse","paw"].includes(_.name)))for(let _ of n.oneshots)(_.name==="eat"||_.name==="drink")&&(_.stopping=!0);if(i.idleVariants!==!1&&n.idle.w>.98&&!Sf(n)&&!i.input.look&&!i.input.follow){if(r.idleT-=e,r.idleT<=0){r.idleT=7+i.rand()*10;let _=i.rand();_<.22?n.play("browse",{rear:i.rand()<.55}):_<.4?n.play("bleat"):_<.58?n.play("headshake"):_<.7?n.play("paw"):_<.85&&(r.ear[0].next=0,r.ear[1].next=.25)}}else Sf(n)&&(r.idleT=Math.max(r.idleT,3))}function By(t){let e=L(0,.16,t)*(1-L(.6,.7,t));return[-.15+1.15*L(0,.2,t)-1.15*L(.62,.98,t),e]}function Ef(t,e,n,i){let r=n.target>0?e:L(.3,1,e);He.lie.apply(t,r,n,i)}var Oe,Jc,ns,Mf,is,N6,Tf,vf,Iy,Sf,Dy,Uy,Oy,vo,oa,br,Py,zy,Hy,Vy,Wy,Gy,kf,Rf=qt(()=>{Kn();ai();gi();Oe=new we,Jc=new we,ns=new we,Mf=new we,is=new Wt(1,1,1),N6=new Ze,Tf=Math.PI,vf={f:.8,max:.44},Iy=t=>t*t*(3-2*t);Sf=t=>t.postures.length>0||t.oneshots.some(e=>!e.stopping);Dy={kind:"oneshot",fade:.5,needsStand:!0,start(t,e){let n=e.engine;t.rear=t.opts.rear??!0,t.dur=t.opts.loop?1/0:t.opts.duration??(t.rear?5:4.5),t.yaw=(n.rand()-.5)*.5},update(t){return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=n.t,o=1/s.unit,c=e*L(0,.9,a),l=a*1.1%1,u=L(.2,.35,l)*(1-L(.4,.7,l));if(x(t,"lookW",0,c),x(t,"headPitch",-.75-.12*u,c),x(t,"headRaise",(.1+.015*u)*o,c),x(t,"neckReach",.03*o,c),x(t,"headYaw",n.yaw+.1*Math.sin(a*.8),c),x(t,"jaw",.05+.18*u,c),x(t,"jawOmega",16,c),x(t,"earFlat",-.1,c),x(t,"tailLift",.15,c),n.rear){let h=e*L(.2,1.3,a)*(1-L(n.dur-1.2,n.dur-.2,a)),f=Math.min(e*L(.2,.7,a),e*L(.004*s.k,.04*s.k,r.shY.x)+h);x(t,"gaitW",0,e),x(t,"legGait",0,e),x(t,"dropF",-1.2,h),x(t,"dropH",.15,h);for(let p=0;p<2;p++)fe(t,p,"tuck",1,f),t.legs[p].extend=$t(t.legs[p].extend,.3,f);x(t,"headPitch",.1-.1*u,h),x(t,"headRaise",0,h),x(t,"neckReach",.045*o,h)}}},Uy={kind:"oneshot",fade:.25,start(t){t.dur=t.opts.duration??1.7,t.said=!1},update(t,e,n){return!t.said&&t.t>.4&&(t.said=!0,n.engine.emit("vocalize",{kind:"bleat"})),t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=n.t,a=1/r.cfg.unit,o=e*L(0,.35,s),c=L(.35,.5,s)*(1-L(n.dur-.45,n.dur-.15,s));x(t,"lookW",.3,o),x(t,"headPitch",-.55,o),x(t,"headRaise",.04*a,o),x(t,"neckReach",.015*a,o),x(t,"jaw",.42+.07*Math.sin(s*be*11),c*e),x(t,"jawOmega",30,e),x(t,"earFlat",.3,o),x(t,"breathAmp",2.2,c*e),x(t,"tailLift",.2,o)}},Oy={kind:"oneshot",fade:.12,start(t){t.dur=1},update(t){return t.t>=t.dur},apply(t,e,n){let i=n.t,r=L(0,.12,i)*(1-L(.55,.95,i))*e,s=Math.sin(i*be*4.2);x(t,"headOmega",5,r),x(t,"headRoll",.42*s,r),x(t,"headYaw",.16*s,r),x(t,"headPitch",-.1,r),x(t,"earTwitch",2.5,r),x(t,"eyelid",.5,r),x(t,"lookW",0,r)}},vo=.35,oa=.9,br=2;Py={kind:"oneshot",fade:.3,needsStand:!0,start(t,e){let n=e.engine;t.dur=vo+br*oa+.45,t.leg=t.opts.side===-1?1:t.opts.side===1||n.rand()<.5?0:1,t.hits=0},update(t,e,n){let i=n.engine,r=Math.floor(Zt((t.t-vo-.68*oa)/oa+1,0,br));return r>t.hits&&t.hits<br&&(t.hits=r,i.emit("footstep",{foot:i.legs[t.leg].def.key,position:i.legs[t.leg].contact.clone(),speed:0,strength:.6,paw:!0})),t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=s.s,o=n.t,c=n.leg,l=vo+br*oa,u=e*L(.15,.35,o)*(1-L(l+.05,l+.35,o));x(t,"gaitW",0,e),x(t,"legGait",0,e),x(t,"headPitch",.35,u),x(t,"headRaise",-.05/s.unit,u),x(t,"lookW",0,u),x(t,"side",-.012*(c===0?1:-1)/s.unit,u);let h=Zt((o-vo)/oa,0,br),f=h>=br?1:h-Math.floor(h),[p,d]=h>=br?[-.15,0]:By(f),m=r.legs[c],b=r.forward(r.heading,Ut()),y=Ut().copy(m.plant).addScaledVector(b,.07*a*p);y.y+=.1*a*d+.004*a,t.legs[c].target.lerp(y,u/Math.max(.001,t.legs[c].reach+u)),fe(t,c,"reach",1,u)}},zy={kind:"oneshot",fade:.15,needsStand:!0,start(t,e){let n=e.engine;t.dur=2.1,t.hit=!1,t.side=t.opts.side??(n.rand()<.5?-1:1),t.run=L(.8,2.5,n.speed/n.cfg.sq),t.target=t.opts.target?t.opts.target.clone():null},update(t,e,n){let i=n.engine;if(!t.hit&&t.t>=1.18){t.hit=!0;let r=new Wt().copy(i.headPose.position),s=t.target?t.target.clone().sub(i.pos).setY(0).normalize():i.forward(i.heading,new Wt);i.emit("attackHit",{position:r,direction:s,style:"headbutt"})}return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=n.t,o=1/s.unit;n.target&&(t.look=n.target,x(t,"lookW",.6,e));let c=L(.1,.8,a),l=L(.92,1.2,a),u=1-n.run,h=c*(1-l)*e*u,f=L(.98,1.2,a)*(1-L(1.45,2,a))*e,p=Math.max(h,e*u*L(.1,.4,a)*(1-L(1.02,1.16,a)));if(x(t,"gaitW",0,e*u*(1-L(1.6,2.05,a))),x(t,"legGait",0,e*u*(1-L(1.5,2,a))),n.run>0){let d=L(.3,.9,a)*(1-L(1.3,1.9,a))*e*n.run;x(t,"headPitch",.8,d),x(t,"headRaise",-.06*o,d)}x(t,"dropF",-1.35,h),x(t,"dropH",.2,h),x(t,"pitch",.05,h);for(let d=0;d<2;d++)fe(t,d,"tuck",1,p),t.legs[d].extend=$t(t.legs[d].extend,$t(.25,.9,L(.85,1.1,a)),p);x(t,"headRoll",.45*n.side,h),x(t,"headYaw",-.2*n.side,h),x(t,"headPitch",.15,h),x(t,"headRaise",.03*o,h),x(t,"dropF",.28*u,f),x(t,"fwd",.07*o,f),x(t,"headPitch",.95,f),x(t,"headRaise",-.07*o,f),x(t,"neckReach",.03*o,f),x(t,"earFlat",.8,e*L(0,.2,a)),x(t,"earTwitch",0,e),x(t,"tailLift",.4,e),r.params?.sex==="male"&&r.params?.age!=="juvenile"&&(t.furRaise=Math.max(t.furRaise||0,.6*e))}};Hy={kind:"posture",fadeIn:1.4,fadeOut:1.3,apply:Ef},Vy={kind:"posture",fadeIn:1.3,fadeOut:1,apply(t,e,n,i){Ef(t,e,n,i);let r=i.engine,s=Iy(Zt(e,0,1))*L(1.2,3.2,n.t);x(t,"headYaw",n.side*.8,s),x(t,"headPitch",.45,s),x(t,"headRaise",-.07/r.cfg.unit,s),x(t,"bend",n.side*.35,s),x(t,"earFlat",.45,s),x(t,"earTwitch",.2,s),x(t,"eyelid",1,L(1.8,3.2,n.t)*e),x(t,"breathRate",.6,s),x(t,"lookW",0,s),x(t,"tailIdle",.2,s)}},Wy={kind:"posture",fadeIn:He.death.fadeIn,fadeOut:He.death.fadeOut,apply(t,e,n,i){He.death.apply(t,e,n,i);let r=i.engine,s=r.cfg,a=n.t,o=n.side,c=L(0,.35,a),l=Zt((a-.3)/.55,0,1),u=l*l,h=l>=1?Math.exp(-(a-.85)*6)*Math.sin((a-.85)*18)*.06:0,p=1-(r.air.active?0:L(.08,.45,r.speed/s.sk)*(1-L(.3,.7,a)));x(t,"dropF",$t(.42*c*p,1,u),e),x(t,"roll",o*(1.42*(u+.22*c*p*(1-u))-h),e),t.headW*=L(.5,1.05,a)}},Gy={...ue.hit,kind:"oneshot",start(t,e){ue.hit.start(t,e),t.dur=1.4,t.dead=e.postures.some(n=>n.name==="death")},apply(t,e,n){let i=n.t,r=L(0,.1,i)*(1-.55*L(.3,.75,i))*(1-L(.75,1.25,i))*e*(n.dead?.4:1);if(x(t,"roll",n.lx*.22,r),x(t,"bend",-n.lx*.36,r),x(t,"pitch",n.lz*.1,r),x(t,"dropF",.2,r),x(t,"dropH",.13,r),t.headLocal.set(n.lx*.08,.03,n.lz*.07-.03),x(t,"headLocalW",1,r),x(t,"headYaw",-n.lx*.5,r),x(t,"headPitch",-.3,r),x(t,"earFlat",1,e*(1-L(.55,.95,i))),x(t,"eyelid",.7,r),x(t,"jaw",.16,r),x(t,"tailLift",-.15,r),n.dead)return;let s=L(.7,.85,i)*(1-L(1.12,1.32,i))*e;x(t,"headOmega",5,s),x(t,"headRoll",.3*Math.sin((i-.7)*be*4.2),s),x(t,"earTwitch",2.5,s)}},kf={pose:Ly,update:Ny,actions:{browse:Dy,bleat:Uy,headshake:Oy,paw:Py,attack:zy,hit:Gy,lie:Hy,sleep:Vy,death:Wy}}});var rs,Cf,If=qt(()=>{Rf();rs=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s}),Cf={maxSpeed:8.5,accel:[3.5,7],decel:7,turnRate:1.7,latAccelMax:4.5,gears:{walk:1,trot:2.7,gallop:5.6},gallopBlend:[3.8,6.5],gaits:[rs("walk",0,.85,.72,[.25,.75,0,.5],{liftF:.045,liftH:.04,bobF:.012,bobH:.012,flex:0,lat:.02,fold:.7,heel:30,tail:0,drop:0}),rs("walk",1.5,1.35,.62,[.25,.75,0,.5],{liftF:.055,liftH:.048,bobF:.025,bobH:.025,flex:0,lat:.025,fold:.85,heel:40,tail:.1,drop:0}),rs("trot",2.2,2.05,.45,[.52,.02,0,.5],{liftF:.08,liftH:.065,bobF:.028,bobH:.028,flex:.01,lat:0,fold:1.05,heel:50,tail:.3,drop:.006}),rs("trot",3.4,2.4,.37,[.52,.02,0,.5],{liftF:.095,liftH:.08,bobF:.032,bobH:.032,flex:.015,lat:0,fold:1.15,heel:55,tail:.4,drop:.01}),rs("gallop",4.8,2.7,.3,[.55,.65,0,.1],{liftF:.11,liftH:.1,bobF:.022,bobH:.03,flex:.1,lat:0,fold:1.15,heel:45,tail:.7,drop:.02}),rs("gallop",8.5,3,.23,[.56,.66,0,.1],{liftF:.13,liftH:.12,bobF:.024,bobH:.034,flex:.14,lat:0,fold:1.4,heel:40,tail:1,drop:.035})],feet:{front:{type:"unguligrade",contact:.9,curl:70,flex:4,sink:14,hoofFlex:20,swingBack:.07},hind:{type:"unguligrade",contact:.9,curl:70,flex:4,sink:12,hoofFlex:20,swingBack:.02}},stance:{width:1,gallopWidth:.8,sprawl:0,crouch:0,scuff:[10,20,0]},body:{chest:{y:.56,hh:.28,hw:.15},mid:{y:.55,hh:.23,hw:.17},pelvis:{y:.63,hh:.36,hw:.16},back:.06},head:{carriage:[[0,.03,-.015,-.05],[1,0,.01,.02],[2.7,-.01,.03,.02],[5,-.06,.06,.1],[8,-.1,.09,.14]],stab:[[0,0],[1,.15],[2.7,.45],[5,.35],[8,.4]],neckBend:34,neckPivot:.55,yaw:.9,pitchUp:.7,pitchDown:.9,mouth:"jawTip"},tail:{carriage:[[0,[28,42,55,62,66]],[1.5,[30,45,58,64,68]],[3.5,[36,52,64,70,72]],[7,[42,58,70,74,76]]],stiffness:1.2,sway:4,flick:1,wag:0,swish:0,curl:0,balance:0,radius:[.03,.02]},ears:{rest:[0,0],mobility:1.3,speedFlatten:.3,twitch:1.6,prick:.5},breath:{rate:.32,amp:.006,pant:!1,pantRate:2,pantAmp:.015,heatSpeed:6},actions:{eat:{style:"graze",dropF:.1,dropH:0,pitch:1.35,ahead:.5},drink:{dropF:.1,dropH:0,pitch:1.3,ahead:.5},jump:{height:.75,distance:1.3,land:[.16,.14]},sit:{dropH:.8},lie:{down:"front",up:"hind"},sleep:{down:"front",up:"hind"},fold:{front:{z:-.2,k:1.45,beta:.9}}},hooks:kf,variants:{nubian:{ears:{mobility:.5,speedFlatten:.15,twitch:.4,prick:.06}},boer:{ears:{mobility:.5,speedFlatten:.15,twitch:.4,prick:.06}}}}});function Zc(t,e,n,i,r=6,s,a=null){let o=t.reduce((ht,Nt)=>Math.max(ht,Nt.k),0),c=Math.min(6e-4,.6*i),l=Math.min(8e-4,.8*i),u=Math.min(2e-5,.02*i),h=Math.ceil((n[0]-e[0])/i)+3,f=Math.ceil((n[1]-e[1])/i)+3,p=Math.ceil((n[2]-e[2])/i)+3,d=e[0]-i,m=e[1]-i,b=e[2]-i,y=Math.ceil((h-1)/r),_=Math.ceil((f-1)/r),g=Math.ceil((p-1)/r),A=i*r,k=performance.now(),S=new Float32Array((y+1)*(_+1)*(g+1)).fill(NaN),R=(ht,Nt,Y)=>ht+(y+1)*(Nt+(_+1)*Y),I=4,C=Math.ceil(y/I),w=Math.ceil(_/I),X=Math.ceil(g/I),P=A*I,tt=P*Math.sqrt(3)*.5,z=new Map;for(let ht=0;ht<X;ht++)for(let Nt=0;Nt<w;Nt++)for(let Y=0;Y<C;Y++){let st=Gt.cull(t,d+(Y+.5)*P,m+(Nt+.5)*P,b+(ht+.5)*P,tt,o);z.set(Y+C*(Nt+w*ht),st);for(let j=ht*I;j<=Math.min(ht*I+I,g);j++)for(let K=Nt*I;K<=Math.min(Nt*I+I,_);K++)for(let Z=Y*I;Z<=Math.min(Y*I+I,y);Z++){let V=R(Z,K,j);S[V]!==S[V]&&(S[V]=st.length?Gt.evalList(st,d+Z*A,m+K*A,b+j*A):1)}}let Q=(ht,Nt,Y)=>z.get(Math.min(C-1,Math.floor(ht/I))+C*(Math.min(w-1,Math.floor(Nt/I))+w*Math.min(X-1,Math.floor(Y/I)))),at=performance.now(),ut=(ht,Nt,Y)=>ht+y*(Nt+_*Y),pt=new Uint8Array(y*_*g),Ct=A*Math.sqrt(3)*1.15;for(let ht=0;ht<g;ht++)for(let Nt=0;Nt<_;Nt++)for(let Y=0;Y<y;Y++){let st=1e9,j=!1,K=!1;for(let Z=0;Z<8;Z++){let V=S[R(Y+(Z&1),Nt+(Z>>1&1),ht+(Z>>2&1))],wt=Math.abs(V);wt<st&&(st=wt),V<0?j=!0:K=!0}(j&&K||st<Ct*.5)&&(pt[ut(Y,Nt,ht)]=1)}let B=pt,xt=h*f*p,mt=new Float32Array(xt).fill(NaN),H=(ht,Nt,Y)=>ht+h*(Nt+f*Y),lt=new Map,_t=A*Math.sqrt(3)*.5,ft=0;for(let ht=0;ht<g;ht++)for(let Nt=0;Nt<_;Nt++)for(let Y=0;Y<y;Y++){let st=ut(Y,Nt,ht);if(!B[st])continue;ft++;let j=d+(Y+.5)*A,K=m+(Nt+.5)*A,Z=b+(ht+.5)*A,V=Gt.cull(Q(Y,Nt,ht),j,K,Z,_t,o);lt.set(st,V);let wt=Y*r,W=Nt*r,It=ht*r;for(let D=It;D<=Math.min(It+r,p-1);D++)for(let F=W;F<=Math.min(W+r,f-1);F++)for(let it=wt;it<=Math.min(wt+r,h-1);it++){let St=H(it,F,D);mt[St]!==mt[St]&&(mt[St]=Gt.evalList(V,d+it*i,m+F*i,b+D*i))}}let U=performance.now();s&&s("field",ft);let N=(ht,Nt,Y)=>{let st=Math.min(y-1,Math.floor(ht/r)),j=Math.min(_-1,Math.floor(Nt/r)),K=Math.min(g-1,Math.floor(Y/r));return lt.get(ut(st,j,K))||t},Rt=new Map,At=[],Ft=[],v=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],O=new Float64Array(8);for(let ht=0;ht<g;ht++)for(let Nt=0;Nt<_;Nt++)for(let Y=0;Y<y;Y++){if(!B[ut(Y,Nt,ht)])continue;let st=lt.get(ut(Y,Nt,ht)),j=Y*r,K=Nt*r,Z=ht*r;for(let V=Z;V<Math.min(Z+r,p-1);V++)for(let wt=K;wt<Math.min(K+r,f-1);wt++)for(let W=j;W<Math.min(j+r,h-1);W++){let It=0,D=!1;for(let dt=0;dt<8;dt++){let Ot=mt[H(W+(dt&1),wt+(dt>>1&1),V+(dt>>2&1))];if(Ot!==Ot){D=!0;break}O[dt]=Ot,Ot<0&&(It|=1<<dt)}if(D||It===0||It===255||a&&!a(d+(W+.5)*i,m+(wt+.5)*i,b+(V+.5)*i))continue;let F=0,it=0,St=0,q=0;for(let[dt,Ot]of v){let Et=O[dt],Pt=O[Ot];if(Et<0==Pt<0)continue;let Bt=Et/(Et-Pt),Jt=dt&1,se=dt>>1&1,ce=dt>>2&1,jt=Ot&1,ie=Ot>>1&1,ne=Ot>>2&1;F+=Jt+(jt-Jt)*Bt,it+=se+(ie-se)*Bt,St+=ce+(ne-ce)*Bt,q++}let rt=d+(W+F/q)*i,ct=m+(wt+it/q)*i,J=b+(V+St/q)*i;for(let dt=0;dt<2;dt++){let Ot=c,Et=Gt.evalList(st,rt+Ot,ct-Ot,J-Ot),Pt=Gt.evalList(st,rt-Ot,ct-Ot,J+Ot),Bt=Gt.evalList(st,rt-Ot,ct+Ot,J-Ot),Jt=Gt.evalList(st,rt+Ot,ct+Ot,J+Ot),se=(Et+Pt+Bt+Jt)*.25,ce=(Et-Pt-Bt+Jt)/(4*Ot),jt=(-Et-Pt+Bt+Jt)/(4*Ot),ie=(-Et+Pt-Bt+Jt)/(4*Ot),ne=ce*ce+jt*jt+ie*ie+1e-12,ae=-se*ce/ne,he=-se*jt/ne,Qt=-se*ie/ne,oe=Math.hypot(ae,he,Qt);if(oe>i&&(ae*=i/oe,he*=i/oe,Qt*=i/oe),rt+=ae,ct+=he,J+=Qt,Math.abs(se)<u)break}let gt=.35*i;rt=Math.min(Math.max(rt,d+W*i-gt),d+(W+1)*i+gt),ct=Math.min(Math.max(ct,m+wt*i-gt),m+(wt+1)*i+gt),J=Math.min(Math.max(J,b+V*i-gt),b+(V+1)*i+gt),Rt.set(H(W,wt,V),At.length/3),At.push(rt,ct,J),Ft.push(H(W,wt,V))}}let ot=performance.now();s&&s("verts",At.length/3);let nt=[],Mt=At.length/3,Lt=At,Yt=(ht,Nt)=>{let Y=Lt[ht*3]-Lt[Nt*3],st=Lt[ht*3+1]-Lt[Nt*3+1],j=Lt[ht*3+2]-Lt[Nt*3+2];return Y*Y+st*st+j*j},yt=[1,h,h*f];for(let ht=0;ht<Mt;ht++){let Nt=Ft[ht],Y=Math.floor(Nt/(h*f)),st=Math.floor((Nt-Y*h*f)/h),j=Nt-Y*h*f-st*h,K=[j,st,Y];for(let Z=0;Z<3;Z++){let V=(Z+1)%3,wt=(Z+2)%3,W=[j,st,Y];if(W[V]+=1,W[wt]+=1,W[0]>=h||W[1]>=f||W[2]>=p)continue;let It=W.slice();if(It[Z]+=1,It[Z]>=[h,f,p][Z])continue;let D=mt[H(W[0],W[1],W[2])],F=mt[H(It[0],It[1],It[2])];if(D!==D||F!==F||D<0==F<0)continue;let it=Nt,St=Nt+yt[V],q=Nt+yt[V]+yt[wt],rt=Nt+yt[wt],ct=Rt.get(it),J=Rt.get(St),gt=Rt.get(q),dt=Rt.get(rt);if(ct===void 0||J===void 0||gt===void 0||dt===void 0)continue;let Et=D<0?[ct,J,gt,dt]:[ct,dt,gt,J];Yt(Et[0],Et[2])<=Yt(Et[1],Et[3])?nt.push(Et[0],Et[1],Et[2],Et[0],Et[2],Et[3]):nt.push(Et[0],Et[1],Et[3],Et[1],Et[2],Et[3])}}let Vt=new Float32Array(Mt*3);for(let ht=0;ht<Mt;ht++){let Nt=Ft[ht],Y=Math.floor(Nt/(h*f)),st=Math.floor((Nt-Y*h*f)/h),j=Nt-Y*h*f-st*h,K=N(j,st,Y),Z=Gl(K,Lt[ht*3],Lt[ht*3+1],Lt[ht*3+2],l),V=Math.hypot(Z[0],Z[1],Z[2])||1;Vt[ht*3]=Z[0]/V,Vt[ht*3+1]=Z[1]/V,Vt[ht*3+2]=Z[2]/V}let Xt=new Array(Mt);for(let ht=0;ht<Mt;ht++){let Nt=Ft[ht],Y=Math.floor(Nt/(h*f)),st=Math.floor((Nt-Y*h*f)/h),j=Nt-Y*h*f-st*h;Xt[ht]=N(j,st,Y)}let vt=performance.now();return typeof process<"u"&&process.env&&process.env.MESH_TIMING&&console.log("coarse",at-k|0,"fine",U-at|0,"verts",ot-U|0,"faces+normals",vt-ot|0,"cells",ft),{positions:new Float32Array(At),normals:Vt,indices:Mt>65535?new Uint32Array(nt):new Uint16Array(nt),lists:Xt,count:Mt}}var Lf=qt(()=>{qe()});function Ff(t,e){let n=t.forPart(e.part||"body");if(!n.length)throw new Error(`region ${e.name}: no primitives in part ${e.part}`);let i=(l,u,h,f)=>(l-f[0])*(l-f[0])+(u-f[1])*(u-f[1])+(h-f[2])*(h-f[2]),r=e.patches||[],s=e.clip||null,a=r.length?(l,u,h)=>(!s||s(l,u,h))&&r.every(f=>i(l,u,h,f.c)>Math.max(0,f.R-f.B-e.h)**2):s,o=[Zc(n,e.bmin,e.bmax,e.h,e.F||6,null,a)];for(let l of r){let u=l.R+l.B,h=u+3*l.h;o.push(Zc(n,[l.c[0]-h,l.c[1]-h,l.c[2]-h],[l.c[0]+h,l.c[1]+h,l.c[2]+h],l.h,4,null,(f,p,d)=>i(f,p,d,l.c)<u*u&&(!s||s(f,p,d))))}let c=o.length>1?Xy(o):{...o[0],patch:null};return qy({name:e.name,...c})}function Xy(t){let e=0,n=0;for(let u of t)e+=u.count,n+=u.indices.length;let i=new Float32Array(e*3),r=new Float32Array(e*3),s=new Uint32Array(n),a=new Uint8Array(e),o=new Array(e),c=0,l=0;return t.forEach((u,h)=>{i.set(u.positions,c*3),r.set(u.normals,c*3);for(let f=0;f<u.indices.length;f++)s[l+f]=u.indices[f]+c;for(let f=0;f<u.count;f++)o[c+f]=u.lists[f],a[c+f]=h>0?1:0;c+=u.count,l+=u.indices.length}),{positions:i,normals:r,indices:s,lists:o,count:e,patch:a}}function qy(t){let e=new Map,n=new Uint32Array(t.count),i=[];for(let r=0;r<t.count;r++){let s=t.lists[r],a=e.get(s);a===void 0&&(a=i.length,e.set(s,a),i.push(Int16Array.from(s.map(o=>o.id)))),n[r]=a}return{name:t.name,positions:t.positions,normals:t.normals,indices:t.indices,count:t.count,listIndex:n,listIds:i,patch:t.patch||null}}function Nf(t){return t.flatMap(e=>[e.positions.buffer,e.normals.buffer,e.indices.buffer,e.listIndex.buffer])}var $c=qt(()=>{Lf()});function Yy(t,e){let n=new Array(e);for(let i=0;i<t.length;i+=3){let r=t[i],s=t[i+1],a=t[i+2];(n[r]||=new Set).add(s).add(a),(n[s]||=new Set).add(r).add(a),(n[a]||=new Set).add(r).add(s)}return Array.from(n,i=>i?[...i]:[])}function So(t){let e=t.AXIAL.points,n=[0];for(let i=0;i<e.length-1;i++)n.push(n[i]+ye(G(e[i+1],e[i])));return n}function jy(t){let e=t.AXIAL.points,n=e.flat(),i=So(t),r=e.length-1,s=.018*t.unit,a=new Float64Array(r),o=new Float64Array(r);return(c,l,u)=>{let h=1e9,f=0,p=0;for(let y=0;y<r;y++){let _=n[y*3],g=n[y*3+1],A=n[y*3+2],k=n[y*3+3]-_,S=n[y*3+4]-g,R=n[y*3+5]-A,I=((c-_)*k+(l-g)*S+(u-A)*R)/(k*k+S*S+R*R);I=I<0?0:I>1?1:I;let C=c-_-k*I,w=l-g-S*I,X=u-A-R*I,P=C*C+w*w+X*X;a[y]=Math.sqrt(P),o[y]=i[y]+I*(i[y+1]-i[y]),P<h&&(h=P,f=y,p=I)}let d=Math.sqrt(h),m=0,b=0;for(let y=0;y<r;y++){let _=Math.exp(-(a[y]-d)/s);_<1e-4||(m+=_,b+=_*o[y])}return{seg:f,t:p,d,s:b/m}}}function Ky(t,e,n=So(t),i=0){let r=t.AXIAL.bones,s=r.length,a=u=>{let h=t.AXIAL.blend[u];if(h){let m=(h[2]||0)*i;return M(n[u]+h[0]*t.unit-m,n[u]+h[1]*t.unit+m,e)}let f=n[u]-n[u-1],p=n[u+1]-n[u],d=Math.min(.4*f,.4*p,.07*t.unit);return M(n[u]-d,n[u]+d,e)},o=0;for(;o<s-1&&e>n[o+1];)o++;let c=t.AXIAL.cascade;if(c&&(c===!0||Object.keys(c).length)){let u=d=>c===!0?1/0:Array.isArray(c)?c.includes(d)?1/0:0:(c[d]??0)*t.unit,h=d=>{let m=u(d);return d>=o+2?o===d-2&&m>0&&d>=2?a(d)*M(Math.max(n[d-2],n[d-1]-m),n[d-1],e):0:d<=o-1?o===d+1&&m>0&&d+2<=s?1-(1-a(d))*(1-M(n[d+1],Math.min(n[d+2],n[d+1]+m),e)):1:a(d)},f=new Map,p=1;for(let d=0;d<s&&p>1e-6;d++){let m=d+1,b=m>s-1?0:h(m),y=p*(1-b);y>1e-6&&f.set(r[d],y),p*=b}return f}let l=new Map([[r[o],1]]);if(o>0){let u=a(o);u<1&&(l.set(r[o],u),l.set(r[o-1],1-u))}if(o<s-1){let u=a(o+1);if(u>0){let h=l.get(r[o]);l.set(r[o],h*(1-u)),l.set(r[o+1],(l.get(r[o+1])||0)+h*u)}}return l}function Df(t,e){let{pos:n,index:i,lists:r,nV:s}=t,a=t.rigidBone,o=e.unit,{BONES:c,BONE:l}=e,u=c.length,h=Object.keys(e.LIMBS),f=h.map(v=>e.LIMBS[v]),p=f.length,d=["axial",...h,...e.appendages.map(v=>v.group)],m=d.length,b=new Float32Array(s*u),y=new Float32Array(s),_=new Float32Array(s*2),g=new Float32Array(s),A=new Float32Array(s*m).fill(1e9),k=new Float64Array(u),S=.011*o,R=.0035*o,I=new Uint8Array(u),C=new Uint8Array(u);for(let v of f){for(let O of v.distal||[])I[l[O].index]=1;for(let O of v.proximal||[])C[l[O].index]=1}let w=Array.from({length:p},()=>new Array(s)),X=new Uint8Array(s),P=new Uint8Array(u);for(let v of c)/^tail\d+$/.test(v.name)&&(P[v.index]=1);let tt=new Int8Array(s*p),z=new Int8Array(s*p),Q=Yy(i,s),at=jy(e),ut=new Set(e.webTags),pt=v=>d.indexOf(v);for(let v=0;v<s;v++){let O=n[v*3],ot=n[v*3+1],nt=n[v*3+2],Mt=at(O,ot,nt);y[v]=Mt.s;{let Lt=e.AXIAL.points,Yt=Lt[Mt.seg],yt=Lt[Mt.seg+1],Vt=yt[1]-Yt[1],Xt=yt[2]-Yt[2],vt=Math.hypot(Vt,Xt)||1,ht=ot-(Yt[1]+Vt*Mt.t),Nt=nt-(Yt[2]+Xt*Mt.t);g[v]=Math.max(0,(ht*Xt-Nt*Vt)/vt)}if(_[v*2]=Mt.seg,_[v*2+1]=Mt.t,!(a[v]>=0)){k.fill(1e9);for(let Lt of r[v]){if(Lt.carve)continue;if(Lt._gi===void 0){if(Lt._gi=pt(Lt.group),!l[Lt.bone])throw new Error(`primitive ${Lt.tag} uses unknown bone ${Lt.bone}`);Lt._bi=l[Lt.bone].index}let Yt=Lt._gi;if(Yt<0)continue;let yt=Gt.dist(Lt,O,ot,nt)-Lt.bias;yt<A[v*m+Yt]&&(A[v*m+Yt]=yt),yt<k[Lt._bi]&&(k[Lt._bi]=yt)}{let Lt=1e9,Yt=-1;for(let yt=0;yt<u;yt++)k[yt]<Lt&&(Lt=k[yt],Yt=yt);Yt>=0&&P[Yt]&&(X[v]=1)}for(let Lt=0;Lt<p;Lt++){let Yt=Lt+1;if(A[v*m+Yt]>1e8)continue;let yt=[];for(let K of r[v])K._gi===Yt&&!K.carve&&!yt.includes(K._bi)&&yt.push(K._bi);let Vt=1e9,Xt=-1;for(let K of yt)k[K]<Vt&&(Vt=k[K],Xt=K);let vt=1e9,ht="";for(let K of r[v]){if(K._gi!==Yt||K.carve)continue;let Z=Gt.dist(K,O,ot,nt)-K.bias;Z<vt&&(vt=Z,ht=K.tag)}z[v*p+Lt]=ut.has(ht)?1:0;let Nt=!1;for(let K of yt)I[K]&&k[K]-Vt<.02*o&&(Nt=!0);let Y=Nt?R:S,st=0,j=yt.map(K=>{let Z=Math.exp(-(k[K]-Vt)/Y);return st+=Z,[K,Z]});w[Lt][v]=j.map(([K,Z])=>[K,Z/st]),tt[v*p+Lt]=Xt===l[f[Lt].field.top].index?1:0}}}{let v=new Float32Array(s);for(let O=0;O<24;O++){for(let ot=0;ot<s;ot++){let nt=Q[ot];if(!nt.length||a[ot]>=0){v[ot]=y[ot];continue}let Mt=0;for(let Lt of nt)Mt+=y[Lt];v[ot]=.5*y[ot]+.5*Mt/nt.length}y.set(v)}}{let v=e.AXIAL.bones.indexOf("tail0");if(v>=0){let O=So(e)[v+(e.AXIAL.bodyTail??1)];for(let ot=0;ot<s;ot++)!X[ot]&&y[ot]>O&&(y[ot]=O)}}let Ct=Array.from({length:p},()=>new Float32Array(s)),B=e.J;for(let v=0;v<p;v++){let O=f[v],ot=O.field,nt=v+1,Mt=Ct[v],Lt=B[ot.a],Yt=B[ot.b],yt=G(Yt,Lt),Vt=zt(yt,yt),Xt=[],vt=ot.aCore*o,ht=ot.aBody*o,Nt=(ot.midX||0)*o,Y=(ot.soft0??-.006)*o,st=(ot.soft1??.01)*o,j=ot.lateralAxis||[O.side,0,0];for(let Z=0;Z<s;Z++){let V=A[Z*m+nt];if(a[Z]>=0||V>1e8||X[Z]){Mt[Z]=0;continue}let wt=A[Z*m];for(let rt=0;rt<p;rt++)rt!==v&&A[Z*m+rt+1]<wt&&(wt=A[Z*m+rt+1]);let W=wt-V,It=M(Y,st,W),D=n[Z*3],F=n[Z*3+1],it=n[Z*3+2],St=((D-Lt[0])*yt[0]+(F-Lt[1])*yt[1]+(it-Lt[2])*yt[2])/Vt,q=ot.noMidline?1:D*j[0]+F*j[1]+it*j[2];W>vt&&(St>ot.tCore||!tt[Z*p+v])&&!z[Z*p+v]&&q>0?Mt[Z]=1:W<ht||q<Nt?Mt[Z]=0:(Mt[Z]=It*te(St/ot.tCore,0,1),Xt.push(Z))}let K=1.85;for(let Z=0;Z<320;Z++)for(let V=0;V<Xt.length;V++){let wt=Xt[V],W=Q[wt];if(!W.length)continue;let It=0;for(let D of W)It+=Mt[D];Mt[wt]=Mt[wt]+K*(It/W.length-Mt[wt])}for(let Z of Xt)Mt[Z]=te(Mt[Z],0,1)}let xt=So(e);for(let v=0;v<s;v++){let O=v*u;if(a[v]>=0){b[O+a[v]]=1;continue}let ot=1;for(let nt=0;nt<p;nt++){let Mt=Ct[nt][v],Lt=Mt*ot;if(Lt<=1e-4)continue;let Yt=w[nt][v],yt=l[f[nt].field.top].index,Vt=Mt*Mt*Mt*Mt,Xt=0;if(Yt)for(let[vt,ht]of Yt)C[vt]&&(Xt+=ht);if(Yt&&Yt.length){for(let[vt,ht]of Yt){let Nt=C[vt]&&Xt>1e-6?ht/Xt:0;b[O+vt]+=Lt*(Vt*ht+(1-Vt)*Nt)}Xt<=1e-6&&(b[O+yt]+=Lt*(1-Vt))}else b[O+yt]+=Lt;ot-=Lt}for(let nt of e.appendages){let Mt=pt(nt.group),Lt=A[v*m+Mt];if(Lt>1e8)continue;let Yt=nt.blend||[-.003,.005],yt=1e9;for(let Xt of e.appendages)Xt!==nt&&(yt=Math.min(yt,A[v*m+pt(Xt.group)]));let Vt=M(Yt[0]*o,Yt[1]*o,Math.min(A[v*m],yt)-Lt)*ot;Vt>1e-4&&(b[O+l[nt.bone].index]+=Vt,ot-=Vt)}if(ot>1e-5)for(let[nt,Mt]of Ky(e,y[v],xt,g[v]))b[O+l[nt].index]+=ot*Mt}let mt=new Float32Array(s),H=new Int8Array(s).fill(-1);for(let v=0;v<s;v++)for(let O=0;O<p;O++)Ct[O][v]>mt[v]&&(mt[v]=Ct[O][v],H[v]=O);let lt=8,_t=new Int16Array(s*lt).fill(-1),ft=new Float32Array(s*lt);for(let v=0;v<s;v++){let O=v*u,ot=0;for(let nt=0;nt<u&&ot<lt;nt++)b[O+nt]>1e-4&&(_t[v*lt+ot]=nt,ft[v*lt+ot]=b[O+nt],ot++)}let U=new Float32Array(u),N=[];for(let v=0;v<3;v++){let O=new Int16Array(s*lt).fill(-1),ot=new Float32Array(s*lt);for(let nt=0;nt<s;nt++){let Mt=Q[nt];N.length=0;let Lt=(yt,Vt)=>{for(let Xt=0;Xt<lt;Xt++){let vt=_t[yt*lt+Xt];if(vt<0)break;U[vt]===0&&N.push(vt),U[vt]+=ft[yt*lt+Xt]*Vt}};if(!Mt.length||a[nt]>=0||I[_t[nt*lt]])Lt(nt,1);else{Lt(nt,.5);let yt=.5/Mt.length;for(let Vt of Mt)Lt(Vt,yt)}N.sort((yt,Vt)=>U[Vt]-U[yt]);let Yt=Math.min(lt,N.length);for(let yt=0;yt<Yt;yt++)O[nt*lt+yt]=N[yt],ot[nt*lt+yt]=U[N[yt]];for(let yt of N)U[yt]=0}_t=O,ft=ot}let Rt=new Uint16Array(s*4),At=new Float32Array(s*4),Ft=new Uint16Array(s);for(let v=0;v<s;v++){let O=0;for(let ot=0;ot<4;ot++)_t[v*lt+ot]>=0&&(O+=ft[v*lt+ot]);O=O||1;for(let ot=0;ot<4;ot++){let nt=_t[v*lt+ot];if(nt<0)break;Rt[v*4+ot]=nt,At[v*4+ot]=ft[v*lt+ot]/O}Ft[v]=Math.max(0,_t[v*lt])}return{skinIndex:Rt,skinWeight:At,dominant:Ft,axialS:y,segT:_,neighbors:Q,limbMember:mt,limbWhich:H,axialLengths:xt}}var Uf=qt(()=>{qe();de()});function Jy(t){switch(t.type){case"scale":return e=>[e[0]*t.k,e[1]*t.k,e[2]*t.k];case"legs":{let e=t.top,n=t.k,i=e*.15;return r=>[r[0],r[1]+(n-1)*(Math.max(r[1],0)-Qc(r[1],e-i,e+i)),r[2]]}case"length":{let{k:e,z0:n,z1:i}=t,r=(i-n)*.12,s=(n+i)*.5,a=c=>Qc(c,n-r,n+r)-Qc(c,i-r,i+r),o=a(s);return c=>[c[0],c[1],c[2]+(e-1)*(a(c[2])-o)]}case"scaleAbout":{let{c:e,k:n,r0:i,r1:r}=t;return s=>{let a=s[0]-e[0],o=s[1]-e[1],c=s[2]-e[2],l=Math.hypot(a,o,c),u=1+(n-1)*(1-M(i,r,l));return[e[0]+a*u,e[1]+o*u,e[2]+c*u]}}case"girth":{let{k:e,cy:n,z0:i,z1:r,fade:s=.08}=t;return a=>{let o=1+(e-1)*M(i-s,i+s,a[2])*(1-M(r-s,r+s,a[2]))*M(n*.35,n*.7,a[1]);return[a[0]*o,n+(a[1]-n)*o,a[2]]}}case"shift":{let{a:e,b:n,d:i}=t,r=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=r[0]*r[0]+r[1]*r[1]+r[2]*r[2];return a=>{let o=M(0,1,((a[0]-e[0])*r[0]+(a[1]-e[1])*r[1]+(a[2]-e[2])*r[2])/s);return[a[0]+i[0]*o,a[1]+i[1]*o,a[2]+i[2]*o]}}default:throw new Error("unknown warp "+t.type)}}function Of(t=[]){let e=t.filter(Boolean).map(Jy);return e.length?n=>{for(let i of e)n=i(n);return n}:null}function Bf(t,e,n,i=.002){let r=t.length/3;for(let s=0;s<r;s++){let a=[t[s*3],t[s*3+1],t[s*3+2]],o=n(a),c=n([a[0]+i,a[1],a[2]]),l=n([a[0],a[1]+i,a[2]]),u=n([a[0],a[1],a[2]+i]),h=[(c[0]-o[0])/i,(c[1]-o[1])/i,(c[2]-o[2])/i],f=[(l[0]-o[0])/i,(l[1]-o[1])/i,(l[2]-o[2])/i],p=[(u[0]-o[0])/i,(u[1]-o[1])/i,(u[2]-o[2])/i],d=e[s*3],m=e[s*3+1],b=e[s*3+2],y=[f[1]*p[2]-f[2]*p[1],f[2]*p[0]-f[0]*p[2],f[0]*p[1]-f[1]*p[0]],_=[p[1]*h[2]-p[2]*h[1],p[2]*h[0]-p[0]*h[2],p[0]*h[1]-p[1]*h[0]],g=[h[1]*f[2]-h[2]*f[1],h[2]*f[0]-h[0]*f[2],h[0]*f[1]-h[1]*f[0]],A=y[0]*d+_[0]*m+g[0]*b,k=y[1]*d+_[1]*m+g[1]*b,S=y[2]*d+_[2]*m+g[2]*b,R=Math.hypot(A,k,S)||1;t[s*3]=o[0],t[s*3+1]=o[1],t[s*3+2]=o[2],e[s*3]=A/R,e[s*3+1]=k/R,e[s*3+2]=S/R}}function Pf(t,e,n=.002){let i=t(e),r=t([e[0]+n,e[1],e[2]]),s=t([e[0],e[1]+n,e[2]]),a=t([e[0],e[1],e[2]+n]),o=[(r[0]-i[0])/n,(r[1]-i[1])/n,(r[2]-i[2])/n],c=[(s[0]-i[0])/n,(s[1]-i[1])/n,(s[2]-i[2])/n],l=[(a[0]-i[0])/n,(a[1]-i[1])/n,(a[2]-i[2])/n],u=o[0]*(c[1]*l[2]-c[2]*l[1])-o[1]*(c[0]*l[2]-c[2]*l[0])+o[2]*(c[0]*l[1]-c[1]*l[0]);return Math.cbrt(Math.abs(u))}var Qc,zf=qt(()=>{de();Qc=(t,e,n)=>{if(t<=e)return 0;let i=n-e;if(t>=n)return i*.5+(t-n);let r=(t-e)/i;return i*(r*r*r-.5*r*r*r*r)}});function Hf(t,e,n,i,r,{slope:s=ca.slope,free:a=ca.free,perVertex:o=null}={}){let c={shortened:0,maxCut:0};if(!t||!(s>0)||!(a>0))return c;let l=Float32Array.from(t.subarray(0,i)),u=new Uint8Array(i),h=!1;for(let R=0;R<i;R++)l[R]>0&&Zy(Math.round(r[R*4+3]))&&(u[R]=1,h=!0);if(!h)return c;let f=new Float32Array(i);for(let R=0;R<i;R++){if(!u[R])continue;let I=o?o[R]:s;o&&!(I>0)&&(I=1/0),f[R]=Number.isFinite(I)?I*Math.max(1,l[R]/a):0}let p=new Uint32Array(i+1);for(let R=0;R<n.length;R+=3)for(let I=0;I<3;I++){let C=n[R+I],w=n[R+(I+1)%3];C<i&&w<i&&u[C]&&u[w]&&(p[C+1]++,p[w+1]++)}for(let R=0;R<i;R++)p[R+1]+=p[R];let d=new Uint32Array(p[i]),m=p.slice(0,i);for(let R=0;R<n.length;R+=3)for(let I=0;I<3;I++){let C=n[R+I],w=n[R+(I+1)%3];C<i&&w<i&&u[C]&&u[w]&&(d[m[C]++]=w,d[m[w]++]=C)}let b=t,y=new Float64Array(4096),_=new Int32Array(4096),g=0,A=(R,I)=>{if(g===y.length){let w=new Float64Array(g*2);w.set(y),y=w;let X=new Int32Array(g*2);X.set(_),_=X}let C=g++;for(;C>0;){let w=C-1>>1;if(y[w]<=R)break;y[C]=y[w],_[C]=_[w],C=w}y[C]=R,_[C]=I},k=()=>{let R=_[0],I=y[--g],C=_[g],w=0;for(;;){let X=2*w+1;if(X>=g)break;let P=X+1,tt=P<g&&y[P]<y[X]?P:X;if(y[tt]>=I)break;y[w]=y[tt],_[w]=_[tt],w=tt}return y[w]=I,_[w]=C,R},S=new Uint8Array(i);for(let R=0;R<i;R++)u[R]&&A(b[R],R);for(;g;){let R=k();if(S[R])continue;S[R]=1;let I=b[R],C=e[R*3],w=e[R*3+1],X=e[R*3+2];for(let P=p[R];P<p[R+1];P++){let tt=d[P];if(S[tt]||f[tt]===0)continue;let z=I+f[tt]*Math.hypot(e[tt*3]-C,e[tt*3+1]-w,e[tt*3+2]-X);z<b[tt]&&(b[tt]=z,A(z,tt))}}for(let R=0;R<i;R++){let I=l[R]-b[R];I>1e-4&&c.shortened++,I>c.maxCut&&(c.maxCut=I)}return c}var ca,Zy,Vf=qt(()=>{ca={slope:1,free:.025},Zy=t=>t===0||t===4||t===8||t===9});function Gf({pos:t,nrm:e,index:n,nV:i,fade:r,regionOf:s,patchOf:a,hOf:o}){let c={sink:0,max:0,p99:0,samples:0,hBand:0},l=[],u=0;for(let y=0;y<n.length;y+=3){let _=n[y],g=n[y+1],A=n[y+2];if(_>=i||g>=i||A>=i)continue;let k=Math.min(r[_],r[g],r[A]);Math.max(r[_],r[g],r[A])<=.02||k>=.98||(l.push(y),u=Math.max(u,o[s[_]]||0))}if(!l.length||!(u>0))return c;c.hBand=u;let h=.75*u,f=Math.max(h,.004),p=new Map,d=(y,_,g)=>(Math.floor(y/f)+4096)*67108864+(Math.floor(_/f)+4096)*8192+(Math.floor(g/f)+4096);for(let y=0;y<l.length;y++){let _=l[y],g=n[_],A=n[_+1],k=n[_+2],S=Math.floor(Math.min(t[g*3],t[A*3],t[k*3])/f),R=Math.floor(Math.max(t[g*3],t[A*3],t[k*3])/f),I=Math.floor(Math.min(t[g*3+1],t[A*3+1],t[k*3+1])/f),C=Math.floor(Math.max(t[g*3+1],t[A*3+1],t[k*3+1])/f),w=Math.floor(Math.min(t[g*3+2],t[A*3+2],t[k*3+2])/f),X=Math.floor(Math.max(t[g*3+2],t[A*3+2],t[k*3+2])/f);for(let P=S;P<=R;P++)for(let tt=I;tt<=C;tt++)for(let z=w;z<=X;z++){let Q=(P+4096)*67108864+(tt+4096)*8192+(z+4096),at=p.get(Q);at||p.set(Q,at=[]),at.push(y)}}let m=[],b=new Set;for(let y=0;y<i;y++){let _=r[y];if(!(_>.3&&_<.7))continue;let g=Wf(s,a,y),A=t[y*3],k=t[y*3+1],S=t[y*3+2],R=e[y*3],I=e[y*3+1],C=e[y*3+2];b.clear();let w=1/0;for(let X=-1;X<=1.001;X+=.25){let P=d(A+R*X*h,k+I*X*h,S+C*X*h),tt=p.get(P);if(tt)for(let z of tt){if(b.has(z))continue;b.add(z);let Q=l[z],at=n[Q],ut=n[Q+1],pt=n[Q+2];if(Wf(s,a,at)===g)continue;let Ct=t[ut*3]-t[at*3],B=t[ut*3+1]-t[at*3+1],xt=t[ut*3+2]-t[at*3+2],mt=t[pt*3]-t[at*3],H=t[pt*3+1]-t[at*3+1],lt=t[pt*3+2]-t[at*3+2],_t=I*lt-C*H,ft=C*mt-R*lt,U=R*H-I*mt,N=Ct*_t+B*ft+xt*U;if(Math.abs(N)<1e-14)continue;let Rt=A-t[at*3],At=k-t[at*3+1],Ft=S-t[at*3+2],v=(Rt*_t+At*ft+Ft*U)/N;if(v<0||v>1)continue;let O=At*xt-Ft*B,ot=Ft*Ct-Rt*xt,nt=Rt*B-At*Ct,Mt=(R*O+I*ot+C*nt)/N;if(Mt<0||v+Mt>1)continue;let Lt=(mt*O+H*ot+lt*nt)/N;if(Math.abs(Lt)>h||Math.abs(Lt)>=Math.abs(w))continue;let Yt=r[at]*(1-v-Mt)+r[ut]*v+r[pt]*Mt;Math.abs(_+Yt-1)>.3||(w=Lt)}}Number.isFinite(w)&&m.push(Math.abs(w))}return c.samples=m.length,m.length?(m.sort((y,_)=>y-_),c.max=m[m.length-1],c.p99=m[Math.min(m.length-1,Math.floor(.99*m.length))],c.sink=Math.min(.4*u,Math.max(.1*u,1.5*c.p99)),c):(c.sink=.1*u,c)}var Wf,Xf=qt(()=>{Wf=(t,e,n)=>t[n]*2+(e&&e[n]?1:0)});function qf({pos:t,nrm:e,lists:n,nV:i,regionOf:r},s){let a=0;for(let o=0;o<i;o++){let c=n[o];if(!c)continue;let l=s[r[o]],u=null,h=1/0,f=t[o*3],p=t[o*3+1],d=t[o*3+2];for(let nt of c){if(nt.type!==ys||!nt.sharpen||nt.carve)continue;let Mt=Math.abs(Gt.dist(nt,f,p,d));Mt<h&&(h=Mt,u=nt)}if(!u)continue;let m=u.P,b=u.sharpen,y=b.edge,_=b.band*l,g=b.rim??1,A=f-m[0],k=p-m[1],S=d-m[2],R=A*m[3]+k*m[4]+S*m[5],I=A*m[6]+k*m[7]+S*m[8],C=A*m[9]+k*m[10]+S*m[11],w=-Ui(m,R,I);if(w>=_)continue;let X=c.filter(nt=>nt.type!==ys&&!nt.carve),P=X.length?Gt.evalList(X,f,p,d):1e9,tt=tl(1.5*l,4*l,P);if(tt<.001)continue;let z=1-tt*(1-y)*(1-tl(0,_,w)),Q=tt*(1-y)*$y(0,_,w),at=.25*l,ut=-(Ui(m,R+at,I)-Ui(m,R-at,I))/(2*at),pt=-(Ui(m,R,I+at)-Ui(m,R,I-at))/(2*at),Ct=Math.hypot(ut,pt)||1;ut/=Ct,pt/=Ct;let B=m[3]*ut+m[6]*pt,xt=m[4]*ut+m[7]*pt,mt=m[5]*ut+m[8]*pt,H=w<0?(1-g)*-w*tt:0,lt=C*(z-1);t[o*3]+=m[9]*lt+B*H,t[o*3+1]+=m[10]*lt+xt*H,t[o*3+2]+=m[11]*lt+mt*H;let _t=e[o*3],ft=e[o*3+1],U=e[o*3+2],N=(_t*m[9]+ft*m[10]+U*m[11])/z,Rt=(z-1)*m[9]+C*Q*B,At=(z-1)*m[10]+C*Q*xt,Ft=(z-1)*m[11]+C*Q*mt;if(_t-=Rt*N,ft-=At*N,U-=Ft*N,w<0&&g<1){let nt=1-(1-g)*tt,Mt=(_t*B+ft*xt+U*mt)*(1/nt-1);_t+=B*Mt,ft+=xt*Mt,U+=mt*Mt}let v=Math.abs(C)/Math.max(1e-9,m[12]),O=tl(.15,.7,v);if(O<1){let nt=(_t*m[9]+ft*m[10]+U*m[11])*(1-O);_t-=m[9]*nt,ft-=m[10]*nt,U-=m[11]*nt}let ot=Math.hypot(_t,ft,U)||1;e[o*3]=_t/ot,e[o*3+1]=ft/ot,e[o*3+2]=U/ot,a++}return a}var tl,$y,Yf=qt(()=>{qe();tl=(t,e,n)=>{let i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)},$y=(t,e,n)=>{if(n<=t||n>=e)return 0;let i=(n-t)/(e-t);return 6*i*(1-i)/(e-t)}});function t_(t={}){let e=ss[t.quality]?t.quality:"high";return{seed:(t.seed??1)>>>0,quality:e,sex:t.sex,age:t.age,variant:t.variant,overrides:t.overrides||{}}}function ha(t,e){let n=t_(e),i=Ie(n.seed*2654435761+12345),r={...t.variation(i,n),...n.overrides};r.seed=n.seed;let s=t.rig(r),a=new Gt;t.sculpt(a,s,r),r.minThick&&e_(a,ss[n.quality].res,r.minThick);let o=ss[n.quality],c=t.regions(s,r,o);return{o:n,params:r,rig:s,model:a,reg:c,Q:o}}function e_(t,e,n){if(e<1.9)return;let i=n*e;for(let r of t.prims)if(!(!r.thin||r.carve)){if(r.type===0)for(let s=12;s<15;s++)r.P[s]=Math.max(r.P[s],i);r.type===3&&(r.P[12]=Math.max(r.P[12],i),r.P[13]=Math.max(r.P[13],Math.min(i,r.P[12])))}}function el(t,e,n,i=ha(t,e)){return i.reg.jobs[n].map(r=>Ff(i.model,r))}function nl(t,e,n,i=ha(t,e),r=()=>{}){let s=la(),{rig:a,model:o,reg:c,params:l,o:u,Q:h}=i,f=c.jobs.flat().map(N=>N.name),p=Object.fromEntries(c.jobs.flat().map(N=>[N.name,N])),d=n.flat().sort((N,Rt)=>f.indexOf(N.name)-f.indexOf(Rt.name)),m=0,b=0;for(let N of d)N.v0=m,m+=N.count,b+=N.indices.length;let y=new Float32Array(m*3),_=new Float32Array(m*3),g=new Uint32Array(b),A=new Array(m),k=new Uint8Array(m),S=new Uint8Array(m),R=new Int16Array(m).fill(-1),I=0;d.forEach((N,Rt)=>{y.set(N.positions,N.v0*3),_.set(N.normals,N.v0*3),N.patch&&S.set(N.patch,N.v0);for(let v=0;v<N.indices.length;v++)g[I++]=N.indices[v]+N.v0;let At=N.listIds.map(v=>Array.from(v,O=>o.prims[O])),Ft=p[N.name].rigidBone?a.BONE[p[N.name].rigidBone].index:-1;for(let v=0;v<N.count;v++)A[N.v0+v]=At[N.listIndex[v]],k[N.v0+v]=Rt,R[N.v0+v]=Ft});let C=d.map(N=>N.name);o.prims.some(N=>N.sharpen)&&qf({pos:y,nrm:_,index:g,lists:A,nV:m,regionOf:k},d.map(N=>p[N.name].h)),r("weights");let w=Df({pos:y,nrm:_,index:g,lists:A,rigidBone:R,nV:m},a),X=la(),P=new Float32Array(m).fill(1);if(c.fade)for(let N=0;N<m;N++)P[N]=c.fade(y[N*3],y[N*3+1],y[N*3+2],C[k[N]],S[N]);let tt=Gf({pos:y,nrm:_,index:g,nV:m,fade:P,regionOf:k,patchOf:S,hOf:d.map(N=>p[N.name].h)});r("coat");let z=t.coat({model:o,rig:a,params:l,pos:y,nrm:_,index:g,lists:A,regionOf:k,regionNames:C,patchOf:S,rigidBone:R,weights:w,nV:m,fade:P,rng:Ie(u.seed*7919+17),quality:u.quality,Q:h}),Q=(typeof t.render=="function"?t.render(l):t.render)||{},at=null;h.shells>0&&z.furLen&&z.tint&&Q.furSlope!==!1&&(at=Hf(z.furLen,y,g,m,z.tint,{slope:Q.furSlope??ca.slope,free:Q.furSlopeFree??ca.free,perVertex:z.furSlope||null})),h.shells<=0&&n_(z,g,m,y,Q.markColor||[.016,.0105,.0075]);let ut=la(),pt=t.surfaces?t.surfaces({rig:a,params:l,Q:h,quality:u.quality,model:o}):null,Ct=w.skinIndex,B=w.skinWeight;if(pt&&pt.nV){let N=m,Rt=m+pt.nV,At=(v,O,ot,nt=Float32Array)=>{let Mt=new nt(Rt*ot);return Mt.set(v.subarray(0,N*ot)),Mt.set(O,N*ot),Mt},Ft=new Uint32Array(g.length+pt.index.length);Ft.set(g);for(let v=0;v<pt.index.length;v++)Ft[g.length+v]=pt.index[v]+N;y=At(y,pt.pos,3),_=At(_,pt.nrm,3),g=Ft,Ct=At(Ct,pt.skinIndex,4,Uint16Array),B=At(B,pt.skinWeight,4),z.comb=At(z.comb,pt.comb,3),z.tint=At(z.tint,pt.tint,4),z.pattern=At(z.pattern||new Float32Array(N).fill(1),pt.pattern,1),z.mark=At(z.mark||new Float32Array(N).fill(1),pt.mark,1),z.furLen=At(z.furLen||new Float32Array(N),pt.furLen,1),z.patternColor=At(z.patternColor||jf(N,[.016,.0105,.0075,1]),pt.patternColor,4),z.surf=At(z.surf||new Float32Array(N*4),pt.surf,4),P=At(P,new Float32Array(pt.nV).fill(1),1),m=Rt,b=g.length}let xt=l.size||1,mt=[...l.warps||[]];xt!==1&&mt.push({type:"scale",k:xt});let H=Of(mt),lt=a,_t=(t.eyeSpecs?t.eyeSpecs(l,a):[]).map(N=>{let Rt=_e(N.spec,N.headOrigin,N.side);return{...N,frame:Rt,scale:1}}),ft=(N,Rt)=>{if(N&&Rt!==1)for(let At=0;At<N.length;At++)N[At]*=Rt};return H&&(Bf(y,_,H),lt=Dl(a,H),_t=_t.map(N=>({...N,frame:{...N.frame,c:H(N.frame.c)},scale:Pf(H,N.frame.c)})),ft(z.pattern,xt),ft(z.mark,xt),ft(z.furLen,Math.pow(xt,.35))),{version:Qy,species:t.id,seed:u.seed,quality:u.quality,params:s_(l),nV:m,pos:y,nrm:_,index:g,skinIndex:Ct,skinWeight:B,comb:z.comb,tint:z.tint,coat:r_(m,z.pattern,z.mark,z.furLen,P),pat:z.patternColor||jf(m,[.016,.0105,.0075,1]),surf:z.surf||new Float32Array(m*4),seamSink:+(tt.sink*xt*1.15).toFixed(6),joints:lt.J,bones:lt.BONES.map(N=>({name:N.name,parent:N.parent,headJ:N.headJ,tailJ:N.tailJ,region:N.region,group:N.group})),refJoints:a.J,eyes:_t.map(N=>({side:N.side,bone:N.bone||"head",c:N.frame.c,x:N.frame.x,y:N.frame.y,z:N.frame.z,scale:N.scale*(xt!==1&&!H?xt:1),spec:N.spec,look:N.look||{}})),prims:o.prims.map(N=>({type:N.type,P:Array.from(N.P),bone:N.bone,group:N.group,part:N.part,carve:N.carve,tag:N.tag,k:N.k})),stats:{nV:m,tris:b/3,prims:o.prims.length,bones:a.BONES.length,weightsMs:Math.round(X-s),coatMs:Math.round(ut-X),...at?{furSlopeShortened:at.shortened,furSlopeMaxCutMm:+(at.maxCut*1e3).toFixed(1)}:{},...tt.samples?{seamMaxMm:+(tt.max*1e3).toFixed(2),seamSinkMm:+(tt.sink*1e3).toFixed(2)}:{},...z.stats||{}}}}function Kf(t,e,n=()=>{}){let i=la(),r=ha(t,e),s=r.reg.jobs.map((o,c)=>(n("mesh "+c),el(t,e,c,r))),a=nl(t,e,s,r,n);return a.stats.buildMs=Math.round(la()-i),a}function n_(t,e,n,i,r){let s=a=>{let o=new Float64Array(n),c=new Float64Array(n),l=new Float64Array(n),u=new Float64Array(n),h=new Float64Array(n);for(let f=0;f<e.length;f+=3){let p=e[f],d=e[f+1],m=e[f+2],b=i[d*3]-i[p*3],y=i[d*3+1]-i[p*3+1],_=i[d*3+2]-i[p*3+2],g=i[m*3]-i[p*3],A=i[m*3+1]-i[p*3+1],k=i[m*3+2]-i[p*3+2],S=.5*Math.hypot(y*k-_*A,_*g-b*k,b*A-y*g),R=i_(a[p],a[d],a[m]),I=Math.max(0,-a[p],-a[d],-a[m]),C=Math.hypot(b,y,_)+Math.hypot(g,A,k);for(let w of[p,d,m])o[w]+=S*R,c[w]+=S,l[w]=Math.max(l[w],I),u[w]+=C,h[w]+=2}return Float32Array.from(o,(f,p)=>{if(!(c[p]>0))return 0;let d=u[p]/h[p];return Math.min(f/c[p],Math.min(1,(l[p]/(.5*d))**2))})};if(t.pattern){let a=s(t.pattern),o=t.patternColor||(t.patternColor=new Float32Array(n*4).map((c,l)=>[.016,.0105,.0075,1][l%4]));for(let c=0;c<n;c++){let l=Math.min(1,Math.max(0,(a[c]-.12)/.43));o[c*4+3]*=l*l*(3-2*l),t.pattern[c]=-1}}if(t.mark&&t.tint){let a=s(t.mark),o=t.tint;for(let c=0;c<n;c++){let l=a[c];for(let u=0;u<3;u++)o[c*4+u]+=(r[u]-o[c*4+u])*l;t.mark[c]=1}}}function i_(t,e,n){let i=(t<0)+(e<0)+(n<0);if(i===0)return 0;if(i===3)return 1;let r,s,a;return i===1?([r,s,a]=t<0?[t,e,n]:e<0?[e,t,n]:[n,t,e],r*r/((r-s)*(r-a))):([r,s,a]=t>=0?[t,e,n]:e>=0?[e,t,n]:[n,t,e],1-r*r/((r-s)*(r-a)))}function r_(t,e,n,i,r){let s=new Float32Array(t*4);for(let a=0;a<t;a++)s[a*4]=e?e[a]:1,s[a*4+1]=n?n[a]:1,s[a*4+2]=i?i[a]:0,s[a*4+3]=r?r[a]:1;return s}function jf(t,e){let n=new Float32Array(t*4);for(let i=0;i<t;i++)n.set(e,i*4);return n}function s_(t){return JSON.parse(JSON.stringify(t,(e,n)=>typeof n=="function"?void 0:n))}function il(t){return a_.map(e=>t[e].buffer)}var Qy,ss,la,a_,rl=qt(()=>{qe();$c();Uf();zf();Ln();de();De();Vf();Xf();Yf();Qy=1,ss={hero:{res:1,shells:40,fins:!0,eyePatches:!0},high:{res:1.3,shells:28,fins:!0,eyePatches:!0},medium:{res:2,shells:16,fins:!1,eyePatches:!1},low:{res:3,shells:8,fins:!1,eyePatches:!1},crowd:{res:4.2,shells:0,fins:!1,eyePatches:!1}};la=()=>typeof performance<"u"?performance.now():Date.now();a_=["pos","nrm","index","skinIndex","skinWeight","comb","tint","coat","pat","surf"]});var Qf={};qn(Qf,{default:()=>c_});function d_(t){let e=(t.coatSeed||0)%100/100,n=l_[e<.45?0:e<.75?1:e<.96?2:3];return{pupil:"bar",lids:"mammal",iris:{inner:bt(n.inner),mid:bt(n.mid),hi:bt(n.hi),outer:bt(n.outer)},sclera:{color:[.55,.5,.45],visible:!1},lidColor:$f(t)?bt(9071202):[.03,.025,.022],pupilSize:[.09,.32]}}var as,o_,Jf,Zf,da,c_,l_,h_,$f,tp=qt(()=>{ra();de();Mo();xf();_f();Be();de();If();rl();as=ia(),o_=E(as.neckBase,$(G(as.occiput,as.neckBase),.15)),Jf=t=>$(G(as.occiput,as.neckBase),t?-.12:-.2),Zf=(t,e)=>{let n=t()*e.reduce((i,[,r])=>i+r,0);for(let[i,r]of e)if(n-=r,n<=0)return i;return e[e.length-1][0]},da={saanen:{salt:158,coats:[["saanen",1]],polled:.4,ear:"erect",roman:0,legs:1,girth:1,horn:11837564},alpine:{salt:746,coats:[["chamoisee",40],["coublanc",25],["toggenburg",20],["britishalpine",15]],polled:.35,ear:"erect",roman:0,legs:1,girth:.98,horn:9072720},pied:{salt:208,coats:[["pied",60],["piedbrown",40]],polled:.3,ear:"erect",roman:.15,legs:.98,girth:1.02,horn:10387544},nubian:{salt:398,coats:[["nubianred",40],["nubiantan",35],["nubianblack",25]],polled:.5,ear:"lop",roman:1,legs:1.06,girth:.97,horn:8020552},boer:{salt:165,coats:[["boer",1]],polled:.05,ear:"lop",roman:.7,legs:.9,girth:1.1,horn:6179898}},c_={id:"goat",name:"Goat",latin:"Capra hircus",group:"hooves",plan:"quadruped",covering:"fur",variants:Object.keys(da),variation(t,e){let n=da[e.variant]?da[e.variant].salt:0,i=Ie(Math.floor(t()*4294967296)^Math.imul(e.seed??1,2654435761)^625341585^Math.imul(n,2246822507)),r=da[e.variant]?e.variant:Zf(i,[["saanen",30],["alpine",30],["pied",20],["nubian",15],["boer",5]]),s=da[r],a=e.sex||(i()<.45?"male":"female"),o=e.age||(i()<.15?"juvenile":"adult"),c=o==="juvenile",l=a==="male"&&!c,u=()=>(i()+i()+i()-1.5)/1.5,h=Zf(i,s.coats),f=i()<s.polled,p=null;f||(c?p={len:.02+.01*i(),base:.008,curve:.2,spread:.12,upright:.3}:l?p={len:.3+.18*i(),base:.024+.006*i(),curve:1.6+.5*i(),spread:.18+.16*i(),upright:.1*i()}:p={len:.14+.1*i(),base:.0125+.0035*i(),curve:.9+.45*i(),spread:.08+.1*i(),upright:.2*i()});let d=r==="nubian"||r==="boer"?.3:.65,m=c?0:l?.12+.1*i():i()<d?.05+.07*i():0,b=(l?1.12:1)*(1+.045*u())*(r==="nubian"?1.04:1)*(c?.58:1);return{sex:a,age:o,size:b,variant:r,coat:h,horns:p,beard:m,wattles:i()<.3,earLift:i(),ear:s.ear,roman:s.roman*(.75+.25*i())*(c?.35:1),udder:a==="female"&&!c?.2+.8*i():0,heavy:l?.7+.3*i():0,mane:l?.4+.6*i():0,shaggy:r==="alpine"&&i()<.25?.4:0,hornColor:s.horn,coatShade:u(),coatLightness:.05*u(),coatSeed:Math.floor(i()*1e6),tierRes:(ss[e.quality]||ss.high).res,minThick:.005,warps:[...c?[{type:"shift",a:o_,b:as.occiput,d:Jf(s.ear==="lop")}]:[],{type:"scaleAbout",c:c?E(Ke,Jf(s.ear==="lop")):Ke,k:(1+.035*u())*(c?1.18:1)*(l?1.06:1),r0:.1,r1:.2},{type:"legs",k:(1+.035*u())*s.legs*(c?1.18:1),top:.46},{type:"length",k:(1+.035*u())*(c?.84:1),z0:-.32,z1:.32},{type:"girth",k:(1+.04*u())*s.girth*(l?1.06:1)*(c?.92:1),cy:.56,z0:-.4,z1:.38}]}},rig:t=>lf(t),sculpt:(t,e,n)=>ff(t,e,n),regions:gf,coat:yf,eyeSpecs:t=>[1,-1].map(e=>({side:e,spec:sa,headOrigin:Ke,bone:"head",look:d_(t)})),motion:Cf,render:t=>({markColor:bt($f(t)?4864308:2367261),strandDensity:1400,clumpDensity:h_(t)?1.1:t.sex==="male"&&t.age!=="juvenile"?1.5:1.6,shellScale:.9,finWidth:.3,matBorders:!0})},l_=[{inner:12095280,mid:14463562,hi:15782532,outer:6965784},{inner:11042620,mid:15258250,hi:16181424,outer:8020016},{inner:7622686,mid:11567672,hi:13934162,outer:4073488},{inner:6189696,mid:10665163,hi:13163234,outer:3819088}],h_=t=>(t.shaggy||0)>.3,$f=t=>["saanen","pied","piedbrown"].includes(t.coat)});function u_(t={}){if(t.lop)return[.05,.15,.136];let e=t.earLen||1,n=[.012,.238,.122],i=[.017*e,.087*e,-.02*e];return[n[0]+i[0],n[1]+i[1],n[2]+i[2]]}function sl(t={}){let e={nose:[0,.2,.191],occiput:[0,.23,.115],neckMid:[0,.205,.097],neckBase:[0,.184,.076],chestMid:[0,.17,.05],thoraxRear:[0,.171,-.003],lumbarMid:di([0,.163,-.052]),lumbosacral:di([0,.135,-.092]),tailBase:di([0,.084,-.146]),scapTopL:[.024,.178,.058],shoulderL:[.036,.126,.1],elbowL:[.05,.076,.064],wristL:[.045,.022,.079],mcpL:[.043,.0075,.094],ftoeL:[.043,.004,.111],hipL:[.031,.125,-.086],kneeL:[.05,.0762,-.0277],hockL:[.044,.0234,-.0981],mtpL:[.044,.0085,-.048],htoeL:[.043,.0045,-.02],snoutBase:[0,.208,.174],jawHinge:[0,.206,.13],jawTip:[0,.185,.171],earBaseL:[.012,.238,.122],earTipL:u_(t)};return Tn(e,"tailBase",[-12,-24,-36],[.016,.016,.014]),e}function ep(t={}){let e=sl(t);return ze({joints:e,unit:.18,headOrigin:Rn,bones:ln({tailSegs:ua,ears:!0,jaw:!0,extra:[["snout","snoutBase","nose","head",{region:"head",group:"snout"}]]}),axial:{points:["nose","occiput","neckMid","neckBase","chestMid","thoraxRear","lumbarMid","lumbosacral","tailBase",...Array.from({length:ua},(n,i)=>"tail"+(i+1))],bones:["head","neck2","neck1","chest","spine3","spine2","spine1","pelvis",...Array.from({length:ua},(n,i)=>"tail"+i)],blend:{1:[-.25,.3,1],2:[-.12,.12],8:[.03,.09]}},limbs:hn({front:{tCore:.9,aCore:.07,aBody:.05,midX:0},hind:t.hindField||{tCore:1,aCore:.12,aBody:.1,midX:.01}}),appendages:[{group:"earL",bone:"earL",blend:[-.06,.08]},{group:"earR",bone:"earR",blend:[-.06,.08]},{group:"snout",bone:"snout",blend:[-.004,.01]}],webTags:["flankfold","thighfront","scapmuscle"]})}var ua,Rn,f_,p_,di,fa=qt(()=>{Ln();fi();ua=3,Rn=[0,.219,.15];f_=.037,p_=t=>{let e=Math.min(1,Math.max(0,(.03-t)/.12));return e*e*(3-2*e)},di=t=>[t[0],t[1]+f_*p_(t[2]),t[2]]});function np(t,e,n={}){let i=e.J,r=n.sex==="female",s=!!n.domestic,a=h=>{let f=T(h.ydir),p=h.lateral||m_,d=T(Kt(p,f));return t.ell({...h,axis:d,up:f,r:[h.r[0],h.r[1],h.r[2]]})};t.ell({tag:"ribcage",bone:"spine3",c:[0,.128,.03],r:[.05,.054,.062],axis:T([0,.35,1]),k:0}),t.ell({tag:"brisket",bone:"chest",c:[0,.09,.066],r:[.035,.054,.036],axis:T([0,-.5,1]),k:.03}),t.ell({tag:"withers",bone:"chest",c:[0,.167,.048],r:[.034,.024,.042],axis:T([0,.35,1]),k:.03}),t.ell({tag:"back",bone:"spine2",c:di([0,.162,-.018]),r:[.046,.03,.06],k:.035}),t.ell({tag:"abdomen",bone:"spine2",c:di([0,.082,-.03]),r:[.05,.062,.06],k:.035}),t.ell({tag:"loin",bone:"spine1",c:di([0,.153,-.062]),r:[.05,.032,.05],axis:T([0,-.55,1]),k:.03}),t.ell({tag:"rump",bone:"pelvis",c:di([0,.092,-.094]),r:[.044,.068,.053],k:.035}),t.ell({tag:"rumpback",bone:"pelvis",c:di([0,.066,-.108]),r:[.04,.04,.04],k:.03}),t.cone({tag:"neck",bone:"neck1",a:[0,.155,.074],b:i.neckMid,ra:.036,rb:.03,k:.03}),t.cone({tag:"neck",bone:"neck2",a:i.neckMid,b:bn([0,0,-.02]),ra:.03,rb:.026,k:.025}),t.ell({tag:"throat",bone:"neck1",c:[0,.145,.1],r:[.03,.03,.03],k:.03}),r&&s&&t.ell({tag:"dewlap",bone:"neck1",c:[0,.14,.114],r:[.024,.02,.018],k:.02});let o={bone:"head"},c=n.headWidth||1;t.ell({...o,tag:"cranium",c:bn([0,.005,-.012]),r:[.0245*c,.024,.031],k:.02}),t.cone({...o,tag:"nasal",a:bn([0,.012,-.002]),b:bn([0,-.009,.031]),ra:.0175*c,rb:.0128,k:.014});for(let h of[1,-1])t.ell({...o,tag:"cheek",c:bn([.0175*h*c,-.02,-.006]),r:[.0145,.0195,.023],k:.016}),t.ell({...o,tag:"brow",c:bn([.0125*h,.013,.002]),r:[.009,.006,.012],k:.01}),t.ell({...o,tag:"jowl",c:bn([.013*h,-.031,-.018]),r:[.013,.013,.017],k:.016});t.ell({...o,tag:"muzzle",c:bn([0,-.019,.023]),r:[.0168,.0158,.0158],k:.012});for(let h of[1,-1])dn(t,pa,Rn,h,{orbit:{r:[.0115,.0095,.006],at:[0,0,.0095],k:.004}});let l={bone:"snout",group:"snout"};for(let h of[1,-1])t.ell({...l,tag:"whisker",c:bn([.0077*h,-.026,.0315]),r:[.0097,.0092,.0095],k:.006}),t.sphere({...l,tag:"nostril",c:bn([.0036*h,-.0185,.0412]),rad:.0013,k:.0012,carve:!0});t.ell({...l,tag:"nose",c:bn([0,-.0185,.0372]),r:[.0064,.005,.0045],axis:T([0,.45,1]),k:.004}),t.cone({...l,tag:"lipcleft",a:bn([0,-.022,.0422]),b:bn([0,-.034,.0378]),ra:.0011,rb:.0013,k:.0015,carve:!0});let u={bone:"jaw",group:"jaw",part:"jaw"};t.cone({...u,tag:"mandible",a:bn([0,-.029,-.012]),b:bn([0,-.032,.021]),ra:.0105,rb:.006,k:0}),t.ell({...u,tag:"chin",c:bn([0,-.0325,.019]),r:[.0066,.0048,.0065],k:.006});for(let h of["L","R"]){let f=h==="L"?1:-1,p=i["earBase"+h],d=i["earTip"+h],m=Math.hypot(d[0]-p[0],d[1]-p[1],d[2]-p[2]),b=T(G(d,p)),y=n.lop?T([-.3*f,0,.9]):T([.75*f,.05,.6]),_=T(G(y,$(b,y[0]*b[0]+y[1]*b[1]+y[2]*b[2]))),g=T(Kt(b,_)),A={bone:"ear"+h,group:"ear"+h,thin:!0},k=n.earWidth||1;t.cone({...A,tag:"earbase",a:Tt(p,d,-.05),b:Tt(p,d,.2),ra:.009,rb:.0085,k:.012}),a({...A,tag:"ear",c:Tt(p,d,.52),ydir:b,lateral:g,r:[.0158*k,.5*m,.0034],k:.01}),a({...A,tag:"earinner",c:E(E(Tt(p,d,.56),$(_,.0036)),$(b,0)),ydir:b,lateral:g,r:[.012*k,.44*m,.0028],k:.003,carve:!0})}for(let h of["L","R"]){let f=h==="L"?1:-1,p=[f,0,0],d=z=>[z[0]*f,z[1],z[2]],m="F"+h,b=i["scapTop"+h],y=i["shoulder"+h],_=i["elbow"+h],g=i["wrist"+h],A=i["mcp"+h],k=i["ftoe"+h];a({tag:"scapmuscle",bone:"scapula"+h,group:m,c:E(Tt(b,y,.5),d([.004,0,0])),ydir:G(y,b),lateral:p,r:[.012,.038,.026],k:.025,bias:.001}),t.cone({tag:"upperarm",bone:"humerus"+h,group:m,a:y,b:_,ra:.016,rb:.012,k:.02}),a({tag:"triceps",bone:"humerus"+h,group:m,c:E(Tt(y,_,.5),[0,0,-.008]),ydir:G(_,y),lateral:p,r:[.012,.028,.014],k:.015}),t.cone({tag:"forearm",bone:"radius"+h,group:m,a:_,b:g,ra:.0105,rb:.0068,k:.004}),a({tag:"forearmmuscle",bone:"radius"+h,group:m,c:Tt(_,g,.28),ydir:G(g,_),lateral:p,r:[.0095,.02,.0105],k:.004}),t.sphere({tag:"wrist",bone:"metacarpus"+h,group:m,c:g,rad:.0072,k:.005}),t.cone({tag:"pastern",bone:"metacarpus"+h,group:m,a:g,b:A,ra:.0068,rb:.0066,k:.005});let S=T(G(k,A));a({tag:"paw",bone:"fpaw"+h,group:m,c:E(E(A,$(S,.004)),[0,-5e-4,0]),ydir:S,lateral:p,r:[.0085,.0125,.0055],k:.005});for(let[z,Q]of[[-.0055,-.002],[-.0019,0],[.0019,0],[.0055,-.002]])t.sphere({tag:"toe",bone:"fpaw"+h,group:m,c:[k[0]+z*f,.004,k[2]-.004+Q],rad:.0036,k:.003});let R="H"+h,I=i["hip"+h],C=i["knee"+h],w=i["hock"+h],X=i["mtp"+h],P=i["htoe"+h];a({tag:"haunch",bone:"femur"+h,group:R,c:E(Tt(I,C,.35),d([.006,.002,-.006])),ydir:G(C,I),lateral:p,r:[.026,.05,.038],k:.03,bias:.001}),a({tag:"thigh",bone:"femur"+h,group:R,c:E(Tt(I,C,.6),d([.008,0,0])),ydir:G(C,I),lateral:p,r:[.019,.034,.026],k:.02}),a({tag:"flankfold",bone:"femur"+h,group:R,c:di(d([.036,.07,-.008])),ydir:[0,.2,.1],lateral:p,r:[.012,.028,.02],k:.025}),a({tag:"haunchlow",bone:"tibia"+h,group:R,c:E(Tt(C,w,.5),d([.002,.012,.008])),ydir:G(w,C),lateral:p,r:[.02,.036,.022],k:.008}),t.sphere({tag:"stifle",bone:"tibia"+h,group:R,c:E(C,d([.002,0,.002])),rad:.011,k:.012}),t.cone({tag:"shin",bone:"tibia"+h,group:R,a:C,b:w,ra:.0115,rb:.0075,k:.005}),a({tag:"calf",bone:"tibia"+h,group:R,c:E(Tt(C,w,.35),d([.002,.006,-.002])),ydir:G(w,C),lateral:p,r:[.012,.03,.014],k:.005}),t.sphere({tag:"heel",bone:"metatarsus"+h,group:R,c:E(w,[0,0,-.005]),rad:.0095,k:.006}),t.cone({tag:"metatarsus",bone:"metatarsus"+h,group:R,a:E(w,[0,-.002,0]),b:X,ra:.0088,rb:.0078,k:.006});let tt=T(G(P,X));a({tag:"hpaw",bone:"hpaw"+h,group:R,c:E(X,$(tt,.01)),ydir:tt,lateral:p,r:[.0095,.0205,.0058],k:.006});for(let[z,Q]of[[-.0055,-.003],[-.0019,0],[.0019,0],[.0055,-.003]])t.sphere({tag:"toe",bone:"hpaw"+h,group:R,c:[P[0]+z*f,.0042,P[2]-.003+Q],rad:.0038,k:.003})}t.cone({tag:"tailroot",bone:"tail0",a:i.tail0,b:i.tail1,ra:.0095,rb:.0105,k:.008});for(let h=1;h<ua;h++)t.cone({tag:"tail",bone:"tail"+h,a:i["tail"+h],b:i["tail"+(h+1)],ra:.011-.002*h,rb:.01-.002*h,k:.006});return t.sphere({tag:"scut",bone:"tail1",c:E(Tt(i.tail1,i.tail2,.6),[0,0,-.003]),rad:.0125,k:.006}),t}var bn,pa,m_,al=qt(()=>{fa();de();De();bn=t=>[t[0]+Rn[0],t[1]+Rn[1],t[2]+Rn[2]],pa={c:[.0172,.001,.0015],r:.0102,back:.0012,yaw:1.1,pitch:.12,lid:.0011,R:.0088,d:.0014,off:0,tilt:8*Math.PI/180,irisZ:.0058,irisR:.0083},m_=[1,0,0]});function g_(t,e,n){let i=1e9;for(let r of Ri.centres)i=Math.min(i,Math.hypot(t-r[0],e-r[1],n-r[2]));return 1-M(Ri.R-Ri.B,Ri.R+Ri.B,i)}function ip(t,e,n){let i=yr.band,r=n.res,s=n.eyePatches?Ri.centres.map(c=>({c,R:Ri.R,B:Ri.B,h:Ri.h*Math.max(1,r)})):[],a=!!e.lop,o=a?(c,l,u)=>Math.max(To(c,l,u),Math.min(Math.abs(c)-.036,u-.1,.16-l)):To;return{jobs:[[{name:"body",part:"body",bmin:[-.1,-.012,-.2],bmax:[.1,.23,.15],h:.00185*r,F:4,clip:(c,l,u)=>o(c,l,u)<i}],[{name:"head",part:"body",bmin:[-.075,a?.09:.12,.07],bmax:[.075,.345,.225],h:.0011*r,F:6,clip:(c,l,u)=>o(c,l,u)>-i,patches:s},{name:"jaw",part:"jaw",bmin:[-.03,.15,.115],bmax:[.03,.215,.2],h:.00105*r,F:6,rigidBone:"jaw"}]],fade(c,l,u,h,f){let p=o(c,l,u);if(h==="body")return 1-M(-i,i,p);if(h==="head"){let d=M(-i,i,p);if(s.length){let m=g_(c,l,u);d*=f?m:1-m}return d}return 1}}}var wo,yr,To,Ri,ol=qt(()=>{fa();al();De();de();wo=sl(),yr=(()=>{let t=T(G(wo.occiput,wo.neckBase));return{c:Tt(wo.neckMid,wo.occiput,.3),d:t,band:.004}})(),To=(t,e,n)=>(t-yr.c[0])*yr.d[0]+(e-yr.c[1])*yr.d[1]+(n-yr.c[2])*yr.d[2],Ri={R:.0135,B:.002,h:45e-5,centres:[1,-1].map(t=>_e(pa,Rn,t).c)}});function b_(t){let e=rp[t.colour||"agouti"]||rp.agouti,n=t.coatWarmth||0,i=t.coatLightness||0,r=a=>{let o=bt(a);return[o[0]*(1+.16*n+i),o[1]*(1+.04*n+i),o[2]*(1-.16*n+i)]},s={};for(let[a,o]of Object.entries(e))s[a]=typeof o=="number"&&a!=="agouti"&&a!=="undercoat"?["belly","tailUnder","earIn","nose","claw"].includes(a)?bt(o):r(o):o;return s}function sp(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,weights:a,nV:o,params:c}=t,{BONES:l,AXIAL:u}=n,h=b_(c),{dominant:f,axialS:p,skinIndex:d,skinWeight:m,limbMember:b}=a,y=a.axialLengths,_=v=>[i[v*3],i[v*3+1],i[v*3+2]],g=v=>[r[v*3],r[v*3+1],r[v*3+2]],A=y[1],k=y[3],S=y[8],R=l.map(v=>/^(scapula|humerus|radius|metacarpus|fpaw|femur|tibia|metatarsus|hpaw)/.test(v.name)),I=l.map(v=>/^(fpaw|hpaw|metacarpus)/.test(v.name)),C=l.map(v=>/^(hpaw|metatarsus)/.test(v.name)),w=e.prims.filter(v=>v.tag==="eyesocket"),X=e.prims.find(v=>v.tag==="nose"),P=e.prims.find(v=>v.tag==="lipcleft"),tt=e.prims.filter(v=>v.tag==="ear"),z=e.forPart("jaw"),Q=e.forPart("body").filter(v=>(v.bone==="head"||v.bone==="snout")&&!v.carve),at=!!c.dutch,ut=c.colour==="white",pt=new Uint8Array(o),Ct=new Float32Array(o),B=new Int16Array(o).fill(-1);for(let v=0;v<o;v++){let O=l[f[v]].name,ot=_(v),nt=-1,Mt=0;for(let Lt=0;Lt<4;Lt++){let Yt=d[v*4+Lt],yt=m[v*4+Lt];R[Yt]&&yt>Mt&&(Mt=yt,nt=Yt)}B[v]=nt,Ct[v]=nt>=0?M(.15,.85,b[v]):0,s[v]===2?pt[v]=6:O.startsWith("ear")?pt[v]=5:O==="snout"?pt[v]=7:p[v]>S+.004&&O.startsWith("tail")?pt[v]=4:p[v]<A+.004||s[v]===1&&To(ot[0],ot[1],ot[2])>.01?pt[v]=2:p[v]<k?pt[v]=1:pt[v]=0,(pt[v]===2||pt[v]>=4)&&(Ct[v]=0)}let xt=(v,O,ot)=>{let nt=G(v,Rn);if(O===5||O===4)return 1;if(O===2||O===6||O===7){let Lt=Math.abs(nt[0])-(.003+.3*Math.max(0,nt[2]+.004));return Math.min(Lt,.024-nt[2],nt[1]+.027)}let Mt=-.02-.25*(.12-v[1])+.003*Math.sin(v[0]*70)-v[2];return B[ot]>=0&&C[B[ot]]&&(Mt=Math.min(Mt,-.072-v[2])),Mt},mt=new Float32Array(o*3),H=new Float32Array(o*4),lt=new Float32Array(o),_t=new Float32Array(o).fill(1),ft=new Float32Array(o).fill(1),U=new Float32Array(o*4),N=new Float32Array(o*4),Rt=bt(x_);for(let v=0;v<o;v++){let O=_(v),ot=g(v),nt=pt[v],Mt=G(O,Rn),Lt=l[f[v]],Yt=Ct[v],yt,Vt,Xt=kt.FUR,vt=1,ht=h.agouti,Nt=h.undercoat,Y;if(nt===5)Y=T(G(Lt.tail,Lt.head));else if(nt===2||nt===6||nt===7)Y=T(E(T(G(Mt,[0,-.018,.05])),[0,-.1,-.5]));else if(nt===4)Y=T(E(T(G(Lt.tail,Lt.head)),[0,.3,-.3]));else{let K=a.segT[v*2]|0,Z=u.points[K],V=u.points[Math.min(K+1,u.points.length-1)];if(Y=T(E(T(G(V,Z)),[0,-.45*Math.abs(ot[0]),0])),Yt>0&&B[v]>=0){let wt=l[B[v]],W=T(G(wt.tail,wt.head));/fpaw|hpaw|metatarsus/.test(wt.name)?W=T(E(W,[0,0,.5])):W=T(E(W,[0,-.3,-.2])),Y=T(E($(Y,1-Yt),$(W,Yt)))}}let st=G(Y,$(ot,zt(Y,ot)));if(ye(st)<1e-4&&(st=Kt(ot,[1,0,0])),st=T(st),mt[v*3]=st[0],mt[v*3+1]=st[1],mt[v*3+2]=st[2],nt===0||nt===1){let K=te(ot[1],-1,1);yt=et(h.low,h.flank,M(-.3,.3,K)),yt=et(yt,h.back,M(.3,.9,K)),yt=et(yt,h.nape,M(.2,.7,K)*(nt===1?1:M(.06,.085,O[2]))*.8);let Z=M(-.1,-.6,ot[1])*M(.14,.07,O[1]),V=M(.03,.08,O[2])*M(.1,.5,ot[2])*M(.15,.08,O[1]);if(yt=et(yt,h.chest,V*.8),yt=et(yt,h.belly,Math.max(Z,M(.35,.8,-ot[1]))),Vt=Dt(.0105,.012,M(.3,-.6,ot[1])),Vt=Math.max(Vt,.012*M(.6,.95,ot[1])),O[2]<-.1&&(Vt+=.002*M(-.1,-.16,O[2])),ht*=1-M(.2,.7,-ot[1]),Yt>0){let wt=et(h.flank,h.belly,M(0,-.8,ot[0]*Math.sign(O[0]||1))*.7),W=B[v]>=0?l[B[v]].name:"",It=Dt(.005,.0105,M(.02,.1,O[1]));/fpaw|hpaw|metacarpus|metatarsus/.test(W)?(wt=et(et(h.feet,h.flank,.35),h.belly,M(0,-.7,ot[1])*.4),It=.006):/radius/.test(W)&&(wt=et(h.feet,h.flank,.5),It=.005),/femur/.test(W)&&(wt=et(yt,wt,M(.08,.03,O[1])),It=Dt(Vt,It,.4)),yt=et(yt,wt,Yt),Vt=Dt(Vt,It,Yt),ht*=1-.6*Yt*(/fpaw|hpaw|metacarpus|metatarsus|radius/.test(W)?1:0)}}else if(nt===4){let K=l[f[v]],Z=T(G(K.tail,K.head)),V=T(Kt([1,0,0],Z)),wt=zt(ot,V);yt=et(h.tailUnder,h.tailTop,M(-.1,.45,-wt)),Vt=.016,ht*=.3}else if(nt===5){let K=O[0]>=0?0:1,Z=tt[K],V=[Z.P[9],Z.P[10],Z.P[11]],wt=[Z.P[6],Z.P[7],Z.P[8]],W=[Z.P[3],Z.P[4],Z.P[5]],It=[Z.P[0],Z.P[1],Z.P[2]],D=G(O,It),F=zt(D,wt)/Z.P[13],it=zt(D,W)/Z.P[12],St=1-Math.hypot(F,it),q=zt(ot,V)*Math.sign(zt(V,[O[0]>=0?1:-1,0,0])||1),rt=M(.1,.5,zt(ot,V))*M(.02,.12,St);yt=et(h.earOut,h.earIn,rt),Vt=Dt(.0022,9e-4,rt),rt>.6&&(Xt=ut||c.colour==="black"?kt.FUR:kt.FUR),F>.1&&(vt=Math.min(vt,(St-.035)*.03+.003*(1-M(.1,.6,F)))),c.colour!=="agouti"&&(vt=1),ht*=.5*(1-rt)}else{yt=h.face;let K=(W,It)=>Math.exp(-(((Math.abs(Mt[0])-W[0])/It[0])**2+((Mt[1]-W[1])/It[1])**2+((Mt[2]-W[2])/It[2])**2));yt=et(yt,h.cheek,K([.017,-.02,-.005],[.01,.012,.02]));let Z=0;for(let W of w){let It=Gt.dist(W,O[0],O[1],O[2]);Z=Math.max(Z,M(.0055,.0015,Math.abs(It)))}yt=et(yt,h.eyeRing,Z*.6);let V=K([.006,-.03,.036],[.009,.006,.014]),wt=nt===6?.9:M(-.028,-.036,Mt[1])*M(-.2,-.7,ot[1]);yt=et(yt,h.belly,te(Math.max(V*.7,wt),0,1)),yt=et(yt,h.nape,M(-.02,-.04,Mt[2])*M(0,.6,ot[1])*.6),Vt=Dt(.0045,.0028,M(0,.035,Mt[2])),Math.abs(Mt[0])>.016&&Mt[1]<-.005&&(Vt=Math.max(Vt,.0055)),ht*=.7;for(let W of w){let It=Gt.dist(W,O[0],O[1],O[2]);Math.abs(It)<.0022&&(vt=Math.min(vt,Math.abs(It)-9e-4)),Math.abs(It)<9e-4?(Xt=kt.DARK_SKIN,Vt=0):Math.abs(It)<.0025&&(Vt=Math.min(Vt,.001))}if(X&&Gt.dist(X,O[0],O[1],O[2])<9e-4&&Mt[2]>.0355&&Mt[1]>-.024&&(Xt=kt.NOSE,yt=h.nose,Vt=0),P){let W=Gt.dist(P,O[0],O[1],O[2]);W<.0012&&(vt=Math.min(vt,W-8e-4),Vt=Math.min(Vt,8e-4))}nt===7&&(Vt=Math.min(Vt,.0032)),s[v]!==2?Gt.evalList(z,O[0],O[1],O[2])<6e-4&&(Xt=kt.MOUTH,yt=[.3,.12,.12],Vt=0):Gt.evalList(Q,O[0],O[1],O[2])<0&&(Xt=kt.MOUTH,yt=[.3,.12,.12],Vt=0)}at&&(ft[v]=xt(O,nt,v));let j=pe(O[0]*40,O[1]*40,O[2]*40,3)-.5;yt=[yt[0]*(1+.14*j),yt[1]*(1+.12*j),yt[2]*(1+.09*j)],H[v*4]=yt[0],H[v*4+1]=yt[1],H[v*4+2]=yt[2],H[v*4+3]=Xt,lt[v]=Xt===kt.FUR?Vt:0,_t[v]=vt,U[v*4]=Rt[0],U[v*4+1]=Rt[1],U[v*4+2]=Rt[2],U[v*4+3]=at?1:0,N[v*4]=0,N[v*4+1]=0,N[v*4+2]=te(ht,0,1),N[v*4+3]=Nt}let At=a.neighbors,Ft=new Float32Array(o);for(let v=0;v<2;v++){for(let O=0;O<o;O++){let ot=At[O];if(!ot.length||H[O*4+3]>0){Ft[O]=lt[O];continue}let nt=0;for(let Mt of ot)nt+=lt[Mt];Ft[O]=.5*lt[O]+.5*nt/ot.length}lt.set(Ft)}return{comb:mt,tint:H,pattern:ft,mark:_t,furLen:lt,patternColor:U,surf:N,region:pt}}var rp,x_,ap=qt(()=>{fa();ol();qe();de();Be();rp={agouti:{back:8219734,flank:9271906,low:10784890,nape:10250818,face:9665630,cheek:10259052,eyeRing:13615782,earOut:9075300,earRim:3878948,earIn:13214099,chest:10124892,belly:15262422,tailTop:4076586,tailUnder:16052974,feet:11048830,nose:9334370,claw:6970448,agouti:1,undercoat:.6},fawn:{back:12618316,flank:13145434,low:14067820,nape:13933144,face:13408092,cheek:13803622,eyeRing:15257764,earOut:12355664,earRim:9068082,earIn:14198936,chest:13935722,belly:15786696,tailTop:11565632,tailUnder:16051420,feet:14729360,nose:13145222,claw:14208188,agouti:.15,undercoat:.35},black:{back:2893862,flank:3156776,low:3748655,nape:3090726,face:3156776,cheek:3353898,eyeRing:3748655,earOut:2893862,earRim:1841432,earIn:8020576,chest:3156776,belly:4077363,tailTop:1710103,tailUnder:2893604,feet:2762018,nose:3812908,claw:2762276,agouti:0,undercoat:.2},white:{back:15526112,flank:15657698,low:15789284,nape:15526112,face:15657698,cheek:15789286,eyeRing:15920872,earOut:15262426,earRim:14998738,earIn:15251632,chest:15789284,belly:16052974,tailTop:15657698,tailUnder:16184560,feet:15789284,nose:14196896,claw:15525082,agouti:0,undercoat:.1}},x_=15921386});function ma(t){return t._rb||(t._rb={twitchPh:0,twitchRate:2.2,twitchAmp:1,twitchT:0,ear:[{sw:0,target:0,tNext:.5,v:0},{sw:0,target:0,tNext:1.3,v:0}],earLift:[0,0],earLen:[void 0,void 0],earNear:[!0,!0],idleT:7+t.rand()*6,thumpAfter:0,flee:null,scan:1}),t._rb}function M_(t,e){let n=ma(t),i=t.P,r=t.cfg,s=t.bone.snout,a=1-i.eyelid;n.twitchPh+=e*be*n.twitchRate;let o=Math.pow(Math.max(0,Math.sin(n.twitchPh)),2)*n.twitchAmp*a*(t.lod>=2?0:1);if(s&&o>1e-4){let u=Ut().setFromMatrixPosition(s.matrixWorld);ti.setFromRotationMatrix(s.matrixWorld);let h=Ut(1,0,0).applyQuaternion(ti),f=Ut(0,1,0).applyQuaternion(ti).multiplyScalar(-.0012*o*r.s);s.matrixWorld.compose(u.add(f),Ce(h,-.2*o).multiply(ti),cp)}if(!r.hasEars)return;let c=!!t.params.lop,l=1-L(.5,3,t.speed/r.sq);for(let u=0;u<2;u++){let h=n.ear[u],f=u===0?"L":"R",p=u===0?1:-1,d=u===0?t.bone.earL:t.bone.earR;if(!d)continue;h.tNext-=e,h.tNext<=0&&(h.tNext=(1+t.rand()*3)/(.6+.4*n.scan),h.target=t.rand()<.3?0:(t.rand()-.3)*1*p);let m=h.target*l*(1-i.earFlat)*a*(c?.12:1)*n.scan,b=13;if(h.v+=(b*b*(m-h.sw)-2*b*h.v)*e,h.sw+=h.v*e,Math.abs(h.sw)<1e-4&&n.earLift[u]<1e-4&&!n.earNear[u])continue;let y=Ut().setFromMatrixPosition(d.matrixWorld);ti.setFromRotationMatrix(d.matrixWorld);let _=Ut(0,1,0).applyQuaternion(ti);ti.premultiply(Ce(_,h.sw));let g=n.earLen[u]??(n.earLen[u]=t.J["earBase"+f].distanceTo(t.J["earTip"+f])),A=Ut(0,1,0).applyQuaternion(ti),k=Ut(1,0,0).applyQuaternion(ti),S=0;n.earNear[u]=y.y-t.terrainH(y.x,y.z)<g+.03*r.s;for(let R=0;R<3&&n.earNear[u];R++){let I=Ut().copy(y).addScaledVector(A,g*(R===0?1:.6));R&&I.addScaledVector(k,(R===1?1:-1)*.02*r.s);let C=t.terrainH(I.x,I.z)+.014*r.s;I.y<C&&(S=Math.max(S,Math.asin(Zt((C-I.y)/I.distanceTo(y),0,1))*1.15))}if(n.earLift[u]+=(S-n.earLift[u])*(1-Math.exp(-e*25)),n.earLift[u]>1e-4){let R=Ut().crossVectors(A,Ut(0,1,0));R.lengthSq()>1e-8&&ti.premultiply(Ce(R.normalize(),n.earLift[u]))}d.matrixWorld.compose(y,ti,cp)}}function v_(t,e,n){let i=n.engine,r=ma(i),s=i.cfg,a=i.speed/s.sq;t.tailGround=0,t.tailSide=0;let o=s.pelvis.hh-(s.pelvis.y-s.yH),c=(1-Zt(t.dropH,0,1))*(1-t.groundW);t.dropH+=op*s.s/Math.max(1e-4,s.yH-o)*c,r.sitting=(r.sitting??1)+(c*(1-L(0,.08,a)*t.gaitW)-(r.sitting??1))*(1-Math.exp(-e*4));let l=r.sitting;if(t.fwd+=y_/s.unit*l,t.flex+=__*Math.min(l,c),!r.seated){r.seated=!0;let b=op*s.s;i.hipY.reset(i.hipY.x-b),i.height.reset(i.height.x-b*s.zS/(s.zS-s.zH)),i.pitch.reset(i.pitch.x+Math.atan2(b,s.zS-s.zH))}let u=L(.3,1.1,Math.abs(t.roll));t.earFlat=Math.max(t.earFlat,u);let h=n.postures.reduce((b,y)=>y.name==="death"?Math.max(b,y.w):b,0),f=Math.max(L(.4,1,Math.abs(t.roll)),h);t.headLimp=$t(t.headLimp,1,f),t.headRoll*=1-f,t.headYaw*=1-.7*f,t.headW>0&&(t.headPos.y+=.014*s.s*u),t.headW*=1-.5*f;let p=L(.08,1.6,a)*t.gaitW,d=L(1.5,6,a)*t.gaitW;t.dropH-=.25*p+.08*d+.05*L(0,.15,a)*t.gaitW,t.dropF+=.45*p,t.neckReach+=(.004*p+.003*d)/s.unit,t.headYaw-=.75*Zt(i.yawRate*.22,-.4,.4),t.headRaise-=(.004*p+.002*d)/s.unit,r.twitchT-=e,r.twitchT<=0&&(r.twitchT=.8+i.rand()*2.5,r.twitchAmp=i.rand()<.2?0:.6+.5*i.rand(),r.twitchRate=1.6+i.rand()*1.4),r.twitchRate+=($t(r.twitchRate,4.5,p)-r.twitchRate)*.1,r.scan=$t(1,1.6,t.lookW>0&&t.look?.5:0);let m=r.flee;if(m&&(m.t+=e,m.t>=m.dur?r.flee=null:(m.next-=e,m.next<=0&&(m.side=-m.side,m.next=.3+i.rand()*.35),i.wantSpeed=Math.max(i.wantSpeed,m.speed*s.sq*L(0,.3,m.t)),i.wantHeading=m.h0+m.side*m.amp*L(.2,.6,m.t))),n.oneshots.some(b=>!b.stopping&&b.name!=="eat"&&b.name!=="drink"&&b.name!=="hit"))for(let b of n.oneshots)(b.name==="eat"||b.name==="drink")&&(b.stopping=!0);if(r.thumpAfter>0&&(r.thumpAfter-=e,r.thumpAfter<=0&&(!Ao(n)&&i.speed<.05&&i.legs.every(b=>b.state==="stance")?n.play("thump"):Ao(n)||(r.thumpAfter=.1))),i.idleVariants!==!1&&n.idle.w>.98&&!Ao(n)&&!i.input.look&&!i.input.follow){if(r.idleT-=e,r.idleT<=0){r.idleT=6+i.rand()*9;let b=i.rand();b<.35?n.play("groom"):b<.6?n.play("periscope"):b<.7?n.play("thump"):r.twitchAmp=1.2}}else Ao(n)&&(r.idleT=Math.max(r.idleT,3))}function cl(t){return{kind:"oneshot",airborne:!0,fade:.1,start(r,s){let a=s.engine,o=a.cfg,c=o.s;r.run=L(.8,2.5,a.speed/o.sq),r.tc=$t(t.crouch,.16,r.run)*o.sq;let l=(r.opts.height??t.height)*c*$t(1,.6,r.run);r.vy=Math.sqrt(2*9.81*l),r.T=2*r.vy/9.81;let u=(r.opts.distance??t.distance)*c;if(r.opts.target){let h=r.opts.target;u=Zt(Math.hypot(h.x-a.pos.x,h.z-a.pos.z),.05*c,u*2.5)}r.vh=Math.max(a.speed,$t(u/r.T,a.speed,r.run)),r.tp=Math.min(.08*o.sq,r.tc*.6),r.LD=$t(.42,.2,r.run)*o.sq,r.L0=r.vy*r.tp/2,r.phase="crouch",r.dur=1/0,r.side=r.opts.side??(a.rand()<.5?-1:1),r.A=[0,1,2,3].map(()=>new Wt),r.Bp=[0,1,2,3].map(()=>new Wt),r.end=[0,1,2,3].map(()=>new Wt),r.last=[0,1,2,3].map(()=>new Wt)},update(r,s,a){r.dt=s;let o=a.engine,c=o.cfg;if(r.phase==="crouch"&&r.t>=r.tc){r.phase="air",r.tAir=r.t;{let u=Math.max(0,r.t-s-(r.tc-r.tp));r.L0=u<=r.tp?r.vy*u*u/(2*r.tp):r.vy*(r.tp/2+u-r.tp)}o.takeOff(r.vy,r.vh),r.run>.5&&(o.phase=(-o.gait.f*r.T%1+1)%1);let l=Ut().copy(o.pos).addScaledVector(o.forward(o.heading,Ut()),r.vh*r.T);for(let u=0;u<4;u++){let h=o.legs[u].def;if(r.A[u].copy(o.legs[u].contact),u===0&&(r.P0=o.pos.clone(),r.Pl=l.clone(),r.F=o.forward(o.heading,new Wt)),o.bodyToWorld(h.cx*h.s,0,h.cz,o.heading,l,r.Bp[u]),r.run>.5){let f=o.gait,p=Math.min(o.speed*f.D/f.f*.5,h.leadMax);h.front||r.Bp[u].addScaledVector(o.forward(o.heading,Ut()),p)}r.Bp[u].y=o.terrainH(r.Bp[u].x,r.Bp[u].z)}}return r.phase==="land"&&r.t-r.tLand>r.LD?!0:(r.phase==="air"&&r.t-r.tAir>3&&o.touchDown(),!1)},onLand(r,s){r.phase="land",r.tLand=r.t;let a=s.engine;r.run<.5&&(a.speed*=.3),a.hipY.v*=.25,a.shY.v*=.5;for(let o=0;o<4;o++)r.end[o].copy(r.last[o])},apply(r,s,a,o){let c=o.engine,l=c.cfg,u=l.s,h=a.t;if(a.phase==="crouch"){let y=L(0,a.tc,h)*(1-a.run*.7)*s;x(r,"dropF",.2,y),x(r,"dropH",.03+.1*t.crouchH,y),x(r,"earFlat",.25,y);let _=L($t(.2,0,a.run)*a.tc,.9*a.tc,h)*s,g=Zt(h-(a.tc-a.tp),0,a.tp),A=a.vy*g*g/(2*a.tp);for(let S=0;S<4;S++)r.legs[S].target.copy(c.legs[S].contact),S<2&&(r.legs[S].target.y+=A*t.follow[0]),fe(r,S,"reach",1,_);x(r,"pitch",.22*t.pitch*(1-.5*a.run),_),x(r,"gaitW",0,_),x(r,"legGait",0,_);let k=Zt(h-(a.tc-a.tp),0,a.tp);r.lift+=a.vy*k*k/(2*a.tp)*s,a.run<.5&&k>0&&(c.speed=Math.max(c.speed,a.vh*(k/a.tp)));return}r.lift+=a.L0*s*(a.phase==="land"?1-L(0,.7*a.LD,h-a.tLand):1);let f=(h-a.tAir+(a.dt||1/60))/a.T,p=s,d=0;a.phase==="land"&&(d=L(0,.7*a.LD,h-a.tLand));let m=a.phase==="land"?1-L(.3*a.LD,.95*a.LD,h-a.tLand):1;x(r,"gaitW",0,p*m),x(r,"legGait",0,p*m);for(let y=0;y<4;y++){let _=r.legs[y],g=a.phase==="land"?e(a,c,y,d):i(a,c,y,f,n(a,c)+a.L0*(1-L(.55,.95,f)));_.target.copy(g),a.phase==="air"&&a.last[y].copy(g),fe(r,y,"reach",1,p*m)}let b=Zt(f,0,1);if(a.phase==="air"){if(x(r,"pitch",$t(.22,-.2,L(.05,.95,b))*t.pitch*(1-.5*a.run),p),x(r,"earFlat",.45,p),x(r,"tailLift",.5,p),t.twist){let y=Math.sin(os*b)*a.side;x(r,"bend",.45*y,p),x(r,"roll",.3*Math.sin(be*b)*a.side,p),x(r,"headYaw",-.4*y,p)}}else{let y=(h-a.tLand)/a.LD,_=Math.sin(os*Math.min(1,y*1.5))*(1-y)*s;x(r,"dropF",.2,_),x(r,"dropH",-.09*(1-L(0,1,y)),s)}}};function e(r,s,a,o){let c=Ut().copy(r.end[a]).sub(r.Pl).add(s.pos).addScaledVector(r.F,s.speed*(r.dt||.016666666666666666));return c.y=r.end[a].y,c.lerp(s.legs[a].contact,o)}function n(r,s){if(!s.air.active)return 0;let a=s.air.t+(r.dt||1/60);return Math.max(0,r.vy*a-4.905*a*a)}function i(r,s,a,o,c){let l=a<2,u=s.cfg.s,h=r.A[a],f=r.Bp[a];if(r.run>.5){let g=Ut().copy(s.legs[a].contact);g.y+=c*(l?t.follow[0]:t.follow[1]*L(0,.3,o));let A=s.legs[a].def,k=(l?s.fr.shC.y:s.fr.hipC.y)-(l?.62:.55)*A.len;return g.y=ja(g.y,k,.05*s.cfg.k),g}let p=Zt(o,0,1),d=Ut().copy(r.P0).lerp(r.Pl,p),m=l?L(0,.9,o):L(.3,1,o),b=Ut().subVectors(h,r.P0).lerp(Ut().subVectors(f,r.Pl),m),y=Ut().copy(d).add(b);l?y.addScaledVector(r.F,t.reachF*u*Math.sin(os*m)):y.lerp(Ut().copy(h),1-L(.08,.5,o));let _=Math.sin(os*Zt(m,0,1))*(l?t.arcF:t.arcH)*u;if(y.y=$t(h.y,f.y,m)+c*(l?t.follow[0]:t.follow[1]*L(0,.3,o))+_,t.twist&&!l){let g=s.legs[a].def,A=s.left(s.heading,Ut());y.addScaledVector(A,r.side*.05*u*Math.sin(os*Zt(o,0,1))*(g.s>0?1:.8))}return y}}var op,y_,__,ti,cp,os,Ao,Eo,S_,w_,lp,T_,A_,E_,k_,R_,C_,hp,dp=qt(()=>{Kn();ai();gi();op=.031,y_=.034,__=.15,ti=new we,cp=new Wt(1,1,1),os=Math.PI;Ao=t=>t.postures.length>0||t.oneshots.some(e=>!e.stopping);Eo=(t,e,n,i=0)=>{x(t,"dropF",-n,e),i&&x(t,"pitch",i,e)},S_={kind:"oneshot",fade:.35,start(t){t.dur=t.opts.loop?1/0:t.opts.duration??4.2},update(t){return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=s.s,o=n.t,c=e*L(0,.5,o);x(t,"gaitW",0,e),x(t,"legGait",0,e),Eo(t,c,.35,.02),x(t,"dropH",-.02,c);let l=.5-.5*Math.cos(o*be*1.1);x(t,"headPitch",.9+.3*l,c),x(t,"headRaise",-.03/s.unit,c),x(t,"lookW",0,c),x(t,"earFlat",.15,c);let u=r.forward(r.heading,Ut()),h=r.left(r.heading,Ut()),f=c*L(.25,.7,o);for(let p=0;p<2;p++){let d=p===0?1:-1,m=Ut().copy(r.fr.shC).addScaledVector(u,(.05-.008*l)*a).addScaledVector(h,d*.012*a);m.y+=(-.012+.008*l)*a,t.legs[p].target.lerp(m,f/Math.max(.001,t.legs[p].reach+f)),fe(t,p,"reach",1,f)}x(t,"jaw",.14*Math.max(0,Math.sin(o*be*2.2))*(1-l),c),x(t,"jawOmega",25,c)}},w_={kind:"oneshot",fade:.45,start(t,e){t.dur=t.opts.loop?1/0:t.opts.duration??3.2;let n=e.engine,i=n.heading+(n.rand()-.5)*1.6,r=8*n.cfg.s;t.look=t.opts.target?t.opts.target.clone():new Wt(n.pos.x+Math.sin(i)*r,n.pos.y+.35*n.cfg.s,n.pos.z+Math.cos(i)*r)},update(t){return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=n.t,a=e*L(0,.6,s),o=a*(1-L(n.dur-.8,n.dur-.15,s)),c=Math.min(a,e*L(.004*r.cfg.k,.03*r.cfg.k,r.shY.x)+o);x(t,"gaitW",0,e),x(t,"legGait",0,e),Eo(t,o,2.3,.1),x(t,"dropH",-.8,o);for(let l=0;l<2;l++)fe(t,l,"tuck",1,c),t.legs[l].extend=.35;x(t,"headRaise",.012/r.cfg.unit,a),x(t,"headPitch",-.15,a),r.input.look||(t.look=n.look,x(t,"lookW",1,a)),x(t,"earFlat",0,a),x(t,"breathRate",1.5,a)}},lp=[.45,.95],T_={kind:"oneshot",fade:.2,start(t){t.dur=1.45,t.hit=[!1,!1]},update(t,e,n){let i=n.engine;return lp.forEach((r,s)=>{if(!t.hit[s]&&t.t>=r+.12){t.hit[s]=!0;for(let a of[2,3])i.emit("footstep",{foot:i.legs[a].def.key,position:i.legs[a].plant.clone(),speed:0,strength:1,thump:!0})}}),t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=r.cfg.s,a=n.t;x(t,"gaitW",0,e),x(t,"legGait",0,e),x(t,"dropF",-.2,e),x(t,"tailLift",.9,e),x(t,"headRaise",.008/r.cfg.unit,e);let o=0;for(let l of lp)o=Math.max(o,L(l-.14,l,a)*(1-L(l+.04,l+.12,a)));let c=e*L(.15,.35,a)*(1-L(1.1,1.35,a));for(let l of[2,3]){let u=r.legs[l],h=Ut().copy(u.plant);h.y+=.022*s*o,h.addScaledVector(r.forward(r.heading,Ut()),-.01*s*o),t.legs[l].target.copy(h),fe(t,l,"reach",1,c)}x(t,"pitch",.05*o,e)}},A_={kind:"posture",fadeIn:.7,fadeOut:.6,apply(t,e,n,i){let r=i.engine;x(t,"gaitW",0,e),x(t,"legGait",0,e),Eo(t,e,.9,.04),x(t,"dropH",.015,e),fe(t,0,"sit",1,e),fe(t,1,"sit",1,e),x(t,"headRaise",.01/r.cfg.unit,e),x(t,"headPitch",-.08,e),x(t,"earFlat",0,e)}},E_={kind:"posture",fadeIn:1.3,fadeOut:1,apply(t,e,n,i){He.lie.apply(t,e,n,i);let r=L(.8,2.5,n.t)*e;x(t,"headRaise",-.012/i.engine.cfg.unit,r),x(t,"headPitch",.25,r),x(t,"earFlat",.85,r),x(t,"earTwitch",.3,r),x(t,"eyelid",1,L(1.5,3,n.t)*e),x(t,"breathRate",.5,r),x(t,"breathAmp",1.3,r),x(t,"lookW",0,r),x(t,"tailIdle",.1,r)}},k_={kind:"oneshot",fade:.2,start(t,e){let n=e.engine,i=ma(n);t.dur=t.opts.duration??3;let r=n.heading;t.opts.from&&(r=Math.atan2(n.pos.x-t.opts.from.x,n.pos.z-t.opts.from.z)),t.opts.heading!==void 0&&(r=t.opts.heading),i.flee={t:0,dur:t.dur,h0:r,side:n.rand()<.5?-1:1,next:.35,amp:.7,speed:t.opts.speed??(n.cfg.gears.bound||3*n.cfg.sq)/n.cfg.sq}},update(t,e,n){return t.t>=t.dur?(ma(n.engine).flee=null,!0):!1},apply(t,e){x(t,"earFlat",.8,e),x(t,"tailLift",.6,e)}},R_={kind:"oneshot",fade:.15,needsStand:!0,start(t,e){let n=e.engine;t.dur=1.55,t.hit=!1,t.run=L(.8,2.5,n.speed/n.cfg.sq),t.target=t.opts.target?t.opts.target.clone():null},update(t,e,n){let i=n.engine;if(!t.hit&&t.t>=.5){t.hit=!0;let r=i.legs[0].contact.clone().lerp(i.legs[1].contact,.5),s=t.target?t.target.clone().sub(i.pos).setY(0).normalize():i.forward(i.heading,new Wt);i.emit("attackHit",{position:r,direction:s,style:"box"})}if(t.hit&&!t.bit&&t.t>=1.12){t.bit=!0;let r=new Wt().copy(i.cfg.mouthLocal).applyQuaternion(i.headPose.quaternion).add(i.headPose.position);i.emit("attackHit",{position:r,direction:i.forward(i.heading,new Wt),style:"bite"})}return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=s.s,o=n.t,c=1-n.run;n.target&&(t.look=n.target,x(t,"lookW",1,e)),x(t,"earFlat",1,e*L(0,.12,o)),x(t,"earTwitch",0,e);let l=L(0,.28,o)*(1-L(.8,1.15,o))*e*c,u=L(.95,1.12,o)*(1-L(1.2,1.5,o))*e;x(t,"gaitW",0,l),x(t,"legGait",0,l),Eo(t,l,1.5,.05),x(t,"dropH",-.25,l);for(let d=0;d<2;d++)fe(t,d,"tuck",1,l),t.legs[d].extend=.25;let h=r.forward(r.heading,Ut()),f=r.left(r.heading,Ut()),p=Ut().copy(r.fr.shC);for(let d=0;d<2;d++){let b=Math.pow(Math.sin(os*Zt((o-(d===0?.35:.55))/.24,0,1)),2)*l,y=Ut().copy(p).addScaledVector(h,.1*a).addScaledVector(f,(d===0?1:-1)*.012*a);y.y+=.01*a,n.target&&y.lerp(Ut().copy(n.target).setY(Math.max(n.target.y,y.y)),.2),t.legs[d].target.lerp(y,b/Math.max(.001,t.legs[d].reach+b)),fe(t,d,"reach",1,b)}x(t,"fwd",.03*a/s.unit,u),x(t,"neckReach",.012*a/s.unit,u),x(t,"jaw",.5,e*L(.98,1.08,o)*(1-L(1.12,1.2,o))),x(t,"jawOmega",30,e)}},C_={...ue.hit,kind:"oneshot",start(t,e){t.opts={...t.opts,strength:(t.opts.strength??1)*.5},ue.hit.start(t,e),e.engine.rand()<.6&&(ma(e.engine).thumpAfter=1)},apply(t,e,n){let i=n.t,r=L(0,.09,i)*Math.exp(-Math.max(0,i-.09)*5.5)*e;x(t,"roll",n.lx*.16,r),x(t,"bend",-n.lx*.25,r),x(t,"pitch",n.lz*.08,r),x(t,"dropF",.18,r),x(t,"dropH",.012,r),t.headLocal.set(n.lx*.06,.02,n.lz*.06-.03),x(t,"headLocalW",1,r),x(t,"headYaw",-n.lx*.35,r),x(t,"headPitch",-.15,r),x(t,"earFlat",1,e*(1-L(.4,.75,i))),x(t,"eyelid",.7,r),x(t,"tailLift",.6,r)}},hp={pose:M_,update:v_,actions:{hop:cl({height:.08,distance:.35,crouch:.12,crouchH:0,arcF:.02,arcH:.02,reachF:.03,follow:[.8,.55],pitch:1,twist:!1}),jump:cl({height:.4,distance:.7,crouch:.2,crouchH:.2,arcF:.03,arcH:.03,reachF:.03,follow:[.93,.8],pitch:1.3,twist:!1}),binky:cl({height:.22,distance:.12,crouch:.14,crouchH:.1,arcF:.03,arcH:.03,reachF:.01,follow:[.9,.75],pitch:.4,twist:!0}),groom:S_,periscope:w_,thump:T_,flee:k_,attack:R_,hit:C_,sit:A_,sleep:E_,death:{...He.death,kind:"posture",fadeOut:2}}}});var _r,up,fp=qt(()=>{dp();_r=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s}),up={unit:.3,maxSpeed:8,moveCrouch:0,stride:{bob:1,bobSpring:!0,roll:0,vary:0,brake:0,gallop:0},accel:[9,16],decel:14,turnRate:5.5,latAccelMax:22,gears:{shuffle:.25,halfbound:1.2,bound:3.5},gallopBlend:[1.2,4],flexBlend:[.3,1.5],hooks:hp,gaits:[_r("shuffle",0,1.3,.74,[.44,.6,0,0],{liftF:.018,liftH:.02,bobF:.004,bobH:.01,flex:.04,lat:0,fold:-.2,heel:10,tail:.1,drop:0}),_r("shuffle",.35,1.7,.62,[.46,.6,0,0],{liftF:.024,liftH:.028,bobF:.006,bobH:.016,flex:.06,lat:0,fold:-.2,heel:14,tail:.2,drop:0}),_r("halfbound",.7,2.2,.34,[.5,.62,0,0],{liftF:.035,liftH:.045,bobF:.012,bobH:.02,flex:.1,lat:0,fold:-.2,heel:18,tail:.4,drop:-.012}),_r("halfbound",1.8,2.8,.26,[.46,.58,0,0],{liftF:.045,liftH:.055,bobF:.016,bobH:.024,flex:.13,lat:0,fold:-.2,heel:22,tail:.6,drop:-.02}),_r("bound",3.2,3.4,.2,[.44,.54,0,0],{liftF:.055,liftH:.06,bobF:.018,bobH:.026,flex:.17,lat:0,fold:-.2,heel:25,tail:.85,drop:-.022}),_r("bound",6.5,4,.16,[.42,.52,0,0],{liftF:.06,liftH:.065,bobF:.02,bobH:.028,flex:.2,lat:0,fold:-.2,heel:25,tail:1,drop:-.024}),_r("bound",10,4.4,.14,[.42,.52,0,0],{liftF:.065,liftH:.07,bobF:.02,bobH:.03,flex:.22,lat:0,fold:-.2,heel:25,tail:1,drop:-.026})],feet:{front:{type:"digitigrade",curl:50,contact:.5,flex:4,lead:.15,liftBehind:.8,retract:.8,elbowDown:.4},hind:{type:"digitigrade",curl:40,contact:.55,retract:.8,liftBehind:.25,plantRest:!0,restTilt:6}},stance:{width:1,gallopWidth:.85,sprawl:0,crouch:0,scuff:[6,12,0]},body:{chest:{y:.105,hh:.068,hw:.053},pelvis:{y:.11,hh:.05,hw:.075},mid:{y:.095,hh:.06,hw:.07},back:.045},head:{carriage:[[0,0,0,0],[.7,-.008,.006,.08],[3,-.015,.012,.12],[8,-.02,.018,.15]],stab:[[0,0],[.5,.15],[1.5,.2],[4,.25],[8,.3]],neckBend:40,neckPivot:.5,yaw:.55,pitchUp:.4,pitchDown:.5},tail:{carriage:[[0,[-12,-24,-36]],[.7,[-10,-18,-26]],[2.5,[-8,12,35]],[5,[-2,28,60]]],stiffness:2.2,sway:0,flick:.4,wag:0,swish:0,curl:0,balance:0,radius:[.014,.012]},ears:{mobility:.7,speedFlatten:.9,flattenSpeeds:[1.5,7],twitch:1.5,prick:.6},breath:{rate:.8,amp:.02,pant:!1,heatSpeed:8},actions:{attack:{style:"bite-lunge"},eat:{style:"graze",dropF:.1,dropH:0,pitch:1.6},drink:{dropF:.12,dropH:0,pitch:1.6},jump:{height:.45,distance:1},idle:{shift:.35,restep:!1},sit:{},lie:{},sleep:{style:"curl"}}}});var gp={};qn(gp,{EYE_ALBINO:()=>mp,EYE_LOOK:()=>pp,default:()=>L_});function I_(t,e){let n=e.sex||(t()<.5?"male":"female"),i=e.age||"adult",r=i==="juvenile",s=()=>(t()+t()+t()-1.5)/1.5,a=()=>2*t()-1,o=e.variant||"wild";o==="domestic"&&(o=["agouti-domestic","fawn","black","white","dutch","lop"][Math.floor(t()*6)]);let c=o!=="wild",l=o==="lop",u={wild:"agouti","agouti-domestic":"agouti",fawn:"fawn",black:"black",white:"white",dutch:t()<.6?"black":"agouti",lop:["agouti","fawn","black","white"][Math.floor(t()*4)]}[o]||"agouti",h=(c?1.06+.08*s():1+.07*a())*(n==="male"?1.01:.99);r&&(h*=.58);let f=(c?.92:1)*(1+.07*s())*(r?.78:1);return{sex:n,age:i,size:h,variant:o,colour:u,domestic:c,lop:l,dutch:o==="dutch",earLen:f,earWidth:(l?1.25:1)*(1+.05*s()),headWidth:(c?1.06:1)*(n==="male"?1.03:1)*(r?1.06:1),minThick:.0011,warps:[{type:"legs",k:1+.04*s()-(r?.04:0),top:.08},{type:"length",k:1+.03*s()-(c?.03:0)-(r?.06:0),z0:-.12,z1:.07},{type:"girth",k:1+.06*s()+(c?.05:0),cy:.12,z0:-.15,z1:.1},{type:"scaleAbout",c:Rn,k:(n==="male"?1.02:.99)*(1+.02*s())*(r?1.2:1)*(c?1.03:1),r0:.035,r1:.075}],coatWarmth:1.1*a(),coatLightness:.12*a(),coatSeed:Math.floor(t()*1e6)}}var L_,pp,mp,xp=qt(()=>{fa();al();ol();ap();fp();L_={id:"rabbit",name:"European rabbit",latin:"Oryctolagus cuniculus",group:"paws",plan:"quadruped",covering:"fur",variation:I_,rig:t=>ep(t),sculpt:(t,e,n)=>np(t,e,n),regions:ip,coat:sp,eyeSpecs:t=>[1,-1].map(e=>({side:e,spec:pa,headOrigin:Rn,bone:"head",look:t.colour==="white"?mp:pp})),motion:up,render:{markColor:[.018,.014,.011],strandDensity:1500,clumpDensity:1.2,shellScale:1,finWidth:.45}},pp={pupil:"round",lids:"mammal",iris:{inner:[.02,.011,.006],mid:[.045,.024,.012],hi:[.1,.06,.03],outer:[.012,.007,.004]},sclera:{color:[.03,.02,.015],visible:!1},lidColor:[.05,.035,.028],pupilSize:[.45,.62]},mp={pupil:"round",lids:"mammal",iris:{inner:[.55,.12,.14],mid:[.75,.42,.44],hi:[.9,.6,.6],outer:[.6,.3,.32]},sclera:{color:[.6,.35,.35],visible:!1},lidColor:[.75,.5,.48],pupilSize:[.35,.5]}});function bp(){let t=[];return[{y:-.0092,len:.046,down:-.06,n:4},{y:-.0112,len:.055,down:0,n:5},{y:-.0132,len:.056,down:.06,n:5},{y:-.0152,len:.05,down:.13,n:4},{y:-.017,len:.038,down:.2,n:4}].forEach((n,i)=>{for(let r=0;r<n.n;r++){let s=.0105+r*.0024+i*6e-4,a=.0068-r*7e-4-Math.abs(i-2)*5e-4;t.push({p:[a,n.y,s],len:n.len*(1-.17*r),down:n.down,fwd:-.15+.16*r,row:i,col:r})}}),t}function Mp(){let t=[Mr];for(let e of bp()){let n=yp(e,1),i=_p(1);for(let r of[.5,1])t.push(E(E(e.p,$(n,e.len*r)),$(i,e.len*.14*r*r)))}return t}function vp({rig:t,params:e,Q:n,model:i}){if(!n||n.shells<=0)return null;let r=i.prims.filter(I=>(I.bone==="head"||I.bone==="snout")&&!I.carve&&I.part==="body"),s=e.colour==="albino"||e.colour==="hooded",a=bt(2761760),o=bt(15130838),c=n.res<=1.35?6:4,l=3,u=[],h=[],f=[],p=[],d=[],m=[],b=bp(),y=(e.coatSeed||1)>>>0,_=()=>(y=Math.imul(y^y>>>15,739982445)+2654435769>>>0,y/4294967296);for(let I of["L","R"]){let C=I==="L"?1:-1,w=t.BONE["whisker"+I].index;for(let X of b){let P=Xl(r,Xe([X.p[0]*C,X.p[1],X.p[2]])),tt=yp(X,C),z=_p(C),Q=X.len*(e.whisker||1)*(.92+.16*_()),at=s?o:_()<(X.col<2?.7:.45)?a:o,ut=[],pt=[];for(let B=0;B<=c;B++){let xt=B/c;ut.push(E(E(P,$(tt,Q*xt)),$(z,Q*.14*xt*xt))),pt.push(T(E(tt,$(z,.28*xt))))}let Ct=u.length/3;for(let B=0;B<=c;B++){let xt=B/c,mt=pt[B],H=12e-5*(1-xt)+2e-5*xt,lt=Kt(mt,[0,1,0]);Math.hypot(...lt)<1e-4&&(lt=Kt(mt,[1,0,0])),lt=T(lt);let _t=Kt(mt,lt);for(let ft=0;ft<l;ft++){let U=ft/l*Math.PI*2,N=E($(lt,Math.cos(U)),$(_t,Math.sin(U)));u.push(...E(ut[B],$(N,H))),h.push(...N),p.push(...mt),d.push(w,0,0,0),m.push(at)}}for(let B=0;B<c;B++)for(let xt=0;xt<l;xt++){let mt=Ct+B*l+xt,H=Ct+B*l+(xt+1)%l,lt=mt+l,_t=H+l;f.push(mt,H,lt,H,_t,lt)}}}let g=u.length/3,A=new Float32Array(g*4),k=new Float32Array(g*4),S=new Float32Array(g*4);for(let I=0;I<g;I++){let C=m[I];A.set([C[0],C[1],C[2],kt.KERATIN],I*4),k.set([.7,0,0,0],I*4)}let R=new Float32Array(g*4);for(let I=0;I<g;I++)R[I*4]=1;return{nV:g,pos:new Float32Array(u),nrm:new Float32Array(h),index:new Uint32Array(f),skinIndex:new Uint16Array(d),skinWeight:R,comb:new Float32Array(p),tint:A,pattern:new Float32Array(g).fill(1),mark:new Float32Array(g).fill(1),furLen:new Float32Array(g),patternColor:S,surf:k}}var Ci,Mr,yp,_p,ko=qt(()=>{vr();Be();de();Ci=[.0055,-.0125,.0155],Mr=[.045,-.013,.03];yp=(t,e)=>T([.8*e,-t.down*.7,.55+t.fwd]),_p=t=>T([.25*t,-.35,-.9])});function Sp(t,e,n,i,r){let s=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=Math.min(Math.hypot(...s),(n+i)*.999),o=s.map(f=>f/Math.hypot(...s)),c=(n*n-i*i+a*a)/(2*a),l=Math.sqrt(Math.max(0,n*n-c*c)),u=r.map((f,p)=>f-o[p]*(r[0]*o[0]+r[1]*o[1]+r[2]*o[2])),h=Math.hypot(...u);return u=u.map(f=>f/h),[0,1,2].map(f=>t[f]+o[f]*c+u[f]*l)}function ll(t={}){let e=t.tail||1,n=t.ear||1,i={nose:Xe([0,-.0125,.0235]),occiput:Xe([0,.004,-.026]),neckMid:Pe([0,.058,.034]),neckBase:Pe([0,.06,.019]),chestMid:Pe([0,.07,0]),thoraxRear:Pe([0,.062,-.03]),lumbarMid:Pe([0,.064,-.055]),lumbosacral:Pe([0,.066,-.071]),tailBase:Pe([0,.047,-.087]),scapTopL:Pe([.013,.066,.008]),shoulderL:Pe([.0175,.048,.033]),wristL:[.019,.0065,.029],mcpL:[.019,.0042,.037],ftoeL:[.0195,.0018,.047],hipL:Pe([.018,.054,-.055]),hockL:[.0235,.0062,-.042],mtpL:[.024,.0045,-.015],htoeL:[.0245,.0018,-.002],snoutBase:Xe([0,-.009,.012]),jawHinge:Xe([0,-.011,-.012]),jawTip:Xe([0,-.0215,.0175]),earBaseL:Xe([.0115,.009,-.0195]),earTipL:Xe([.0115+.0085*n,.009+.0185*n,-.0195-.0045*n]),whiskerBaseL:Xe(Ci),whiskerTipL:Xe(Mr)};return i.elbowL=Sp(i.shoulderL,i.wristL,.028,.029,[.1,0,-1]),i.kneeL=Sp(i.hipL,i.hockL,.036,.041,[.12,0,1]),Tn(i,"tailBase",[-52,-45,-32,-19,-10,-4,-1.5,0,0,0,0,1],[.0145,.0148,.015,.0155,.016,.016,.016,.016,.016,.016,.016,.0155].map(r=>r*e)),i}function Tp(t={}){let e=ll(t);return ze({joints:e,unit:F_/.76,headOrigin:Cn,bones:ln({tailSegs:Sr,ears:!0,jaw:!0,extra:[["snout","snoutBase","nose","head",{region:"head",group:"snout"}],["whisker{S}","whiskerBase{S}","whiskerTip{S}","head",{region:"head",group:"whisk{S}"}]]}),axial:{points:["nose","occiput","neckMid","neckBase","chestMid","thoraxRear","lumbarMid","lumbosacral","tailBase",...Array.from({length:Sr},(n,i)=>"tail"+(i+1))],bones:["head","neck2","neck1","chest","spine3","spine2","spine1","pelvis",...Array.from({length:Sr},(n,i)=>"tail"+i)],blend:{1:[-.2,.3,2.5],2:[-.12,.12]},bodyTail:0},limbs:hn({front:t.frontField||{tCore:.9,aCore:.07,aBody:.05,midX:0},hind:t.hindField||{tCore:1,aCore:.12,aBody:.1,midX:.01}}),appendages:[{group:"earL",bone:"earL",blend:[-.03,.05]},{group:"earR",bone:"earR",blend:[-.03,.05]},{group:"snout",bone:"snout",blend:[-.004,.01]}],webTags:["flankfold","thighfront","scapmuscle"]})}var Sr,F_,le,wp,Cn,Xe,Pe,vr=qt(()=>{Ln();fi();ko();Sr=12,F_=.075,le=1.12,wp=.006,Cn=[0,.06+wp,.077],Xe=t=>[Cn[0]+t[0]*le,Cn[1]+t[1]*le,Cn[2]+t[2]*le],Pe=t=>[t[0],t[1]+wp,t[2]<.019?.019+(t[2]-.019)*.92:t[2]]});function Ep(t,e,n={}){let i=e.J,r=n.sex==="male",s=b=>{let y=T(b.ydir),_=b.lateral||Ap,g=T(Kt(_,y));return t.ell({...b,axis:g,up:y,r:[b.r[0],b.r[1],b.r[2]]})};t.ell({tag:"ribcage",bone:"spine3",c:Pe([0,.048,-.006]),r:[.0265,.022,.034*.92],axis:T([0,.25,1]),k:0}),t.ell({tag:"brisket",bone:"chest",c:Pe([0,.037,.02]),r:[.018,.02,.02*.92],axis:T([0,-.4,1]),k:.012}),t.ell({tag:"withers",bone:"chest",c:Pe([0,.056,.006]),r:[.019,.011,.022*.92],axis:T([0,.3,1]),k:.018}),t.ell({tag:"back",bone:"spine2",c:Pe([0,.052,-.037]),r:[.029,.016,.035*.92],axis:T([0,.15,1]),k:.022}),t.ell({tag:"abdomen",bone:"spine2",c:Pe([0,.045,-.036]),r:[.031,.021,.037*.92],k:.022}),t.ell({tag:"loin",bone:"spine1",c:Pe([0,.055,-.054]),r:[.029,.018,.029*.92],axis:T([0,-.5,1]),k:.02}),t.ell({tag:"rump",bone:"pelvis",c:Pe([0,.046,-.067]),r:[.028,.0195,.027*.92],k:.02}),t.ell({tag:"rumpback",bone:"pelvis",c:Pe([0,.045,-.079]),r:[.021,.017,.018*.92],k:.012}),r&&t.ell({tag:"scrotum",bone:"pelvis",c:Pe([0,.03,-.084]),r:[.012,.012,.011*.92],k:.008}),t.cone({tag:"neck",bone:"neck1",a:Pe([0,.047,.018]),b:i.neckMid,ra:.019,rb:.0155,k:.012}),t.cone({tag:"neck",bone:"neck2",a:i.neckMid,b:Xe([0,-.001,-.014]),ra:.0155,rb:.0135,k:.01}),t.ell({tag:"throat",bone:"neck1",c:Pe([0,.041,.037]),r:[.014,.012,.016*.92],k:.012});let a={bone:"head"},o=n.headWidth||1,c=n.muzzle||1,l=b=>Xe([b[0],b[1],b[2]>.004?.004+(b[2]-.004)*c:b[2]]);t.ell({...a,tag:"cranium",c:Xe([0,5e-4,-.0125]),r:[.0108*o*le,.0098*le,.0165*le],k:.008}),t.cone({...a,tag:"nasal",a:Xe([0,.0015,-.004]),b:l([0,-.0075,.0185]),ra:.0082*o*le,rb:.0041*le,k:.006});for(let b of[1,-1])t.ell({...a,tag:"cheek",c:Xe([.0072*b*o,-.0095,-.0085]),r:[.0058*le,.0074*le,.0105*le],k:.007}),t.ell({...a,tag:"brow",c:Xe([.0062*b,.0052,5e-4]),r:[.004*le,.0028*le,.0065*le],k:.004}),t.ell({...a,tag:"jowl",c:Xe([.0058*b,-.0135,-.016]),r:[.0056*le,.0064*le,.0085*le],k:.007});t.ell({...a,tag:"muzzle",c:l([0,-.0098,.0095]),r:[.0058*o*le,.0064*le,.009*le],k:.005});for(let b of[1,-1])dn(t,hl(n),Cn,b,{orbit:{r:[.0036*le,.003*le,.0018*le],at:[0,0,.0028*le],k:.0014}});let u={bone:"snout",group:"snout"};for(let b of[1,-1])t.ell({...u,tag:"whisker",c:l([.0037*b,-.0124,.0148]),r:[.0041*le,.0042*le,.0062*le],k:.003}),t.sphere({...u,tag:"nostril",c:l([.0014*b,-.0113,.0238]),rad:5e-4*le,k:5e-4,carve:!0});t.ell({...u,tag:"nose",c:l([0,-.0112,.0222]),r:[.0027*le,.0021*le,.002*le],axis:T([0,.5,1]),k:.002}),t.cone({...u,tag:"lipcleft",a:l([0,-.0142,.0222]),b:l([0,-.0168,.0196]),ra:4e-4*le,rb:7e-4*le,k:6e-4,carve:!0});let h={bone:"jaw",group:"jaw",part:"jaw"};t.cone({...h,tag:"mandible",a:Xe([0,-.0145,-.012]),b:l([0,-.0178,.0135]),ra:.0055*le,rb:.0032*le,k:0}),t.ell({...h,tag:"chin",c:l([0,-.0188,.0128]),r:[.0034*le,.0026*le,.0036*le],k:.002});let f={bone:"head",group:"teeth",part:"uteeth"},p={bone:"jaw",group:"teeth",part:"lteeth"};for(let b of[1,-1])t.cone({...f,tag:"incisor",a:l([8e-4*b,-.0146,.0178]),b:l([8e-4*b,-.0167,.0177]),ra:58e-5*le,rb:5e-4*le,k:0}),t.cone({...p,tag:"incisor",a:l([72e-5*b,-.019,.0146]),b:l([72e-5*b,-.0172,.0164]),ra:5e-4*le,rb:43e-5*le,k:0});for(let b of["L","R"]){let y=b==="L"?1:-1,_=i["earBase"+b],g=i["earTip"+b],A=Math.hypot(g[0]-_[0],g[1]-_[1],g[2]-_[2]),k=T(G(g,_)),S=T([.55*y,.05,.85]),R=T(G(S,$(k,zt(S,k)))),I=T(Kt(k,R)),C={bone:"ear"+b,group:"ear"+b,thin:!0},w=n.earWidth||1;t.cone({...C,tag:"earbase",a:Tt(_,g,-.15),b:Tt(_,g,.18),ra:.0042,rb:.0036,k:.004}),s({...C,tag:"ear",c:Tt(_,g,.5),ydir:k,lateral:I,r:[.0086*w,.52*A,.0015],k:.003}),s({...C,tag:"earinner",c:E(Tt(_,g,.52),$(R,.0017)),ydir:k,lateral:I,r:[.0073*w,.45*A,.0013],k:.001,carve:!0})}let d=(b,y,_,g,A,k,S,R)=>{let I=T([A[0]-g[0],0,A[2]-g[2]]);for(let[C,w,X,P]of S){let tt=C*Math.PI/180*k,z=T([I[0]*Math.cos(tt)+I[2]*Math.sin(tt),0,-I[0]*Math.sin(tt)+I[2]*Math.cos(tt)]),Q=[g[0]+z[0]*.0012+Math.sin(tt)*.0018,g[1]+3e-4,g[2]+z[2]*.0012],at=[Q[0]+z[0]*w,P??X*.9,Q[2]+z[2]*w];t.cone({tag:"toe",bone:y,group:b,a:Q,b:at,ra:X,rb:X*.78,k:6e-4}),t.sphere({tag:"pad",bone:y,group:b,c:[at[0]-z[0]*8e-4,X*.85,at[2]-z[2]*8e-4],rad:X*.95,k:5e-4}),t.cone({tag:"claw",bone:y,group:b,a:[at[0]-z[0]*4e-4,X*1.05,at[2]-z[2]*4e-4],b:[at[0]+z[0]*R,3e-4,at[2]+z[2]*R],ra:X*.55,rb:15e-5,k:3e-4})}};for(let b of["L","R"]){let y=b==="L"?1:-1,_=[y,0,0],g=Ct=>[Ct[0]*y,Ct[1],Ct[2]],A="F"+b,k=i["scapTop"+b],S=i["shoulder"+b],R=i["elbow"+b],I=i["wrist"+b],C=i["mcp"+b],w=i["ftoe"+b];s({tag:"scapmuscle",bone:"scapula"+b,group:A,c:E(Tt(k,S,.5),g([.002,0,0])),ydir:G(S,k),lateral:_,r:[.0065,.016,.012],k:.01,bias:5e-4}),t.cone({tag:"upperarm",bone:"humerus"+b,group:A,a:S,b:R,ra:.0075,rb:.0055,k:.008}),s({tag:"triceps",bone:"humerus"+b,group:A,c:E(Tt(S,R,.55),[0,0,-.003]),ydir:G(R,S),lateral:_,r:[.0055,.011,.0065],k:.006}),t.cone({tag:"forearm",bone:"radius"+b,group:A,a:R,b:I,ra:.0044,rb:.0024,k:.002}),s({tag:"forearmmuscle",bone:"radius"+b,group:A,c:Tt(R,I,.3),ydir:G(I,R),lateral:_,r:[.0038,.008,.0042],k:.002}),t.sphere({tag:"wrist",bone:"metacarpus"+b,group:A,c:I,rad:.0025,k:.0015});let X=T(G(C,I));s({tag:"palm",bone:"metacarpus"+b,group:A,c:E(Tt(I,C,.55),[0,-4e-4,0]),ydir:X,lateral:_,r:[.0032,.0062,.0018],k:.0015}),d(A,"fpaw"+b,I,C,w,y,[[-38,.0056,78e-5],[-11,.0078,8e-4],[10,.0082,8e-4],[34,.0068,76e-5]],.0017),t.sphere({tag:"toe",bone:"metacarpus"+b,group:A,c:E(I,g([-.0026,-.002,.004])),rad:.0011,k:6e-4});let P="H"+b,tt=i["hip"+b],z=i["knee"+b],Q=i["hock"+b],at=i["mtp"+b],ut=i["htoe"+b];s({tag:"haunch",bone:"femur"+b,group:P,c:E(Tt(tt,z,.4),g([.004,.002,-.004])),ydir:G(z,tt),lateral:_,r:[.013,.021,.018],k:.012,bias:5e-4}),s({tag:"thigh",bone:"femur"+b,group:P,c:E(Tt(tt,z,.65),g([.004,-.002,0])),ydir:G(z,tt),lateral:_,r:[.009,.014,.011],k:.008}),s({tag:"flankfold",bone:"femur"+b,group:P,c:Pe(g([.023,.042,-.03])),ydir:[0,.3,.1],lateral:_,r:[.006,.013,.011],k:.01}),t.sphere({tag:"stifle",bone:"tibia"+b,group:P,c:E(z,g([.001,0,.001])),rad:.0052,k:.005}),t.cone({tag:"shin",bone:"tibia"+b,group:P,a:z,b:Q,ra:.0052,rb:.0027,k:.002}),s({tag:"calf",bone:"tibia"+b,group:P,c:E(Tt(z,Q,.35),g([8e-4,.0015,-.0022])),ydir:G(Q,z),lateral:_,r:[.0045,.011,.0055],k:.002}),t.sphere({tag:"heel",bone:"metatarsus"+b,group:P,c:E(Q,[0,-8e-4,-.001]),rad:.0028,k:.0015});let pt=T(G(at,Q));s({tag:"sole",bone:"metatarsus"+b,group:P,c:E(Tt(Q,at,.55),[0,-6e-4,0]),ydir:pt,lateral:_,r:[.0034,.0148,.0019],k:.0015}),d(P,"hpaw"+b,Q,at,ut,y,[[-40,.0058,85e-5,8e-4],[-15,.0098,9e-4],[2,.0108,9e-4],[18,.0102,9e-4],[40,.0086,86e-5]],.0018)}let m=b=>.0042*Math.pow(1-b/(Sr+1.5),.85)*(n.tailThick||1);t.cone({tag:"tailroot",bone:"tail0",a:Tt(i.tail0,i.tail1,-.3),b:i.tail1,ra:.0062,rb:m(1),k:.008});for(let b=1;b<Sr;b++){let y=i["tail"+b],_=i["tail"+(b+1)],g=m(b),A=b===Sr-1?8e-4:m(b+1);t.cone({tag:"tail",bone:"tail"+b,a:y,b:_,ra:g,rb:A,k:6e-4});let k=G(_,y),S=Math.hypot(...k);t.ell({tag:"tailcore",bone:"tail"+b,c:Tt(y,_,.5),axis:T(k),up:T(Kt(T(k),Ap)),r:[g*.6,g*.6,S*.62],k:6e-4,thin:!0})}return t}var Ji,hl,Ap,dl=qt(()=>{vr();de();De();Ji={c:[.0092*le,8e-4*le,0],r:.0039,back:-2e-4,yaw:1.05,pitch:.14,lid:35e-5,R:.0036,d:3e-4,off:0,tilt:6*Math.PI/180,irisZ:.0022,irisR:.0034},hl=(t={})=>t.juv?{...Ji,r:Ji.r*1.08,R:Ji.R*1.08,irisZ:Ji.irisZ*1.08,irisR:Ji.irisR*1.08}:Ji,Ap=[1,0,0]});function N_(t,e,n){let i=1e9;for(let r of Ii.centres)i=Math.min(i,Math.hypot(t-r[0],e-r[1],n-r[2]));return 1-M(Ii.R-Ii.B,Ii.R+Ii.B,i)}function Ip(t,e,n){let i=n.res,r=Tr.band*Math.max(1,i/2.6),s=n.eyePatches?Ii.centres.map(l=>({c:l,R:Ii.R,B:Ii.B,h:Ii.h*Math.max(1,i)})):[],a=i<2.5,o=i<2.5,c=[[{name:"body",part:"body",bmin:[-.055,-.006,-.3],bmax:[.055,.15,.08],h:.00103*i,F:4,clip:(l,u,h)=>ga(l,u,h)<r&&(!a||kp(l,u,h)<ls)&&(!o||h>wr-cs)}],[{name:"head",part:"body",bmin:[-.04,.026,.035],bmax:[.04,.108,.114],h:62e-5*i,F:6,clip:(l,u,h)=>ga(l,u,h)>-r,patches:s},{name:"jaw",part:"jaw",bmin:[-.013,.032,.053],bmax:[.013,.062,.106],h:55e-5*i,F:6,rigidBone:"jaw"}]];if(a){let l=[];for(let[u,h]of Object.entries(Rp))for(let f of[1,-1]){let p=f>0?h.x0:-h.x1,d=f>0?h.x1:-h.x0;l.push({name:"foot"+u+(f>0?"L":"R"),part:"body",bmin:[p,-.004,h.z0],bmax:[d,Co+.004,h.z1],h:5e-4*i,F:6,clip:(m,b,y)=>kp(m,b,y)>-ls})}c.push(l)}if(o&&c[0].push({name:"tail",part:"body",bmin:[-.02,-.004,-.32],bmax:[.02,.05,wr+.004],h:7e-4*i,F:4,clip:(l,u,h)=>h<wr+cs}),i<2.5){let l=22e-5*Math.min(i,1.6);c.push([{name:"uteeth",part:"uteeth",bmin:[-.004,.042,.09],bmax:[.004,.056,.106],h:l,F:4,rigidBone:"head"},{name:"lteeth",part:"lteeth",bmin:[-.004,.04,.088],bmax:[.004,.052,.104],h:l,F:4,rigidBone:"jaw"}])}return{jobs:c,fade(l,u,h,f,p){let d=ga(l,u,h);if(f==="body"){let m=1-M(-r,r,d);return a&&Cp(l,h)&&(m*=1-M(-ls,ls,Co-u)),o&&(m*=M(wr-cs,wr+cs,h)),m}if(f==="head"){let m=M(-r,r,d);if(s.length){let b=N_(l,u,h);m*=p?b:1-b}return m}return f==="tail"?1-M(wr-cs,wr+cs,h):f.startsWith("foot")?M(-ls,ls,Co-u):1}}}var Ro,Tr,ga,wr,cs,Co,ls,Rp,Cp,kp,Ii,ul=qt(()=>{vr();dl();De();de();Ro=ll(),Tr=(()=>{let t=T(G(Ro.occiput,Ro.neckBase));return{c:Tt(Ro.neckMid,Ro.occiput,.5),d:t,band:.003}})(),ga=(t,e,n)=>(t-Tr.c[0])*Tr.d[0]+(e-Tr.c[1])*Tr.d[1]+(n-Tr.c[2])*Tr.d[2],wr=-.104,cs=.002,Co=.0105,ls=.0018,Rp={F:{x0:.006,x1:.036,z0:.012,z1:.058},H:{x0:.006,x1:.04,z0:-.058,z1:.01}},Cp=(t,e)=>{let n=Math.abs(t);for(let i of Object.values(Rp))if(n>i.x0&&n<i.x1&&e>i.z0&&e<i.z1)return!0;return!1},kp=(t,e,n)=>Cp(t,n)?Co-e:-1,Ii={R:.0056,B:8e-4,h:2e-4,centres:[1,-1].map(t=>_e(Ji,Cn,t).c)}});function U_(t){let e=Lp[t.colour]||Lp.agouti,n=t.coatWarmth||0,i=t.coatLightness||0,r=["belly","earSkin","earIn","feet","nose","claw","tailUnder"],s=o=>{let c=bt(o);return[c[0]*(1+.12*n+i),c[1]*(1+.03*n+i),c[2]*(1-.12*n+i)]},a={};for(let[o,c]of Object.entries(e))o==="agouti"||o==="undercoat"?a[o]=c:a[o]=t.colour==="albino"||t.colour==="hooded"||r.includes(o)?bt(c):s(c);if(t.juv&&t.colour!=="albino"&&t.colour!=="hooded")for(let o of["back","flank","low","head","cheek"]){let c=a[o],l=(c[0]+c[1]+c[2])/3;a[o]=et(c,[l,l,l*1.03],.35)}return a}function Fp(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,regionNames:a,weights:o,nV:c,params:l}=t,{BONES:u,AXIAL:h}=n,f=U_(l),{dominant:p,axialS:d,skinIndex:m,skinWeight:b,limbMember:y}=o,_=o.axialLengths,g=vt=>[i[vt*3],i[vt*3+1],i[vt*3+2]],A=vt=>[r[vt*3],r[vt*3+1],r[vt*3+2]],k=_[1],S=_[3],R=_[8],I=u.map(vt=>/^(scapula|humerus|radius|metacarpus|fpaw|femur|tibia|metatarsus|hpaw)/.test(vt.name)),C=u.map(vt=>/^(fpaw|hpaw|metacarpus|metatarsus)/.test(vt.name)),w=e.prims.filter(vt=>vt.tag==="eyesocket"),X=e.prims.find(vt=>vt.tag==="nose"),P=e.prims.find(vt=>vt.tag==="lipcleft"),tt=e.prims.filter(vt=>vt.tag==="ear"),z=e.prims.filter(vt=>vt.tag==="claw"),Q=e.forPart("jaw"),at=e.forPart("body").filter(vt=>(vt.bone==="head"||vt.bone==="snout")&&!vt.carve),ut=l.colour==="hooded",pt=l.colour==="albino",Ct=a.map(vt=>vt==="uteeth"||vt==="lteeth"),B=a.map(vt=>vt==="jaw"),xt=a.map(vt=>vt==="head"),mt=new Uint8Array(c),H=new Float32Array(c),lt=new Int16Array(c).fill(-1);for(let vt=0;vt<c;vt++){let ht=u[p[vt]].name,Nt=g(vt),Y=-1,st=0;for(let j=0;j<4;j++){let K=m[vt*4+j],Z=b[vt*4+j];I[K]&&Z>st&&(st=Z,Y=K)}lt[vt]=Y,H[vt]=Y>=0?M(.15,.85,y[vt]):0,Ct[s[vt]]?mt[vt]=3:B[s[vt]]?mt[vt]=6:ht.startsWith("ear")?mt[vt]=5:ht==="snout"?mt[vt]=7:d[vt]>R+.003&&ht.startsWith("tail")?mt[vt]=4:d[vt]<k+.002||xt[s[vt]]&&ga(Nt[0],Nt[1],Nt[2])>.006?mt[vt]=2:d[vt]<S?mt[vt]=1:mt[vt]=0,(mt[vt]===2||mt[vt]>=3)&&(H[vt]=0)}let _t=(vt,ht,Nt,Y)=>{if(Nt===2||Nt===5||Nt===6||Nt===7){if(l.blaze){let wt=$(G(vt,Cn),1/le),W=Math.abs(wt[0])-(.0012+.16*Math.max(0,wt[2]+.012))*l.blaze;if(wt[1]>-.02)return te(-W,-.004,.004)*(wt[2]>-.014?1:-1)-(wt[2]>-.014?0:.004)}return-.006}if(Nt===4)return .006;let j=.004+.3*(vt[1]-.04)+.0012*Math.sin(vt[0]*700)-vt[2];H[Y]>.5&&lt[Y]>=0&&/radius|metacarpus|fpaw/.test(u[lt[Y]].name)&&(j=Math.max(j,.003)),ht[1]<-.3&&(j=Math.max(j,-.002+(.03-vt[1])*.4));let K=.0085*(1+.15*Math.sin(vt[2]*180))*M(-.095,-.075,vt[2])+.002,Z=M(.1,.5,ht[1]),V=Z>0?Math.abs(vt[0])-K*Z:.01;return j=Math.min(j,V),te(j,-.006,.006)},ft=new Float32Array(c*3),U=new Float32Array(c*4),N=new Float32Array(c),Rt=new Float32Array(c).fill(1),At=new Float32Array(c).fill(1),Ft=new Float32Array(c*4),v=new Float32Array(c*4),O=bt(l.hoodColour||D_),ot=bt(13934672),nt=bt(15653032),Mt=l.juv?.75:1;for(let vt=0;vt<c;vt++){let ht=g(vt),Nt=A(vt),Y=mt[vt],st=$(G(ht,Cn),1/le),j=u[p[vt]],K=H[vt],Z,V,wt=kt.FUR,W=1,It=f.agouti,D=f.undercoat,F=0,it=0,St=0,q;if(Y===5)q=T(G(j.tail,j.head));else if(Y===2||Y===6||Y===7||Y===3)q=T(E(T(G(st,[0,-.008,.026])),[0,-.1,-.5]));else if(Y===4)q=T(G(j.tail,j.head));else{let J=o.segT[vt*2]|0,gt=h.points[J],dt=h.points[Math.min(J+1,h.points.length-1)];if(q=T(E(T(G(dt,gt)),[0,-.5*Math.abs(Nt[0]),0])),K>0&&lt[vt]>=0){let Ot=u[lt[vt]],Et=T(G(Ot.tail,Ot.head));C[lt[vt]]?Et=T(E(Et,[0,0,.4])):Et=T(E(Et,[0,-.3,-.2])),q=T(E($(q,1-K),$(Et,K)))}}let rt=G(q,$(Nt,zt(q,Nt)));if(ye(rt)<1e-4&&(rt=Kt(Nt,[1,0,0])),rt=T(rt),ft[vt*3]=rt[0],ft[vt*3+1]=rt[1],ft[vt*3+2]=rt[2],Y===3){wt=kt.KERATIN,V=0,F=.8;let J=s[vt]>=0&&a[s[vt]]==="uteeth"?M(-.016,-.019,st[1]):M(-.019,-.0165,st[1]);Z=pt?et(ot,nt,.5):et(ot,nt,J*.6)}else if(Y===0||Y===1){let J=te(Nt[1],-1,1);Z=et(f.low,f.flank,M(-.35,.2,J)),Z=et(Z,f.back,M(.25,.85,J));let gt=M(-.2,-.55,Nt[1])*M(.045,.02,ht[1]),dt=M(0,.03,ht[2])*M(.2,.6,Nt[2])*M(.045,.02,ht[1]);if(Z=et(Z,f.belly,te(Math.max(gt,dt*.8,M(.4,.8,-Nt[1])),0,1)),V=Dt(.0068,.0095,M(-.4,.3,Nt[1])),V=Math.max(V,.0115*M(.5,.95,Nt[1])*M(.02,-.02,ht[2])+.0098*M(.5,.95,Nt[1])*M(-.02,.02,ht[2])),V=Dt(V,.0055,M(-.3,-.8,Nt[1])),It*=1-M(.1,.6,-Nt[1]),K>0){let Ot=lt[vt]>=0?u[lt[vt]].name:"",Et=et(f.flank,f.belly,M(0,-.8,Nt[0]*Math.sign(ht[0]||1))*.6),Pt=Dt(.003,.006,M(.01,.04,ht[1]));if(C[lt[vt]]&&ht[1]<.013)Et=f.feet,Pt=0,wt=kt.SKIN,F=.25;else if(/radius|tibia/.test(Ot)){let Bt=M(.016,.006,ht[1]);Et=et(et(f.flank,f.belly,.35),f.feet,Bt*.6),Pt=Dt(.0035,.0016,Bt)}/femur/.test(Ot)&&(Et=et(Z,Et,M(.035,.015,ht[1])),Pt=Dt(V,Pt,.4)),Z=et(Z,Et,K),V=Dt(V,Pt,K),wt===kt.SKIN&&(Z=f.feet,V=Pt),It*=1-.8*K*(/radius|tibia|metacarpus|fpaw|metatarsus|hpaw/.test(Ot)?1:0);for(let Bt of z)Gt.dist(Bt,ht[0],ht[1],ht[2])<25e-5&&(wt=kt.KERATIN,Z=f.claw,V=0,F=.7);wt===kt.SKIN&&Nt[1]<-.5&&(Z=et(Z,[Z[0]*.85,Z[1]*.78,Z[2]*.78],.6),V=0,F=.4)}ht[2]<-.078&&ht[1]<.045&&Nt[2]<-.3&&(V=Math.min(V,.004))}else if(Y===4){let J=u[p[vt]],gt=T(G(J.tail,J.head)),dt=T(Kt([1,0,0],gt)),Ot=zt(Nt,dt),Et=te((d[vt]-R)/Math.max(1e-4,_[_.length-1]-R),0,1);Z=et(f.tailUnder,f.tailTop,M(-.45,.35,Ot)),Z=et(Z,f.tailUnder,.25*Et),wt=kt.SCALES,V=0,F=.3,St=95e-5*(1-.35*Et)*Mt,it=-1,d[vt]<R+.009&&(wt=kt.FUR,Z=et(f.flank,f.tailTop,.4),V=.004,St=0,it=0)}else if(Y===5){let J=ht[0]>=0?0:1,gt=tt[J],dt=[gt.P[9],gt.P[10],gt.P[11]],Ot=[gt.P[6],gt.P[7],gt.P[8]],Et=[gt.P[3],gt.P[4],gt.P[5]],Pt=[gt.P[0],gt.P[1],gt.P[2]],Bt=G(ht,Pt),Jt=zt(Bt,Ot)/gt.P[13],se=zt(Bt,Et)/gt.P[12],ce=1-Math.hypot(Jt,se),jt=M(0,.4,zt(Nt,dt))*M(.02,.12,ce);Z=et(f.earSkin,f.earIn,jt),wt=kt.FUR,F=0,V=4e-4;let ie=M(-.2,-.75,Jt);ie>0&&(Z=et(Z,f.head,ie),V=Dt(V,.003,ie)),It=0,D=.6}else{Z=f.head;let J=(dt,Ot)=>Math.exp(-(((Math.abs(st[0])-dt[0])/Ot[0])**2+((st[1]-dt[1])/Ot[1])**2+((st[2]-dt[2])/Ot[2])**2));Z=et(Z,f.cheek,J([.009,-.01,-.006],[.005,.006,.01])),Z=et(Z,f.muzzle,M(.004,.018,st[2])*.8);let gt=Y===6?.7:M(-.015,-.019,st[1])*M(-.2,-.7,Nt[1]);Z=et(Z,f.belly,te(gt,0,1)*.8),V=Dt(.0045,.0018,M(-.01,.02,st[2])),Math.abs(st[0])>.008&&st[1]<-.004&&st[2]<.004&&(V=Math.max(V,.0048)),st[2]<-.02&&(V=Dt(V,.0068,M(-.02,-.03,st[2]))),It*=.75;for(let dt of w){let Ot=Gt.dist(dt,ht[0],ht[1],ht[2]);Math.abs(Ot)<8e-4&&(W=Math.min(W,Math.abs(Ot)-3e-4)),Math.abs(Ot)<3e-4?(wt=kt.DARK_SKIN,V=0):V=Math.min(V,Dt(4e-4,V,M(9e-4,.0045,Math.abs(Ot))))}if(X&&Gt.dist(X,ht[0],ht[1],ht[2])<35e-5&&st[2]>.0205&&st[1]>-.0145&&(wt=kt.SKIN,Z=f.nose,V=0,F=.65),P){let dt=Gt.dist(P,ht[0],ht[1],ht[2]);dt<5e-4&&(W=Math.min(W,dt-3e-4),V=Math.min(V,4e-4))}Y===7&&(V=Math.min(V,.0022)),s[vt]>=0&&!B[s[vt]]?Gt.evalList(Q,ht[0],ht[1],ht[2])<25e-5&&(wt=kt.MOUTH,Z=[.3,.12,.12],V=0):Gt.evalList(at,ht[0],ht[1],ht[2])<0&&(wt=kt.MOUTH,Z=[.3,.12,.12],V=0)}l.juv&&wt===kt.FUR&&(V*=.8),ut&&(wt===kt.FUR||wt===kt.DARK_SKIN)&&(At[vt]=_t(ht,Nt,Y,vt));let ct=pe(ht[0]*90,ht[1]*90,ht[2]*90,3)-.5;wt===kt.FUR&&(Z=[Z[0]*(1+.16*ct),Z[1]*(1+.13*ct),Z[2]*(1+.1*ct)]),U[vt*4]=Z[0],U[vt*4+1]=Z[1],U[vt*4+2]=Z[2],U[vt*4+3]=wt,N[vt]=wt===kt.FUR||wt===kt.SKIN?V:0,Rt[vt]=W,Ft[vt*4]=O[0],Ft[vt*4+1]=O[1],Ft[vt*4+2]=O[2],Ft[vt*4+3]=ut?1:0,wt===kt.SCALES?(v[vt*4]=F,v[vt*4+1]=St,v[vt*4+2]=it,v[vt*4+3]=-.4):(v[vt*4]=F,v[vt*4+1]=0,v[vt*4+2]=wt===kt.FUR?te(It,0,1):0,v[vt*4+3]=wt===kt.FUR?D:0)}let Lt=o.neighbors,Yt=new Float32Array(c),yt=new Float32Array(c),Vt=new Float32Array(c*3);for(let vt=0;vt<8;vt++){for(let ht=0;ht<c;ht++){let Nt=Lt[ht];if(Yt[ht]=N[ht],yt[ht]=v[ht*4+2],Vt[ht*3]=U[ht*4],Vt[ht*3+1]=U[ht*4+1],Vt[ht*3+2]=U[ht*4+2],!Nt||!Nt.length||U[ht*4+3]!==kt.FUR)continue;let Y=0,st=0,j=0,K=0,Z=0,V=0;for(let wt of Nt)U[wt*4+3]===kt.FUR&&(Y+=N[wt],st+=v[wt*4+2],K+=U[wt*4],Z+=U[wt*4+1],V+=U[wt*4+2],j++);j&&(Yt[ht]=.5*N[ht]+.5*Y/j,yt[ht]=.5*v[ht*4+2]+.5*st/j,vt<3&&(Vt[ht*3]=.5*U[ht*4]+.5*K/j,Vt[ht*3+1]=.5*U[ht*4+1]+.5*Z/j,Vt[ht*3+2]=.5*U[ht*4+2]+.5*V/j))}N.set(Yt);for(let ht=0;ht<c;ht++)v[ht*4+2]=yt[ht],U[ht*4]=Vt[ht*3],U[ht*4+1]=Vt[ht*3+1],U[ht*4+2]=Vt[ht*3+2]}let Xt=new Float32Array(c*3);for(let vt=0;vt<6;vt++){for(let ht=0;ht<c;ht++){let Nt=Lt[ht],Y=ft[ht*3],st=ft[ht*3+1],j=ft[ht*3+2];if(Nt&&Nt.length&&U[ht*4+3]===kt.FUR&&mt[ht]!==5){for(let It of Nt)(mt[It]<=1?0:mt[It])===(mt[ht]<=1?0:mt[ht])&&(Y+=ft[It*3],st+=ft[It*3+1],j+=ft[It*3+2]);let K=r[ht*3],Z=r[ht*3+1],V=r[ht*3+2],wt=Y*K+st*Z+j*V;Y-=wt*K,st-=wt*Z,j-=wt*V;let W=Math.hypot(Y,st,j)||1;Y/=W,st/=W,j/=W}Xt[ht*3]=Y,Xt[ht*3+1]=st,Xt[ht*3+2]=j}ft.set(Xt)}return{comb:ft,tint:U,pattern:At,mark:Rt,furLen:N,patternColor:Ft,surf:v,region:mt}}var Lp,D_,Np=qt(()=>{vr();ul();qe();de();Be();Lp={agouti:{back:6378566,flank:5918533,low:7695201,belly:10721932,head:6312516,cheek:7036496,muzzle:7431512,earSkin:10517614,earIn:12094592,feet:13610658,tailTop:4865592,tailUnder:8285798,nose:12158602,claw:14207156,agouti:.95,undercoat:.55},dark:{back:4077619,flank:3814448,low:4866877,belly:8025196,head:3946034,cheek:4340534,muzzle:4866620,earSkin:7232086,earIn:8810602,feet:12098194,tailTop:3551276,tailUnder:5918794,nose:10121846,claw:13154472,agouti:.45,undercoat:.35},albino:{back:15789284,flank:15920870,low:15920872,belly:16118508,head:15920870,cheek:16052458,muzzle:16052200,earSkin:15251888,earIn:15381676,feet:15450038,tailTop:14989486,tailUnder:15254200,nose:15380399,claw:15787740,agouti:0,undercoat:.1},hooded:{back:15789542,flank:15789542,low:15921128,belly:15921128,head:15789542,cheek:15789542,muzzle:15920872,earSkin:11043968,earIn:12884628,feet:15450038,tailTop:9074802,tailUnder:14202026,nose:14195354,claw:15787740,agouti:0,undercoat:.15}},D_=2235934});function ya(t){return t._ratb||(t._ratb={sniffPh:0,sniffRate:7,sniffAmp:1,sniffT:0,whiskPh:0,whiskAmp:.6,fanT:.1,whisk:[{a:0,v:0,back:0,lift:0},{a:0,v:0,back:0,lift:0}],ear:[{sw:0,target:0,tNext:.7,v:0},{sw:0,target:0,tNext:1.6,v:0}],idleT:3+t.rand()*4,scanPh:0,scanW:0,scurry:null,freezeT:0,rearFor:null}),t._ratb}function P_(t,e){let n=e?-1:1,i=e?"R":"L",r=t.sk.bones.indexOf(t.bone["whisker"+i]),s=t.sk.bind[r].clone().invert(),a=t.J["whiskerBase"+i],o=t.J["whiskerTip"+i],c=le*Math.hypot(Mr[0]-Ci[0],Mr[1]-Ci[1],Mr[2]-Ci[2]),l=a.distanceTo(o)/c;return O_.map(u=>new Wt(a.x+(u[0]-Ci[0])*n*l*le,a.y+(u[1]-Ci[1])*l*le,a.z+(u[2]-Ci[2])*l*le).applyMatrix4(s))}function z_(t,e){let n=ya(t),i=t.P,r=t.cfg;if(t.lod>=2)return;let s=1-Zt(i.eyelid,0,1),a=1-Math.exp(-e*8);n.sRate=(n.sRate??n.sniffRate)+(n.sniffRate-(n.sRate??n.sniffRate))*a,n.sAmp=(n.sAmp??0)+(n.sniffAmp-(n.sAmp??0))*a,n.wAmp=(n.wAmp??0)+(n.whiskAmp-(n.wAmp??0))*a,n.sniffPh+=e*be*n.sRate;let o=t.bone.snout,c=(.5-.5*Math.cos(n.sniffPh))*n.sAmp*s;if(o&&c>1e-4){let u=fl.setFromMatrixPosition(o.matrixWorld);Sn.setFromRotationMatrix(o.matrixWorld);let h=Li.set(1,0,0).applyQuaternion(Sn),f=ba.set(0,1,0).applyQuaternion(Sn).multiplyScalar(-5e-4*c*r.s);o.matrixWorld.compose(u.add(f),Ce(h,-.1*c).multiply(Sn),Io)}n.whiskPh=n.sniffPh;for(let u=0;u<2;u++){let h=u?"R":"L",f=u?-1:1,p=t.bone["whisker"+h];if(!p)break;let d=n.whisk[u],m=22;d.v+=(m*m*(n.fanT-d.a)-2*m*d.v)*e,d.a+=d.v*e;let b=n.wAmp*s*(.5-.5*Math.cos(n.whiskPh))*(1-.2*u*Math.sin(n.whiskPh*.13)),y=d.a+b-.35*n.wAmp*s;n.wLocal||(n.wLocal=[0,1].map(X=>P_(t,X)));let _=fl.setFromMatrixPosition(p.matrixWorld);Sn.setFromRotationMatrix(p.matrixWorld),Li.set(0,1,0).applyQuaternion(t.headPose.quaternion),Sn.premultiply(Ce(Li,-f*y));let g=d.y0===void 0||e<=0?0:Math.max(0,(d.y0-_.y)/e);d.y0=_.y;let A=.003*r.s+Math.min(.02*r.s,g*.12),k=_.y-t.terrainH(_.x,_.z)<.07*r.s+A*2,S=0,R=0;if(k){let X=n.wLocal[u],P=Lo[0],tt=p.matrixWorld.clone().compose(_,Sn,Io);for(let pt=0;pt<X.length;pt++)Lo[pt+1].copy(X[pt]).applyMatrix4(tt).sub(_);let z=X.length,Q=pt=>{let Ct=0;Dp.setFromAxisAngle(Li,f*pt);for(let B=1;B<=z;B++){let xt=ba.copy(Lo[B]).applyQuaternion(Dp).add(_);Ct=Math.min(Ct,xt.y-(t.terrainH(xt.x,xt.z)+A))}return Ct},at=Q(0);if(at<0){S=1.4;for(let pt=1;pt<=7;pt++){let Ct=Q(pt*.2);if(Ct>=0){S=(pt-1+-at/Math.max(1e-6,Ct-at))*.2;break}at=Ct}}let ut=Q(S);ut<0&&(R=Math.asin(Zt(-ut/(.035*r.s),0,1))*1.3)}let I=40;if(d.vb=(d.vb||0)+(I*I*(S-d.back)-2*I*(d.vb||0))*e,d.back=Math.max(0,d.back+d.vb*e),d.vl=(d.vl||0)+(I*I*(R-d.lift)-2*I*(d.vl||0))*e,d.lift=Math.max(0,d.lift+d.vl*e),d.back>1e-4&&Sn.premultiply(Ce(Li,f*d.back)),d.lift>1e-4){let X=ba.copy(n.wLocal[u][0]).applyMatrix4(p.matrixWorld).sub(_).applyQuaternion(Ce(Li,f*d.back)).normalize(),P=Lo[0].crossVectors(X,Pi.DEFAULT_UP);P.lengthSq()>1e-8&&Sn.premultiply(Ce(P.normalize(),d.lift))}let C=1;if(k){Up.compose(_,Sn,Io);for(let X of n.wLocal[u]){let P=ba.copy(X).applyMatrix4(Up),tt=P.y-_.y,z=t.terrainH(P.x,P.z)+.6*A;P.y<z&&tt<-1e-5&&(C=Math.min(C,Math.max(0,_.y-z)/-tt))}}C=Zt(C,.15,1);let w=40;d.vs=(d.vs||0)+(w*w*(C-(d.sc??1))-2*w*(d.vs||0))*e,d.sc=Zt((d.sc??1)+d.vs*e,.15,1),d.sc>C&&(d.sc=C,d.vs=Math.min(0,d.vs)),p.matrixWorld.compose(_,Sn,B_.set(d.sc,d.sc,d.sc))}if(!r.hasEars)return;let l=1-L(.2,1,t.speed/r.sq);for(let u=0;u<2;u++){let h=n.ear[u],f=u===0?1:-1,p=u===0?t.bone.earL:t.bone.earR;if(!p)continue;h.tNext-=e,h.tNext<=0&&(h.tNext=1+t.rand()*3,h.target=t.rand()<.4?0:(t.rand()-.3)*.6*f);let d=h.target*l*s*(1-Zt(i.earFlat,0,1))*(1-L(.25,.7,Math.abs(i.roll))),m=14;if(h.v+=(m*m*(d-h.sw)-2*m*h.v)*e,h.sw+=h.v*e,Math.abs(h.sw)<1e-4)continue;let b=fl.setFromMatrixPosition(p.matrixWorld);Sn.setFromRotationMatrix(p.matrixWorld),Li.set(0,1,0).applyQuaternion(Sn),Sn.premultiply(Ce(Li,h.sw)),p.matrixWorld.compose(b,Sn,Io)}}function H_(t,e,n){let i=n.engine,r=ya(i),s=i.cfg,a=i.speed/s.sq,o=L(.4,1.3,a)*t.gaitW,c=n.postures.reduce((_,g)=>g.name==="death"?Math.max(_,g.w):_,0),l=n.postures.reduce((_,g)=>g.name==="sleep"?Math.max(_,g.w):_,0);if(t.headW>0&&(t.headPos.y+=(.01*c+.008*l)*s.s),t.headPitch-=.25*l,t.lift+=.0015*c/s.unit,t.dropF+=.14*o,t.dropH+=.1*o,t.neckReach+=.004*o/s.unit,t.headRaise-=.003*o/s.unit,t.headPitch-=.1*o,r.sniffT-=e,r.sniffT<=0){r.sniffT=.6+i.rand()*1.8;let _=i.rand()<.25;r.sniffBase=_?.15:.7+.4*i.rand(),r.sniffRate=6+i.rand()*3,r.whiskBase=_?.08:.35+.25*i.rand()}let u=Math.max(xa(n,"eat"),xa(n,"drink")),h=xa(n,"groom"),f=Math.max(xa(n,"attack"),xa(n,"box")),p=n.postures.reduce((_,g)=>g.name==="sleep"||g.name==="death"||g.name==="lie"?Math.max(_,g.w):_,0),d=Math.max(u,h,f,p*.8,Zt(t.eyelid,0,1));r.freezeK=r.freezeT>0?L(0,.15,r.freezeT):0,r.whiskAmp=(r.whiskBase??.5)*(1-d)*(1-.6*o)*(1-r.freezeK),r.fanT=.12+.18*o-.45*u-.45*h-.5*f-.3*p,r.sniffAmp=(r.sniffBase??1)*(1-d*.85)*(1-.8*r.freezeK);let m=n.idle.w*(Fo(n)?0:1);r.scanW+=((r.scanOn?1:0)*m-r.scanW)*(1-Math.exp(-e*3)),r.scanW>.01&&(r.scanPh+=e*.6,x(t,"headYaw",.45*Math.sin(r.scanPh*be)+.1*Math.sin(r.scanPh*be*3.1),r.scanW),x(t,"headPitch",.2+.12*Math.sin(r.scanPh*be*1.7),r.scanW),t.headRaise+=.0015*Math.sin(r.sniffPh)*r.sniffAmp*r.scanW/s.unit);let b=r.scurry;if(b&&(b.t+=e,b.phase==="run"?(i.wantSpeed=b.speed*s.sq,i.wantHeading=b.h,b.dist+=i.speed*e,(b.dist>=b.len||b.t>4)&&(b.phase="stop",b.tStop=b.t,i.wantSpeed=0)):b.phase==="stop"&&(i.wantSpeed=0,i.speed<.05*s.sq&&(b.phase="done",r.freezeT=.5+i.rand()*.8,r.sniffT=r.freezeT),b.t-b.tStop>2&&(b.phase="done")),b.phase==="done"&&(r.scurry=null)),r.freezeT>0){r.freezeT-=e;let _=L(0,.15,r.freezeT)*t.gaitW;x(t,"breathRate",2.5,_),x(t,"earFlat",-.1,_),x(t,"lookW",0,_),r.freezeT<=0&&(r.sniffBase=1.2,r.sniffRate=9,r.whiskBase=.6,r.sniffT=1.2)}let y=i.input.look;if(y&&!Fo(n)&&n.idle.w>.9){let _=y.x-i.pos.x,g=y.z-i.pos.z,A=y.y-i.headPose.position.y;Math.hypot(_,g)>1.2*s.s&&A>.06*s.s&&n.play("rear",{loop:!0,follow:!0})}if(i.idleVariants!==!1&&n.idle.w>.98&&!Fo(n)&&!i.input.look&&!i.input.follow){if(r.idleT-=e,r.idleT<=0){r.idleT=4+i.rand()*6;let _=i.rand();r.scanOn=!1,_<.28?n.play("groom"):_<.5?n.play("rear"):_<.85&&(r.scanOn=!0,r.sniffBase=1.2,r.sniffRate=8.5,r.whiskBase=.6,r.sniffT=2.5)}}else Fo(n)&&(r.idleT=Math.max(r.idleT,2.5),r.scanOn=!1)}function No(t,e,n,i){x(t,"gaitW",0,e),x(t,"legGait",0,e),x(t,"dropF",-2.3*i,e),x(t,"dropH",.12,e),x(t,"flex",-.35*i,e),x(t,"pitch",.12*i,e),x(t,"fwd",-.01*i*n.cfg.s/n.cfg.unit,e),x(t,"groundW",1,e),x(t,"tailGround",.5,e)}function Do(t,e,n,i=.45,r=0,s=t.dur){let a=t.t-r,o=n.cfg,c=e*L(0,i,a),l=Number.isFinite(s)?1-L(s-.95,s-.4,a):1,u=c*l,h=n.fr.shC.y-n.terrainH(n.fr.shC.x,n.fr.shC.z)-o.yS,f=Math.min(c,Math.max(u,e*L(.002*o.s,.016*o.s,h))),p=Zt(t.t-(t._ht??t.t),0,.1);t._ht=t.t,t._h===void 0&&(t._h=f,t._hv=0);let d=12;t._hv+=(d*d*(f-t._h)-2*d*t._hv)*p,t._h=Zt(t._h+t._hv*p,0,1);let m=Math.min(c,t._h);return{up:c,body:u,hands:m}}function gl(t,e,n,i){let r=t.legs[e];r.target.lerp(n,i/Math.max(.001,r.reach+i)),fe(t,e,"reach",1,i)}function Bp(t,e,n,i,r){let s=t.cfg.s,a=t.headPose.quaternion;r.copy(t.cfg.mouthLocal).applyQuaternion(a).add(t.headPose.position);let o=t.forward(t.heading,ba),c=t.left(t.heading,Li);return r.addScaledVector(o,e*s).addScaledVector(c,i*s),r.y-=n*s,r}function Pp(t,e,n,i,r,s){let a=i.engine,o=n.t-r,{body:c,hands:l}=Do(n,e,a,.35,r,s);No(t,c,a,.95),x(t,"bodyOmega",1.8,c),x(t,"headPitch",-.15,c),x(t,"earFlat",1,c);let u=a.forward(a.heading,Ut()),h=a.left(a.heading,Ut());for(let f=0;f<2;f++){let p=o-(f===0?.38:.56),d=Math.pow(Math.sin(pl*Zt(p/.3,0,1)),2)+.5*Math.pow(Math.sin(pl*Zt((p-.42)/.3,0,1)),2),m=Ut().copy(a.fr.shC).addScaledVector(u,(.024+.02*d)*a.cfg.s).addScaledVector(h,(f===0?1:-1)*.008*a.cfg.s);m.y+=(-.012+.012*d)*a.cfg.s,n.target&&m.lerp(Ut().copy(n.target).setY(Math.max(n.target.y,m.y)),.15*d);let b=L(.1,.3,o);gl(t,f,m,l*b),fe(t,f,"tuck",1,l*(1-b))}x(t,"jaw",.25,c*L(.1,.25,o)),x(t,"jawOmega",30,c)}function zp(t,e,n){let i=e.engine;for(;t.hits<ml.length&&t.t-n>=ml[t.hits];){t.hits++;let r=new Wt().copy(i.fr.shC).addScaledVector(i.forward(i.heading,new Wt),.04*i.cfg.s);i.emit("attackHit",{position:r,direction:i.forward(i.heading,new Wt),style:"box"})}}var O_,Sn,Dp,Io,fl,Li,ba,Up,B_,Lo,pl,Fo,xa,xl,V_,Op,W_,G_,X_,ml,q_,Y_,j_,K_,Hp,Vp=qt(()=>{Kn();ai();gi();ko();vr();O_=Mp(),Sn=new we,Dp=new we,Io=new Wt(1,1,1),fl=new Wt,Li=new Wt,ba=new Wt,Up=new Ze,B_=new Wt,Lo=Array.from({length:64},()=>new Wt),pl=Math.PI;Fo=t=>t.postures.length>0||t.oneshots.some(e=>!e.stopping),xa=(t,e)=>t.oneshots.reduce((n,i)=>i.name===e?Math.max(n,i.w):n,0);xl=(t,e)=>e.engine.wantSpeed>.05&&!t.opts.hold,V_={kind:"oneshot",fade:.3,start(t,e){let n=e.engine;t.dur=t.opts.loop?1/0:t.opts.duration??2.8+n.rand()*2.5;let i=n.heading+(n.rand()-.5)*1.8,r=3*n.cfg.s;t.look=t.opts.target?t.opts.target.clone():new Wt(n.pos.x+Math.sin(i)*r,n.pos.y+.4*n.cfg.s,n.pos.z+Math.cos(i)*r)},update(t,e,n){let i=n.engine;if(t.opts.follow&&!Number.isFinite(t.dur)&&t.t>.8){let r=i.input.look;r&&Math.hypot(r.x-i.pos.x,r.z-i.pos.z)>1*i.cfg.s&&r.y-i.headPose.position.y>.03*i.cfg.s||(t.dur=t.t+1)}return t.t>=t.dur||xl(t,n)},apply(t,e,n,i){let r=i.engine,{up:s,body:a,hands:o}=Do(n,e,r);No(t,a,r,1);for(let c=0;c<2;c++)fe(t,c,"tuck",1,o),t.legs[c].extend=$t(t.legs[c].extend,.2,o);x(t,"headRaise",.006/r.cfg.unit,a),x(t,"headPitch",-.12,a),r.input.look||(t.look=n.look,x(t,"lookW",1,a)),x(t,"earFlat",-.15,s),x(t,"breathRate",1.6,s)}},Op=4.6,W_={kind:"oneshot",fade:.35,start(t,e){t.dur=t.opts.loop?1/0:t.opts.duration??Op,t.side=e.engine.rand()<.5?-1:1},update(t,e,n){return t.t>=t.dur||xl(t,n)},apply(t,e,n,i){let r=i.engine,s=n.opts.loop?n.t%Op:n.t,{body:a,hands:o}=Do(n,e,r),c=L(2.9,3.3,s)*(1-L(4,4.5,s));No(t,a,r,$t(.72,.35,c));let l=L(1.2,1.6,s)*(1-L(4.2,4.5,s)),u=be*(5.5*s-2.9*Math.max(0,Math.min(s,1.6)-1.2)-2.9*Math.max(0,s-1.6)),h=a*(1-c);x(t,"headPitch",.55+.16*Math.sin(u),h),x(t,"headRaise",-.004/r.cfg.unit,h),x(t,"lookW",0,a),x(t,"eyelid",.55,h),x(t,"earFlat",.3*l,h);let f=n.side;x(t,"headYaw",1*f,c*a),x(t,"headPitch",.8,c*a),x(t,"bend",.3*f,c*a),x(t,"jaw",.12*Math.max(0,Math.sin(u*.5)),c*a),x(t,"jawOmega",25,a);let p=Ut();for(let d=0;d<2;d++){let m=d===0?1:-1,b=u+d*pl*l,y=$t(.003,.008,l);Bp(r,.004+.3*y*Math.cos(b)-.01*l,.004-y*Math.sin(b)-.008*l,m*$t(.004,.008,l),p);let _=L(.15,.55,n.t)*(1-.7*c);gl(t,d,p,o*_),fe(t,d,"tuck",1,o*(1-_))}}},G_={kind:"oneshot",fade:.4,start(t){t.dur=t.opts.loop?1/0:t.opts.duration??6},update(t,e,n){return t.t>=t.dur||xl(t,n)},apply(t,e,n,i){let r=i.engine,s=n.t,{up:a,body:o,hands:c}=Do(n,e,r,.5),l=s%2.7,u=L(1.9,2.1,l)*(1-L(2.45,2.65,l));No(t,o,r,.72),x(t,"headPitch",$t(.45,.05,u),o),x(t,"lookW",0,o*(1-u));let h=Math.max(0,Math.sin(s*be*6))*(1-u);x(t,"jaw",.16*h,o),x(t,"jawOmega",40,a),x(t,"earFlat",.1,a);let f=Ut(),p=Math.sin(s*be*.4);for(let d=0;d<2;d++){let m=d===0?1:-1;Bp(r,.006,.006+.008*u+.0015*p*m,m*.0045,f);let b=L(.25,.7,s);gl(t,d,f,c*b),fe(t,d,"tuck",1,c*(1-b))}}},X_={kind:"oneshot",fade:.15,start(t,e){let n=e.engine,i=ya(n),r=n.heading+(n.rand()-.5)*.6;t.opts.from&&(r=Math.atan2(n.pos.x-t.opts.from.x,n.pos.z-t.opts.from.z)),t.opts.heading!==void 0&&(r=t.opts.heading);let s=(t.opts.distance??.4+n.rand()*1)*n.cfg.s;i.scurry={t:0,phase:"run",h:r,len:s,dist:0,speed:t.opts.speed??1.5},t.dur=1/0},update(t,e,n){return!ya(n.engine).scurry},apply(t,e){x(t,"earFlat",.5,e)}},ml=[.5,.68,.98];q_={kind:"oneshot",fade:.2,needsStand:!0,start(t){t.dur=t.opts.duration??2.2,t.hits=0,t.target=t.opts.target?t.opts.target.clone():null},update(t,e,n){return zp(t,n,0),t.t>=t.dur},apply(t,e,n,i){n.target&&(t.look=n.target,x(t,"lookW",1,e)),Pp(t,e,n,i,0,n.dur)}},Y_=1.9,j_={kind:"oneshot",fade:.15,needsStand:!0,start(t,e){let n=e.engine,i=n.speed<.3*n.cfg.sq;t.boxing=t.opts.style==="box"||t.opts.style!=="bite"&&i&&n.rand()<.5,t.t0=t.boxing?Y_:0,t.target=t.opts.target?t.opts.target.clone():null,t.hits=t.boxing?0:ml.length,ue.attack.start(t,e),t.style="bite-lunge",t.biteDur=t.dur,t.dur+=t.t0},update(t,e,n){zp(t,n,0);let i=t.t;if(i<t.t0)return!1;t.t=i-t.t0;let r=ue.attack.update.call(ue.attack,t,e,n);return t.t=i,r},apply(t,e,n,i){let r=n.t;if(n.boxing&&r<n.t0+.2&&Pp(t,e,n,i,0,n.t0),r>n.t0-.15){n.t=Math.max(0,r-n.t0);let s=[t.legs[0].reach,t.legs[1].reach];ue.attack.apply(t,e*L(n.t0-.15,n.t0+.05,r),n,i);for(let a=0;a<2;a++)t.legs[a].reach=s[a]+(t.legs[a].reach-s[a])*.55;n.t=r}}},K_={...ue.hit,kind:"oneshot",start(t,e){t.opts={...t.opts,strength:(t.opts.strength??1)*.6},ue.hit.start(t,e),ya(e.engine).freezeT=1.2}},Hp={pose:z_,update:H_,actions:{rear:V_,groom:W_,eat:G_,scurry:X_,box:q_,attack:j_,hit:K_}}});var ei,bl,Wp,Gp,Xp,qp,Yp,jp=qt(()=>{Vp();ei=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s}),bl=[.3,.8,0,.5],Wp=[.5,.02,0,.5],Gp=[.46,.58,0,.12],Xp=[.6,.48,0,.06],qp=[.5,.52,0,.02],Yp={maxSpeed:3,accel:[7,12],decel:6,turnRate:5,latAccelMax:6,gears:{walk:.3,trot:.95,gallop:1.25,halfbound:1.45,bound:1.75},gallopBlend:[1.1,1.8],flexBlend:[1,1.7],hooks:Hp,gaits:[ei("walk",0,1.6,.74,bl,{liftF:.006,liftH:.007,bobF:.0012,bobH:.0015,flex:0,lat:.07,fold:.5,heel:25,tail:0,drop:0}),ei("walk",.3,2.5,.64,bl,{liftF:.007,liftH:.008,bobF:.0015,bobH:.002,flex:0,lat:.08,fold:.55,heel:35,tail:.1,drop:0}),ei("walk",.7,4,.52,bl,{liftF:.008,liftH:.009,bobF:.002,bobH:.0025,flex:.02,lat:.06,fold:.6,heel:45,tail:.2,drop:.001}),ei("trot",.9,4.5,.43,Wp,{liftF:.009,liftH:.01,bobF:.0025,bobH:.003,flex:.03,lat:.03,fold:.7,heel:55,tail:.3,drop:.002}),ei("trot",1.05,4.6,.43,Wp,{liftF:.009,liftH:.01,bobF:.0025,bobH:.003,flex:.04,lat:.03,fold:.7,heel:55,tail:.3,drop:.002}),ei("gallop",1.15,5,.4,Gp,{liftF:.011,liftH:.012,bobF:.003,bobH:.004,flex:.14,lat:0,fold:.8,heel:60,tail:.5,drop:.003}),ei("gallop",1.3,5.2,.39,Gp,{liftF:.011,liftH:.012,bobF:.003,bobH:.004,flex:.16,lat:0,fold:.8,heel:60,tail:.5,drop:.003}),ei("halfbound",1.4,5.6,.38,Xp,{liftF:.012,liftH:.013,bobF:.0035,bobH:.0045,flex:.2,lat:0,fold:.85,heel:62,tail:.6,drop:.003}),ei("halfbound",1.6,5.65,.36,Xp,{liftF:.012,liftH:.013,bobF:.0035,bobH:.0045,flex:.22,lat:0,fold:.85,heel:62,tail:.6,drop:.003}),ei("bound",1.75,5.7,.34,qp,{liftF:.013,liftH:.014,bobF:.004,bobH:.005,flex:.25,lat:0,fold:.72,heel:64,tail:.7,drop:.004}),ei("bound",3,6.2,.28,qp,{liftF:.014,liftH:.015,bobF:.0045,bobH:.0055,flex:.28,lat:0,fold:.75,heel:66,tail:.8,drop:.004})],feet:{front:{type:"plantigrade",curl:20,heelStrike:0,flex:6,couple:.6,toeOut:.12,elbowDown:0,retract:.5,liftBehind:.4},hind:{type:"plantigrade",curl:35,heelStrike:0,lead:.35,toeOut:.22,retract:.35,liftBehind:.3}},stance:{width:1,gallopWidth:.85,sprawl:0,crouch:0,scuff:[2,3,0]},body:{chest:{y:.0565,hh:.0345,hw:.033},pelvis:{y:.059,hh:.037,hw:.047},mid:{y:.0575,hh:.0385,hw:.048},rump:{z:-.08,y:.0545,hh:.038,hw:.029},back:.024},head:{carriage:[[0,-.002,.002,.18],[.3,-.004,.004,.2],[1,-.004,.006,.12],[2,-.004,.008,.08]],stab:[[0,0],[.3,.15],[1,.25],[2,.35]],neckBend:35,neckPivot:.5,yaw:.9,pitchUp:.6,pitchDown:.6},tail:{carriage:[[0,[-38,-30,-20,-12,-6,-3,-1,0,0,0,0,0]],[.5,[-30,-22,-14,-8,-4,-2,0,0,0,0,0,0]],[1.3,[-18,-10,-5,-2,0,0,1,1,1,1,1,1]],[3,[-12,-5,-1,1,2,2,2,2,2,2,2,2]]],stiffness:1.1,sway:6,flick:0,wag:0,swish:0,curl:0,balance:.4,radius:[.0065,.0014]},ears:{mobility:.5,speedFlatten:.5,flattenSpeeds:[1.2,3],twitch:1.2,prick:.3},breath:{rate:1.4,amp:.02,pant:!1,heatSpeed:3},actions:{attack:{style:"bite-lunge"},eat:{style:"graze",dropF:.1,dropH:0},drink:{dropF:.12,dropH:0},jump:{height:.25,distance:.45},idle:{shift:.5},sit:{},lie:{},sleep:{style:"curl"}}}});var $p={};qn($p,{EYE_ALBINO:()=>Zp,EYE_LOOK:()=>Jp,default:()=>Z_});function J_(t,e){let n=()=>(t()+t()+t()-1.5)/1.5,i=Ie(Math.imul((e.seed??1)+1540483477,695872825)^461845907);for(let d=0;d<3;d++)i();let r=e.variant&&Kp.some(d=>d[0]===e.variant)?e.variant:"wild",s=r==="wild"?i()<.15?"dark":"agouti":r,a=e.sex||(t()<.5?"male":"female"),o=e.age||"adult",c=o==="juvenile"?1:0,l=a==="male"?1:0,u=s==="albino"||s==="hooded",h=(l?1.07:.965)*(1+.045*n())*(c?.6:1),f=(l?1.03:.99)*(1+.025*n())*(c?1.22:1);return{sex:a,age:o,size:h,variant:r,colour:s,juv:c,tail:(1+.05*n())*(c?.86:1),tailThick:(1+.06*n())*(l?1.05:1)*(c?.9:1),ear:(1+.06*n())*(c?1.14:1)*(u?1.04:1),earWidth:1+.05*n(),headWidth:(l?1.05:1)*(1+.03*n()),muzzle:(1+.04*n())*(c?.86:1)*(u?.97:1),whisker:(1+.06*n())*(c?.8:1),blaze:s==="hooded"&&i()<.35?.7+.5*i():0,coatWarmth:s==="agouti"?.9*n():.3*n(),coatLightness:.09*n(),coatSeed:Math.floor(t()*1e6),minThick:5e-4,warps:[{type:"legs",k:1+.035*n()-.04*c,top:.03},{type:"length",k:1+.03*n()-.07*c+.01*l,z0:-.07,z1:.03},{type:"girth",k:1+.06*n()+.03*l-.04*c+(u?.02:0),cy:.05,z0:-.085,z1:.04,fade:.012},{type:"scaleAbout",c:Cn,k:f,r0:.016,r1:.034},...c?[[.019,.037],[-.019,.037],[.024,-.028],[-.024,-.028]].map(([d,m])=>({type:"scaleAbout",c:[d,.003,m],k:1.15,r0:.006,r1:.014})):[]]}}var Kp,Z_,Jp,Zp,Qp=qt(()=>{vr();dl();ul();Np();ko();jp();de();Kp=[["wild","Wild brown rat"],["agouti","Agouti"],["dark","Dark (urban)"],["albino","Albino (PEW)"],["hooded","Hooded (fancy)"]];Z_={id:"rat",name:"Brown rat",latin:"Rattus norvegicus",group:"paws",plan:"quadruped",covering:"fur",variants:Kp.map(([t,e])=>({id:t,name:e,latin:"Rattus norvegicus"})),variation:J_,rig:t=>Tp(t),sculpt:(t,e,n)=>Ep(t,e,n),regions:Ip,coat:Fp,surfaces:vp,eyeSpecs:t=>[1,-1].map(e=>({side:e,spec:hl(t),headOrigin:Cn,bone:"head",look:t.colour==="albino"?Zp:Jp})),motion:Yp,render:(t={})=>({markColor:t.colour==="albino"?[.5,.25,.25]:[.02,.015,.013],strandDensity:2600,clumpDensity:2.2,shellScale:1,fins:!1,raiseLen:[.004,.009]})},Jp={pupil:"round",lids:"mammal",iris:{inner:[.006,.003,.0025],mid:[.011,.006,.005],hi:[.03,.017,.012],outer:[.004,.0025,.002]},sclera:{color:[.01,.007,.006],visible:!1},lidColor:[.03,.02,.018],pupilSize:[.55,.7]},Zp={pupil:"round",lids:"mammal",iris:{inner:[.35,.02,.03],mid:[.45,.04,.05],hi:[.7,.3,.3],outer:[.3,.05,.06]},sclera:{color:[.4,.1,.1],visible:!1},lidColor:[.7,.42,.4],pupilSize:[.45,.6]}});function _l(t={},e=Bo){let n=Oo[t.ear]||Oo.lateral,i=(t.horns&&t.horns.turns>.3?.35:1)*n.back*Math.PI/180,r=(n.down+14*((t.earLift??.5)-.5))*Math.PI/180,s=$_([Math.cos(r)*Math.cos(i),-Math.sin(r),-Math.cos(r)*Math.sin(i)]),a=n.len;return[e[0]+s[0]*a,e[1]+s[1]*a,e[2]+s[2]*a]}function Q_(t={}){let e=t.tailLen??.34,n=[.2,.19,.17,.16,.14,.14],i=e>.15;return{len:e,lens:n.map(r=>r*e),pitch:i?[-38,-64,-76,-82,-86,-88]:[-28,-45,-55,-60,-62,-64]}}function tM(t={}){let e=t.horns&&t.horns.turns>.3?[.05,.002,-.066]:Bo,n={nose:Ee([0,-.014,.195]),occiput:Ee([0,-.045,-.1]),neckMid:[0,.715,.425],neckBase:[0,.555,.285],chestMid:[0,.585,.13],thoraxRear:[0,.61,-.03],lumbarMid:[0,.622,-.17],lumbosacral:[0,.625,-.3],tailBase:[0,.612,-.47],scapTopL:[.056,.668,.21],shoulderL:[.086,.49,.305],elbowL:[.08,.345,.215],wristL:[.068,.185,.232],mcpL:[.062,.064,.238],fcoffinL:[.062,.028,.258],ftoeL:[.062,.002,.3],hipL:[.076,.555,-.33],kneeL:[.09,.385,-.215],hockL:[.064,.215,-.385],mtpL:[.058,.066,-.365],hcoffinL:[.058,.029,-.343],htoeL:[.058,.002,-.3],jawHinge:Ee([0,-.045,-.02]),jawTip:Ee([0,-.064,.189]),earBaseL:Ee(e),earTipL:Ee(_l(t,e)),udderTop:[0,.4,-.3],udderBot:[0,.27,-.29]},i=Q_(t);return Tn(n,"tailBase",i.pitch,i.lens),n}function eM(){let t=ln({tailSegs:Gn,ears:!0,jaw:!0});for(let e of t)e[0]==="fpaw{S}"&&(e[2]="fcoffin{S}",e[4]={region:"limb",group:"F{S}"}),e[0]==="hpaw{S}"&&(e[2]="hcoffin{S}",e[4]={region:"limb",group:"H{S}"});return t.push(["udder","udderTop","udderBot","pelvis",{region:"torso",group:"udder"}]),t.push(["fhoof{S}","fcoffin{S}","ftoe{S}","fpaw{S}",{region:"foot",group:"F{S}"}],["hhoof{S}","hcoffin{S}","htoe{S}","hpaw{S}",{region:"foot",group:"H{S}"}]),t}function e1(t={},e=tM(t)){let n=hn({front:{tCore:.5,aCore:.05,aBody:-.15,midX:0},hind:{tCore:.45,aCore:.022,aBody:-.2,midX:.008}});for(let i of Object.values(n))i.bones.push((i.front?"fhoof":"hhoof")+i.S),i.distal.push((i.front?"fhoof":"hhoof")+i.S);return ze({joints:e,unit:.92,headOrigin:wn,bones:eM(),axial:{points:["nose","occiput","neckMid","neckBase","chestMid","thoraxRear","lumbarMid","lumbosacral","tailBase",...Array.from({length:Gn},(i,r)=>"tail"+(r+1))],bones:["head","neck2","neck1","chest","spine3","spine2","spine1","pelvis",...Array.from({length:Gn},(i,r)=>"tail"+r)],blend:{1:[-.01,.17,7],2:[-.19,.22,0],3:[-.22,.17,0]},bodyTail:0,cascade:t.variant==="merino"?!1:{1:.07}},limbs:n,appendages:[{group:"earL",bone:"earL",blend:[-.002,.004]},{group:"earR",bone:"earR",blend:[-.002,.004]},{group:"udder",bone:"udder",blend:[-.004,.02]}],webTags:["flankfold","thighfront","scapmuscle","pectoral","forearmweb","woolarm","woolthigh","woolweb"]})}var Gn,Uo,Le,en,t1,wn,Ee,yl,Bo,Oo,$_,hs=qt(()=>{Ln();fi();Gn=6,Uo=33*Math.PI/180,Le=[0,-Math.sin(Uo),Math.cos(Uo)],en=[0,Math.cos(Uo),Math.sin(Uo)],t1=[0,.895,.54],wn=[0,t1[1]+.07*Le[1],t1[2]+.07*Le[2]],Ee=t=>[wn[0]+t[0],wn[1]+t[1]*en[1]+t[2]*Le[1],wn[2]+t[1]*en[2]+t[2]*Le[2]],yl=t=>[t[0],t[1]*en[1]+t[2]*Le[1],t[1]*en[2]+t[2]*Le[2]],Bo=[.056,.006,-.058],Oo={lateral:{back:46,down:20,len:.135},droop:{back:40,down:28,len:.152},small:{back:48,down:14,len:.112}},$_=t=>[t[0],t[1]*en[1]+t[2]*en[2],t[1]*Le[1]+t[2]*Le[2]]});function nM(t,e,n){let i=1e9;for(let[r,s]of s1){let a=s[0]-r[0],o=s[1]-r[1],c=s[2]-r[2],l=Math.abs(t)-r[0],u=e-r[1],h=n-r[2],f=Math.max(0,Math.min(1,(l*a+u*o+h*c)/(a*a+o*o+c*c))),p=Math.hypot(l-a*f,u-o*f,h-c*f);p<i&&(i=p)}return i}var Po,n1,i1,Ml,s1,r1,ni,zo=qt(()=>{hs();de();Po=Ee([0,0,-.078]),n1=[0,.76,.5],i1=T([0,.45,1]),Ml={c:Po,d:Le,band:.012},s1=[];for(let t of Object.keys(Oo))for(let e of[0,.5,1])for(let n of[null,{turns:1}]){let i=n?[.05,.002,-.066]:Bo;s1.push([Ee(i),Ee(_l({ear:t,earLift:e,horns:n},i))])}r1=.038;ni=(t,e,n)=>{let i=Math.min((t-Po[0])*Le[0]+(e-Po[1])*Le[1]+(n-Po[2])*Le[2],(e-n1[1])*i1[1]+(n-n1[2])*i1[2]);return i>r1?i:Math.max(i,r1-nM(t,e,n))}});function Ho(t,e){let n=t.horns;if(!n||!(n.turns>0))return[];let i=Ee([.04*e,.03,-.04]),r=[i[0],i[1]-.048*(n.r0??1),i[2]-.05*(n.r0??1)],s=Math.hypot(i[1]-r[1],i[2]-r[2]),a=Math.atan2(i[1]-r[1],i[2]-r[2]),o=Math.log(1.45)/(2*Math.PI),c=n.turns,l=Math.max(6,Math.round(22*c)),u=[];for(let h=0;h<=l;h++){let f=h/l,p=a+f*c*2*Math.PI,d=s*Math.exp(o*(p-a)),b=[i[0]+e*(.095*(n.flare??1)*c*f+.03*Math.sin(Math.PI*Math.min(1,f*2))),r[1]+d*Math.sin(p),r[2]+d*Math.cos(p)],y=n.base*Math.pow(1-.84*f,.9)+.0025;u.push({p:b,r:y,t:f})}return u}function wl(t,e,n){let i=[0,0,-1];if(e&&n){let c=a1.get(n);c||a1.set(n,c=o1.slice(1).map((h,f)=>{let p=n[o1[f]],d=n[h],m=G(d,p);return{a:p,d:m,l2:zt(m,m),u:T(m)}}));let l=1e9,u=[];for(let h of c){let f=Math.max(0,Math.min(1,zt(G(e,h.a),h.d)/h.l2)),p=Math.hypot(e[0]-h.a[0]-h.d[0]*f,e[1]-h.a[1]-h.d[1]*f,e[2]-h.a[2]-h.d[2]*f);u.push(p),p<l&&(l=p)}i=[0,0,0],c.forEach((h,f)=>{let p=Math.exp(-(u[f]-l)/.05);i=E(i,$(h.u,p))}),i=T(i)}let r=[i[0],i[1]-1.2,i[2]],s=zt(t,r),a=[r[0]-t[0]*s,r[1]-t[1]*s,r[2]-t[2]*s],o=Math.hypot(a[0],a[1],a[2]);return o>1e-6?[a[0]/o,a[1]/o,a[2]/o]:[0,0,-1]}function h1(t,e,n={}){let i=e.J,r=n.age==="juvenile",s=n.sex==="male",a=s&&!r,o=n.heavy??(a?1:0),c=n.roman||0,l=n.wool??.07,u=n.variant==="merino",h=Ie(9127+(n.coatSeed||0)),f=w=>{let X=T(w.ydir),P=w.lateral||rM,tt=T(Kt(P,X));return t.ell({...w,axis:tt,up:X,r:[w.r[0],w.r[1],w.r[2]]})},p={bone:"head"},d=w=>t.ell({...p,...w,c:Ee(w.c),axis:w.axisL?T(yl(w.axisL)):Le,up:w.upL?T(yl(w.upL)):en}),m=1+.1*o+(n.muscle||0)*.08;t.ell({tag:"ribcage",bone:"spine3",c:[0,.5,.07],r:[.152*m,.19,.27],axis:T([0,.06,1]),k:0}),t.ell({tag:"girth",bone:"chest",c:[0,.49,.23],r:[.122*m,.17,.12],k:.05}),t.ell({tag:"abdomen",bone:"spine2",c:[0,.485,-.13],r:[.16*m,.18,.2],axis:T([0,.06,-1]),k:.06}),t.ell({tag:"flank",bone:"spine1",c:[0,.53,-.26],r:[.14*m,.13,.13],k:.06}),t.ell({tag:"withers",bone:"chest",c:[0,.645,.2],r:[.05,.05,.13],axis:T([0,-.1,1]),k:.07}),t.ell({tag:"back",bone:"spine3",c:[0,.64,0],r:[.11*m,.05,.22],k:.07}),t.ell({tag:"loin",bone:"spine1",c:[0,.645,-.2],r:[.12*m,.045,.14],k:.07}),t.ell({tag:"pelvis",bone:"pelvis",c:[0,.56,-.39],r:[.13*m,.12,.13],k:.05}),t.ell({tag:"croup",bone:"pelvis",c:[0,.63,-.38],r:[.105*m,.045,.14],axis:T([0,-.1,1]),k:.05});for(let w of[1,-1])t.sphere({tag:"hippoint",bone:"pelvis",c:[.1*w*m,.635,-.29],rad:.022,k:.05}),t.sphere({tag:"pinbone",bone:"pelvis",c:[.05*w,.61,-.49],rad:.022,k:.04}),t.ell({tag:"rump",bone:"pelvis",c:[.06*w,.51,-.46],r:[.065*m,.11,.065],k:.06});t.ell({tag:"brisket",bone:"chest",c:[0,.395,.3],r:[.075,.075,.08],k:.05});for(let w of[1,-1])t.ell({tag:"pectoral",bone:"chest",c:[.046*w,.4,.33],r:[.042,.06,.04],k:.04});if(!s&&!r&&(n.udder??.3)>.05){let w=n.udder??.3;for(let X of[1,-1]){t.ell({tag:"udder",bone:"udder",group:"udder",c:[.026*X,.315-.02*w,-.3],r:[.034+.014*w,.04+.02*w,.045+.015*w],k:.03});let P=[.032*X,.285-.035*w,-.29],tt=E(P,[.01*X,-.022,.01]);t.cone({tag:"teat",bone:"udder",group:"udder",a:P,b:tt,ra:.008,rb:.006,k:.01})}}s&&!r&&(t.ell({tag:"scrotum",bone:"udder",group:"udder",c:[0,.3,-.34],r:[.045,.075,.045],axis:T([0,.2,1]),k:.035}),t.ell({tag:"sheath",bone:"spine2",c:[0,.3,-.05],r:[.016,.02,.045],axis:T([0,.3,1]),k:.03}));let b=i.neckBase,y=i.neckMid,_=i.occiput,g=T(G(y,b)),A=T(G(_,y)),k=1+.25*o;t.ell({tag:"neck",bone:"neck1",c:[0,.575,.32],r:[.11*k,.13,.11],axis:g,up:[0,1,-.6],k:.05}),t.ell({tag:"neck",bone:"neck1",c:[0,.67,.4],r:[.1*k,.105*(1+.15*o),.095],axis:g,up:[0,1,-.6],k:.05}),t.ell({tag:"neck",bone:"neck2",c:[0,.76,.47],r:[.078*k,.085*(1+.15*o),.08],axis:A,up:[0,1,-.6],k:.04}),t.ell({tag:"neck",bone:"neck1",c:[0,.6,.265],r:[.12*k,.12,.12],k:.06}),t.ell({tag:"crest",bone:"neck1",c:[0,.71,.37],r:[.055+.02*o,.05+.02*o,.15],axis:T([0,.65,.75]),k:.07}),t.cone({tag:"throat",bone:"neck1",a:[0,.51,.38],b:[0,.65,.455],ra:.05,rb:.038,k:.05}),t.cone({tag:"throat",bone:"neck2",a:[0,.63,.455],b:Ee([0,-.07,-.1]),ra:.03,rb:.022,k:.03});let S=w=>.046-.194*w+(.004+.011*c)*Math.sin(Math.PI*Math.max(0,Math.min(1,(w+.02)/.21)));d({tag:"cranium",c:[0,-.002,-.042],r:[.05,.04,.05],k:.03}),d({tag:"poll",c:[0,0,-.068],r:[.038,.032,.03],k:.03}),d({tag:"forehead",c:[0,.028,0],r:[.056,.018,.05],k:.025});for(let[w,X]of[[.035,.032],[.08,.03],[.122,.028],[.158,.027]]){let z=(S(w+.01)-S(w-.01))/.02;d({tag:"face",c:[0,S(w)-.017,w],r:[X,.017,.038],axisL:[0,z,1],k:.022})}d({tag:"lowerface",c:[0,-.043,.066],r:[.043,.045,.08],k:.03}),d({tag:"muzzle",c:[0,-.024,.155],r:[.035+.002*c,.034,.043],k:.024}),d({tag:"face",c:[0,S(.186)-.019,.184],r:[.025,.019,.016],axisL:[0,-.3,1],k:.018}),d({tag:"intermandible",c:[0,-.092,.025],r:[.02,.014,.06],k:.018});for(let w of[1,-1]){d({tag:"maxilla",c:[.031*w,-.03,.078],r:[.022,.036,.074],axisL:[-.18*w,0,1],k:.028}),t.cone({...p,tag:"brow",a:Ee([.043*w,.013,.03]),b:Ee([.053*w,.011,-.012]),ra:.006,rb:.005,k:.02}),d({tag:"orbitrim",c:[.048*w,-.012,-.011],r:[.012,.018,.014],k:.016}),t.cone({...p,tag:"facialcrest",a:Ee([.05*w,-.026,.001]),b:Ee([.038*w,-.033,.075]),ra:.01,rb:.007,k:.016}),d({tag:"buccal",c:[.032*w,-.058,.075],r:[.019,.028,.062],k:.03}),d({tag:"cheek",c:[.043*w,-.074,-.01],r:[.021,.052,.046],k:.028}),d({tag:"jawangle",c:[.035*w,-.116,-.03],r:[.019,.032,.031],k:.024}),t.cone({...p,tag:"mandible",a:Ee([.034*w,-.128,-.026]),b:Ee([.024*w,-.075,.13]),ra:.011,rb:.0095,k:.022}),d({tag:"nostrilwing",c:[.019*w,-.019,.177],r:[.012,.014,.014],k:.013}),d({tag:"lipside",c:[.021*w,-.045,.16],r:[.011,.011,.025],axisL:[-.14*w,.05,1],k:.015}),d({tag:"upperlip",c:[.013*w,-.04,.182],r:[.016,.0125,.018],k:.012});{let X=_e(In,wn,w);t.sphere({bone:"head",tag:"eyelid",c:X.c,rad:In.r+In.lid,k:In.r*.8}),t.lens({bone:"head",tag:"eyesocket",c:E(X.c,$(X.y,In.off)),x:X.x,y:X.y,z:X.z,R:In.R,d:In.d,zMin:-In.r*.16,zMax:In.r*1.4,k:In.r*.18,carve:!0})}d({tag:"preorbital",c:[.047*w,-.021,.047],r:[.004,.003,.008],k:.004,carve:!0}),d({tag:"nostril",c:[.0105*w,-.019,.2015],r:[.0014,.0078,.004],axisL:[.3*w,-.1,1],upL:[-.64*w,.77,0],k:.0015,carve:!0})}d({tag:"philtrum",c:[0,-.046,.2],r:[.0018,.006,.006],k:.002,carve:!0});let R={bone:"jaw",group:"jaw",part:"jaw"};t.ell({...R,tag:"chin",c:Ee([0,-.063,.158]),r:[.023,.019,.028],axis:Le,up:en,k:0}),t.ell({...R,tag:"lowerlip",c:Ee([0,-.053,.176]),r:[.021,.013,.017],axis:Le,up:en,k:.012});for(let w of[1,-1])t.cone({...R,tag:"mandible",a:Ee([.02*w,-.06,.124]),b:Ee([.018*w,-.058,.158]),ra:.0085,rb:.012,k:.015});let I=n.ear==="droop"?.031:n.ear==="small"?.024:.028;for(let w of["L","R"]){let X=w==="L"?1:-1,P=i["earBase"+w],tt=i["earTip"+w],z=T(G(tt,P)),Q=Math.hypot(...G(tt,P)),at=T([-X*z[2],0,Math.abs(z[0])]),ut=(n.ear==="droop"?80:55)*Math.PI/180,pt=T(E($([0,-1,0],Math.cos(ut)),$(at,Math.sin(ut)))),Ct=T(Kt(z,pt)),B=T(Kt(Ct,z)),xt={bone:"ear"+w,group:"ear"+w,thin:!0};t.cone({...xt,tag:"earstalk",a:E(P,$(z,.004)),b:Tt(P,tt,.3),ra:.0115,rb:.0095,k:.01}),f({...xt,tag:"ear",c:Tt(P,tt,.53),ydir:z,lateral:Ct,r:[I,Q*.4,.0062],k:.016}),f({...xt,tag:"eartip",c:Tt(P,tt,.8),ydir:z,lateral:Ct,r:[I*.5,Q*.24,.0045],k:.014}),f({...xt,tag:"earinner",c:E(Tt(P,tt,.58),$(B,.0054)),ydir:z,lateral:Ct,r:[I*.7,Q*.32,.0042],k:.005,carve:!0}),t.sphere({...p,tag:"earbase",c:E(P,$(z,-.006)),rad:.016,k:.02})}for(let w of[1,-1]){let X=Ho(n,w);for(let P=0;P+1<X.length;P++)t.cone({bone:"head",part:"horn",group:"axial",tag:"horn",a:X[P].p,b:X[P+1].p,ra:X[P].r,rb:X[P+1].r,k:.004});X.length&&t.sphere({...p,tag:"hornboss",c:Ee([.036*w,.028,-.035]),rad:Math.min(.018,n.horns.base*.6),k:.015})}let C=1+.1*o;for(let w of["L","R"]){let X=w==="L"?1:-1,P=[X,0,0],tt=Rt=>[Rt[0]*X,Rt[1],Rt[2]],z="F"+w,Q=i["scapTop"+w],at=i["shoulder"+w],ut=i["elbow"+w],pt=i["wrist"+w],Ct=i["mcp"+w],B=i["fcoffin"+w],xt=i["ftoe"+w];f({tag:"scapmuscle",bone:"scapula"+w,group:z,c:E(Tt(Q,at,.45),tt([.03,0,-.01])),ydir:G(at,Q),lateral:P,r:[.024*C,.095,.062],k:.06}),t.sphere({tag:"shoulderpoint",bone:"humerus"+w,group:z,c:E(at,tt([.008,0,.012])),rad:.027,k:.04}),t.cone({tag:"upperarm",bone:"humerus"+w,group:z,a:at,b:ut,ra:.038*C,rb:.033*C,k:.04}),f({tag:"triceps",bone:"humerus"+w,group:z,c:E(Tt(at,ut,.55),tt([.005,.01,-.045])),ydir:G(ut,at),lateral:P,r:[.032*C,.068,.05],k:.05}),t.sphere({tag:"olecranon",bone:"radius"+w,group:z,c:E(ut,[0,.012,-.032]),rad:.023,k:.025}),t.cone({tag:"forearm",bone:"radius"+w,group:z,a:E(ut,[0,0,-.005]),b:pt,ra:.033*C,rb:.018,k:.025}),f({tag:"forearmmuscle",bone:"radius"+w,group:z,c:E(Tt(ut,pt,.25),tt([.004,0,.006])),ydir:G(pt,ut),lateral:P,r:[.031*C,.065,.034*C],k:.025}),t.cone({tag:"forearmweb",bone:"radius"+w,group:z,a:E(ut,tt([-.02,.03,-.01])),b:E(Tt(ut,pt,.3),tt([-.01,0,0])),ra:.028,rb:.02,k:.03}),f({tag:"knee",bone:"metacarpus"+w,group:z,c:E(pt,[0,0,.002]),ydir:[0,1,0],lateral:P,r:[.02,.025,.02],k:.012}),t.cone({tag:"cannon",bone:"metacarpus"+w,group:z,a:E(pt,[0,-.01,0]),b:E(Ct,[0,.01,0]),ra:.014,rb:.013,k:.01}),t.cone({tag:"tendon",bone:"metacarpus"+w,group:z,a:E(pt,[0,-.015,-.011]),b:E(Ct,[0,.015,-.012]),ra:.0085,rb:.0105,k:.01}),f({tag:"fetlock",bone:"metacarpus"+w,group:z,c:E(Ct,[0,0,-.004]),ydir:[0,1,.3],lateral:P,r:[.018,.019,.02],k:.01}),c1(t,"fpaw"+w,z,Ct,X),t.cone({tag:"pastern",bone:"fpaw"+w,group:z,a:Ct,b:B,ra:.0148,rb:.0158,k:.01}),l1(t,"fhoof"+w,z,B,xt,.97,X);let mt="H"+w,H=i["hip"+w],lt=i["knee"+w],_t=i["hock"+w],ft=i["mtp"+w],U=i["hcoffin"+w],N=i["htoe"+w];f({tag:"thigh",bone:"femur"+w,group:mt,c:E(Tt(H,lt,.42),tt([.022,0,-.03])),ydir:G(lt,H),lateral:P,r:[.036*C,.125,.095],k:.06}),t.cone({tag:"thighfront",bone:"femur"+w,group:mt,a:tt([.075,.585,-.28]),b:E(lt,tt([0,.03,.02])),ra:.05,rb:.03,k:.05}),t.cone({tag:"hamstring",bone:"femur"+w,group:mt,a:tt([.05,.58,-.47]),b:E(Tt(lt,_t,.3),[0,0,-.04]),ra:.05,rb:.027,k:.04}),f({tag:"flankfold",bone:"femur"+w,group:mt,c:tt([.095,.41,-.19]),ydir:[-.1,.3,.12],lateral:P,r:[.025,.065,.038],k:.05}),t.sphere({tag:"stifle",bone:"tibia"+w,group:mt,c:E(lt,tt([.004,.005,.014])),rad:.027,k:.035}),f({tag:"gaskin",bone:"tibia"+w,group:mt,c:E(Tt(lt,_t,.3),tt([.004,0,-.022])),ydir:G(_t,lt),lateral:P,r:[.034*C,.075,.043],k:.03}),t.cone({tag:"shin",bone:"tibia"+w,group:mt,a:Tt(lt,_t,.1),b:_t,ra:.026,rb:.017,k:.025}),t.cone({tag:"achilles",bone:"tibia"+w,group:mt,a:E(Tt(lt,_t,.45),[0,0,-.035]),b:E(_t,[0,.03,-.03]),ra:.012,rb:.01,k:.015}),t.sphere({tag:"calcaneus",bone:"metatarsus"+w,group:mt,c:E(_t,[0,.027,-.027]),rad:.014,k:.012}),f({tag:"hock",bone:"metatarsus"+w,group:mt,c:E(_t,[0,.004,-.002]),ydir:[0,1,.25],lateral:P,r:[.019,.029,.021],k:.015}),t.cone({tag:"cannon",bone:"metatarsus"+w,group:mt,a:E(_t,[0,-.016,.002]),b:E(ft,[0,.01,0]),ra:.0145,rb:.013,k:.01}),t.cone({tag:"tendon",bone:"metatarsus"+w,group:mt,a:E(_t,[0,-.016,-.012]),b:E(ft,[0,.015,-.012]),ra:.0085,rb:.0105,k:.01}),f({tag:"fetlock",bone:"metatarsus"+w,group:mt,c:E(ft,[0,0,-.004]),ydir:[0,1,.3],lateral:P,r:[.018,.019,.02],k:.01}),c1(t,"hpaw"+w,mt,ft,X),t.cone({tag:"pastern",bone:"hpaw"+w,group:mt,a:ft,b:U,ra:.0145,rb:.0155,k:.01}),l1(t,"hhoof"+w,mt,U,N,.93,X)}for(let w=0;w<Gn;w++){let X=w/Gn,P=(w+1)/Gn,tt=i["tail"+w],z=i["tail"+(w+1)],Q=.026-.014*X,at=.026-.014*P;t.cone({tag:w===0?"tailhead":"tail",bone:"tail"+w,a:tt,b:z,ra:Q,rb:at,k:w===0?.03:.008,thin:w>=Gn-2})}return l>.02&&sM(t,i,n,l,{gw:m,nk:k,lk:C,heavy:o,merino:u,R:h,lamb:r,ram:a}),t}function sM(t,e,n,i,r){let{gw:s,nk:a,heavy:o,merino:c,R:l}=r,u=[],h=H=>(u.push(H),H),f=.035+.25*i,p=.155*s+i,d=.685+i*.72,m=.305-i*.3,b=(d+m)/2,y=(d-m)/2,_=[{bone:"chest",z:.2,w:.9,t:0,b:.02,rz:.16+i*.7},{bone:"spine3",z:.03,w:1,t:0,b:-.01,rz:.17+i*.45},{bone:"spine2",z:-.14,w:1.02,t:0,b:0,rz:.15+i*.4},{bone:"spine1",z:-.28,w:1.02,t:.005,b:.03,rz:.13+i*.4},{bone:"pelvis",z:-.4,w:.98,t:0,b:.06,rz:.13+i*.8}];for(let H of _){let lt=p*H.w,_t=d-H.t,ft=m+H.b,U=(_t+ft)/2,N=(_t-ft)/2;h(t.ell({tag:"fleece",bone:H.bone,c:[0,U+N*.25,H.z],r:[lt*.98,N*.78,H.rz],k:f})),h(t.ell({tag:"fleece",bone:H.bone,c:[0,U-N*.28,H.z],r:[lt,N*.74,H.rz*.96],k:f})),h(t.ell({tag:"fleece",bone:H.bone,c:[0,_t-lt*.45,H.z],r:[lt*.92,lt*.46,H.rz*.98],k:f}))}h(t.ell({tag:"fleece",bone:"chest",c:[0,.43,.3],r:[.1+i*.8,.13+i*.6,.09+i],k:f})),h(t.ell({tag:"woolbelly",bone:"spine2",c:[0,b-y*.55,-.06],r:[p*.82,y*.45,.3+i*.3],k:f}));for(let H of[1,-1])h(t.ell({tag:"fleece",bone:"pelvis",c:[.065*H,.5,-.47],r:[.075+i*.8,.13+i*.4,.075+i*.95],k:f}));let g=i*(c?1:.9);h(t.ell({tag:"woolneck",bone:"neck1",c:[0,.58,.33],r:[.09*a+g,.11+g,.1+g*.6],axis:T(G(e.neckMid,e.neckBase)),up:[0,1,-.6],k:f})),h(t.ell({tag:"woolneck",bone:"neck1",c:[0,.66,.39],r:[.07*a+g,.085+g,.078+g*.32],axis:T(G(e.neckMid,e.neckBase)),up:[0,1,-.6],k:f}));let A=n.horns?.035:0,k=Tt(e.neckMid,e.occiput,.44-A*4);h(t.ell({tag:"woolneck",bone:"neck2",c:E(k,[0,-.012,-.016]),r:[.05*a+g*.62,.05+g*.36,.048+g*.26],axis:T(G(e.occiput,e.neckMid)),up:[0,1,-.4],k:f*.8}));let S=E(Tt(e.occiput,e.neckMid,.12+A*3),[0,-.058,-.012]),R=E(Tt(e.occiput,e.neckMid,.75),[0,-.02,0]);if(h(t.cone({tag:"woolneck",bone:"neck2",a:S,b:R,ra:.048+g*.3,rb:.058*a+g*.6,k:f*.6})),(n.topknot||0)>.05){let H=n.topknot;h(t.ell({tag:"woolpoll",bone:"head",c:Ee([0,.03,-.055+.015*H]),r:[.032+.018*H,.01+i*.15*H,.028+.022*H],axis:Le,up:en,k:.02}))}if(c)for(let H of[1,-1])h(t.ell({tag:"woolcheek",bone:"head",c:Ee([.036*H,-.035,-.05]),r:[.03+i*.25,.045,.045],axis:Le,up:en,k:.025}));for(let H of["L","R"]){let lt=H==="L"?1:-1,_t=O=>[O[0]*lt,O[1],O[2]],ft=e["shoulder"+H],U=e["elbow"+H],N=e["wrist"+H],Rt=e["hip"+H],At=e["knee"+H],Ft=e["hock"+H],v=i*(c?.85:.7);h(t.ell({tag:"woolarm",bone:"humerus"+H,group:"F"+H,c:E(Tt(ft,U,.55),_t([.008,0,-.01])),r:[.045+v*.8,.1+v*.5,.06+v*.7],axis:T(G(U,ft)),up:[0,0,1],k:f})),h(t.cone({tag:"woolleg",bone:"radius"+H,group:"F"+H,a:E(U,[0,.01,-.01]),b:Tt(U,N,c?.75:.28),ra:.035+v*.55,rb:.024+v*(c?.25:.35),k:.03})),h(t.ell({tag:"woolthigh",bone:"femur"+H,group:"H"+H,c:E(Tt(Rt,At,.5),_t([.02,-.01,-.04])),r:[.05+v*.8,.14+v*.4,.1+v*.8],axis:T(G(At,Rt)),up:[0,0,1],k:f})),h(t.cone({tag:"woolleg",bone:"tibia"+H,group:"H"+H,a:E(At,_t([0,0,-.03])),b:E(Tt(At,Ft,c?.85:.62),[0,0,-.012]),ra:.045+v*.6,rb:.026+v*(c?.3:.35),k:.03}))}let I=n.tailLen??.34;for(let H=0;H<Gn;H++){let lt=H/Gn,_t=(H+1)/Gn,ft=e["tail"+H],U=e["tail"+(H+1)],N=Math.min(i,.04)*(I>.15?.6:1.2);h(t.cone({tag:"wooltail",bone:"tail"+H,a:ft,b:U,ra:.03+N*(1-.3*lt),rb:.03*(1-.35*_t)+N*(1-.3*_t),k:H===0?.022:.012,thin:H>=Gn-2}))}let C=c?n.folds??.6:0;if(C>.05)for(let H=0;H<4;H++){let lt=.15+H*.22,_t=Tt(e.neckBase,e.occiput,lt*.8),ft=(.075*a+g)*(1.02-.2*lt);h(t.ell({tag:"fold",bone:lt<.45?"neck1":"neck2",c:E(_t,[0,-.01,.01]),r:[ft+.012*C,ft*1.1+.012*C,.018+.008*C],axis:T(G(e.occiput,e.neckBase)),up:[0,1,-.5],k:.03}))}if(i<.016)return;let w=Tl(i,c),X=w*1.55,P=u.filter(H=>!H.carve),tt=H=>Gt.evalList(P,H[0],H[1],H[2]),z=H=>T([tt([H[0]+.001,H[1],H[2]])-tt([H[0]-.001,H[1],H[2]]),tt([H[0],H[1]+.001,H[2]])-tt([H[0],H[1]-.001,H[2]]),tt([H[0],H[1],H[2]+.001])-tt([H[0],H[1],H[2]-.001])]),Q=X,at=new Map,ut=H=>`${Math.floor(H[0]/Q)},${Math.floor(H[1]/Q)},${Math.floor(H[2]/Q)}`,pt=H=>{let lt=Math.floor(H[0]/Q),_t=Math.floor(H[1]/Q),ft=Math.floor(H[2]/Q);for(let U=-1;U<=1;U++)for(let N=-1;N<=1;N++)for(let Rt=-1;Rt<=1;Rt++){let At=at.get(`${lt+U},${_t+N},${ft+Rt}`);if(At){for(let Ft of At)if(Math.hypot(Ft[0]-H[0],Ft[1]-H[1],Ft[2]-H[2])<X)return!0}}return!1},Ct=P.map(H=>H.type===0?H.P[12]*H.P[13]+H.P[13]*H.P[14]+H.P[12]*H.P[14]:.02),B=Ct.reduce((H,lt)=>H+lt,0),xt=Math.round(Math.min(16e3,10*B*4/(X*X))),mt=[];for(let H=0;H<xt;H++){let lt=l()*B,_t=0;for(;_t<P.length-1&&lt>Ct[_t];)lt-=Ct[_t],_t++;let ft=P[_t],U;if(ft.type===0){let v=T([l()*2-1,l()*2-1,l()*2-1]),O=ft.P;U=[0,1,2].map(ot=>O[ot]+O[3+ot]*v[0]*O[12]+O[6+ot]*v[1]*O[13]+O[9+ot]*v[2]*O[14])}else{let v=ft.P,O=l();U=[v[0]+v[3]*O+(l()-.5)*.05,v[1]+v[4]*O+(l()-.5)*.05,v[2]+v[5]*O+(l()-.5)*.05]}let N=!0;for(let v=0;v<6;v++){let O=tt(U);if(Math.abs(O)<3e-4)break;let ot=z(U);U=G(U,$(ot,O)),v===5&&Math.abs(tt(U))>.003&&(N=!1)}if(!N||ni(U[0],U[1],U[2])>-.03||U[1]<.1||pt(U))continue;let Rt=ut(U);at.has(Rt)||at.set(Rt,[]),at.get(Rt).push(U);let At=null,Ft=1e9;for(let v of P){let O=Gt.dist(v,U[0],U[1],U[2]);O<Ft&&(Ft=O,At=v)}mt.push({p:U,n:z(U),owner:At})}for(let H of mt){let lt=H.n,_t=wl(lt,H.p,e),ft=w*(.8+.4*l())*(.35+.65*M(-.03,-.1,ni(H.p[0],H.p[1],H.p[2]))),U=H.owner.group!=="axial",N=G(H.p,$(lt,ft*(.82+.08*l())));t.ell({tag:U?"lockleg":"lock",bone:H.owner.bone,group:H.owner.group,c:N,r:[ft,ft*.9,ft*(1.3+.35*l())],axis:_t,up:lt,k:.01+.3*ft})}}function c1(t,e,n,i,r){for(let s of[1,-1])t.sphere({tag:"dewclaw",bone:e,group:n,c:E(i,[.009*s*r,-.006,-.02]),rad:.0052,k:.004})}function l1(t,e,n,i,r,s,a){let o=(i[2]+r[2])*.5;for(let c of[1,-1]){let l=i[0]+.0102*c*s,u=[l,i[1]+.008,i[2]-.004],h=[l-.002*c,.006,r[2]-.004],f=[l,.008,i[2]-.015];t.cone({tag:"hoof",bone:e,group:n,a:u,b:h,ra:.0112*s,rb:.0052*s,k:.006}),t.cone({tag:"hoof",bone:e,group:n,a:f,b:[h[0],.006,o+.004],ra:.0108*s,rb:.0088*s,k:.008}),t.sphere({tag:"heelbulb",bone:e,group:n,c:[l,.013,i[2]-.019],rad:.0102*s,k:.008})}t.cone({tag:"coronet",bone:e,group:n,a:E(i,[0,.012,-.01]),b:E(i,[0,.006,.008]),ra:.0165*s,rb:.0165*s,k:.008}),t.ell({tag:"cleft",bone:e,group:n,c:[i[0],.006,o+.012],r:[.0022,.02,.028],k:.002,carve:!0}),t.ell({tag:"sole",bone:e,group:n,c:[i[0],-.1+.001,o],r:[.1,.1,.1],k:.002,carve:!0})}var iM,vl,Sl,In,rM,a1,o1,Tl,Al,Vo=qt(()=>{hs();de();De();qe();zo();iM=[.058,-.004,.013],vl=(()=>{let t=38*Math.PI/180;return T(E([Math.cos(t),0,0],$(Le,Math.sin(t))))})(),Sl={c:G(Ee(iM),wn),r:.0145,back:.003,yaw:Math.atan2(vl[0],vl[2]),pitch:Math.asin(vl[1]),lid:.0017,R:.017,d:.0095,off:-6e-4,tilt:0,irisZ:.0081,irisR:.0112};Sl.tilt=va(Sl,wn,Le)+.16;In=Sl,rM=[1,0,0];a1=new WeakMap,o1=["occiput","neckMid","neckBase","chestMid","thoraxRear","lumbarMid","lumbosacral","tailBase"];Tl=(t,e)=>Math.min(.032,.01+.2*t)*(e?.75:1),Al=new Set(["fleece","woolneck","woolarm","woolthigh","woolweb","woolbelly","wooltail","woolpoll","woolcheek","lock","lockleg","woolleg","fold"])});function f1(t,e,n){let i=n.res,r=.2+(e.wool||0)*1.3,s=.0065*(1+1.6*(e.wool||0))*i,a=Math.max(Ml.band,s*1.2),o=n.eyePatches||i<=2?[Wo,u1].flatMap(u=>u.centres.map(h=>({c:h,R:u.R,B:u.B,h:u.h*Math.max(1,i)}))):[],c=i===2?.78:1,l=[{name:"head",part:"body",bmin:[-.3,.5,.3],bmax:[.3,1.05,.8],h:.0031*i*c,F:6,clip:(u,h,f)=>ni(u,h,f)>-a,patches:o},{name:"jaw",part:"jaw",bmin:[-.05,.5,.45],bmax:[.05,.8,.8],h:.0027*i*c,F:6,rigidBone:"jaw"}];return e.horns&&e.horns.turns>0&&l.push({name:"horn",part:"horn",bmin:[-.36,.5,.2],bmax:[.36,1.12,.8],h:(e.horns.base>.025?.0042:.003)*i,F:6,rigidBone:"head"}),{jobs:[[{name:"body",part:"body",bmin:[-r-.02,-.01,-.62-r],bmax:[r+.02,1.02,.72],h:s,F:4,clip:(u,h,f)=>ni(u,h,f)<a}],l],fade(u,h,f,p,d){let m=ni(u,h,f);if(p==="body")return 1-M(-a,a,m);if(p==="head"){let b=M(-a,a,m);if(o.length){let y=aM(u,h,f);b*=d?y:1-y}return b}return 1}}}var Wo,u1,d1,aM,El=qt(()=>{Vo();hs();De();de();zo();zo();Wo={R:.024,B:.004,h:.0011,centres:[1,-1].map(t=>_e(In,wn,t).c)},u1={R:.024,B:.004,h:.0012,centres:[Ee([0,-.022,.195])]},d1=(t,e,n,i)=>{let r=1e9;for(let s of t.centres)r=Math.min(r,Math.hypot(e-s[0],n-s[1],i-s[2]));return 1-M(t.R-t.B,t.R+t.B,r)},aM=(t,e,n)=>Math.max(d1(Wo,t,e,n),d1(u1,t,e,n))});function oM(t){let e=kl[t.coat]||kl.white;e===kl.white&&(Math.imul(t.coatSeed||0,2654435761)>>>28)%4!==0&&(e={...e,nose:5919313,muzzle:13814470});let n=t.coatShade||0,i=t.coatLightness||0,r=a=>{let o=bt(a);return[o[0]*(1+.05*n+i),o[1]*(1+i),o[2]*(1-.06*n+i)]},s={};for(let[a,o]of Object.entries(e))s[a]=typeof o=="number"&&a!=="black"?r(o):o;return s.horn=bt(t.hornColor||10257506),s.hornDark=bt(7232066),s}function p1(t){let{model:e,rig:n,pos:i,nrm:r,regionOf:s,regionNames:a,weights:o,nV:c,params:l,lists:u}=t,{BONES:h}=n,f=n.J,p=Ie(7331+(l.coatSeed||0)),d=oM(l),m=l.age==="juvenile",b=l.variant==="merino",y=l.staple??.014,_=l.wool??.07,{dominant:g,axialS:A,skinIndex:k,skinWeight:S,limbMember:R}=o,I=o.axialLengths,C=Y=>[i[Y*3],i[Y*3+1],i[Y*3+2]],w=Y=>[r[Y*3],r[Y*3+1],r[Y*3+2]],X=I[1],P=I[3],tt=I[8],z=e.prims.filter(Y=>Y.tag==="eyesocket"),Q=e.forPart("jaw"),at=e.forPart("body").filter(Y=>Y.bone==="head"&&!Y.carve),ut=e.prims.filter(Y=>Y.tag==="preorbital"),pt=e.prims.filter(Y=>Y.tag==="nostril"||Y.tag==="philtrum"),Ct=e.prims.filter(Y=>Al.has(Y.tag)&&Y.tag!=="lock"&&Y.tag!=="lockleg"&&!Y.carve),B=h.map(Y=>/^(scapula|humerus|radius|metacarpus|fpaw|fhoof|femur|tibia|metatarsus|hpaw|hhoof)/.test(Y.name)),xt=h.map(Y=>/^(scapula|humerus|radius|metacarpus|fpaw|fhoof)/.test(Y.name)),mt=Y=>{let st=G(Y,wn);return[st[0],zt(st,en),zt(st,Le)]},H=Y=>a[s[Y]],lt=[Ho(l,1),Ho(l,-1)],_t=Tl(_,b),ft=new Array(c);for(let Y=0;Y<c;Y++){let st=u[Y],j=C(Y),K=1e9,Z="";for(let V of st){if(V.carve)continue;let wt=Gt.dist(V,j[0],j[1],j[2]);wt<K&&(K=wt,Z=V.tag)}ft[Y]=Z}let U=new Uint8Array(c),N=new Float32Array(c),Rt=new Int16Array(c).fill(-1);for(let Y=0;Y<c;Y++){let st=h[g[Y]].name,j=C(Y),K=H(Y),Z=-1,V=0;for(let wt=0;wt<4;wt++){let W=k[Y*4+wt],It=S[Y*4+wt];B[W]&&It>V&&(V=It,Z=W)}Rt[Y]=Z,N[Y]=Z>=0?M(.15,.85,R[Y]):0,K==="horn"?U[Y]=7:K==="jaw"?U[Y]=6:st.startsWith("ear")?U[Y]=5:st.startsWith("tail")&&A[Y]>tt+.01?U[Y]=4:A[Y]<X+.01||K==="head"&&ni(j[0],j[1],j[2])>.02?U[Y]=2:A[Y]<P?U[Y]=1:U[Y]=0,U[Y]>=2&&(N[Y]=0)}let At=new Float32Array(c),Ft=new Float32Array(c),v=Ct.length>0,O=e.prims.filter(Y=>Y.tag==="lock"||Y.tag==="lockleg"),ot=Y=>{let st=1e9;for(let j of O){let K=Y[0]-j.P[0],Z=Y[1]-j.P[1],V=Y[2]-j.P[2],wt=K*K+Z*Z+V*V;wt<st&&(st=wt)}return M(1.4*_t,2.4*_t,Math.sqrt(st))*4};for(let Y=0;Y<c;Y++){let st=ft[Y],j=U[Y];if(!(j===7||j===5||j===6)){if(v){let K=C(Y),Z=Gt.evalList(Ct,K[0],K[1],K[2]);if(!Al.has(st)&&!(j<=1&&Z<.012&&N[Y]<.5))continue;At[Y]=1,Ft[Y]=M(-.08*_t,.3*_t,Z+.09*_t*ot(K))}else if(j<=1||j===4){let K=C(Y),Z=N[Y],V=Rt[Y],wt=V>=0&&xt[V]?.3:.26;At[Y]=1-Z*M(wt+.03,wt-.03,K[1]),Ft[Y]=.5+.5*(pe(K[0]*40,K[1]*40,K[2]*40,2)-.5)*2}}}for(let Y=0;Y<(d.black?0:c);Y++){let st=U[Y];if(st!==1&&st!==2)continue;let j=C(Y),K=mt(j),Z=.006*(ge(j[0]*120,j[1]*120,j[2]*120)-.5),V=-.14+.387*(K[2]+.03),wt=Math.max(M(-.061,-.071,K[2]+Z),M(-.006,-.016,K[1]-V+Z));wt<=At[Y]||(At[Y]<=0&&(Ft[Y]=.5+.5*(pe(j[0]*40,j[1]*40,j[2]*40,2)-.5)*2),At[Y]=wt)}Fn(At,o.neighbors,1),Fn(At,o.neighbors,8,Y=>U[Y]!==2||!u[Y].some(st=>st.tag==="woolpoll"));let nt=new Float32Array(c*3),Mt=[0,.03,-.02],Lt=Y=>{let st=mt(Y),j=[st[0]-Mt[0],(st[1]-Mt[1])*.4,st[2]-Mt[2]+.05],K=T(E($(en,j[1]-.03),E($(Le,j[2]),[j[0],0,0])));return st[2]<-.05&&(K=T(E(K,[0,-.6,-.8]))),K};for(let Y=0;Y<c;Y++){let st=C(Y),j=w(Y),K=U[Y],Z=h[g[Y]],V;if(K===5)V=T(G(Z.tail,Z.head));else if(K===7)V=[0,1,0];else if(K===2||K===6){V=Lt(st);let W=220;V=T(E(V,[ge(st[0]*W,st[1]*W,st[2]*W)-.5,ge(st[0]*W+7,st[1]*W+3,st[2]*W)-.5,ge(st[0]*W+3,st[1]*W+11,st[2]*W+5)-.5].map(It=>It*.9)))}else if(K===4)V=T(G(Z.tail,Z.head));else{let W=o.segT[Y*2]|0,It=n.AXIAL.points[W],D=n.AXIAL.points[Math.min(W+1,n.AXIAL.points.length-1)];V=T(G(D,It)),K===0&&(V=T(E(V,[0,-.8*Math.abs(j[0]),0]))),K===1&&(V=T(E(V,[0,-.6,.1])));let F=N[Y];if(F>0&&Rt[Y]>=0){let it=h[Rt[Y]],St=T(G(it.tail,it.head));/hoof/.test(it.name)?St=[0,-1,.1]:St=T(E(St,[0,-.3,0])),V=T(E($(V,1-F),$(St,F)))}}At[Y]<=.5&&N[Y]>.3&&(V=T(E(V,[ge(st[0]*220,st[1]*220,st[2]*220)-.5,ge(st[0]*220+7,st[1]*220+3,st[2]*220)-.5,ge(st[0]*220+3,st[1]*220+11,st[2]*220+5)-.5].map(It=>It*.8)))),At[Y]>.5&&(V=wl(j,st,f));let wt=G(V,$(j,zt(V,j)));ye(wt)<1e-4&&(wt=Kt(j,[1,0,0])),wt=T(wt),nt[Y*3]=wt[0],nt[Y*3+1]=wt[1],nt[Y*3+2]=wt[2]}{let Y=new Float32Array(c),st=new Float32Array(c),j=new Float32Array(c);for(let Z=0;Z<c;Z++)Y[Z]=nt[Z*3],st[Z]=nt[Z*3+1],j[Z]=nt[Z*3+2];let K=Z=>At[Z]<=.5;for(let Z of[Y,st,j])Fn(Z,o.neighbors,3,K);for(let Z=0;Z<c;Z++){if(At[Z]<=.5)continue;let V=C(Z),wt=w(Z),W=140,It=E([Y[Z],st[Z],j[Z]],$([ge(V[0]*W,V[1]*W,V[2]*W)-.5,ge(V[0]*W+17,V[1]*W+3,V[2]*W)-.5,ge(V[0]*W+5,V[1]*W+31,V[2]*W+9)-.5],.3)),D=G(It,$(wt,zt(It,wt)));ye(D)<1e-4&&(D=Kt(wt,[1,0,0])),D=T(D),nt[Z*3]=D[0],nt[Z*3+1]=D[1],nt[Z*3+2]=D[2]}}let Yt=new Float32Array(c).fill(.02),yt=new Float32Array(c*4),Vt=new Float32Array(c).fill(1),Xt=new Float32Array(c),vt=new Float32Array(c*4),ht=new Float32Array(c*4),Nt=m?.007:.0045;for(let Y=0;Y<c;Y++){let st=C(Y),j=w(Y),K=U[Y],Z=ft[Y],V,wt=kt.FUR,W=Nt,It=1,D=.22,F=0,it=Rt[Y],St=it>=0?h[it].name:"",q=pe(st[0]*6,st[1]*6,st[2]*6,3)-.5;if(K===0||K===1||K===4){V=et(d.hair,d.hairShade,M(.2,-.6,j[1])*.6);let ct=N[Y];if(v&&K===1&&ct<.3&&(V=et(V,d.clean,1-ct/.3)),W=Dt(.006,.004,ct),(Z==="udder"||Z==="teat")&&(wt=kt.SKIN,W=Z==="teat"?0:.002,D=.35,V=d.black?et(d.skin,[.1,.08,.08],.3):d.skin),Z==="scrotum"&&(W=.005,V=et(V,d.skin,.25)),/hoof|paw/.test(St)&&cM.has(Z)){let J=f[(St[0]==="f"?"fcoffin":"hcoffin")+h[it].side];(Z==="dewclaw"||st[1]<J[1]+.006+.35*(st[2]-J[2]))&&(wt=kt.KERATIN,W=0,D=.45,V=d.hoof,d.black||(V=et(V,[.06,.05,.045],M(.3,.7,ge(st[0]*300,3.1,st[2]*90))*.7*(l.hoofStripe??.5))),Z==="heelbulb"&&(V=et(V,[.1,.08,.07],.4)))}}else if(K===5){let ct=e.prims.find(Pt=>Pt.tag==="ear"&&Pt.bone===(st[0]>0?"earL":"earR")),J=[ct.P[9],ct.P[10],ct.P[11]],gt=zt(j,J);V=d.hair,W=.0035;let dt=e.prims.find(Pt=>Pt.tag==="earinner"&&Pt.bone===ct.bone),Ot=dt?Math.abs(Gt.dist(dt,st[0],st[1],st[2])):1,Et=Math.max(.2*M(.35,.8,gt),M(.0025,5e-4,Ot)*M(-.3,0,gt));W=Dt(W,.002,Et),V=et(V,d.earIn,.55*Et)}else if(K===7){let ct=st[0]>=0?0:1,J=lt[ct],gt=0,dt=1e9;for(let Pt=0;Pt+1<J.length;Pt++){let Bt=J[Pt].p,Jt=J[Pt+1].p,se=G(Jt,Bt),ce=te(zt(G(st,Bt),se)/zt(se,se),0,1),jt=E(Bt,$(se,ce)),ie=ye(G(st,jt));ie<dt&&(dt=ie,gt=J[Pt].t+(J[Pt+1].t-J[Pt].t)*ce)}wt=kt.KERATIN,W=0,D=.3,V=et(d.hornDark,d.horn,M(0,.35,gt)),V=et(V,$(d.horn,1.12),M(.75,1,gt)*.5);let Ot=(l.horns?.turns||1)*.5*gt,Et=.5+.5*Math.sin(Ot*2*Math.PI/.012);V=$(V,1-.14*Et*(1-M(.8,1,gt))),V=$(V,.9+.2*ge(st[0]*300,st[1]*60,st[2]*300))}else{let ct=mt(st);V=et(d.hair,d.hairShade,M(.1,-.7,zt(j,en))*.5),W=(m?.0065:.0055)*(1+.25*M(.02,-.06,ct[2]));let J=M(.12,.175,ct[2]);V=et(V,d.muzzle,J*.7),W=Dt(W,.0018,J);let gt=Wo.centres.reduce((Qt,oe)=>Math.min(Qt,Math.hypot(st[0]-oe[0],st[1]-oe[1],st[2]-oe[2])),1);V=et(V,d.muzzle,M(.024,.012,gt)*.2),W=Math.min(W,Dt(.003,W,M(.012,.022,gt)));let dt=ge(st[0]*160,st[1]*160,st[2]*160)-.5;V=$(V,1+.16*dt+.08*(pe(st[0]*30,st[1]*30,st[2]*30,2)-.5));{let Qt=Lt(st),oe=zt(st,Qt),me=[st[0]-Qt[0]*oe*.85,st[1]-Qt[1]*oe*.85,st[2]-Qt[2]*oe*.85],Ae=ge(me[0]*230+5,me[1]*230,me[2]*230+9)-.5;V=$(V,1+(d.black?.5:.22)*Ae*M(.0025,.004,W))}d.black||(V=$(V,1-.1*M(.55,.8,pe(st[0]*22+3,st[1]*22,st[2]*22+1,2))));let Ot=gt<.019,Et=M(.0205,.0178,gt);for(let Qt of Ot?z:[]){let oe=Math.abs(Gt.dist(Qt,st[0],st[1],st[2]));if(oe<.0026&&gt<.0178&&(It=Math.min(It,oe-.0011)),oe<.001&&gt<.0178)wt=kt.DARK_SKIN,W=0;else if(oe<.005){let me=M(.005,.0025,oe)*Et;V=et(V,d.lid,me),W=Math.min(W,Dt(.0018,6e-4,me))}}let Pt=d.nose[0]+d.nose[1]+d.nose[2]>.45;for(let Qt of pt){let oe=Gt.dist(Qt,st[0],st[1],st[2]);if(Qt.tag!=="philtrum"&&oe<.005){let me=-Gt.evalList(at,st[0],st[1],st[2]),Ae=M(2e-4,.0012,me),re=Math.max(Ae,.5*M(.002,0,oe));V=et(V,Pt?[d.nose[0]*.36,d.nose[1]*.22,d.nose[2]*.26]:$(d.nose,d.black?.4:.28),re),W=Math.min(W,.0012*(1-M(.25,.6,Ae)))}}{let Qt=M(.0012,4e-4,Math.abs(ct[0]))*M(-.026,-.03,ct[1])*M(.19,.196,ct[2])*M(.1,.4,zt(j,Le));Qt>0&&(V=et(V,$(d.nose,Pt?.75:.7),Qt*.85),W=Math.min(W,Dt(W,4e-4,Qt)))}let Bt=M(.15,.5,zt(j,Le))*M(.17,.182,ct[2]),Jt=Math.hypot(ct[0]/.021,(ct[1]+.017)/.014),se=M(.006,.003,Math.abs(ct[0]))*M(-.04,-.033,ct[1])*M(-.012,-.02,ct[1]),ce=ge(st[0]*260,st[1]*260,st[2]*260),jt=Bt*Math.max(M(1.2+.25*ce,.7,Jt),se);jt>0&&(V=et(V,d.nose,jt),W=Dt(W,Math.min(W,.0012),jt)),d.black||(V=et(V,et(d.nose,V,.5),J*M(1.9,1.1,Jt)*M(.35,.75,ce)*.5*(1-jt)));let ie=zt(j,en),ne=M(.15,.165,ct[2]),ae=d.black?$(d.muzzle,.7):et(d.muzzle,et(d.skin,d.nose,.3),.3);if(a[s[Y]]!=="jaw"){let Qt=Gt.evalList(Q,st[0],st[1],st[2]);ct[2]>.135&&Qt<.004&&(It=Math.min(It,Math.abs(Qt)-.0014*ne),W=Math.min(W,.0012),Qt<0&&(V=ae,W=0,Qt<-.004&&ie<-.6&&(wt=kt.MOUTH)))}else{let Qt=Gt.evalList(at,st[0],st[1],st[2]);Qt<.0035&&(It=Math.min(It,Math.abs(Qt)-.0014*ne),W=Math.min(W,.0012),Qt<0&&(V=ae,W=0,Qt<-.004&&ie>.6&&(wt=kt.MOUTH)))}ut.reduce((Qt,oe)=>Math.min(Qt,Gt.dist(oe,st[0],st[1],st[2])),1)<.003&&(V=$(V,d.black?.8:.75),W=Math.min(W,.002))}let rt=At[Y];if(rt>.01&&wt===kt.FUR){let ct=Ft[Y],J=te(j[1],-1,1),gt=et(et(d.crevice,d.clean,.62),d.clean,M(0,.45,ct));gt=et(gt,d.tip,M(.3,1,ct)*(d.black?.35:.55)),gt=et(gt,d.dust,M(.6,.95,J)*.22*M(.2,.8,ct));let dt=M(.34,.2,st[1])*(1-N[Y]*.5),Ot=M(-.35,-.5,st[2])*M(.55,.35,st[1]);gt=et(gt,d.stain,Math.max(dt,Ot)*.3);let Et=ge(st[0]*45,st[1]*45,st[2]*45)-.5;gt=[gt[0]*(1+.035*q+.05*Et),gt[1]*(1+.03*q+.05*Et),gt[2]*(1+.025*q+.045*Et)],V=et(V,gt,rt);let Pt=M(-.09,-.01,ni(st[0],st[1],st[2])),Bt=y*Dt(.75,1.1,ct)*(1-.3*Pt);W=Dt(W,Bt,rt),D=Dt(D,b?.22:.15,rt),F=rt*.08}else if(wt===kt.FUR){let ct=K<=1?ge(st[0]*160,st[1]*160,st[2]*160)-.5:0;V=[V[0]*(1+.08*q+.14*ct),V[1]*(1+.07*q+.14*ct),V[2]*(1+.06*q+.14*ct)]}Vt[Y]=It,Xt[Y]=W,vt[Y*4]=V[0],vt[Y*4+1]=V[1],vt[Y*4+2]=V[2],vt[Y*4+3]=wt,ht[Y*4]=D,ht[Y*4+3]=F}Fn(Xt,o.neighbors,2,Y=>vt[Y*4+3]!==kt.FUR);{let Y=e.prims.filter(V=>!V.carve&&V.part!=="horn"&&(V.bone==="head"||V.bone==="jaw"||V.bone==="neck2"||V.bone==="neck1"&&/neck|throat/.test(V.tag))),st=Y.filter(V=>V.part!=="jaw"),j=Y.filter(V=>V.part==="jaw"),K=e.prims.filter(V=>!V.carve&&(V.bone==="head"||V.bone==="jaw")&&V.part!=="horn"),Z=!!d.black;for(let V=0;V<c;V++){let wt=U[V];if(wt!==2&&wt!==6||vt[V*4+3]!==kt.FUR||At[V]>.5)continue;let W=C(V),It=w(V),D=mt(W),F=D[2]>.1&&D[1]<-.025,it=wt===6?j:F?st:Y,St=0;for(let[Et,Pt]of[[1,.005],[2,.011],[3,.019],[4,.03]]){let Bt=Gt.evalList(it,W[0]+It[0]*Pt,W[1]+It[1]*Pt,W[2]+It[2]*Pt);St+=Math.max(0,Pt-Bt)/Pt/Et}let q=0;for(let Et of[.007,.014]){let Pt=Gt.evalList(K,W[0]-It[0]*Et,W[1]-It[1]*Et,W[2]-It[2]*Et);q+=.5*te((Et+Pt)/Et,0,1)}let rt=mt(W),ct=[It[0],zt(It,en),zt(It,Le)],J=M(-.2,.8,ct[1]*.8+ct[2]*.35),gt=te(1-(Z?.75:.6)*St,Z?.45:.6,1),dt=Z?1+.9*M(.08,.5,q)+.9*J:1+.04*M(.1,.5,q),Ot=gt*Dt(dt,1,M(.165,.185,rt[2]));vt[V*4]*=Ot,vt[V*4+1]*=Ot,vt[V*4+2]*=Ot}}if(O.length){let Y=d.clean[0]+d.clean[1]+d.clean[2]<.6,st=Y?et(d.crevice,d.clean,.4):et(d.crevice,d.clean,.15);for(let j=0;j<c;j++){if(At[j]<.5||vt[j*4+3]!==kt.FUR)continue;let K=C(j),Z=1e9,V=1e9;for(let D of u[j]){if(D.tag!=="lock"&&D.tag!=="lockleg")continue;let F=K[0]-D.P[0],it=K[1]-D.P[1],St=K[2]-D.P[2],q=F*D.P[9]+it*D.P[10]+St*D.P[11],rt=Math.sqrt(Math.max(0,F*F+it*it+St*St-.55*q*q));rt<Z?(V=Z,Z=rt):rt<V&&(V=rt)}if(V>1e8)continue;let wt=ge(K[0]*30+3,K[1]*30,K[2]*30+7),W=.0011+.0012*ge(K[0]*90,K[1]*90+5,K[2]*90);Yt[j]=te((V-Z)*.5-W,-.02,.02);let It=At[j]*M(.3,.6,wt)*(b?.4:Y?.35:.5);yt[j*4]=st[0],yt[j*4+1]=st[1],yt[j*4+2]=st[2],yt[j*4+3]=It}}return globalThis.__sheepDbg&&globalThis.__sheepDbg.push({region:U,wool:At,tint:vt,furLen:Xt,pos:i,HL:mt,nV:c}),{comb:nt,tint:vt,pattern:Yt,mark:Vt,furLen:Xt,patternColor:yt,surf:ht,stats:{},region:U,wool:At}}var kl,cM,m1=qt(()=>{hs();El();Vo();qe();de();Be();kl={white:{tip:14470574,clean:15656917,crevice:10721414,dust:13353389,stain:13878950,hair:15790060,hairShade:14605269,muzzle:14471114,skin:13612720,nose:11046026,hoof:10259060,earIn:14462114,lid:14206143},suffolk:{tip:15327435,clean:16117988,crevice:10654841,dust:13483941,stain:14009246,hair:5130827,hairShade:3946553,muzzle:5459276,skin:2762278,nose:1710104,hoof:2762533,earIn:3025450,lid:4867394,black:1},merino:{tip:14207917,clean:15788503,crevice:10260346,dust:12892319,stain:13483416,hair:15460578,hairShade:14078408,muzzle:15127244,skin:15250600,nose:13212306,hoof:12627346,earIn:15249572,lid:14731456},black:{tip:6179902,clean:3090211,crevice:2169366,dust:6179902,stain:4865073,hair:4602938,hairShade:3353385,muzzle:5129280,skin:2761764,nose:1841175,hoof:2762276,earIn:3813420,lid:4076850,black:1},brown:{tip:8283468,clean:4864558,crevice:3155229,dust:8020554,stain:6047800,hair:4864560,hairShade:3812902,muzzle:5588540,skin:3813424,nose:2761250,hoof:3156518,earIn:4864564,lid:5917248,black:1},texel:{tip:13216640,clean:15195076,crevice:9401170,dust:11045476,stain:11111008,hair:15263458,hairShade:13815494,muzzle:14471372,skin:14722712,nose:2761764,hoof:10259060,earIn:14722712,lid:14206143}};cM=new Set(["hoof","heelbulb","dewclaw"])});function _a(t){if(!t._sheep){let e=(t.params?.wool||0)*t.cfg.s;if(e>0){for(let n of["chest","mid","pelvis","rump"]){let i=t.cfg[n];i&&(i.hh+=.62*e,i.hw+=1.2*e+(e>.02*t.cfg.s?.02*t.cfg.s:0),i.hw*=1+.06*(t.params?.heavy||0))}t.cfg.back+=.9*e}t._sheep={cud:0,cudOn:t.rand()<.5,cudT:6+t.rand()*10,chewPh:0,grind:0,ear:[{a:0,age:9,next:2+t.rand()*4},{a:0,age:9,next:3+t.rand()*5}],tailT:1+t.rand()*3,tailAge:9,tailAmp:.6,idleT:3+t.rand()*5,steer:null,long:(t.params?.tailLen??.3)>.15,ram:t.params?.sex==="male"&&t.params?.age!=="juvenile",lamb:t.params?.age==="juvenile"}}return t._sheep}function Il(t,e,n){t.matrixWorld.decompose(fs,us,Xo),fs.sub(e).applyQuaternion(n).add(e),us.premultiply(n),t.matrixWorld.compose(fs,us,Xo)}function hM(t){let e=t.bone.head,n=t.bone.neck2,i=t.bone.neck1;if(!e||!n||!i||!t.bindQ.head)return;let r=t._sheepSwing||(t._sheepSwing={a2:new Wt().subVectors(t.J.occiput,t.J.neckMid).normalize(),iH:t.bindQ.head.clone().invert(),i2:t.bindQ.neck2.clone().invert(),kids:["jaw","earL","earR"].map(l=>t.bone[l]).filter(Boolean)});e.matrixWorld.decompose(fs,us,Xo),us.multiply(r.iH),n.matrixWorld.decompose(fs,Ar,Xo),Ar.multiply(r.i2),Ar.invert().multiply(us);let s=r.a2,a=Ar.x*s.x+Ar.y*s.y+Ar.z*s.z,o=2*Math.atan2(a,Ar.w);if(o>Math.PI?o-=2*Math.PI:o<-Math.PI&&(o+=2*Math.PI),Fi.setFromMatrixPosition(e.matrixWorld).sub(fs.setFromMatrixPosition(n.matrixWorld)),o*=Fl(Zt((Fi.y/Math.max(Fi.length(),1e-6)-.25)/.45,0,1)),!(Math.abs(o)>1e-4))return;let c=[e,...r.kids];Fi.setFromMatrixPosition(i.matrixWorld),ds.setFromAxisAngle(Cl,Go[0]*o);for(let l of[i,n,...c])Il(l,Fi,ds);Fi.setFromMatrixPosition(n.matrixWorld),ds.setFromAxisAngle(Cl,Go[1]*o);for(let l of[n,...c])Il(l,Fi,ds);Fi.setFromMatrixPosition(e.matrixWorld),ds.setFromAxisAngle(Cl,-(Go[0]+Go[1])*o);for(let l of c)Il(l,Fi,ds)}function dM(t,e){let n=_a(t),i=t.bone.udder;if(i){let s=t.P.groundW*(.05+.05*(t.params?.udder||0))*t.cfg.s;n.udLift=(n.udLift||0)+(s-(n.udLift||0))*(1-Math.exp(-e*12)),n.udLift>1e-5&&(Rl.copy(i.matrixWorld),Rl.elements[13]+=n.udLift,i.matrixWorld.copy(Rl))}if(t.lod>=2)return;hM(t);let r=t.bone.jaw;if(r&&n.grind>.001){let s=Ut().setFromMatrixPosition(r.matrixWorld);Zi.setFromRotationMatrix(r.matrixWorld);let a=Ut(0,0,1).applyQuaternion(Zi),o=.026*n.grind*Math.sin(n.chewPh+(n.chewSide||0));r.matrixWorld.compose(s,Ce(a,o).multiply(Zi),g1)}for(let s=0;s<2;s++){let a=n.ear[s];if(a.age>.5)continue;let o=s===0?t.bone.earL:t.bone.earR;if(!o)continue;let c=Math.sin(Math.min(1,a.age/.4)*ui*2)*Math.exp(-a.age*5.5)*(s===0?1:-1),l=Ut().setFromMatrixPosition(o.matrixWorld);Zi.setFromRotationMatrix(o.matrixWorld);let u=Ut(0,1,0).applyQuaternion(Zi),h=Ut(0,0,1).applyQuaternion(Zi);Zi.premultiply(Ce(u,.45*c*a.a)).premultiply(Ce(h,.4*c*a.a)),o.matrixWorld.compose(l,Zi,g1)}}function uM(t,e,n){let i=n.engine,r=_a(i),s=i.cfg,a=1/s.unit,o=i.speed/s.sq,c=1-L(.1,.6,o),l=i.gait,u=L(.15,.6,o)*(1-L(1.4,1.9,o))*t.gaitW;if(u>.001&&l){let C=.5+.5*Math.cos(4*ui*(i.phase-l.off[0]-.1));t.headRaise-=.025*a*u*C,t.headPitch+=.04*u*(C-.5)}let h=n.postures.some(C=>C.name==="lie")?1:0,f=n.postures.some(C=>C.name==="sleep"||C.name==="death")?1:0,p=lM(n,"eat"),d=0,m=1.25;if(p){let C=Fl(Zt(p.w,0,1))*L(.5,1.2,p.t),w=p.t*.95%1,X=w<.3?Math.sin(ui*w/.3):0,P=w>.3&&w<.55?Math.sin(ui*(w-.3)/.25)**2:0,tt=Math.floor(p.t*.95)%2?1:-1;t.headPos.y+=.022*s.s*P*C,t.headPitch-=.12*P*C,t.headYaw+=tt*.08*P*C,x(t,"jaw",.05+.12*X,C),d=Math.max(d,C*(w<.55?0:Math.sin(ui*(w-.55)/.45))),m=1.6,x(t,"earFlat",-.15,C),x(t,"earTwitch",.6,C)}r.cudT-=e,r.cudT<=0&&(r.cudOn=!r.cudOn,r.cudT=r.cudOn?18+i.rand()*22:8+i.rand()*14);let b=n.oneshots.some(C=>!C.stopping&&C.name!=="hit"&&C.name!=="headshake"&&C.name!=="eat")?0:1,y=r.cudOn&&b&&!f?Math.max(c*n.idle.w,h):0;r.cud+=(Math.max(y,d)-r.cud)*(1-Math.exp(-e*4));let _=m*(1-.85*L(.88,1,r.chewPh/be%50/50)),g=r.chewPh;if(r.chewPh+=e*be*_,Math.floor(g/be/50)!==Math.floor(r.chewPh/be/50)&&(r.chewSide=(r.chewSide||0)+ui),r.grind=r.cud,r.cud>.001&&!p){let C=.5+.5*Math.sin(r.chewPh);t.jaw=Math.max(t.jaw,.013*C*r.cud),t.jawOmega=Math.max(t.jawOmega,18),x(t,"eyelid",.2,r.cud*.5*(1-d))}else p&&(t.jawOmega=Math.max(t.jawOmega,20),t.jaw+=.03*d*(.5+.5*Math.sin(r.chewPh)));r.tailT-=e,r.tailT<=0&&(r.tailT=(r.long?3:2)+i.rand()*6,r.tailAge=0,r.tailAmp=.5+.5*i.rand()),r.tailAge+=e;let A=r.long?1.6:.7,k=r.tailAge<A?Math.sin(ui*r.tailAge/A):0;k>0&&!f&&(t.tailWag=Math.max(t.tailWag,r.tailAmp*k*(r.long?.7:1)*(1-.6*t.groundW)),r.long||x(t,"tailLift",.2,k*.5));for(let C of r.ear)C.age+=e,C.next-=e*(.5+.5*c),C.next<=0&&(C.next=2.5+i.rand()*7,C.age=0,C.a=(.7+.5*i.rand())*(1-t.eyelid*.8)*(i.params?.ear==="droop"?.5:1));let S=n.postures.reduce((C,w)=>w.name==="death"?Math.max(C,w.w):C,0),R=Math.max(L(.3,1,Math.abs(t.roll)),S*L(.3,1,S));if(R>0&&(x(t,"earFlat",.6,R),x(t,"earTwitch",0,R)),S>0&&t.headW>0&&(t.headPos.y+=(.11+.1*(i.params?.horns?.turns||0)*(i.params?.horns?.base||0)/.035)*s.s*R*(r.lamb?1.3:1)),S>0&&(t.headRoll*=1-.45*S,t.headPitch+=.5*S),t.earFlat>.45&&S<.01&&(t.earFlat=.45+.25*(t.earFlat-.45)),t.tailSide*=.3,n.oneshots.some(C=>!C.stopping&&["attack","jump","bleat","alert","stamp","pronk"].includes(C.name)))for(let C of n.oneshots)(C.name==="eat"||C.name==="drink")&&(C.stopping=!0);let I=r.steer;if(I&&!n.oneshots.some(C=>C.name==="attack"&&!C.stopping)?r.steer=null:I&&(i.wantSpeed=I.speed,i.wantHeading=I.heading),i.idleVariants!==!1&&n.idle.w>.98&&!x1(n)&&!i.input.look&&!i.input.follow){if(r.idleT-=e,r.idleT<=0){r.idleT=5+i.rand()*8;let C=i.rand();C<.26?n.play("alert"):C<.46?n.play("bleat"):C<.64?n.play("eat",{duration:4+i.rand()*6}):C<.74?n.play("headshake"):C<.82&&!r.ram?n.play("stamp"):C<.9&&r.lamb?n.play("pronk"):(r.ear[0].next=0,r.ear[1].next=.3)}}else x1(n)&&(r.idleT=Math.max(r.idleT,3))}function b1(t,e,n,i){let r=n.target>0?e:L(.3,1,e);He.lie.apply(t,r,n,i)}var Zi,g1,Rl,ui,Fl,x1,lM,us,Ar,ds,fs,Xo,Fi,Cl,Go,fM,pM,mM,gM,xM,Ll,bM,yM,_M,y1,_1=qt(()=>{Kn();ai();gi();Zi=new we,g1=new Wt(1,1,1),Rl=new Ze,ui=Math.PI,Fl=t=>t*t*(3-2*t);x1=t=>t.postures.length>0||t.oneshots.some(e=>!e.stopping),lM=(t,e)=>t.oneshots.find(n=>n.name===e&&n.w>0),us=new we,Ar=new we,ds=new we,fs=new Wt,Xo=new Wt,Fi=new Wt,Cl=new Wt(0,1,0),Go=[.22,.42];fM={kind:"oneshot",fade:.3,start(t,e){let n=e.engine;t.dur=t.opts.duration??3.2+n.rand()*1.5;let i=n.heading+(n.rand()-.5)*1.4;t.look=t.opts.target?t.opts.target.clone():new Wt(n.pos.x+Math.sin(i)*12*n.cfg.s,n.pos.y+.6*n.cfg.s,n.pos.z+Math.cos(i)*12*n.cfg.s),t.stamp=!_a(n).ram&&n.rand()<.35},update(t,e,n){return t.stamp&&!t.stamped&&t.t>t.dur-1.4&&(t.stamped=!0,n.play("stamp",{quick:!0})),t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=1/r.cfg.unit,a=n.t,o=e*L(0,.35,a);t.look=n.look,x(t,"lookW",1,o),x(t,"headPitch",-.3,o),x(t,"headRaise",.05*s,o),x(t,"neckReach",-.01*s,o),x(t,"earFlat",-.25,o),x(t,"earTwitch",.1,o),x(t,"earSwivel",0,o),x(t,"breathAmp",.2,o),x(t,"eyelid",-.3,o),x(t,"tailLift",-.2,o),x(t,"tailIdle",0,o)}},pM={kind:"oneshot",fade:.22,start(t,e){t.dur=t.opts.duration??1.3+.7*e.engine.rand(),t.said=!1},update(t,e,n){return!t.said&&t.t>.35&&(t.said=!0,n.engine.emit("vocalize",{kind:"bleat"})),t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=n.t,a=1/r.cfg.unit,o=e*L(0,.3,s),c=L(.3,.45,s)*(1-L(n.dur-.4,n.dur-.12,s));x(t,"lookW",.3,o),x(t,"headPitch",-.4,o),x(t,"headRaise",.03*a,o),x(t,"neckReach",.02*a,o),x(t,"jaw",.34+.06*Math.sin(s*be*9),c*e),x(t,"jawOmega",30,e),x(t,"earFlat",.25,o),x(t,"breathAmp",2.2,c*e)}},mM={kind:"oneshot",fade:.12,start(t){t.dur=1},update(t){return t.t>=t.dur},apply(t,e,n){let i=n.t,r=L(0,.12,i)*(1-L(.55,.95,i))*e,s=Math.sin(i*be*4.4);x(t,"headOmega",5,r),x(t,"headRoll",.45*s,r),x(t,"headYaw",.14*s,r),x(t,"headPitch",-.05,r),x(t,"earTwitch",2.5,r),x(t,"eyelid",.5,r),x(t,"lookW",0,r)}},gM={kind:"oneshot",fade:.2,needsStand:!0,start(t,e){let n=e.engine;t.n=t.opts.count??(t.opts.quick?1:1+(n.rand()<.5?1:0)),t.T=.62,t.dur=.35+t.n*t.T+.35,t.leg=t.opts.side===-1?1:t.opts.side===1||n.rand()<.5?0:1,t.hits=0},update(t,e,n){let i=n.engine;if(Math.floor((t.t-.35-.34*t.T)/t.T)+1>t.hits&&t.hits<t.n){t.hits++;let s=i.legs[t.leg];i.emit("footstep",{foot:s.def.key,position:s.plant.clone(),speed:0,strength:1,stamp:!0}),t.opts.hit&&i.emit("attackHit",{position:s.plant.clone(),direction:i.forward(i.heading,new Wt),style:"stamp"})}return t.t>=t.dur},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=s.s,o=n.t,c=n.leg,l=e*L(.1,.3,o)*(1-L(n.dur-.35,n.dur-.05,o));x(t,"gaitW",0,e),x(t,"legGait",0,e),x(t,"headPitch",-.15,l),x(t,"headRaise",.02/s.unit,l),x(t,"earFlat",-.3,l),x(t,"side",-.012*(c===0?1:-1)/s.unit,l);let u=Zt((o-.35)/n.T,0,n.n),h=u-Math.floor(u),p=(u<n.n?1:0)*(h<.34?Math.sin(.5*ui*h/.34):1-L(.34,.42,h)),d=r.legs[c],m=Ut().copy(d.plant).addScaledVector(r.forward(r.heading,Ut()),.02*a*p);m.y+=.1*a*p+.002*a,t.legs[c].target.copy(m),fe(t,c,"reach",1,l),x(t,"dropF",.03,l*p)}},xM={kind:"oneshot",fade:.12,needsStand:!0,airborne:!0,start(t,e){let n=e.engine;ue.jump.start(t,e);let i=(t.opts.height??.35)*n.cfg.s;t.vy=Math.sqrt(2*9.81*i),t.vh=Math.max(n.speed,.4*n.cfg.sq),t.twist=(n.rand()<.5?-1:1)*(.2+.2*n.rand())},update(t,e,n){return ue.jump.update.call(ue.jump,t,e,n)},onLand(t,e){ue.jump.onLand(t,e)},apply(t,e,n,i){if(ue.jump.apply(t,e,n,i),n.phase==="air"){let r=2*n.vy/9.81,s=Zt((n.t-n.tAir)/r,0,1),a=Math.sin(ui*s),o=1-L(.45,.7,s);for(let c=0;c<4;c++)t.legs[c].tuck*=1-.7*o,t.legs[c].extend=$t(t.legs[c].extend,.9,.7*o);x(t,"pitch",.05,.8),x(t,"roll",n.twist*a,1),x(t,"bend",-n.twist*.6*a,1),x(t,"headPitch",.3,a),x(t,"tailLift",.4,1)}}},Ll=1e6,bM={kind:"oneshot",fade:.18,needsStand:!0,start(t,e){let n=e.engine,i=_a(n),r=n.cfg;t.ram=t.opts.style?t.opts.style==="charge":i.ram,t.run=L(1.2,3,n.speed/r.sq),t.target=t.opts.target?t.opts.target.clone():null,t.hit=!1,t.h=t.target?Math.atan2(t.target.x-n.pos.x,t.target.z-n.pos.z):n.heading,t.ram?(t.phase=t.run>.3?"charge":"threat",t.p0=n.pos.clone(),t.dBack=(t.opts.backOff??2.2)*r.s,t.vCharge=4.2*r.sq,t.hitAt=Ll,t.tCharge=t.phase==="charge"?0:Ll,t.dur=1/0,i.steer=null):(t.tStamp=t.run>.3?0:1.1,t.hitAt=t.tStamp+.55,t.dur=t.hitAt+.7,t.leg=n.rand()<.5?0:1,t.stamped=!1)},update(t,e,n){let i=n.engine,r=_a(i),s=t.t,a=i.cfg;if(t.ram){let o=t.phase;if(o==="threat")r.steer={speed:0,heading:i.heading},s>.9&&(t.phase="away");else if(o==="away"){let c=Math.abs(Ya(i.heading,t.h+Math.PI));r.steer={speed:1*a.sq*(1-L(.4,1.2,c)),heading:t.h+Math.PI},(Math.hypot(i.pos.x-t.p0.x,i.pos.z-t.p0.z)>t.dBack||s>12)&&(t.phase="turn",t.tTurn=s)}else if(o==="turn"){let c=t.target?Math.atan2(t.target.x-i.pos.x,t.target.z-i.pos.z):t.h;r.steer={speed:0,heading:c},(Math.abs(Ya(i.heading,c))<.12&&i.speed<.2*a.sq&&s-t.tTurn>.8||s-t.tTurn>5)&&(t.phase="charge",t.tCharge=s,t.h=c)}else if(o==="charge"){r.steer={speed:t.vCharge*L(0,.5,s-t.tCharge),heading:t.h};let c=t.target?Math.hypot(t.target.x-i.pos.x,t.target.z-i.pos.z)-.55*a.s:Math.max(0,t.dBack+.8*a.s-Math.hypot(i.pos.x-t.p0.x,i.pos.z-t.p0.z)*0)-(s-t.tCharge)*.72*t.vCharge,l=Math.max(i.speed,.5);t.hitAt===Ll&&(c/l<.55||s-t.tCharge>4)&&(t.hitAt=s+Zt(c/l,.25,.55)),s>=t.hitAt&&(t.phase="recover",t.dur=s+1.6)}else r.steer={speed:0,heading:i.heading}}else if(!t.stamped&&t.tStamp>0&&s>.62){t.stamped=!0;let o=i.legs[t.leg];i.emit("footstep",{foot:o.def.key,position:o.plant.clone(),speed:0,strength:1,stamp:!0})}if(!t.hit&&s>=t.hitAt){t.hit=!0;let o=new Wt().copy(i.headPose.position),c=t.target?t.target.clone().sub(i.pos).setY(0).normalize():i.forward(i.heading,new Wt);i.emit("attackHit",{position:o,direction:c,style:"headbutt"})}return s>=t.dur?(r.steer=null,!0):!1},apply(t,e,n,i){let r=i.engine,s=r.cfg,a=1/s.unit,o=s.s,c=n.t;if(n.target&&n.phase!=="away"&&(t.look=n.target,x(t,"lookW",.8,e*(1-L(n.hitAt-.6,n.hitAt-.3,c)))),n.ram){let l=e*L(0,.4,c)*(1-L(n.tCharge,n.tCharge+.4,c));x(t,"headPitch",.15,l),x(t,"headRaise",.03*a,l),x(t,"earFlat",.7,e),x(t,"earTwitch",0,e),x(t,"tailLift",-.1,e);let u=e*L(n.hitAt-.55,n.hitAt-.1,c)*(1-L(n.hitAt+.25,n.hitAt+1.1,c));x(t,"headPitch",.75,u),x(t,"headRaise",-.11*a,u),x(t,"neckReach",.035*a,u),x(t,"dropF",.12,u);let h=e*L(n.hitAt-.02,n.hitAt+.1,c)*(1-L(n.hitAt+.15,n.hitAt+.7,c));x(t,"dropF",-.1,h),x(t,"headPitch",.35,h)}else{if(n.tStamp>0){let h=n.leg,f=r.legs[h],p=e*L(.1,.25,c)*(1-L(.85,1.05,c)),d=c<.5?Math.sin(.5*ui*Zt((c-.15)/.35,0,1)):1-L(.5,.62,c);x(t,"gaitW",0,p),x(t,"legGait",0,p);let m=Ut().copy(f.plant);m.y+=.09*o*d+.002*o,t.legs[h].target.copy(m),fe(t,h,"reach",1,p),x(t,"side",-.012*(h===0?1:-1)*a,p),x(t,"headPitch",-.2,p),x(t,"earFlat",-.2,p)}let l=n.hitAt-.45,u=e*L(l,n.hitAt-.05,c)*(1-L(n.hitAt+.15,n.hitAt+.65,c));x(t,"headPitch",.7,u),x(t,"headRaise",-.08*a,u),x(t,"neckReach",.04*a,u),x(t,"fwd",.05*a*(n.run>.3?0:1),u),x(t,"dropF",.1,u),x(t,"earFlat",.6,u)}}};yM={kind:"posture",fadeIn:1.5,fadeOut:1.4,apply:b1},_M={kind:"posture",fadeIn:1.4,fadeOut:1.1,apply(t,e,n,i){b1(t,e,n,i);let r=i.engine,s=Fl(Zt(e,0,1))*L(1.2,3.2,n.t);x(t,"headYaw",n.side*.75,s),x(t,"headPitch",.4,s),x(t,"headRaise",-.07/r.cfg.unit,s),x(t,"bend",n.side*.3,s),x(t,"earFlat",.4,s),x(t,"earTwitch",.2,s),x(t,"eyelid",1,L(1.8,3.2,n.t)*e),x(t,"breathRate",.6,s),x(t,"lookW",0,s),x(t,"tailIdle",.2,s)}},y1={pose:dM,update:uM,actions:{alert:fM,bleat:pM,headshake:mM,stamp:gM,pronk:xM,attack:bM,lie:yM,sleep:_M}}});var $i,M1,v1=qt(()=>{_1();$i=(t,e,n,i,r,s)=>({name:t,v:e,f:n,D:i,off:r,...s}),M1={maxSpeed:8.5,accel:[3,6.5],decel:7,turnRate:3,latAccelMax:8,gears:{walk:.95,trot:2.8,canter:4.7,gallop:6.8},gallopBlend:[4,6.5],gaits:[$i("walk",0,.75,.7,[.25,.75,0,.5],{liftF:.042,liftH:.046,bobF:.01,bobH:.01,flex:0,lat:.02,fold:.65,heel:18,tail:0,drop:0}),$i("walk",1.5,1.28,.6,[.27,.77,0,.5],{liftF:.05,liftH:.055,bobF:.022,bobH:.022,flex:0,lat:.025,fold:.85,heel:26,tail:.1,drop:0}),$i("trot",2.05,1.9,.45,[.52,.02,0,.5],{liftF:.075,liftH:.062,bobF:.026,bobH:.026,flex:.01,lat:0,fold:1.05,heel:36,tail:.12,drop:.006}),$i("trot",3.8,2.3,.36,[.52,.02,0,.5],{liftF:.09,liftH:.075,bobF:.03,bobH:.03,flex:.015,lat:0,fold:1.15,heel:52,tail:.16,drop:.01}),$i("canter",4.4,2.35,.35,[.3,.55,0,.27],{liftF:.1,liftH:.085,bobF:.024,bobH:.032,flex:.06,lat:0,fold:1.2,heel:38,tail:.2,drop:.015}),$i("canter",5.1,2.45,.32,[.3,.55,0,.26],{liftF:.105,liftH:.09,bobF:.025,bobH:.034,flex:.08,lat:0,fold:1.25,heel:48,tail:.24,drop:.02}),$i("gallop",6,2.6,.28,[.55,.65,0,.1],{liftF:.11,liftH:.1,bobF:.022,bobH:.03,flex:.1,lat:0,fold:1.3,heel:45,tail:.28,drop:.022}),$i("gallop",8.5,2.85,.24,[.56,.66,0,.1],{liftF:.115,liftH:.11,bobF:.024,bobH:.034,flex:.12,lat:0,fold:1.25,heel:40,tail:.4,drop:.035})],feet:{front:{type:"unguligrade",contact:1,curl:62,flex:4,sink:6,hoofFlex:15,swingBack:.06,liftBehind:.95},hind:{type:"unguligrade",contact:.92,curl:60,flex:4,sink:8,hoofFlex:15,swingBack:.02}},stance:{width:1,gallopWidth:.8,sprawl:0,crouch:0,scuff:[10,20,0]},body:{chest:{y:.47,hh:.25,hw:.165},mid:{y:.47,hh:.24,hw:.18},pelvis:{y:.53,hh:.3,hw:.17},rump:{z:-.43,y:.53,hh:.3,hw:.14},back:.06},head:{carriage:[[0,.02,-.01,-.04],[.95,-.02,.01,.03],[2.5,-.02,.03,.03],[4.2,-.05,.05,.08],[8,-.08,.08,.12]],stab:[[0,0],[.95,.15],[2.5,.45],[4.2,.35],[8,.4]],neckBend:34,neckPivot:.75,yaw:.85,pitchUp:.65,pitchDown:.9,mouth:"jawTip"},tail:{carriage:[[0,[-38,-64,-76,-82,-86,-88]],[1.4,[-34,-60,-74,-80,-84,-86]],[3.5,[-32,-58,-72,-79,-83,-85]],[7,[-28,-52,-66,-74,-78,-80]]],stiffness:.9,sway:5,flick:.4,wag:0,swish:0,curl:0,balance:0,radius:[.035,.025]},ears:{rest:[0,0],mobility:.9,speedFlatten:.25,twitch:1.5,prick:.25},breath:{rate:.3,amp:.006,pant:!1,pantRate:2.2,pantAmp:.014,heatSpeed:6},actions:{eat:{style:"graze",dropF:.1,dropH:0,pitch:.9,ahead:.6},drink:{dropF:.1,dropH:0,pitch:.9,ahead:.6},jump:{height:.6,distance:1.4,land:[.16,.14]},sit:{dropH:.8},lie:{down:"front",up:"hind"},sleep:{down:"front",up:"hind"},fold:{front:{z:-.2,k:1.45,beta:.9}}},hooks:y1}});var T1={};qn(T1,{default:()=>MM});function SM(t){let e=(t.coatSeed||0)%100/100,n=vM[t.age==="juvenile"?2:e<.6?0:e<.9?1:2];return{pupil:"bar",lids:"mammal",iris:{inner:bt(n.inner),mid:bt(n.mid),hi:bt(n.hi),outer:bt(n.outer)},sclera:{color:[.45,.38,.32],visible:!1},lidColor:[.03,.025,.022],pupilSize:[.1,.34]}}var S1,w1,MM,vM,A1=qt(()=>{hs();Vo();El();m1();Be();de();v1();S1=(t,e)=>{let n=t()*e.reduce((i,[,r])=>i+r,0);for(let[i,r]of e)if(n-=r,n<=0)return i;return e[e.length-1][0]},w1={whiteface:{coats:[["white",1]],fleece:[.05,.12],horned:0,docked:.6,ear:"lateral",roman:[0,.2],topknot:.25,size:1,legs:1,girth:1},suffolk:{coats:[["suffolk",1]],fleece:[.04,.09],horned:0,docked:.65,ear:"droop",roman:[.7,1],topknot:0,size:1.08,legs:1.03,girth:1.03},merino:{coats:[["merino",1]],fleece:[.06,.1],horned:.95,docked:.85,ear:"small",roman:[.2,.5],topknot:1,size:.94,legs:.97,girth:1},black:{coats:[["black",75],["brown",25]],fleece:[.05,.12],horned:.3,docked:.4,ear:"lateral",roman:[0,.3],topknot:.15,size:.98,legs:1,girth:1},shorn:{coats:[["white",60],["texel",40]],fleece:[.004,.015],horned:0,docked:.7,ear:"lateral",roman:[0,.2],topknot:0,size:1,legs:1,girth:1}},MM={id:"sheep",name:"Sheep",latin:"Ovis aries",group:"hooves",plan:"quadruped",covering:"fur",variants:[{id:"whiteface",name:"White-faced sheep",latin:"Ovis aries"},{id:"suffolk",name:"Suffolk",latin:"Ovis aries"},{id:"merino",name:"Merino",latin:"Ovis aries"},{id:"black",name:"Black sheep",latin:"Ovis aries"},{id:"shorn",name:"Shorn sheep",latin:"Ovis aries"}],variation(t,e){let n=(Math.floor(t()*4294967296)^Math.imul((e.seed??1)+1663821227,2654435761))>>>0;n=Math.imul(n^n>>>16,2246822507),n=Math.imul(n^n>>>13,3266489909),n=(n^n>>>16)>>>0;let i=Ie(n);for(let A=0;A<3;A++)i();let r=w1[e.variant]?e.variant:S1(i,[["whiteface",40],["suffolk",24],["merino",16],["black",10],["shorn",10]]),s=w1[r],a=e.sex||(i()<.4?"male":"female"),o=e.age||(i()<.18?"juvenile":"adult"),c=o==="juvenile",l=a==="male"&&!c,u=()=>(i()+i()+i()-1.5)/1.5,h=S1(i,s.coats),f=.5+.5*u(),p=c?.012+.01*i():s.fleece[0]+(s.fleece[1]-s.fleece[0])*f;e.overrides&&e.overrides.fleece!==void 0&&(p=e.overrides.fleece),p=Math.max(0,Math.min(.15,p));let d=Math.max(.005,Math.min(.018,.25*p+.004))*(c?1.1:1),m=p>.035?p-d:0,b=null;l&&i()<s.horned?b={turns:(r==="merino"?1:.75)+.35*i(),base:.03+.009*i(),r0:.95+.1*i(),flare:.8+.4*i()}:c&&a==="male"&&i()<s.horned&&(b={turns:.12+.06*i(),base:.012,r0:.75,flare:.5});let _=(c?i()<s.docked*.5:i()<s.docked)?.06+.04*i():.3+.08*i(),g=(l?1.13+.05*i():1)*(1+.045*u())*s.size*(c?.62:1);return{sex:a,age:o,size:g,variant:r,coat:h,fleece:p,staple:d,wool:m,horns:b,tailLen:_,ear:s.ear,earLift:i(),roman:s.roman[0]+(s.roman[1]-s.roman[0])*i()+(l?.2:0),topknot:i()<s.topknot?.4+.6*i():0,folds:r==="merino"&&!c?(l?.7:.4)+.3*i():0,muscle:h==="texel"?.6+.4*i():.3*i(),udder:a==="female"&&!c?.1+.6*i():0,heavy:l?.6+.4*i():0,hoofStripe:i(),hornColor:r==="black"?6969414:11573880,coatShade:u(),coatLightness:.05*u(),coatSeed:Math.floor(i()*1e6),minThick:.004,warps:[{type:"scaleAbout",c:wn,k:(1+.035*u())*(c?1.22:1)*(l?1.06:1),r0:.1,r1:.2},{type:"legs",k:(1+.035*u())*s.legs*(c?1.24:1),top:.36},{type:"length",k:(1+.035*u())*(c?.84:1),z0:-.4,z1:.3},{type:"girth",k:(1+.04*u())*s.girth*(l?1.05:1)*(c?.9:1),cy:.47,z0:-.5,z1:.36}]}},rig:t=>e1(t),sculpt:(t,e,n)=>h1(t,e,n),regions:f1,coat:p1,eyeSpecs:t=>[1,-1].map(e=>({side:e,spec:In,headOrigin:wn,bone:"head",look:SM(t)})),motion:M1,render:t=>({markColor:bt(["suffolk","black"].includes(t.variant)?1315346:6048326),strandDensity:t.variant==="merino"?1500:1150,clumpDensity:(t.fleece||0)>.02?1.9:1.3,shellScale:1,finWidth:.35,clumpLen:[.0015,.009],fins:!1,shellDepthBias:[.6,.008]})},vM=[{inner:10254900,mid:12095807,hi:13938790,outer:6177816},{inner:7229472,mid:9071152,hi:11044426,outer:4074e3},{inner:11045448,mid:13150298,hi:14731400,outer:6967328}]});var k1={bear:()=>Promise.resolve().then(()=>(Hh(),zh)),chicken:()=>Promise.resolve().then(()=>(xd(),gd)),crow:()=>Promise.resolve().then(()=>(Id(),Cd)),deer:()=>Promise.resolve().then(()=>(Zd(),Jd)),eagle:()=>Promise.resolve().then(()=>(mu(),pu)),fox:()=>Promise.resolve().then(()=>(Du(),Nu)),frog:()=>Promise.resolve().then(()=>(sf(),rf)),goat:()=>Promise.resolve().then(()=>(tp(),Qf)),rabbit:()=>Promise.resolve().then(()=>(xp(),gp)),rat:()=>Promise.resolve().then(()=>(Qp(),$p)),sheep:()=>Promise.resolve().then(()=>(A1(),T1))},qo=new Map;function E1(t){let e=t.default||t;return qo.set(e.id,e),e}async function R1(t){if(typeof t=="object"&&t)return E1(t);if(qo.has(t))return qo.get(t);let e=k1[t];if(!e)throw new Error(`procedural-animals: unknown species "${t}". Known: ${wM().join(", ")}`);return E1(await e())}function wM(){return[...new Set([...Object.keys(k1),...qo.keys()])]}rl();$c();self.onmessage=async t=>{let e=t.data||{};try{let n=await R1(e.species),i=performance.now(),r=s=>self.postMessage({type:"progress",msg:s,t:performance.now()-i});if(e.task==="mesh"){let s=el(n,e.opts,e.job);self.postMessage({type:"mesh",job:e.job,parts:s},Nf(s))}else if(e.task==="finish"){let s=ha(n,e.opts),a=nl(n,e.opts,e.jobs,s,r);self.postMessage({type:"done",data:a},il(a))}else{let s=Kf(n,e.opts,r);self.postMessage({type:"done",data:s},il(s))}}catch(n){self.postMessage({type:"error",message:String(n&&n.stack||n)})}};})();
