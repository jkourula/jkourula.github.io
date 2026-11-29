(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const _s={on:!1,kind:"air",pattern:"omni",x:0,y:.3,z:.2,aim:"drop",az:0,el:-45,tube:30,dish:50,target:"surface",body:1,disc:20,gain:12,noise:12,hpf:0,clip:!0,pan:0,level:0};function Lo(){return[{..._s,on:!0,x:-.12,pan:-.8},{..._s,on:!0,x:.12,pan:.8},{..._s,pattern:"shotgun",x:0,y:.6,z:1.6,gain:30},{..._s,kind:"contact",x:.08,y:0,z:.05,gain:6,noise:0}]}const Io={"Spaced omni pair (AB)":Lo().map((i,t)=>t<2?i:{on:!1}),"XY cardioids, close":[{on:!0,kind:"air",pattern:"cardioid",x:-.01,y:.12,z:.1,aim:"manual",az:-135,el:-40,gain:0,pan:-1,hpf:0},{on:!0,kind:"air",pattern:"cardioid",x:.01,y:.12,z:.1,aim:"manual",az:-45,el:-40,gain:0,pan:1,hpf:0},{on:!1},{on:!1}],"Shotgun from 2 m (high gain)":[{on:!0,kind:"air",pattern:"shotgun",x:0,y:.8,z:2,aim:"drop",tube:40,gain:30,noise:10,hpf:60,pan:0},{on:!1},{on:!1},{on:!1}],"Parabolic dish from 6 m":[{on:!0,kind:"air",pattern:"parabolic",x:0,y:1.5,z:6,aim:"drop",dish:60,gain:12,noise:14,hpf:120,pan:0},{on:!1},{on:!1},{on:!1}],"Contact mics: surface + object A":[{on:!0,kind:"contact",target:"surface",x:.08,z:.05,disc:20,gain:6,noise:0,pan:-.6},{on:!0,kind:"contact",target:"a",body:1,disc:10,gain:0,noise:0,pan:.6},{on:!1},{on:!1}],"Close mic + contact + far shotgun":[{on:!0,kind:"air",pattern:"hypercardioid",x:.06,y:.06,z:.08,aim:"drop",gain:0,pan:-.5},{on:!0,kind:"contact",target:"surface",x:-.1,z:-.05,disc:20,gain:6,noise:0,pan:.5},{on:!0,kind:"air",pattern:"shotgun",x:0,y:.8,z:2,aim:"drop",tube:40,gain:30,hpf:60,pan:0,level:-6},{on:!1}],"Blumlein figure-8 pair":[{on:!0,kind:"air",pattern:"figure8",x:0,y:.35,z:.35,aim:"manual",az:-135,el:-45,gain:6,pan:-1},{on:!0,kind:"air",pattern:"figure8",x:0,y:.35,z:.35,aim:"manual",az:-45,el:-45,gain:6,pan:1},{on:!1},{on:!1}],"ORTF cardioids at 50 cm":[{on:!0,kind:"air",pattern:"cardioid",x:-.085,y:.4,z:.3,aim:"drop",gain:6,pan:-.9},{on:!0,kind:"air",pattern:"cardioid",x:.085,y:.4,z:.3,aim:"drop",gain:6,pan:.9},{on:!1},{on:!1}],"Under the surface (omni below)":[{on:!0,kind:"air",pattern:"omni",x:-.05,y:-.15,z:.03,aim:"centre",gain:6,pan:-.5},{on:!0,kind:"air",pattern:"omni",x:.05,y:-.15,z:-.03,aim:"centre",gain:6,pan:.5},{on:!1},{on:!1}],"Grazing boundary mic":[{on:!0,kind:"air",pattern:"omni",x:.18,y:.004,z:.12,aim:"drop",gain:6,noise:8,pan:0},{on:!1},{on:!1},{on:!1}],"Ultrasonic close mic (for slowdown)":[{on:!0,kind:"air",pattern:"omni",x:.03,y:.04,z:.03,aim:"drop",gain:-6,noise:0,hpf:0,clip:!1,pan:-.3},{on:!0,kind:"air",pattern:"hypercardioid",x:-.04,y:.05,z:.02,aim:"drop",gain:-6,noise:0,hpf:0,clip:!1,pan:.3},{on:!1},{on:!1}],"Distant room pair (4 m, hissy)":[{on:!0,kind:"air",pattern:"omni",x:-1,y:1.6,z:4,aim:"drop",gain:34,noise:18,hpf:40,pan:-1},{on:!0,kind:"air",pattern:"omni",x:1,y:1.6,z:4,aim:"drop",gain:34,noise:18,hpf:40,pan:1},{on:!1},{on:!1}],"Two parabolic dishes, wide":[{on:!0,kind:"air",pattern:"parabolic",x:-2.5,y:1.2,z:4,aim:"drop",dish:50,gain:12,noise:14,hpf:150,pan:-1},{on:!0,kind:"air",pattern:"parabolic",x:2.5,y:1.2,z:4,aim:"drop",dish:80,gain:12,noise:14,hpf:100,pan:1},{on:!1},{on:!1}],"Four corners (folded to stereo)":[{on:!0,kind:"air",pattern:"omni",x:-.4,y:.2,z:-.3,aim:"centre",gain:12,pan:-1},{on:!0,kind:"air",pattern:"omni",x:.4,y:.2,z:-.3,aim:"centre",gain:12,pan:1},{on:!0,kind:"air",pattern:"cardioid",x:-.4,y:.2,z:.3,aim:"centre",gain:12,pan:-.4},{on:!0,kind:"air",pattern:"cardioid",x:.4,y:.2,z:.3,aim:"centre",gain:12,pan:.4}],"Piezos on objects A, B, C":[{on:!0,kind:"contact",target:"a",body:1,disc:10,gain:0,noise:0,pan:-.8},{on:!0,kind:"contact",target:"b",body:1,disc:10,gain:0,noise:0,pan:0},{on:!0,kind:"contact",target:"c",body:1,disc:10,gain:0,noise:0,pan:.8},{on:!1}],"Piezo on obstacle + surface":[{on:!0,kind:"contact",target:"obstacle",disc:15,gain:6,noise:0,pan:-.7},{on:!0,kind:"contact",target:"surface",x:.1,z:.06,disc:25,gain:6,noise:0,pan:.7},{on:!0,kind:"air",pattern:"omni",x:0,y:.5,z:.3,aim:"drop",gain:6,pan:0,level:-8},{on:!1}],"Cranked piezo (saturating)":[{on:!0,kind:"contact",target:"surface",x:.06,z:-.04,disc:8,gain:40,noise:6,hpf:180,clip:!0,pan:-.3},{on:!0,kind:"contact",target:"a",body:1,disc:8,gain:30,noise:6,hpf:180,clip:!0,pan:.3},{on:!1},{on:!1}]};function fu(i){return Lo().map((e,n)=>({...e,...i?.[n]??{}}))}const pu={shape:"sphere",size:2.5,aspect:1,wall:1,edgeRadius:1,roughness:.4,objMaterial:"steel",objRing:0,click:0,objFem:!0,objTexture:.5,bOn:!1,bShape:"cube",bSize:1.5,bAspect:1,bWall:1,bEdgeRadius:1.5,bRoughness:.4,bMaterial:"maple",bCount:3,cOn:!1,cShape:"rock",cSize:2,cAspect:1,cWall:1,cEdgeRadius:1,cRoughness:.6,cMaterial:"granite",cCount:3,collide:!0,obstacle:"none",obsX:0,obsZ:0,obsDir:0,obsHeight:.25,obsSize:.12,obsAngle:35,obsMaterial:"steel",obsRing:-6,walls:!1,wallHeight:.06,surfTexture:1,grain:.6,squeak:0,frictionDrive:.5,tiltAngle:0,tiltDir:0,drag:!1,dragSpeed:.25,dragPressure:2,dragLength:.25,dragDir:0,dragStart:.3,height:.4,dropX:.03,dropZ:.02,tilt:15,randomOrient:!0,spin:2,toss:0,tossDir:0,count:1,interval:.6,scatter:.05,seed:1,gravity:9.81,airDrag:1,surface:"membrane",memDiameter:35,memTension:2500,memMaterial:"mylar",memThickness:.19,memAir:1,memGlide:1,memHoop:!0,memShell:!0,memDepth:35,memBottom:!0,memBottomTension:2e3,snares:!1,snareTension:4,plateW:1.2,plateD:.9,plateThickness:18,plateMaterial:"pine",plateNonlin:1,plateCurve:0,barCount:12,barScale:"pentatonic",barRoot:60,barNotes:"60 62 64 67 69 72",barMaterial:"rosewood",barTuning:"marimba",barThickness:20,barWidth:45,barGap:8,resonators:!0,resTune:0,resQ:40,resMix:1,decay:1.5,hfDamp:.9,mics:Lo(),sampleRate:192e3,duration:8,maxModes:480,fmax:24e3,quality:1},Da={chromatic:[0,1,2,3,4,5,6,7,8,9,10,11],major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],pentatonic:[0,2,4,7,9],"minor pentatonic":[0,3,5,7,10],"whole tone":[0,2,4,6,8,10],hirajoshi:[0,2,3,7,8],pelog:[0,1,3,7,8],"harmonic series":[],custom:[]};function eh(i){if(i.barScale==="custom"){const n=i.barNotes.split(/[\s,]+/).map(Number).filter(s=>isFinite(s)&&s>0);return n.length?n:[i.barRoot]}if(i.barScale==="harmonic series"){const n=[];for(let s=1;n.length<i.barCount;s++)n.push(i.barRoot+12*Math.log2(s));return n}const t=Da[i.barScale]??Da.chromatic,e=[];for(let n=0;e.length<i.barCount;n++)e.push(i.barRoot+12*Math.floor(n/t.length)+t[n%t.length]);return e}const xl={"Floor tom":{surface:"membrane",memDiameter:40,memTension:2200,memMaterial:"mylar",memThickness:.25,memAir:1,memGlide:1,decay:1.6,hfDamp:.9,memHoop:!0},"Snare-ish (tight)":{surface:"membrane",memDiameter:35,memTension:9e3,memMaterial:"mylar",memThickness:.19,memAir:1,memGlide:.6,decay:.7,hfDamp:.7,memHoop:!0},Timpani:{surface:"membrane",memDiameter:70,memTension:4500,memMaterial:"calfskin",memThickness:.35,memAir:1.6,memGlide:1,decay:3.5,hfDamp:1.1,memHoop:!0},"Frame drum (slack)":{surface:"membrane",memDiameter:50,memTension:500,memMaterial:"calfskin",memThickness:.3,memAir:1.2,memGlide:2,decay:.9,hfDamp:.8,memHoop:!0},Marimba:{surface:"bars",barMaterial:"rosewood",barTuning:"marimba",barRoot:57,barScale:"pentatonic",barCount:12,barThickness:22,barWidth:50,barGap:10,resonators:!0,resQ:40,resMix:1,decay:1.4,hfDamp:1.2},Xylophone:{surface:"bars",barMaterial:"rosewood",barTuning:"xylophone",barRoot:72,barScale:"major",barCount:14,barThickness:22,barWidth:38,barGap:8,resonators:!0,resQ:30,resMix:.7,decay:.8,hfDamp:1},Vibraphone:{surface:"bars",barMaterial:"aluminium",barTuning:"marimba",barRoot:53,barScale:"whole tone",barCount:12,barThickness:13,barWidth:50,barGap:10,resonators:!0,resQ:60,resMix:.8,decay:6,hfDamp:1.1},"Steel tongue drum":{surface:"bars",barMaterial:"steel",barTuning:"tongue",barRoot:62,barScale:"hirajoshi",barCount:9,barThickness:3,barWidth:30,barGap:6,resonators:!0,resQ:15,resMix:.5,decay:4,hfDamp:1},"Wood plank tongues":{surface:"bars",barMaterial:"maple",barTuning:"uniform",barRoot:48,barScale:"harmonic series",barCount:10,barThickness:25,barWidth:60,barGap:12,resonators:!1,decay:.7,hfDamp:1},"Wooden floor":{surface:"plate",plateMaterial:"pine",plateW:2.4,plateD:1.8,plateThickness:22,decay:.35,hfDamp:.6},"Concrete slab":{surface:"plate",plateMaterial:"concrete",plateW:3,plateD:3,plateThickness:120,decay:.15,hfDamp:.5},"Steel sheet (thunder)":{surface:"plate",plateMaterial:"steel",plateW:1.2,plateD:.8,plateThickness:.8,decay:6,hfDamp:.5},"Glass pane":{surface:"plate",plateMaterial:"glass",plateW:.6,plateD:.45,plateThickness:5,decay:2.5,hfDamp:.7},"Granite tabletop":{surface:"plate",plateMaterial:"granite",plateW:1,plateD:.6,plateThickness:30,decay:1.2,hfDamp:.6},"Snare drum":{surface:"membrane",memDiameter:35,memTension:7e3,memMaterial:"mylar",memThickness:.19,memAir:1,memGlide:.6,decay:.8,hfDamp:.7,memHoop:!0,memShell:!0,memDepth:14,memBottom:!0,memBottomTension:9e3,snares:!0,snareTension:3},"Gong (shallow shell)":{surface:"plate",plateMaterial:"brass",plateW:.7,plateD:.7,plateThickness:1.5,decay:9,hfDamp:.4,plateNonlin:1,plateCurve:3},"Thunder sheet (nonlinear)":{surface:"plate",plateMaterial:"steel",plateW:1.4,plateD:.9,plateThickness:.5,decay:7,hfDamp:.45,plateNonlin:2,plateCurve:.5}},mu={bOn:!1,cOn:!1,collide:!0,count:1,interval:.6,scatter:.05,height:.4,dropX:0,dropZ:0,toss:0,tossDir:0,spin:2,randomOrient:!0,tilt:15,obstacle:"none",walls:!1,drag:!1,squeak:0,tiltAngle:0,tiltDir:0,surfTexture:1,objTexture:.5,plateCurve:0,plateNonlin:1,gravity:9.81,airDrag:1},Ml={"Clear (empty scene)":{},"Marbles through a funnel onto a marimba":{surface:"bars",barMaterial:"rosewood",barTuning:"marimba",barRoot:57,barScale:"pentatonic",barCount:12,barThickness:22,barWidth:50,barGap:10,resonators:!0,decay:1.4,hfDamp:1.2,shape:"sphere",size:1.6,objMaterial:"glass",count:10,interval:.05,scatter:.03,height:.4,dropX:0,dropZ:.03,obstacle:"funnel",obsX:0,obsZ:.03,obsSize:.07,obsHeight:.22,obsAngle:35,obsMaterial:"steel",obsRing:-6,bOn:!1,cOn:!1,drag:!1,tiltAngle:0,walls:!1},"Dice and bearings through pegs onto glass":{surface:"plate",plateMaterial:"glass",plateW:.6,plateD:.45,plateThickness:5,decay:2.5,hfDamp:.7,plateNonlin:1,plateCurve:0,shape:"cube",size:1.5,edgeRadius:2,objMaterial:"maple",count:4,bOn:!0,bShape:"sphere",bSize:1.2,bMaterial:"steel",bCount:4,cOn:!1,interval:.12,scatter:.04,dropX:0,dropZ:0,obstacle:"pegs",obsX:0,obsZ:0,obsHeight:.25,obsSize:.1,obsMaterial:"brass",obsRing:-3,walls:!0,wallHeight:.05,drag:!1,tiltAngle:0},"Marbles rolling down a tilted marimba":{surface:"bars",barMaterial:"rosewood",barTuning:"marimba",barRoot:55,barScale:"major",barCount:14,barThickness:22,barWidth:48,barGap:6,resonators:!0,decay:1.4,hfDamp:1.2,shape:"sphere",size:1.6,objMaterial:"glass",count:5,interval:.5,scatter:.01,height:.08,dropX:-.3,dropZ:.04,obstacle:"ramp",obsX:-.3,obsZ:.04,obsDir:0,obsSize:.06,obsAngle:18,tiltAngle:5,tiltDir:0,bOn:!1,cOn:!1,drag:!1,walls:!1},"Stone scraped across a steel sheet":{surface:"plate",plateMaterial:"steel",plateW:1.2,plateD:.8,plateThickness:.8,decay:6,hfDamp:.5,plateNonlin:1,plateCurve:0,shape:"rock",size:4,roughness:.3,edgeRadius:3,objMaterial:"granite",count:1,bOn:!1,cOn:!1,drag:!0,dragSpeed:.25,dragPressure:4,dragLength:.35,dragDir:0,dragStart:.3,surfTexture:3,objTexture:2,grain:.8,squeak:0,frictionDrive:.6,obstacle:"none",tiltAngle:0,walls:!1,dropX:-.15,dropZ:0},"Glass rubbed on glass (squeak)":{surface:"plate",plateMaterial:"glass",plateW:.6,plateD:.45,plateThickness:5,decay:2.5,hfDamp:.6,plateNonlin:1,plateCurve:0,shape:"cylinder",size:4,aspect:.5,edgeRadius:1,objMaterial:"glass",count:1,bOn:!1,cOn:!1,drag:!0,dragSpeed:.04,dragPressure:5,dragLength:.08,dragDir:30,dragStart:.2,surfTexture:.2,objTexture:.2,squeak:1,frictionDrive:.8,randomOrient:!1,tilt:0,obstacle:"none",tiltAngle:0,walls:!1,dropX:-.04,dropZ:-.02},"Bead rain on a snare drum":{surface:"membrane",memDiameter:35,memTension:7e3,memMaterial:"mylar",memThickness:.19,memAir:1,memGlide:.6,decay:.8,hfDamp:.7,memHoop:!0,memShell:!0,memDepth:14,memBottom:!0,memBottomTension:9e3,snares:!0,snareTension:3,shape:"sphere",size:.45,objMaterial:"plastic",count:24,interval:.03,scatter:.08,height:.5,dropX:0,dropZ:0,bOn:!1,cOn:!1,obstacle:"none",drag:!1,tiltAngle:0,walls:!1},"Coin spun onto a glass pane":{surface:"plate",plateMaterial:"glass",plateW:.6,plateD:.45,plateThickness:5,decay:2.5,hfDamp:.7,shape:"disc",size:2.4,aspect:.08,edgeRadius:.3,objMaterial:"brass",height:.08,randomOrient:!1,tilt:70,spin:30,dropX:.02,dropZ:0},"Dice tossed into a wooden tray":{surface:"plate",plateMaterial:"pine",plateW:.5,plateD:.35,plateThickness:12,decay:.5,hfDamp:.6,shape:"cube",size:1.6,edgeRadius:2,objMaterial:"maple",count:3,interval:.05,scatter:.02,height:.25,toss:.8,tossDir:0,spin:15,dropX:-.15,dropZ:0,walls:!0,wallHeight:.05},"Pebbles on a steel tongue drum":{surface:"bars",barMaterial:"steel",barTuning:"tongue",barRoot:62,barScale:"hirajoshi",barCount:9,barThickness:3,barWidth:30,barGap:6,resonators:!0,resQ:15,resMix:.5,decay:4,hfDamp:1,shape:"rock",size:1.2,roughness:.5,edgeRadius:1.5,objMaterial:"granite",count:6,interval:.35,scatter:.05,height:.25},"Ping-pong balls on timpani":{surface:"membrane",memDiameter:70,memTension:4500,memMaterial:"calfskin",memThickness:.35,memAir:1.6,memGlide:1,decay:3.5,hfDamp:1.1,memHoop:!0,memShell:!0,memDepth:50,memBottom:!1,shape:"shell",size:4,wall:.4,objMaterial:"celluloid",count:3,interval:.7,scatter:.1,height:.6},"Bearings and glass beads in a funnel over a gong":{surface:"plate",plateMaterial:"brass",plateW:.7,plateD:.7,plateThickness:1.5,decay:9,hfDamp:.4,plateNonlin:1,plateCurve:3,shape:"sphere",size:1.2,objMaterial:"steel",count:6,bOn:!0,bShape:"sphere",bSize:.8,bMaterial:"glass",bCount:6,interval:.06,scatter:.03,height:.4,obstacle:"funnel",obsX:0,obsZ:0,obsSize:.08,obsHeight:.25,obsAngle:30,obsMaterial:"steel",obsRing:-10},"Steel rod dropped on concrete":{surface:"plate",plateMaterial:"concrete",plateW:3,plateD:3,plateThickness:120,decay:.15,hfDamp:.5,shape:"rod",size:25,aspect:25,edgeRadius:1,objMaterial:"steel",randomOrient:!1,tilt:12,spin:0,height:.3},"Ice cubes in a glass tray (piezo on a cube)":{rig:"Contact mics: surface + object A",surface:"plate",plateMaterial:"glass",plateW:.4,plateD:.3,plateThickness:6,decay:1.8,hfDamp:.7,shape:"cube",size:2.2,edgeRadius:3,objMaterial:"ice",count:5,interval:.18,scatter:.05,height:.2,spin:6,walls:!0,wallHeight:.04},"Bearings on a thunder sheet, dish from 6 m":{rig:"Parabolic dish from 6 m",surface:"plate",plateMaterial:"steel",plateW:1.4,plateD:.9,plateThickness:.5,decay:7,hfDamp:.45,plateNonlin:2,plateCurve:.5,shape:"sphere",size:1.6,objMaterial:"steel",count:8,interval:.22,scatter:.2,height:.7},"Ping-pong on a snare, mic underneath":{rig:"Under the surface (omni below)",surface:"membrane",memDiameter:35,memTension:7e3,memMaterial:"mylar",memThickness:.19,memAir:1,memGlide:.6,decay:.8,hfDamp:.7,memHoop:!0,memShell:!0,memDepth:14,memBottom:!0,memBottomTension:9e3,snares:!0,snareTension:3,shape:"shell",size:4,wall:.4,objMaterial:"celluloid",count:4,interval:.4,scatter:.06,height:.5},"Hail on a frame drum, distant room pair":{rig:"Distant room pair (4 m, hissy)",surface:"membrane",memDiameter:50,memTension:500,memMaterial:"calfskin",memThickness:.3,memAir:1.2,memGlide:2,decay:.9,hfDamp:.8,memHoop:!0,memShell:!1,shape:"sphere",size:.8,objMaterial:"ice",count:30,interval:.025,scatter:.15,height:1.2,bOn:!0,bShape:"rock",bSize:1.2,bRoughness:.4,bEdgeRadius:2,bMaterial:"ice",bCount:6},"Coins through a steel funnel, piezo on the funnel":{rig:"Piezo on obstacle + surface",surface:"plate",plateMaterial:"granite",plateW:1,plateD:.6,plateThickness:30,decay:1.2,hfDamp:.6,shape:"disc",size:2.4,aspect:.08,edgeRadius:.3,objMaterial:"brass",count:7,interval:.09,scatter:.03,height:.4,spin:10,obstacle:"funnel",obsX:0,obsZ:0,obsSize:.09,obsHeight:.25,obsAngle:32,obsMaterial:"steel",obsRing:0},"Moon marbles on a vibraphone (Blumlein)":{rig:"Blumlein figure-8 pair",gravity:1.62,surface:"bars",barMaterial:"aluminium",barTuning:"marimba",barRoot:53,barScale:"whole tone",barCount:12,barThickness:13,barWidth:50,barGap:10,resonators:!0,resQ:60,resMix:.8,decay:6,hfDamp:1.1,shape:"sphere",size:1.6,objMaterial:"glass",count:6,interval:.6,scatter:.2,height:.5},"Rods on concrete, cranked piezo":{rig:"Cranked piezo (saturating)",surface:"plate",plateMaterial:"concrete",plateW:3,plateD:3,plateThickness:120,decay:.15,hfDamp:.5,shape:"rod",size:18,aspect:18,edgeRadius:1,objMaterial:"steel",count:3,interval:.5,scatter:.1,randomOrient:!1,tilt:20,spin:3,height:.25},"Dice, pebbles and a bearing tossed in a tray (four corners)":{rig:"Four corners (folded to stereo)",surface:"plate",plateMaterial:"pine",plateW:.6,plateD:.45,plateThickness:12,decay:.5,hfDamp:.6,shape:"cube",size:1.6,edgeRadius:2,objMaterial:"maple",count:3,bOn:!0,bShape:"rock",bSize:1.4,bRoughness:.5,bEdgeRadius:1.5,bMaterial:"granite",bCount:3,cOn:!0,cShape:"sphere",cSize:1.2,cMaterial:"steel",cCount:1,interval:.06,scatter:.03,height:.2,toss:.9,tossDir:0,spin:15,dropX:-.2,dropZ:0,walls:!0,wallHeight:.05},"Glass beads on a gong, ultrasonic close mics":{rig:"Ultrasonic close mic (for slowdown)",surface:"plate",plateMaterial:"brass",plateW:.7,plateD:.7,plateThickness:1.5,decay:9,hfDamp:.4,plateNonlin:1,plateCurve:3,shape:"sphere",size:.6,objMaterial:"glass",count:16,interval:.07,scatter:.06,height:.3},"Rubber puck squeaked on glass, boundary mic":{rig:"Grazing boundary mic",surface:"plate",plateMaterial:"glass",plateW:.6,plateD:.45,plateThickness:5,decay:2.5,hfDamp:.6,shape:"cylinder",size:7.6,aspect:.33,edgeRadius:2,objMaterial:"rubber",randomOrient:!1,tilt:0,spin:0,height:.02,drag:!0,dragSpeed:.08,dragPressure:8,dragLength:.15,dragDir:20,dragStart:.2,squeak:1.5,frictionDrive:.8,surfTexture:.3,objTexture:1,dropX:-.08,dropZ:-.02},"Aluminium tubes on a wooden floor (Jupiter, XY)":{rig:"XY cardioids, close",gravity:24.79,surface:"plate",plateMaterial:"pine",plateW:2.4,plateD:1.8,plateThickness:22,decay:.35,hfDamp:.6,shape:"tube",size:30,aspect:12,wall:1.5,edgeRadius:.5,objMaterial:"aluminium",count:2,interval:.7,scatter:.08,randomOrient:!1,tilt:8,spin:1,height:.2},"Pebbles, dice and ball on xylophone (piezo on each)":{rig:"Piezos on objects A, B, C",surface:"bars",barMaterial:"rosewood",barTuning:"xylophone",barRoot:72,barScale:"major",barCount:14,barThickness:22,barWidth:38,barGap:8,resonators:!0,resQ:30,resMix:.7,decay:.8,hfDamp:1,shape:"rock",size:2,roughness:.5,edgeRadius:2,objMaterial:"granite",count:1,bOn:!0,bShape:"cube",bSize:1.6,bEdgeRadius:2,bMaterial:"maple",bCount:1,cOn:!0,cShape:"sphere",cSize:3,cMaterial:"rubber",cCount:1,interval:.4,scatter:.15,height:.35}},yl={None:{obstacle:"none",walls:!1},"Small steel funnel":{obstacle:"funnel",obsSize:.07,obsHeight:.22,obsAngle:35,obsMaterial:"steel",obsRing:-6},"Wide glass funnel":{obstacle:"funnel",obsSize:.15,obsHeight:.3,obsAngle:25,obsMaterial:"glass",obsRing:-12},"Brass Galton pegs in a tray":{obstacle:"pegs",obsHeight:.25,obsSize:.1,obsMaterial:"brass",obsRing:-3,walls:!0,wallHeight:.05},"Gentle maple ramp":{obstacle:"ramp",obsSize:.08,obsAngle:15,obsMaterial:"maple",obsRing:-20},"Steep steel chute":{obstacle:"ramp",obsSize:.06,obsAngle:40,obsMaterial:"steel",obsRing:-6},"Tray walls only":{obstacle:"none",walls:!0,wallHeight:.05}},bl={"Single drop":{count:1,height:.4,toss:0,spin:2,randomOrient:!0,scatter:.05},Handful:{count:8,interval:.04,scatter:.06,height:.3,toss:0,spin:4,randomOrient:!0},Rain:{count:24,interval:.03,scatter:.12,height:.6,toss:0,randomOrient:!0},"Slow trickle":{count:10,interval:.4,scatter:.02,height:.3,toss:0},"Gentle toss":{count:1,height:.15,toss:.6,tossDir:0,spin:6,randomOrient:!0},"Flat, no spin":{count:1,randomOrient:!1,tilt:0,spin:0,toss:0},"Spinning tumble":{count:1,randomOrient:!1,tilt:40,spin:25,toss:0}},Uo={"Steel ball bearing":{shape:"sphere",size:1.6,objMaterial:"steel"},"Glass marble":{shape:"sphere",size:1.6,objMaterial:"glass"},"Ping-pong ball":{shape:"shell",size:4,wall:.4,objMaterial:"celluloid"},"Rubber ball":{shape:"sphere",size:4,objMaterial:"rubber"},"Wooden die":{shape:"cube",size:2,edgeRadius:2,objMaterial:"maple"},"Ice cube":{shape:"cube",size:2.5,edgeRadius:3,objMaterial:"ice"},Coin:{shape:"disc",size:2.4,aspect:.08,edgeRadius:.3,objMaterial:"brass"},"Steel rod (chime)":{shape:"rod",size:25,aspect:25,edgeRadius:1,objMaterial:"steel"},"Aluminium tube":{shape:"tube",size:30,aspect:12,wall:1.5,edgeRadius:.5,objMaterial:"aluminium"},"Hockey puck":{shape:"cylinder",size:7.6,aspect:.33,edgeRadius:2,objMaterial:"rubber"},Pebble:{shape:"rock",size:3,roughness:.5,edgeRadius:2,objMaterial:"granite"},"Ceramic shard":{shape:"rock",size:5,roughness:.9,edgeRadius:.5,objMaterial:"ceramic"},"Glass bead":{shape:"sphere",size:.6,objMaterial:"glass"},"Wooden ball":{shape:"sphere",size:3,objMaterial:"maple"},"Plastic bead":{shape:"sphere",size:.45,objMaterial:"plastic"}},Sl={Earth:9.81,Moon:1.62,Mars:3.71,Jupiter:24.79,"Zero-ish":.2};function nh(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function La(i,t){if(t===0)return i===0?1:0;const e=Math.abs(t);if(e>i){let h=gu(e),u=_u(e);if(i===0)return h;for(let d=1;d<i;d++){const p=2*d/e*u-h;h=u,u=p}return u}const s=2*Math.floor((i+Math.floor(Math.sqrt(160*i)))/2);let r=!1,a=0,o=0,l=1,c=0;for(let h=s;h>0;h--){const u=2*h/e*l-a;a=l,l=u,Math.abs(l)>1e10&&(l*=1e-10,a*=1e-10,c*=1e-10,o*=1e-10),r&&(o+=l),r=!r,h===i&&(c=a)}return o=2*o-l,c/o}function gu(i){const t=Math.abs(i);if(t<8){const o=i*i,l=57568490574+o*(-13362590354+o*(6516196407e-1+o*(-1121442418e-2+o*(77392.33017+o*-184.9052456)))),c=57568490411+o*(1029532985+o*(9494680718e-3+o*(59272.64853+o*(267.8532712+o))));return l/c}const e=8/t,n=e*e,s=t-.785398164,r=1+n*(-.001098628627+n*(2734510407e-14+n*(-2073370639e-15+n*2093887211e-16))),a=-.01562499995+n*(.0001430488765+n*(-6911147651e-15+n*(7621095161e-16-n*934935152e-16)));return Math.sqrt(.636619772/t)*(Math.cos(s)*r-e*Math.sin(s)*a)}function _u(i){const t=Math.abs(i);if(t<8){const l=i*i,c=i*(72362614232+l*(-7895059235+l*(2423968531e-1+l*(-2972611439e-3+l*(15704.4826+l*-30.16036606))))),h=144725228442+l*(2300535178+l*(1858330474e-2+l*(99447.43394+l*(376.9991397+l))));return c/h}const e=8/t,n=e*e,s=t-2.356194491,r=1+n*(.00183105+n*(-3516396496e-14+n*(2457520174e-15+n*-240337019e-15))),a=.04687499995+n*(-.0002002690873+n*(8449199096e-15+n*(-88228987e-14+n*105787412e-15))),o=Math.sqrt(.636619772/t)*(Math.cos(s)*r-e*Math.sin(s)*a);return i<0?-o:o}function wl(i){const t=[4.730040745,7.853204624,10.99560784,14.13716549,17.27875966];return i<=t.length?t[i-1]:(2*i+1)*Math.PI/2}function El(i){const t=[1.875104069,4.694091133,7.854757438,10.99554073,14.13716839];return i<=t.length?t[i-1]:(2*i-1)*Math.PI/2}function vu(i,t){const e=(Math.cosh(i)-Math.cos(i))/(Math.sinh(i)-Math.sin(i)),n=i*t;return .5*((1-e)*Math.exp(n)+(1+e)*Math.exp(-n))+Math.cos(n)-e*Math.sin(n)}function xu(i,t){const e=(Math.cosh(i)+Math.cos(i))/(Math.sinh(i)+Math.sin(i)),n=i*t;return .5*((1-e)*Math.exp(n)+(1+e)*Math.exp(-n))-Math.cos(n)+e*Math.sin(n)}function ks(i,t=513){const e=new Float32Array(t);let n=0;for(let r=0;r<t;r++)e[r]=i(r/(t-1)),n+=e[r]*e[r];n/=t;const s=1/Math.sqrt(n||1);for(let r=0;r<t;r++)e[r]*=s;return e}function Tl(i,t){const e=i.length-1,n=Math.min(Math.max(t,0),1)*e,s=Math.min(Math.floor(n),e-1),r=n-s;return i[s]+(i[s+1]-i[s])*r}function Mu(i){return 440*Math.pow(2,(i-69)/12)}const yu=1e3,bu=1e5;function Su(i,t){if(i.aim==="manual"){const l=i.az*Math.PI/180,c=i.el*Math.PI/180;return[Math.cos(c)*Math.cos(l),Math.sin(c),Math.cos(c)*Math.sin(l)]}const e=i.aim==="drop"?t.dropX:0,n=i.aim==="drop"?t.dropZ:0,s=e-i.x,r=-i.y,a=n-i.z,o=Math.hypot(s,r,a);return o>1e-9?[s/o,r/o,a/o]:[0,-1,0]}const wu=120,Wr=8192;(()=>{const i=new Float64Array(Wr+1);for(let t=0;t<=Wr;t++){const e=t/Wr*wu;i[t]=e<1e-9?1:2*La(1,e)/e}return i})();const Rs={steel:{name:"Steel",E:2e11,nu:.29,rho:7850,hc:.04,mu:.35,eta:2e-4,e:.92},aluminium:{name:"Aluminium",E:69e9,nu:.33,rho:2700,hc:.05,mu:.45,eta:5e-4,e:.85},brass:{name:"Brass",E:1e11,nu:.34,rho:8500,hc:.05,mu:.4,eta:4e-4,e:.88},glass:{name:"Glass",E:7e10,nu:.22,rho:2500,hc:.06,mu:.5,eta:8e-4,e:.93},ceramic:{name:"Ceramic",E:3e11,nu:.22,rho:3900,hc:.06,mu:.5,eta:6e-4,e:.9},granite:{name:"Stone (granite)",E:5e10,nu:.25,rho:2700,hc:.1,mu:.6,eta:.002,e:.8},ice:{name:"Ice",E:9e9,nu:.33,rho:917,hc:.1,mu:.05,eta:.003,e:.75},rosewood:{name:"Rosewood",E:18e9,nu:.3,rho:1050,hc:.2,mu:.5,eta:.006,e:.8},maple:{name:"Maple",E:12e9,nu:.3,rho:700,hc:.25,mu:.5,eta:.009,e:.75},pine:{name:"Pine",E:9e9,nu:.3,rho:500,hc:.3,mu:.5,eta:.014,e:.7},plastic:{name:"Plastic (ABS)",E:23e8,nu:.35,rho:1050,hc:.3,mu:.4,eta:.02,e:.75},celluloid:{name:"Celluloid",E:2e9,nu:.35,rho:1100,hc:.25,mu:.4,eta:.015,e:.88},rubber:{name:"Rubber",E:5e7,nu:.48,rho:1100,hc:1.2,mu:.9,eta:.1,e:.82},felt:{name:"Felt",E:4e6,nu:.3,rho:300,hc:3,mu:.7,eta:.3,e:.3},concrete:{name:"Concrete",E:3e10,nu:.2,rho:2400,hc:.15,mu:.7,eta:.02,e:.75},mylar:{name:"Mylar (PET)",E:45e8,nu:.38,rho:1390,hc:.2,mu:.4,eta:.01,e:.9},calfskin:{name:"Calfskin",E:6e8,nu:.4,rho:1100,hc:.3,mu:.6,eta:.03,e:.75}},ih=["steel","aluminium","brass","glass","ceramic","granite","ice","rosewood","maple","pine","plastic","celluloid","rubber","felt"],Eu=["rosewood","maple","pine","aluminium","steel","brass","glass","granite"],Tu=["pine","maple","concrete","steel","aluminium","brass","glass","granite","ice","plastic"],Au=["mylar","calfskin"];function pi(i){return Rs[i]??Rs.steel}const Al=1e-9;class Pn{M;omega0;sigma;invMass;q;v;f;freqScale=1;cache=new Map;kern;mp;slots=[];static COEFF_SLOTS=16;constructor(t,e,n,s=null){this.M=t.length,this.mp=this.M+(this.M&1),this.omega0=Float64Array.from(t),this.sigma=Float64Array.from(e),this.invMass=new Float64Array(this.M);for(let r=0;r<this.M;r++)this.invMass[r]=1/n[r];this.kern=s,s?(this.q=s.alloc(this.mp).subarray(0,this.M),this.v=s.alloc(this.mp).subarray(0,this.M),this.f=s.alloc(this.mp).subarray(0,this.M)):(this.q=new Float64Array(this.M),this.v=new Float64Array(this.M),this.f=new Float64Array(this.M))}static wasmDoubles(t){return(t+(t&1))*(3+6*Pn.COEFF_SLOTS)+64}setFreqScale(t){Math.abs(t-this.freqScale)>2e-4&&(this.freqScale=t,this.cache.clear())}coeffs(t){let e=this.cache.get(t);if(e)return e;const n=!!this.kern;if(n){this.cache.size>=Pn.COEFF_SLOTS&&this.cache.clear();const r=this.cache.size;this.slots[r]||(this.slots[r]=this.kern.alloc(this.mp*6)),e=this.slots[r],e.fill(0)}else this.cache.size>24&&this.cache.clear(),e=new Float64Array(this.M*6);const s=this.mp;for(let r=0;r<this.M;r++){const a=this.omega0[r]*this.freqScale,o=Math.min(this.sigma[r],a*.999),l=Math.sqrt(a*a-o*o),c=Math.exp(-o*t),h=Math.cos(l*t),u=Math.sin(l*t),d=c*(h+o/l*u),p=c*u/l,g=-c*(a*a/l)*u,_=c*(h-o/l*u),m=(1-d)/(a*a),f=p;if(n)e[r]=d,e[s+r]=p,e[2*s+r]=g,e[3*s+r]=_,e[4*s+r]=m,e[5*s+r]=f;else{const x=r*6;e[x]=d,e[x+1]=p,e[x+2]=g,e[x+3]=_,e[x+4]=m,e[x+5]=f}}return this.cache.set(t,e),e}sweepSilent(){const t=this.q,e=this.v,n=this.omega0,s=Al;for(let r=0;r<this.M;r++){const a=e[r];a!==0&&a<s&&a>-s&&Math.abs(t[r])*n[r]<s&&this.f[r]===0&&(t[r]=0,e[r]=0)}}step(t){const e=this.coeffs(t);if(this.kern){this.kern.step(e,this.mp,this.q,this.v,this.f,this.mp);return}const n=this.q,s=this.v,r=this.f,a=this.omega0,o=Al;for(let l=0,c=0;l<this.M;l++,c+=6){const h=n[l],u=s[l],d=r[l];if(d===0){if(h===0&&u===0)continue;if(u<o&&u>-o&&Math.abs(h)*a[l]<o){n[l]=0,s[l]=0;continue}}n[l]=e[c]*h+e[c+1]*u+e[c+4]*d,s[l]=e[c+2]*h+e[c+3]*u+e[c+5]*d,r[l]=0}}stepKeep(t){if(this.kern)throw new Error("stepKeep is JS-only");const e=this.coeffs(t),n=this.q,s=this.v,r=this.f;for(let a=0,o=0;a<this.M;a++,o+=6){const l=n[a],c=s[a],h=r[a];n[a]=e[o]*l+e[o+1]*c+e[o+4]*h,s[a]=e[o+2]*l+e[o+3]*c+e[o+5]*h}}energy(){let t=0;for(let e=0;e<this.M;e++){const n=this.omega0[e];t+=(this.v[e]*this.v[e]+n*n*this.q[e]*this.q[e])/this.invMass[e]}return .5*t}}function wr(i,t,e,n){const s=new Float64Array(i.length);let r=1/0;for(let o=0;o<i.length;o++)r=Math.min(r,i[o]);const a=6.9078/Math.max(t,.001);for(let o=0;o<i.length;o++)s[o]=a*Math.pow(i[o]/r,e);return s}const Ru=1.2,Rl=343;function Cu(i,t){const e=[],n=pi(i.obsMaterial),s=Math.pow(10,(i.obsRing??-6)/20);return i.obstacle==="funnel"?e.push(Pu(i,t,n,s)):i.obstacle==="ramp"?e.push(Du(i,t,n,s)):i.obstacle==="pegs"&&e.push(Lu(i,t,n,s)),i.walls&&e.push(Iu(i,t)),e}function No(i,t,e,n,s,r){const a=i.filter(u=>u>30&&u<r);if(!a.length||s<=0)return{bank:null,gain:new Float64Array(0)};const o=a.map(u=>2*Math.PI*u),l=a.map(u=>t.eta*2*Math.PI*u/2+1.5),c=new Pn(o,l,new Float64Array(a.length).fill(e)),h=Float64Array.from(a.map(u=>{const d=2*Math.PI*u/Rl*n;return Ru*Rl*s*(d*d)/(1+d*d)}));return{bank:c,gain:h}}function Pu(i,t,e,n){const s=i.obsX??i.dropX,r=i.obsZ??i.dropZ,a=Math.max(.03,i.obsSize),o=Math.max(.01,Math.min(a*.7,t.maxObjD*.75)),l=Math.min(80,Math.max(10,i.obsAngle))*Math.PI/180,c=(a-o)*Math.tan(l);let h=t.surfTop+Math.max(i.obsHeight,.05),u=h-c;u<t.surfTop+.02&&(u=t.surfTop+.02,h=u+c);const d=.0015,p=a-o,g=h-u,_=Math.hypot(p,g),m=(a+o)/2,f=d/(2*Math.PI*m*m)*Math.sqrt(e.E/(12*e.rho*(1-e.nu*e.nu))),x=[];for(let T=2;T<=9;T++)x.push(f*(T*(T*T-1))/Math.sqrt(T*T+1)*(1+.6*g/_));const M=Math.PI*(a+o)*_,{bank:v,gain:D}=No(x,e,e.rho*M*d,m,n,t.fmax);return{mat:e,min:[s-a-d,u-d,r-a-d],max:[s+a+d,h+d,r+a+d],bank:v,gain:D,sdf(T,P,S,y){const C=T-s,N=S-r,O=Math.hypot(C,N),k=O-o,W=P-u,B=Math.min(1,Math.max(0,(k*p+W*g)/(_*_))),$=k-B*p,G=W-B*g,J=Math.hypot($,G)||1e-12,it=O>1e-9?C/O:1,ut=O>1e-9?N/O:0;return y[0]=$/J*it,y[1]=G/J,y[2]=$/J*ut,J-d/2},excite(T,P,S,y){if(!v)return;const C=Math.atan2(S-r,T-s);for(let N=0;N<v.M;N++)v.f[N]+=Math.cos((N+2)*C+N)*y*v.invMass[N]},mount:[s+m,(u+h)/2,r],decor:{type:"funnel",cx:s,cz:r,y0:u,y1:h,rb:o,rt:a,t:d,material:i.obsMaterial}}}function Du(i,t,e,n){const s=Math.max(.08,i.obsSize*2.5),r=.1,a=.008,o=Math.min(60,Math.max(4,i.obsAngle))*Math.PI/180,l=i.obsX??i.dropX,c=i.obsZ??i.dropZ,h=(i.obsDir??0)*Math.PI/180,u=Math.cos(h),d=Math.sin(h),p=t.surfTop+.012,g=[u*Math.cos(o),-Math.sin(o),d*Math.cos(o)],_=[u*Math.sin(o),Math.cos(o),d*Math.sin(o)],m=[_[1]*g[2]-_[2]*g[1],_[2]*g[0]-_[0]*g[2],_[0]*g[1]-_[1]*g[0]],f=[l+u*(s/2)*Math.cos(o)-_[0]*a/2,p+s/2*Math.sin(o)-_[1]*a/2,c+d*(s/2)*Math.cos(o)-_[2]*a/2],x=e.E*a**3/(12*(1-e.nu*e.nu)),M=[];for(let T=1;T<=3;T++)for(let P=1;P<=3;P++)M.push(Math.PI/2*Math.sqrt(x/(e.rho*a))*((T/s)**2+(P/r)**2));M.sort((T,P)=>T-P);const{bank:v,gain:D}=No(M.slice(0,8),e,e.rho*s*r*a,Math.max(s,r)/2,n,t.fmax),E=s/2+r/2+a;return{mat:e,min:[f[0]-E,f[1]-E,f[2]-E],max:[f[0]+E,f[1]+E,f[2]+E],bank:v,gain:D,sdf(T,P,S,y){const C=T-f[0],N=P-f[1],O=S-f[2],k=C*g[0]+N*g[1]+O*g[2],W=C*_[0]+N*_[1]+O*_[2],B=C*m[0]+N*m[1]+O*m[2],$=Math.abs(k)-s/2,G=Math.abs(W)-a/2,J=Math.abs(B)-r/2,it=Math.max($,0),ut=Math.max(G,0),At=Math.max(J,0),kt=Math.hypot(it,ut,At);let q,Q,ft,st;return kt>0?(q=it/kt*Math.sign(k),Q=ut/kt*Math.sign(W),ft=At/kt*Math.sign(B),st=kt):G>=$&&G>=J?(q=0,Q=Math.sign(W)||1,ft=0,st=G):$>=J?(q=Math.sign(k)||1,Q=0,ft=0,st=$):(q=0,Q=0,ft=Math.sign(B)||1,st=J),y[0]=q*g[0]+Q*_[0]+ft*m[0],y[1]=q*g[1]+Q*_[1]+ft*m[1],y[2]=q*g[2]+Q*_[2]+ft*m[2],st},excite(T,P,S,y){if(!v)return;const C=T-f[0],N=P-f[1],O=S-f[2],k=(C*g[0]+N*g[1]+O*g[2])/s+.5,W=(C*m[0]+N*m[1]+O*m[2])/r+.5;for(let B=0;B<v.M;B++)v.f[B]+=2*Math.sin(Math.PI*(1+B%3)*k)*Math.sin(Math.PI*(1+Math.floor(B/3))*W)*y*v.invMass[B]},mount:[f[0]+g[0]*s/4,f[1]+g[1]*s/4,f[2]+g[2]*s/4],decor:{type:"ramp",c:f,u:g,n:_,w:m,L:s,W:r,t:a,material:i.obsMaterial}}}function Lu(i,t,e,n){const a=Math.max(.025,t.maxObjD*2.2),o=t.surfTop+Math.max(i.obsHeight,.08),l=Math.max(a*2,i.obsSize*2),c=a*.866,h=[];for(let N=0;;N++){const O=o-N*c;if(O<t.surfTop+Math.max(.03,t.maxObjD*1.5))break;const k=N%2?a/2:0;for(let W=-l/2+k;W<=l/2+1e-9;W+=a)h.push([(i.obsX??i.dropX)+W,O]);if(h.length>60)break}const u=(i.obsZ??i.dropZ)-.12/2,d=.003*.003/4,p=Math.sqrt(e.E*d/e.rho),g=nh(i.seed*31+7),_=[],m=[],f=[4.73,7.853,10.996];h.forEach((N,O)=>{const k=.12*(1+.04*(g()-.5));for(const W of f)_.push(W*W/(2*Math.PI*k*k)*p),m.push(O)});const{bank:x,gain:M}=No(_,e,e.rho*Math.PI*.003*.003*.12,.003*4,n,t.fmax),v=h.map(()=>[]);if(x){let N=0;_.forEach((O,k)=>{O>30&&O<t.fmax&&(v[m[k]].push(N),N++)})}const D=h.map(N=>N[0]),E=h.map(N=>N[1]),T=Math.min(...D)-.003,P=Math.max(...D)+.003,S=Math.min(...E)-.003,y=Math.max(...E)+.003;let C=0;return{mat:e,min:[T,S,u],max:[P,y,u+.12],bank:x,gain:M,sdf(N,O,k,W){if(k<u-.02||k>u+.12+.02)return W[0]=0,W[1]=1,W[2]=0,1;let B=1e9,$=0,G=0,J=1;for(let At=0;At<h.length;At++){const kt=N-h[At][0],q=O-h[At][1];if(Math.abs(kt)>.05||Math.abs(q)>.05)continue;const Q=Math.hypot(kt,q);Q<B&&(B=Q,$=At,G=kt,J=q)}C=$;const it=k<u?u-k:k>u+.12?k-(u+.12):0,ut=Math.hypot(B,it)||1e-12;return W[0]=G/(B||1)*(B/ut),W[1]=J/(B||1)*(B/ut),W[2]=(k<u?-it:it)/ut,ut-.003},excite(N,O,k,W){if(!x)return;const B=Math.min(1,Math.max(0,(k-u)/.12)),$=v[C];for(let G=0;G<$.length;G++)x.f[$[G]]+=1.6*Math.sin(Math.PI*(G+1)*B)*W*x.invMass[$[G]]},mount:[h[0][0],h[0][1]+.003,u+.3*.12],decor:{type:"pegs",pegs:h,z0:u,len:.12,r:.003,material:i.obsMaterial}}}function Iu(i,t){const e=t.surfTop+Math.max(.01,i.wallHeight),n=.008,s=pi("maple");if(t.extent.kind==="round"){const u=t.extent.r;return{mat:s,min:[-u-n,-1,-u-n],max:[u+n,e,u+n],bank:null,gain:new Float64Array(0),mount:[0,0,0],sdf(d,p,g,_){const m=Math.hypot(d,g),f=Math.max(u-m,m-(u+n)),x=p-e,M=m>1e-9?d/m:1,v=m>1e-9?g/m:0,D=m<u+n/2?-1:1;if(x>0&&f>0){const E=Math.hypot(f,x);return _[0]=D*(f/E)*M,_[1]=x/E,_[2]=D*(f/E)*v,E}return x>f?(_[0]=0,_[1]=1,_[2]=0,x):(_[0]=D*M,_[1]=0,_[2]=D*v,f)},excite(){},decor:{type:"wallsRound",r:u,h:e,t:n}}}const{hx:r,hz:a}=t.extent,o=(e-.5)/2,l=(e+.5)/2,c=[[r+n/2,o,0,n/2,l,a+n],[-r-n/2,o,0,n/2,l,a+n],[0,o,a+n/2,r+n,l,n/2],[0,o,-a-n/2,r+n,l,n/2]],h=new Float64Array(3);return{mat:s,min:[-r-n,-1,-a-n],max:[r+n,e,a+n],bank:null,gain:new Float64Array(0),mount:[0,0,0],sdf(u,d,p,g){let _=1/0;for(const[m,f,x,M,v,D]of c){const E=Uu(u-m,d-f,p-x,M,v,D,h);E<_&&(_=E,g[0]=h[0],g[1]=h[1],g[2]=h[2])}return _},excite(){},decor:{type:"wallsRect",hx:r,hz:a,h:e,t:n}}}function Uu(i,t,e,n,s,r,a){const o=Math.abs(i)-n,l=Math.abs(t)-s,c=Math.abs(e)-r,h=Math.max(o,0),u=Math.max(l,0),d=Math.max(c,0),p=Math.hypot(h,u,d);return p>0?(a[0]=h/p*Math.sign(i),a[1]=u/p*Math.sign(t),a[2]=d/p*Math.sign(e),p):o>=l&&o>=c?(a[0]=Math.sign(i)||1,a[1]=0,a[2]=0,o):l>=c?(a[0]=0,a[1]=Math.sign(t)||1,a[2]=0,l):(a[0]=0,a[1]=0,a[2]=Math.sign(e)||1,c)}const Er=1.2,Ss=343;function sh(i,t,e,n){const s=Math.sqrt(4*i*t/e),r=Math.max(2,Math.round(2*i/s)),a=Math.max(2,Math.round(2*t/s)),o=2*i/r,l=2*t/a,c=[],h=[];for(let u=0;u<a;u++)for(let d=0;d<r;d++){const p=-i+(d+.5)*o,g=-t+(u+.5)*l;n(p,g)&&(c.push(p),h.push(g))}return{px:Float64Array.from(c),pz:Float64Array.from(h),dA:new Float64Array(c.length).fill(o*l),spacing:Math.max(o,l)}}class Fo{bank;mat;groundY=-.3;maxDepth=.01;maxPhi;comp=null;pointModal(){return[]}pointSources(){return[]}audioStep(t,e){}slowUpdate(){}preStep(t){}nonlinOmega(){return 0}bendLever=0;phiGrad(t,e,n,s,r,a){const[l,c]=this.range(t);this.phi(t,e+2e-4,n,s),this.phi(t,e-2e-4,n,a);for(let h=l;h<l+c;h++)s[h]=(s[h]-a[h])/(2*2e-4);this.phi(t,e,n+2e-4,r),this.phi(t,e,n-2e-4,a);for(let h=l;h<l+c;h++)r[h]=(r[h]-a[h])/(2*2e-4)}wBound(){const t=this.bank.q,e=this.maxPhi;let n=0;for(let s=0;s<t.length;s++)n+=Math.abs(t[s])*e[s];return n}rigid(t,e,n,s,r){const a=this.groundY-(e-s);return a>0?(r.delta=a,r.nx=0,r.ny=1,r.nz=0,r.mat=Nu,!0):!1}}const Nu=pi("maple"),Fu=pi("steel");function rh(i,t,e){if(i.sort((u,d)=>u.f-d.f),i.length<=t)return{modes:i,comp:i.map(()=>1)};const n=Math.floor(t*.65),s=i.slice(n),r=nh(e);for(let u=s.length-1;u>0;u--){const d=Math.floor(r()*(u+1));[s[u],s[d]]=[s[d],s[u]]}const a=s.slice(0,t-n),o=Math.sqrt(s.length/a.length),l=i.slice(0,n).concat(a),c=l.map((u,d)=>d<n?1:o),h=l.map((u,d)=>[u,c[d]]).sort((u,d)=>u[0].f-d[0].f);return{modes:h.map(u=>u[0]),comp:h.map(u=>u[1])}}function Ou(i){const e=Math.ceil(i)+2;let n=new Float64Array(e+1),s=new Float64Array(e+1);const r=[],a=new Float64Array(e+64+Math.ceil(Math.sqrt(40*(i+2)))+40);Cl(.04,e,a),n.set(a.subarray(0,e+1));for(let o=2*.04;o<i;o+=.04){const l=Math.min(e,Math.ceil(o));Cl(o,l,a);for(let h=0;h<=l;h++)s[h]=a[h];for(let h=0;h<=l;h++){const u=n[h],d=s[h];u!==0&&u*d<0&&r.push({m:h,j:o-.04+.04*u/(u-d)})}const c=n;n=s,s=c}return r}function Cl(i,t,e){let n=Math.max(t,Math.ceil(i))+20+Math.ceil(Math.sqrt(40*Math.max(i,t)));if(n%2&&n++,e.length<n+2)throw new Error("besselAll buffer");let s=0,r=1e-30,a=0;for(let l=n;l>0;l--){const c=2*l/i*r-s;if(s=r,r=c,l-1<=t&&(e[l-1]=r),(l-1)%2===0&&l-1>0&&(a+=r),Math.abs(r)>1e250){r*=1e-250,s*=1e-250,a*=1e-250;for(let h=l-1;h<=Math.min(t,n);h++)e[h]*=1e-250}}const o=2*a+r;for(let l=0;l<=t;l++)e[l]/=o}class Pl{constructor(t,e,n,s,r,a,o){this.a=t;const l=Math.sqrt(n/e),c=Math.min(2*Math.PI*r*t/l*1.02,1400),h=Ou(c),u=s*(Er*t/e),d=[];for(const m of h){const f=u*.75/m.j*(m.m===0?1.6:1),x=m.j*l/(2*Math.PI*t)/Math.sqrt(1+f);x>r||(d.push({m:m.m,j:m.j,f:x,sin:!1,table:-1}),m.m>0&&d.push({m:m.m,j:m.j,f:x,sin:!0,table:-1}))}const p=rh(d,a,o);this.modes=p.modes,this.comp=p.comp;const g=new Map;for(const m of this.modes){const f=m.m+":"+m.j.toFixed(6);let x=g.get(f);if(x===void 0){const M=(m.m===0?1:Math.SQRT2)/Math.abs(La(m.m+1,m.j)),v=new Float32Array(257);for(let D=0;D<257;D++)v[D]=M*La(m.m,m.j*D/256);x=this.tables.length,this.tables.push(v),g.set(f,x)}m.table=x}this.mMax=this.modes.reduce((m,f)=>Math.max(m,f.m),0),this.cosm=new Float64Array(this.mMax+1),this.sinm=new Float64Array(this.mMax+1);const _=this.modes.length;this.mean=new Float64Array(_),this.maxPhi=new Float64Array(_);for(let m=0;m<_;m++){const f=this.tables[this.modes[m].table];let x=0;for(let M=0;M<f.length;M++)x=Math.max(x,Math.abs(f[M]));if(this.maxPhi[m]=x,this.modes[m].m===0){let M=0;for(let v=0;v<256;v++){const D=v/256,E=(v+1)/256;M+=.5*(f[v]*D+f[v+1]*E)/256}this.mean[m]=2*M}}}modes;comp;tables=[];mMax;mean;maxPhi;cosm;sinm;phi(t,e,n){const s=Math.hypot(t,e),r=Math.min(s/this.a,1),a=s>1e-12?t/s:1,o=s>1e-12?e/s:0,l=this.cosm,c=this.sinm;l[0]=1,c[0]=0;for(let _=1;_<=this.mMax;_++)l[_]=l[_-1]*a-c[_-1]*o,c[_]=c[_-1]*a+l[_-1]*o;const h=r*256,u=Math.min(Math.floor(h),255),d=h-u,p=this.modes,g=this.tables;for(let _=0;_<p.length;_++){const m=p[_],f=g[m.table];n[_]=(f[u]+(f[u+1]-f[u])*d)*(m.sin?c[m.m]:l[m.m])}}}class ku extends Fo{kind="membrane";a;set;kappa2;glideK;hoop;vis;shell;depth;bottom=null;cavK=0;m0Top=new Int32Array(0);m0Bot=new Int32Array(0);snare=null;constructor(t,e=null){super(),this.a=t.memDiameter/200;const n=pi(t.memMaterial);this.mat=n;const s=n.rho*t.memThickness/1e3,r=Math.min(t.fmax,.45*t.sampleRate);this.set=new Pl(this.a,s,t.memTension,t.memAir,r,t.maxModes,t.seed*7+3);const a=this.set.modes,o=this.set.comp,l=a.length,c=a.map(p=>2*Math.PI*p.f),h=Math.PI*this.a*this.a,u=new Float64Array(l).fill(s*h),d=wr(c,t.decay,t.hfDamp);for(let p=0;p<l;p++)a[p].m===0&&(d[p]*=1.6);if(this.bank=new Pn(c,d,u,e),this.kappa2=Float64Array.from(a.map(p=>(p.j/this.a)**2)),this.glideK=t.memGlide*(n.E*t.memThickness/1e3)/(2*(1-n.nu)*t.memTension),this.maxPhi=this.set.maxPhi,this.hoop=t.memHoop,this.groundY=-.45,this.comp=Float64Array.from(o),this.vis=Math.min(l,140),this.shell=t.memShell!==!1,this.depth=Math.max(.02,(t.memDepth??35)/100),this.shell&&t.memBottom){const p=new Pl(this.a,s,t.memBottomTension,t.memAir,Math.min(r,12e3),Math.min(160,t.maxModes),t.seed*7+9),g=p.modes.map(f=>2*Math.PI*f.f),_=wr(g,t.decay*.8,t.hfDamp),m=new Pn(g,_,new Float64Array(g.length).fill(s*h),e);this.bottom={set:p,bank:m,comp:Float64Array.from(p.comp)},this.m0Bot=Int32Array.from(p.modes.map((f,x)=>f.m===0?x:-1).filter(f=>f>=0))}if(this.shell&&(this.m0Top=Int32Array.from(a.map((p,g)=>p.m===0?g:-1).filter(p=>p>=0)),this.cavK=this.bottom?Er*Ss*Ss/(h*this.depth):0),this.bottom&&t.snares){const g=new Float64Array(18),_=[];for(let M=0;M<18;M++){g[M]=(-.75+1.5*M/17)*this.a;const v=new Float64Array(this.bottom.set.modes.length);this.bottom.set.phi(g[M],M%2?.006:-.006,v),_.push(v)}const m=Math.max(.1,t.snareTension),f=300*m,x=.02*m;this.snare={n:18,x:g,s:new Float64Array(18).fill(x/f),v:new Float64Array(18),phi:_,m:15e-5,k:f,s0:x/f,kc:15e4,c:.02},this.settleSnares()}}settleSnares(){const t=this.snare,e=this.bottom.bank,n=t.n,s=e.M,r=new Float64Array(n*n),a=new Float64Array(n).fill(t.kc*t.s0);for(let l=0;l<n;l++)for(let c=0;c<n;c++){let h=0;for(let u=0;u<s;u++)h+=t.phi[l][u]*t.phi[c][u]*e.invMass[u]/e.omega0[u]**2;r[l*n+c]=t.kc*h+(l===c?1+t.kc/t.k:0)}for(let l=0;l<n;l++){let c=l;for(let h=l+1;h<n;h++)Math.abs(r[h*n+l])>Math.abs(r[c*n+l])&&(c=h);if(c!==l){for(let u=0;u<n;u++){const d=r[l*n+u];r[l*n+u]=r[c*n+u],r[c*n+u]=d}const h=a[l];a[l]=a[c],a[c]=h}for(let h=l+1;h<n;h++){const u=r[h*n+l]/r[l*n+l];for(let d=l;d<n;d++)r[h*n+d]-=u*r[l*n+d];a[h]-=u*a[l]}}const o=new Float64Array(n);for(let l=n-1;l>=0;l--){let c=a[l];for(let h=l+1;h<n;h++)c-=r[l*n+h]*o[h];o[l]=c/r[l*n+l]}for(let l=0;l<s;l++){let c=0;for(let h=0;h<n;h++)c+=o[h]*t.phi[h][l];e.q[l]=c*e.invMass[l]/e.omega0[l]**2}for(let l=0;l<n;l++)t.s[l]=t.s0-o[l]/t.k}preStep(t){if(!this.shell||!this.bottom)return;const e=this.bank,n=this.bottom.bank,s=Math.PI*this.a*this.a,r=this.set.mean,a=this.bottom.set.mean;let o=0;for(let h=0;h<this.m0Top.length;h++){const u=this.m0Top[h];o+=s*r[u]*e.q[u]}for(let h=0;h<this.m0Bot.length;h++){const u=this.m0Bot[h];o-=s*a[u]*n.q[u]}const l=-this.cavK*o;for(let h=0;h<this.m0Top.length;h++){const u=this.m0Top[h];e.v[u]+=t*l*s*r[u]*e.invMass[u]}for(let h=0;h<this.m0Bot.length;h++){const u=this.m0Bot[h];n.v[u]-=t*l*s*a[u]*n.invMass[u]}const c=this.snare;if(c){const h=.24*Math.sqrt(c.kc*c.m),u=2*.05*Math.sqrt(c.k/c.m);for(let d=0;d<c.n;d++){const p=c.phi[d];let g=0,_=0;for(let M=0;M<p.length;M++)g+=n.q[M]*p[M],_+=n.v[M]*p[M];const m=c.s[d]-g,f=m>0?Math.max(0,c.kc*m+h*(c.v[d]-_)):0;if(f>0)for(let M=0;M<p.length;M++)n.f[M]+=f*p[M]*n.invMass[M];const x=(-f-c.k*(c.s[d]-c.s0))/c.m-u*c.v[d];c.v[d]+=t*x,c.s[d]+=t*c.v[d]}}n.step(t)}radiators(){const t=this.a,e=(s,r,a,o,l,c,h)=>{const u=sh(t,t,5e3,(d,p)=>d*d+p*p<=t*t);return{bank:r,y0:o,up:l,...u,area:Math.PI*t*t,back:c,shortCircuit:h,comp:a,phiAt:(d,p)=>s.phi(u.px[d],u.pz[d],p),phiNear:(d,p,g)=>{const _=Math.hypot(d,p),m=_>t?t/_:1;s.phi(d*m,p*m,g)},kappa:Float64Array.from(s.modes.map(d=>d.j/t))}},n=[e(this.set,this.bank,this.comp,0,!0,this.shell?.08:-1,this.shell?0:2*t)];return this.bottom&&n.push(e(this.bottom.set,this.bottom.bank,this.bottom.comp,-this.depth,!1,.5,0)),n}pointSources(){return this.snare?[{x:0,y:-this.depth-.005,z:0,ref:.05}]:[]}audioStep(t,e){if(!this.snare)return;let n=0;for(let s=0;s<this.snare.n;s++)n+=this.snare.v[s];e[0]=n*Er*Ss*.15}locate(t,e,n,s){const r=Math.hypot(t,e);if(r>this.a+n*.999)return-1;if(r>this.a){const a=this.a/r;s.xc=t*a,s.zc=e*a}else s.xc=t,s.zc=e;return s.baseY=0,0}range(){return[0,this.bank.M]}phi(t,e,n,s){this.set.phi(e,n,s)}slowUpdate(){if(this.glideK<=0)return;const t=this.bank;let e=0;for(let n=0;n<t.M;n++){const s=t.omega0[n];e+=this.kappa2[n]*.5*(t.q[n]*t.q[n]+t.v[n]*t.v[n]/(s*s))}t.setFreqScale(Math.sqrt(1+this.glideK*e))}rigid(t,e,n,s,r){if(super.rigid(t,e,n,s,r))return!0;if(!this.hoop)return!1;const a=this.a+.009,o=.0065,l=.004,c=Math.hypot(t,n),h=c-a,u=e-l,d=Math.hypot(h,u),p=d-o-s;if(p>=0||d<1e-9)return!1;const g=c>1e-9?t/c:1,_=c>1e-9?n/c:0;return r.delta=-p,r.nx=h/d*g,r.ny=u/d,r.nz=h/d*_,r.mat=Fu,!0}visual(){const s=new Float32Array(16131);for(let h=1;h<=48;h++){const u=this.a*Math.pow(h/48,.85);for(let d=0;d<112;d++){const p=d/112*Math.PI*2,g=(1+(h-1)*112+d)*3;s[g]=u*Math.cos(p),s[g+1]=0,s[g+2]=u*Math.sin(p)}}const r=[];for(let h=0;h<112;h++)r.push(0,1+(h+1)%112,1+h);for(let h=1;h<48;h++)for(let u=0;u<112;u++){const d=1+(h-1)*112+u,p=1+(h-1)*112+(u+1)%112;r.push(d,p,d+112,p,p+112,d+112)}const a=this.vis,o=new Float32Array(5377*a),l=new Float64Array(this.bank.M);for(let h=0;h<5377;h++){this.set.phi(s[h*3],s[h*3+2],l);for(let u=0;u<a;u++)o[h*a+u]=l[u]}const c=new Int32Array(a);for(let h=0;h<a;h++)c[h]=h;return{positions:s,indices:new Uint32Array(r),phi:o,visModes:c}}decor(){return{type:"membrane",radius:this.a,hoop:this.hoop,groundY:this.groundY,depth:this.shell?this.depth:Math.min(.45,this.a*1.3),snares:!!this.snare,bottom:!!this.bottom}}}class zu extends Fo{kind="plate";Lx;Lz;thick;mx;nz;vis;matKey;constructor(t,e=null){super(),this.Lx=t.plateW,this.Lz=t.plateD,this.thick=t.plateThickness/1e3;const n=pi(t.plateMaterial);this.mat=n,this.matKey=t.plateMaterial;const s=this.thick,r=n.E*s**3/(12*(1-n.nu*n.nu)),a=n.rho*s,o=Math.PI*Math.PI*Math.sqrt(r/a),l=Math.min(t.fmax,.45*t.sampleRate),c=2*Math.PI*l,h=[],u=Math.floor(this.Lx*Math.sqrt(c/o));for(let m=1;m<=u;m++){const f=c/o-(m/this.Lx)**2;if(f<=0)break;const x=Math.floor(this.Lz*Math.sqrt(f));for(let M=1;M<=x;M++){const v=o*((m/this.Lx)**2+(M/this.Lz)**2);if(h.push({f:v/(2*Math.PI),m,n:M}),h.length>4e5)break}}const{modes:d,comp:p}=rh(h,t.maxModes,t.seed*13+5),g=d.length;this.mx=Int32Array.from(d.map(m=>m.m)),this.nz=Int32Array.from(d.map(m=>m.n));const _=d.map(m=>2*Math.PI*m.f);this.bank=new Pn(_,wr(_,t.decay,t.hfDamp),new Float64Array(g).fill(a*this.Lx*this.Lz),e),this.maxPhi=new Float64Array(g).fill(2),this.bendLever=s/2,this.kappa2=Float64Array.from(d.map(m=>(Math.PI*m.m/this.Lx)**2+(Math.PI*m.n/this.Lz)**2)),this.bergerK=(t.plateNonlin??0)*n.E/(n.rho*(1-n.nu*n.nu)),this.invR=(t.plateCurve??0)*.6/Math.max(this.Lx,this.Lz),this.invR>0&&this.bergerK===0&&(this.bergerK=n.E/(n.rho*(1-n.nu*n.nu))),this.mu=Float64Array.from(d.map(m=>m.m%2&&m.n%2?8/(m.m*m.n*Math.PI*Math.PI):0)),this.groundY=-.04,this.maxDepth=Math.max(this.thick,.004),this.comp=Float64Array.from(p),this.vis=Math.min(g,160)}kappa2;bergerK=0;invR=0;mu=new Float64Array(0);preStep(t){const e=this.bergerK;if(e<=0)return;const n=this.bank,s=n.q,r=n.v,a=n.M,o=this.kappa2,l=this.mu,c=this.invR;let h=0,u=0;for(let m=0;m<a;m++){const f=s[m];f!==0&&(h+=o[m]*f*f,u+=l[m]*f)}const d=.5*h+u*c;if(d===0){this.nlOmega2=0;return}const p=e*d;let g=0,_=0;for(let m=0;m<a;m++){const f=s[m],x=o[m]*f+l[m]*c;x!==0&&(r[m]-=t*p*x,g+=x*x,f!==0&&o[m]>_&&(_=o[m]))}this.nlOmega2=Math.max(0,p)*_+e*g}nlOmega2=0;nonlinOmega(){return Math.sqrt(this.nlOmega2)}locate(t,e,n,s){const r=this.Lx/2,a=this.Lz/2;return Math.abs(t)>r+n||Math.abs(e)>a+n?-1:(s.xc=Math.min(Math.max(t,-r),r),s.zc=Math.min(Math.max(e,-a),a),s.baseY=0,0)}range(){return[0,this.bank.M]}radiators(){const t=this.Lx/2,e=this.Lz/2,n=sh(t,e,6e3,()=>!0);return[{bank:this.bank,y0:0,up:!0,...n,area:this.Lx*this.Lz,back:-1,shortCircuit:0,comp:this.comp,phiAt:(s,r)=>this.phi(0,n.px[s],n.pz[s],r),phiNear:(s,r,a)=>this.phi(0,Math.min(Math.max(s,-t),t),Math.min(Math.max(r,-e),e),a),kappa:Float64Array.from(this.kappa2,Math.sqrt)}]}phi(t,e,n,s){const r=(e/this.Lx+.5)*Math.PI,a=(n/this.Lz+.5)*Math.PI;for(let o=0;o<s.length&&o<this.mx.length;o++)s[o]=2*Math.sin(this.mx[o]*r)*Math.sin(this.nz[o]*a)}visual(){const e=Math.max(8,Math.round(72*this.Lz/this.Lx)),n=new Float32Array(73*(e+1)*3);let s=0;for(let u=0;u<=e;u++)for(let d=0;d<=72;d++)n[s++]=(d/72-.5)*this.Lx,n[s++]=0,n[s++]=(u/e-.5)*this.Lz;const r=[];for(let u=0;u<e;u++)for(let d=0;d<72;d++){const p=u*73+d,g=p+1,_=p+72+1,m=_+1;r.push(p,_,g,g,_,m)}const a=n.length/3,o=this.vis,l=new Float32Array(a*o),c=new Float64Array(this.bank.M);for(let u=0;u<a;u++){this.phi(0,n[u*3],n[u*3+2],c);for(let d=0;d<o;d++)l[u*o+d]=c[d]}const h=new Int32Array(o);for(let u=0;u<o;u++)h[u]=u;return{positions:n,indices:new Uint32Array(r),phi:l,visModes:h}}decor(){return{type:"plate",w:this.Lx,d:this.Lz,thick:this.thick,groundY:this.groundY,material:this.matKey}}}const Dl={uniform:[1,2.756,5.404,8.933,13.34,19.9],xylophone:[1,3,6.1,10.3,14.8],marimba:[1,4,9.9,16.6,22.4],tongue:[1,6.267,17.55,34.39,56.84]};class Bu extends Fo{kind="bars";bars=[];width;thick;gap;tongue;res=null;resMix;resDrive;barCenterPhi=[];matKey;resOn;constructor(t,e=null){super();const n=pi(t.barMaterial);this.mat=n,this.matKey=t.barMaterial,this.width=t.barWidth/1e3,this.thick=t.barThickness/1e3,this.gap=t.barGap/1e3,this.tongue=t.barTuning==="tongue";const s=Dl[t.barTuning]??Dl.uniform,r=eh(t).slice(0,Math.max(1,t.barCount)),a=Math.min(t.fmax,.45*t.sampleRate),o=r.length,l=this.width+this.gap,c=n.E/(2*(1+n.nu)),h=this.width,u=this.thick,d=h*u**3/3*(1-.63*u/h),p=h*u*(h*h+u*u)/12,g=Math.sqrt(c*d/(n.rho*p)),_=[],m=[];for(let T=1;T<=6;T++)if(this.tongue){const P=El(T);_.push(ks(S=>xu(P,S))),m.push(ks(S=>Math.sin((2*T-1)*Math.PI*S/2)))}else{const P=wl(T);_.push(ks(S=>vu(P,S))),m.push(ks(S=>Math.cos(T*Math.PI*S)))}const f=[],x=[],M=[],v=[];for(let T=0;T<o;T++){const P=Mu(r[T]),S=Math.sqrt(n.E*u*u/(12*n.rho)),y=this.tongue?El(1):wl(1);let C=Math.sqrt(y*y*S/(2*Math.PI*P));!this.tongue&&t.barTuning!=="uniform"&&(C*=.84),C=Math.min(Math.max(C,.04),1.6);const N=(T-(o-1)/2)*l,O=f.length,k=[],W=[],B=n.rho*C*h*u,$=wr(s.map(J=>2*Math.PI*P*J),t.decay,t.hfDamp);s.forEach((J,it)=>{const ut=P*J;ut>a||(f.push(2*Math.PI*ut),x.push($[it]),M.push(B),k.push(0),W.push(_[it]),v.push((this.tongue,2)))});for(let J=1;J<=3;J++){const it=this.tongue?(2*J-1)/(4*C)*g:J/(2*C)*g;if(it>a)break;const ut=2*Math.PI*it;f.push(ut),x.push(6.9078/t.decay*Math.pow(ut/(2*Math.PI*P),t.hfDamp)*1.5),M.push(B),k.push(1),W.push(m[J-1]),v.push(2*Math.sqrt(3))}const G=Ss/(4*P*Math.pow(2,t.resTune/1200));this.bars.push({x:N,len:C,hz:P,start:O,count:f.length-O,kinds:Int8Array.from(k),tables:W,tubeLen:G})}this.bank=new Pn(f,x,M,e),this.maxPhi=Float64Array.from(v),this.groundY=-.16,this.bendLever=this.thick/2,this.maxDepth=Math.max(this.thick*.9,.002),this.resOn=t.resonators,this.resMix=t.resMix;const D=[],E=[];for(const T of this.bars){const P=T.hz*Math.pow(2,t.resTune/1200);for(const C of[1,3]){const N=2*Math.PI*Math.min(P*C,a);D.push(N),E.push(N/(2*t.resQ*(C===1?1:.7)))}const S=new Float64Array(T.count),y=this.tongue?.85:.5;for(let C=0;C<T.count;C++)S[C]=T.kinds[C]===0?Tl(T.tables[C],y):0;this.barCenterPhi.push(S)}this.resOn&&(this.res=new Pn(D,E,new Float64Array(D.length).fill(1))),this.resDrive=new Float64Array(D.length)}locate(t,e,n,s){const r=this.width+this.gap,a=this.bars.length,o=Math.round(t/r+(a-1)/2);let l=-1,c=1/0;for(let u=Math.max(0,o-1);u<=Math.min(a-1,o+1);u++){const d=this.bars[u],p=this.width/2,g=d.len/2,_=Math.max(Math.abs(t-d.x)-p,0),m=Math.max(Math.abs(e)-g,0),f=Math.hypot(_,m);if(f<=n&&f<c&&(c=f,l=u),f===0){l=u;break}}if(l<0)return-1;const h=this.bars[l];return s.xc=Math.min(Math.max(t,h.x-this.width/2),h.x+this.width/2),s.zc=Math.min(Math.max(e,-h.len/2),h.len/2),s.baseY=0,l}range(t){const e=this.bars[t];return[e.start,e.count]}phi(t,e,n,s){const r=this.bars[t],a=n/r.len+.5,o=Math.sqrt(3)*(2*(e-r.x)/this.width);for(let l=0;l<r.count;l++){const c=Tl(r.tables[l],a);s[r.start+l]=r.kinds[l]===0?c:c*o}}radiators(){const t=[],e=[],n=[],s=[];let a=0;this.bars.forEach((h,u)=>{for(let d=0;d<48;d++)for(const p of[-.25,.25])t.push(h.x+p*this.width),e.push((d+.5)/48*h.len-h.len/2),n.push(h.len/48*this.width/2),s.push(u);a+=h.len*this.width});const o=Float64Array.from(t),l=Float64Array.from(e),c={xc:0,zc:0,baseY:0};return[{bank:this.bank,y0:0,up:!0,px:o,pz:l,dA:Float64Array.from(n),spacing:Math.max(...this.bars.map(h=>h.len))/48,area:a,back:-1,shortCircuit:this.width,comp:null,kappa:null,phiAt:(h,u)=>{u.fill(0),this.phi(s[h],o[h],l[h],u)},phiNear:(h,u,d)=>{d.fill(0);const p=this.locate(h,u,10,c);p>=0&&this.phi(p,c.xc,c.zc,d)}}]}pointModal(){const t=this.res;if(!t)return[];const e=new Float64Array(t.M*3),n=new Float64Array(t.M),s=Math.PI*(this.width/2)**2;return this.bars.forEach((r,a)=>{for(const o of[2*a,2*a+1])e[o*3]=r.x,e[o*3+1]=-this.thick-.02,e[o*3+2]=this.tongue?.35*r.len:0,n[o]=Er*Ss*this.resMix*Math.sqrt(s/(2*Math.PI))}),[{bank:t,pos:e,gain:n}]}audioStep(t,e){const n=this.res;if(!n)return;const s=this.bank.v;for(let r=0;r<this.bars.length;r++){const a=this.bars[r],o=this.barCenterPhi[r];let l=0;for(let c=0;c<a.count;c++)l+=o[c]*s[a.start+c];n.f[2*r]=2*n.sigma[2*r]*l,n.f[2*r+1]=2*n.sigma[2*r+1]*l*.5}n.step(t)}visual(){const e=[],n=[],s=[];for(const u of this.bars)for(let d=0;d<u.count;d++)u.kinds[d]===0&&d<3&&s.push(u.start+d);for(const u of this.bars)for(let d=0;d<u.count;d++)if(u.kinds[d]===1&&d<u.count){s.push(u.start+d);break}const r=s.length,a=new Map;s.forEach((u,d)=>a.set(u,d));const o=[],l=new Float64Array(this.bank.M),c=this.width/2;for(let u=0;u<this.bars.length;u++){const d=this.bars[u],p=e.length/3;for(let m=0;m<=48;m++){const f=(m/48-.5)*d.len;for(const[x,M]of[[-c,0],[c,0],[c,-this.thick],[-c,-this.thick]]){e.push(d.x+x,M,f),l.fill(0),this.phi(u,d.x+x,f,l);const v=new Array(r).fill(0);for(let D=0;D<d.count;D++){const E=a.get(d.start+D);E!==void 0&&(v[E]=l[d.start+D])}o.push(v)}}for(let m=0;m<48;m++){const f=p+m*4,x=f+4;for(let M=0;M<4;M++){const v=f+M,D=f+(M+1)%4,E=x+M,T=x+(M+1)%4;n.push(v,E,D,D,E,T)}}const g=p,_=p+48*4;n.push(g,g+1,g+2,g,g+2,g+3),n.push(_,_+2,_+1,_,_+3,_+2)}const h=new Float32Array(o.length*r);return o.forEach((u,d)=>u.forEach((p,g)=>h[d*r+g]=p)),{positions:Float32Array.from(e),indices:Uint32Array.from(n),phi:h,visModes:Int32Array.from(s)}}decor(){return{type:"bars",groundY:this.groundY,material:this.matKey,resonators:this.resOn,bars:this.bars.map(t=>({x:t.x,len:t.len,width:this.width,thick:this.thick,tubeLen:t.tubeLen,hz:t.hz,tongue:this.tongue}))}}}function Gu(i,t=null){return i.surface==="plate"?new zu(i,t):i.surface==="bars"?new Bu(i,t):new ku(i,t)}class Nr{constructor(t,e,n){this.root=t,this.state=e,this.onChange=n}bound=[];addSection(t){const e=document.createElement("div");e.className="section"+(t.closed?" closed":"")+(t.cls?" "+t.cls:"");const n=document.createElement("div");if(n.className="sh",t.enableKey){const o=document.createElement("input");o.type="checkbox",o.checked=!!this.state[t.enableKey],o.addEventListener("click",l=>l.stopPropagation()),o.addEventListener("change",()=>this.set(t.enableKey,o.checked)),n.appendChild(o),this.bound.push({el:o,ctl:{key:t.enableKey,label:"",type:"toggle"},refresh:()=>o.checked=!!this.state[t.enableKey]})}const s=document.createElement("span");if(s.textContent=t.title,n.appendChild(s),t.badge){const o=document.createElement("span");o.className="badge",o.textContent=t.badge,n.appendChild(o)}const r=document.createElement("span");r.className="chev",r.textContent="▾",n.appendChild(r),n.addEventListener("click",()=>e.classList.toggle("closed"));const a=document.createElement("div");a.className="sb",e.append(n,a);for(const o of t.controls)a.appendChild(this.build(o));return this.root.appendChild(e),this.refreshVisibility(),e}set(t,e){this.state[t]=e,this.onChange(t,e),this.refreshVisibility()}build(t){const e=document.createElement("div");if(t.type==="note"){e.className="note";const s=()=>e.textContent=typeof t.text=="function"?t.text(this.state):t.text;return s(),this.bound.push({el:e,ctl:t,refresh:s}),e}if(t.type==="preset"){e.className="row full preset";const s=document.createElement("span");s.className="lab",s.textContent=t.label;const r=document.createElement("select"),a=document.createElement("option");a.value="",a.textContent="Load preset…",a.disabled=!0,r.appendChild(a);for(const o of t.options){const l=document.createElement("option");l.value=o,l.textContent=o,r.appendChild(l)}return r.value="",r.addEventListener("change",()=>{const o=r.value;r.value="",o&&t.onPick(o)}),e.append(s,r),this.bound.push({el:e,ctl:t,refresh:()=>{}}),e}if(t.type==="buttons"){e.className="btnrow";for(const s of t.buttons){const r=document.createElement("button");r.className="small "+(s.cls??""),r.textContent=s.label,s.id&&(r.id=s.id),r.addEventListener("click",()=>s.onClick(r)),e.appendChild(r)}return this.bound.push({el:e,ctl:t,refresh:()=>{}}),e}e.className="row";const n=document.createElement("span");if(n.className="lab",n.textContent=t.label,n.title=t.label,e.appendChild(n),t.type==="range"){const s=document.createElement("input");s.type="range";const r=document.createElement("input");r.className="val",r.type="text";const a=1e3,o=u=>t.log?Math.log(u/t.min)/Math.log(t.max/t.min)*a:(u-t.min)/(t.max-t.min)*a,l=u=>{let d=t.log?t.min*Math.pow(t.max/t.min,u/a):t.min+u/a*(t.max-t.min);return t.step&&(d=Math.round(d/t.step)*t.step),+d.toPrecision(10)};s.min="0",s.max=String(a),s.step="1";const c=u=>t.fmt?t.fmt(u):(Math.abs(u)>=1e3?u.toFixed(0):u.toFixed(t.digits??(t.step&&t.step>=1?0:2)))+(t.unit?" "+t.unit:""),h=()=>{const u=this.state[t.key];s.value=String(o(u)),r.value=c(u)};s.addEventListener("input",()=>{const u=l(+s.value);r.value=c(u),this.set(t.key,u)}),s.addEventListener("dblclick",()=>{}),r.addEventListener("change",()=>{const u=parseFloat(r.value);if(isFinite(u)){const d=Math.min(t.max,Math.max(t.min,u));this.set(t.key,d)}h()}),e.append(s,r),h(),this.bound.push({el:e,ctl:t,refresh:h})}else if(t.type==="select"){e.classList.add("full");const s=document.createElement("select");for(const a of t.options){const o=document.createElement("option");Array.isArray(a)?(o.value=a[0],o.textContent=a[1]):(o.value=a,o.textContent=a),s.appendChild(o)}const r=()=>s.value=String(this.state[t.key]);s.addEventListener("change",()=>{const a=this.state[t.key];this.set(t.key,typeof a=="number"?Number(s.value):s.value)}),e.appendChild(s),r(),this.bound.push({el:e,ctl:t,refresh:r})}else if(t.type==="toggle"){e.classList.add("full");const s=document.createElement("input");s.type="checkbox";const r=()=>s.checked=!!this.state[t.key];s.addEventListener("change",()=>this.set(t.key,s.checked));const a=document.createElement("div");a.appendChild(s),e.appendChild(a),r(),this.bound.push({el:e,ctl:t,refresh:r})}else if(t.type==="text"){e.classList.add("full");const s=document.createElement("input");s.type="text";const r=()=>s.value=String(this.state[t.key]);s.addEventListener("change",()=>this.set(t.key,s.value)),e.appendChild(s),r(),this.bound.push({el:e,ctl:t,refresh:r})}return e}refreshAll(){for(const t of this.bound)t.refresh();this.refreshVisibility()}refreshVisibility(){for(const t of this.bound){const e="show"in t.ctl&&t.ctl.show?t.ctl.show(this.state):!0;t.el.style.display=e?"":"none",t.ctl.type==="note"&&t.refresh()}}}class Hu{n;cos;sin;rev;constructor(t){if(t&t-1)throw new Error("FFT size must be a power of two");this.n=t,this.cos=new Float64Array(t/2),this.sin=new Float64Array(t/2);for(let n=0;n<t/2;n++)this.cos[n]=Math.cos(2*Math.PI*n/t),this.sin[n]=Math.sin(2*Math.PI*n/t);this.rev=new Uint32Array(t);const e=Math.log2(t);for(let n=0;n<t;n++){let s=0;for(let r=0;r<e;r++)s|=(n>>r&1)<<e-1-r;this.rev[n]=s}}transform(t,e,n=!1){const s=this.n,r=this.rev;for(let o=0;o<s;o++){const l=r[o];if(l>o){let c=t[o];t[o]=t[l],t[l]=c,c=e[o],e[o]=e[l],e[l]=c}}const a=n?1:-1;for(let o=2;o<=s;o<<=1){const l=o>>1,c=s/o;for(let h=0;h<s;h+=o)for(let u=0,d=0;u<l;u++,d+=c){const p=this.cos[d],g=a*this.sin[d],_=h+u,m=_+l,f=t[m]*p-e[m]*g,x=t[m]*g+e[m]*p;t[m]=t[_]-f,e[m]=e[_]-x,t[_]+=f,e[_]+=x}}}}class Vu{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),new ResizeObserver(()=>{this.peaks=null,this.draw()}).observe(t),t.addEventListener("pointerdown",e=>{t.setPointerCapture(e.pointerId);const n=this.frac(e);this.drag={x0:n,moving:!1}}),t.addEventListener("pointermove",e=>{if(!this.drag)return;const n=this.frac(e);Math.abs(n-this.drag.x0)>.003&&(this.drag.moving=!0),this.drag.moving&&(this.region=[Math.min(n,this.drag.x0),Math.max(n,this.drag.x0)],this.draw())}),t.addEventListener("pointerup",()=>{this.drag&&!this.drag.moving&&(this.region=[0,1]),this.drag=null,this.draw(),this.onRegion?.(this.region)})}ctx;L=null;R=null;rate=48e3;peaks=null;spec=null;specCanvas=null;mode="wave";region=[0,1];heads=[];onRegion=null;drag=null;dropMarks=[];frac(t){const e=this.canvas.getBoundingClientRect();return Math.min(1,Math.max(0,(t.clientX-e.left)/e.width))}setAudio(t,e,n,s=[]){this.L=t,this.R=e,this.rate=n,this.peaks=null,this.spec=null,this.specCanvas=null,this.region=[0,1],this.dropMarks=s,this.draw()}setMode(t){this.mode=t,this.draw()}computePeaks(t){const e=this.L,n=this.R,s=e.length,r=new Float32Array(t*2);for(let a=0;a<t;a++){const o=Math.floor(a/t*s),l=Math.max(o+1,Math.floor((a+1)/t*s));let c=0,h=0;for(let u=o;u<l;u++){const d=.5*(e[u]+n[u]);d<c&&(c=d),d>h&&(h=d)}r[a*2]=c,r[a*2+1]=h}this.peaks=r}computeSpec(t,e){const n=this.L,s=this.R,r=n.length,a=4096,o=new Hu(a),l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let x=0;x<a;x++)h[x]=.5-.5*Math.cos(2*Math.PI*x/a);const u=Math.min(t,900),d=new ImageData(u,e),p=20,g=this.rate/2,_=new Float32Array(u*e);let m=-200;for(let x=0;x<u;x++){const M=Math.floor((x+.5)/u*r);for(let v=0;v<a;v++){const D=M-a/2+v,E=D>=0&&D<r?.5*(n[D]+s[D]):0;l[v]=E*h[v],c[v]=0}o.transform(l,c);for(let v=0;v<e;v++){const D=p*Math.pow(g/p,1-v/(e-1)),E=p*Math.pow(g/p,1-(v+1)/(e-1)),T=Math.max(1,Math.floor(E/this.rate*a)),P=Math.max(T,Math.ceil(D/this.rate*a));let S=0;for(let C=T;C<=Math.min(P,a/2);C++)S=Math.max(S,l[C]*l[C]+c[C]*c[C]);const y=10*Math.log10(S+1e-20);_[x*e+v]=y,y>m&&(m=y)}}for(let x=0;x<u;x++)for(let M=0;M<e;M++){const v=Math.min(1,Math.max(0,(_[x*e+M]-(m-100))/100)),[D,E,T]=Wu(v),P=(M*u+x)*4;d.data[P]=D,d.data[P+1]=E,d.data[P+2]=T,d.data[P+3]=255}this.spec=d;const f=document.createElement("canvas");f.width=u,f.height=e,f.getContext("2d").putImageData(d,0,0),this.specCanvas=f}draw(){const t=this.canvas,e=Math.min(devicePixelRatio,2),n=Math.max(1,Math.floor(t.clientWidth*e)),s=Math.max(1,Math.floor(t.clientHeight*e));(t.width!==n||t.height!==s)&&(t.width=n,t.height=s,this.peaks=null);const r=this.ctx;if(r.fillStyle="#0f1216",r.fillRect(0,0,n,s),!this.L){r.fillStyle="#5c6470",r.font=`${12*e}px Inter, sans-serif`,r.textAlign="center",r.fillText("Press Drop (Space) to simulate. The recorded take appears here.",n/2,s/2);return}if(this.mode==="wave"){(!this.peaks||this.peaks.length!==n*2)&&this.computePeaks(n);const c=this.peaks,h=s/2;r.strokeStyle="#1e242c",r.beginPath(),r.moveTo(0,h),r.lineTo(n,h),r.stroke(),r.fillStyle="#ff9b42";for(let u=0;u<n;u++){const d=h-c[u*2+1]*h*.95,p=h-c[u*2]*h*.95;r.fillRect(u,d,1,Math.max(1,p-d))}}else{this.specCanvas||this.computeSpec(n,Math.min(s,300)),r.imageSmoothingEnabled=!0,r.drawImage(this.specCanvas,0,0,n,s),r.fillStyle="#ffffffaa",r.font=`${10*e}px JetBrains Mono, monospace`,r.textAlign="left";const c=this.rate/2;for(const u of[100,1e3,1e4,2e4,4e4,8e4]){if(u>=c)continue;const d=(1-Math.log(u/20)/Math.log(c/20))*(s-1);r.fillStyle=u===2e4?"#5cc8ff":"#ffffff55",r.fillRect(0,d,n,u===2e4?1.5:1),r.fillStyle="#ffffffbb",r.fillText(u>=1e3?`${u/1e3}k`:`${u}`,4,d-2)}r.fillStyle="#5cc8ff",r.textAlign="right";const h=(1-Math.log(2e4/20)/Math.log(c/20))*(s-1);c>2e4&&r.fillText("↑ ultrasonic: audible when slowed",n-6,h-4)}const a=this.L.length/this.rate;r.fillStyle="#5cc8ff66";for(const c of this.dropMarks)r.fillRect(c/a*n,0,1,s);const[o,l]=this.region;l-o<.999&&(r.fillStyle="#00000088",r.fillRect(0,0,o*n,s),r.fillRect(l*n,0,n-l*n,s),r.fillStyle="#5cc8ff",r.fillRect(o*n,0,1.5,s),r.fillRect(l*n-1,0,1.5,s));for(const c of this.heads)r.fillStyle=c.color,r.fillRect(c.pos*n,0,1.5*e,s)}}function Wu(i){const t=[[0,0,4],[40,11,84],[101,21,110],[159,42,99],[212,72,66],[245,125,21],[250,193,39],[252,255,164]],e=i*(t.length-1),n=Math.min(Math.floor(e),t.length-2),s=e-n,r=t[n],a=t[n+1];return[r[0]+(a[0]-r[0])*s,r[1]+(a[1]-r[1])*s,r[2]+(a[2]-r[2])*s]}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oo="170",Vi={ROTATE:0,DOLLY:1,PAN:2},zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xu=0,Ll=1,qu=2,ah=1,oh=2,Tn=3,Yn=0,Ne=1,Ee=2,Xn=0,Wi=1,Il=2,Ul=3,Nl=4,ju=5,ri=100,Yu=101,Zu=102,$u=103,Ku=104,Ju=200,Qu=201,td=202,ed=203,Ia=204,Ua=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,ld=212,cd=213,hd=214,Na=0,Fa=1,Oa=2,Zi=3,ka=4,za=5,Ba=6,Ga=7,lh=0,ud=1,dd=2,qn=0,fd=1,pd=2,md=3,ch=4,gd=5,_d=6,vd=7,hh=300,$i=301,Ki=302,Ha=303,Va=304,Fr=306,Wa=1e3,oi=1001,Xa=1002,hn=1003,xd=1004,zs=1005,gn=1006,Xr=1007,li=1008,Dn=1009,uh=1010,dh=1011,Cs=1012,ko=1013,ui=1014,An=1015,Ps=1016,zo=1017,Bo=1018,Ji=1020,fh=35902,ph=1021,mh=1022,cn=1023,gh=1024,_h=1025,Xi=1026,Qi=1027,vh=1028,Go=1029,xh=1030,Ho=1031,Vo=1033,mr=33776,gr=33777,_r=33778,vr=33779,qa=35840,ja=35841,Ya=35842,Za=35843,$a=36196,Ka=37492,Ja=37496,Qa=37808,to=37809,eo=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,co=37818,ho=37819,uo=37820,fo=37821,xr=36492,po=36494,mo=36495,Mh=36283,go=36284,_o=36285,vo=36286,Md=3200,yd=3201,yh=0,bd=1,Hn="",Ge="srgb",es="srgb-linear",Or="linear",Qt="srgb",xi=7680,Fl=519,Sd=512,wd=513,Ed=514,bh=515,Td=516,Ad=517,Rd=518,Cd=519,xo=35044,Ol="300 es",Rn=2e3,Tr=2001;class mi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mr=Math.PI/180,Mo=180/Math.PI;function jn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Pd(i,t){return(i%t+t)%t}function qr(i,t,e){return(1-e)*i+e*t}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function te(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Dd={DEG2RAD:Mr};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(t,e,n,s,r,a,o,l,c){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],x=s[1],M=s[4],v=s[7],D=s[2],E=s[5],T=s[8];return r[0]=a*_+o*x+l*D,r[3]=a*m+o*M+l*E,r[6]=a*f+o*v+l*T,r[1]=c*_+h*x+u*D,r[4]=c*m+h*M+u*E,r[7]=c*f+h*v+u*T,r[2]=d*_+p*x+g*D,r[5]=d*m+p*M+g*E,r[8]=d*f+p*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(jr.makeScale(t,e)),this}rotate(t){return this.premultiply(jr.makeRotation(-t)),this}translate(t,e){return this.premultiply(jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const jr=new It;function Sh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){const i=Ar("canvas");return i.style.display="block",i}const kl={};function vs(i){i in kl||(kl[i]=!0,console.warn(i))}function Id(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ud(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qt&&(i.r=Cn(i.r),i.g=Cn(i.g),i.b=Cn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qt&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?Or:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const zl=[.64,.33,.3,.6,.15,.06],Bl=[.2126,.7152,.0722],Gl=[.3127,.329],Hl=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[es]:{primaries:zl,whitePoint:Gl,transfer:Or,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:Bl,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:zl,whitePoint:Gl,transfer:Qt,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:Bl,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});let Mi;class Fd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=Ar("canvas")),Mi.width=t.width,Mi.height=t.height;const n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Od=0;class wh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yr(s[a].image)):r.push(Yr(s[a]))}else r=Yr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kd=0;class Fe extends mi{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=oi,s=oi,r=gn,a=li,o=cn,l=Dn,c=Fe.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=jn(),this.name="",this.source=new wh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wa:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wa:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=hh;Fe.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,s=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(p+1)/2,D=(f+1)/2,E=(h+d)/4,T=(u+_)/4,P=(g+m)/4;return M>v&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=T/n):v>D?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=T/r,s=P/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zd extends mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new wh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends zd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Eh extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ln{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*_,x=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const D=Math.sqrt(M),E=Math.atan2(D,f*x);m=Math.sin(m*E)/D,o=Math.sin(o*E)/D}const v=o*x;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zr.copy(this).projectOnVector(t),this.sub(Zr)}reflect(t){return this.sub(Zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zr=new R,Wl=new Ln;class Ds{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox)),Bs.applyMatrix4(t.matrixWorld),this.union(Bs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),Gs.subVectors(this.max,as),yi.subVectors(t.a,as),bi.subVectors(t.b,as),Si.subVectors(t.c,as),Fn.subVectors(bi,yi),On.subVectors(Si,bi),Jn.subVectors(yi,Si);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-Jn.z,Jn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,Jn.z,0,-Jn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-Jn.y,Jn.x,0];return!$r(e,yi,bi,Si,Gs)||(e=[1,0,0,0,1,0,0,0,1],!$r(e,yi,bi,Si,Gs))?!1:(Hs.crossVectors(Fn,On),e=[Hs.x,Hs.y,Hs.z],$r(e,yi,bi,Si,Gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new R,new R,new R,new R,new R,new R,new R,new R],rn=new R,Bs=new Ds,yi=new R,bi=new R,Si=new R,Fn=new R,On=new R,Jn=new R,as=new R,Gs=new R,Hs=new R,Qn=new R;function $r(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qn.fromArray(i,r);const o=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Gd=new Ds,os=new R,Kr=new R;class kr{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Gd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);const e=os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(Kr)),this.expandByPoint(os.copy(t.center).sub(Kr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yn=new R,Jr=new R,Vs=new R,kn=new R,Qr=new R,Ws=new R,ta=new R;class zr{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jr.copy(t).add(e).multiplyScalar(.5),Vs.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Jr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Vs),o=kn.dot(this.direction),l=-kn.dot(Vs),c=kn.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jr).addScaledVector(Vs,d),p}intersectSphere(t,e){yn.subVectors(t.center,this.origin);const n=yn.dot(this.direction),s=yn.dot(yn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,n,s,r){Qr.subVectors(e,t),Ws.subVectors(n,t),ta.crossVectors(Qr,Ws);let a=this.direction.dot(ta),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,t);const l=o*this.direction.dot(Ws.crossVectors(kn,Ws));if(l<0)return null;const c=o*this.direction.dot(Qr.cross(kn));if(c<0||l+c>a)return null;const h=-o*kn.dot(ta);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,g,_,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),a=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hd,t,Vd)}lookAt(t,e,n){const s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),zn.crossVectors(n,We),zn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),zn.crossVectors(n,We)),zn.normalize(),Xs.crossVectors(We,zn),s[0]=zn.x,s[4]=Xs.x,s[8]=We.x,s[1]=zn.y,s[5]=Xs.y,s[9]=We.y,s[2]=zn.z,s[6]=Xs.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],x=n[3],M=n[7],v=n[11],D=n[15],E=s[0],T=s[4],P=s[8],S=s[12],y=s[1],C=s[5],N=s[9],O=s[13],k=s[2],W=s[6],B=s[10],$=s[14],G=s[3],J=s[7],it=s[11],ut=s[15];return r[0]=a*E+o*y+l*k+c*G,r[4]=a*T+o*C+l*W+c*J,r[8]=a*P+o*N+l*B+c*it,r[12]=a*S+o*O+l*$+c*ut,r[1]=h*E+u*y+d*k+p*G,r[5]=h*T+u*C+d*W+p*J,r[9]=h*P+u*N+d*B+p*it,r[13]=h*S+u*O+d*$+p*ut,r[2]=g*E+_*y+m*k+f*G,r[6]=g*T+_*C+m*W+f*J,r[10]=g*P+_*N+m*B+f*it,r[14]=g*S+_*O+m*$+f*ut,r[3]=x*E+M*y+v*k+D*G,r[7]=x*T+M*C+v*W+D*J,r[11]=x*P+M*N+v*B+D*it,r[15]=x*S+M*O+v*$+D*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+_*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],x=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,M=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,v=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,D=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,E=e*x+n*M+s*v+r*D;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=x*T,t[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*T,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*f+n*l*f)*T,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*T,t[4]=M*T,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*T,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*T,t[8]=v*T,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*T,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*f+e*o*f)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*T,t[12]=D*T,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*T,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,x=l*c,M=l*h,v=l*u,D=n.x,E=n.y,T=n.z;return s[0]=(1-(_+f))*D,s[1]=(p+v)*D,s[2]=(g-M)*D,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(d+f))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+M)*T,s[9]=(m-x)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=wi.set(s[0],s[1],s[2]).length();const a=wi.set(s[4],s[5],s[6]).length(),o=wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],an.copy(this);const c=1/r,h=1/a,u=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Rn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(o===Rn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Tr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Rn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,p=(n+s)*h;let g,_;if(o===Rn)g=(a+r)*u,_=-2*u;else if(o===Tr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new R,an=new se,Hd=new R(0,0,0),Vd=new R(1,1,1),zn=new R,Xs=new R,We=new R,Xl=new se,ql=new Ln;class _n{constructor(t=0,e=0,n=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Wo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wd=0;const jl=new R,Ei=new Ln,bn=new se,qs=new R,ls=new R,Xd=new R,qd=new Ln,Yl=new R(1,0,0),Zl=new R(0,1,0),$l=new R(0,0,1),Kl={type:"added"},jd={type:"removed"},Ti={type:"childadded",child:null},ea={type:"childremoved",child:null};class _e extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new R,e=new _n,n=new Ln,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new It}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(Yl,t)}rotateY(t){return this.rotateOnAxis(Zl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yl,t)}translateY(t){return this.translateOnAxis(Zl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(ls,qs,this.up):bn.lookAt(qs,ls,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(bn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jd),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new R(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new R,Sn=new R,na=new R,wn=new R,Ai=new R,Ri=new R,Jl=new R,ia=new R,sa=new R,ra=new R,aa=new ne,oa=new ne,la=new ne;class tn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),Sn.subVectors(n,e),na.subVectors(t,e);const a=on.dot(on),o=on.dot(Sn),l=on.dot(na),c=Sn.dot(Sn),h=Sn.dot(na),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return aa.setScalar(0),oa.setScalar(0),la.setScalar(0),aa.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),la.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(aa,r.x),a.addScaledVector(oa,r.y),a.addScaledVector(la,r.z),a}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),Sn.subVectors(t,e),on.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),on.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ai.subVectors(s,n),Ri.subVectors(r,n),ia.subVectors(t,n);const l=Ai.dot(ia),c=Ri.dot(ia);if(l<=0&&c<=0)return e.copy(n);sa.subVectors(t,s);const h=Ai.dot(sa),u=Ri.dot(sa);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ai,a);ra.subVectors(t,r);const p=Ai.dot(ra),g=Ri.dot(ra);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ri,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Jl.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Jl,o);const f=1/(m+_+d);return a=_*f,o=d*f,e.copy(n).addScaledVector(Ai,a).addScaledVector(Ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},js={h:0,s:0,l:0};function ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Pd(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ca(a,r,t+1/3),this.g=ca(a,r,t),this.b=ca(a,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return jt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(ge(Ce.r*255,0,255))*65536+Math.round(ge(Ce.g*255,0,255))*256+Math.round(ge(Ce.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ge){jt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,s=Ce.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(js);const n=qr(Bn.h,js.h,e),s=qr(Bn.s,js.s,e),r=qr(Bn.l,js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Ft;Ft.NAMES=Th;let Yd=0;class gi extends mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=jn(),this.name="",this.blending=Wi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Ua,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ji extends gi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pe=new R,Ys=new et;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array),r=te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xo&&(t.usage=this.usage),t}}class Ah extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Rh extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Gt extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Zd=0;const Je=new se,ha=new _e,Ci=new R,Xe=new Ds,cs=new Ds,Me=new R;class he extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sh(t)?Rh:Ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(Xe.min,cs.min),Xe.expandByPoint(Me),Me.addVectors(Xe.max,cs.max),Xe.expandByPoint(Me)):(Xe.expandByPoint(cs.min),Xe.expandByPoint(cs.max))}Xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Me.fromBufferAttribute(o,c),l&&(Ci.fromBufferAttribute(t,c),Me.add(Ci)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new R,l[P]=new R;const c=new R,h=new R,u=new R,d=new et,p=new et,g=new et,_=new R,m=new R;function f(P,S,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(_),o[S].add(_),o[y].add(_),l[P].add(m),l[S].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,S=x.length;P<S;++P){const y=x[P],C=y.start,N=y.count;for(let O=C,k=C+N;O<k;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new R,v=new R,D=new R,E=new R;function T(P){D.fromBufferAttribute(s,P),E.copy(D);const S=o[P];M.copy(S),M.sub(D.multiplyScalar(D.dot(S))).normalize(),v.crossVectors(E,S);const C=v.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,C)}for(let P=0,S=x.length;P<S;++P){const y=x[P],C=y.start,N=y.count;for(let O=C,k=C+N;O<k;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Te(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new he,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ql=new se,ti=new zr,Zs=new kr,tc=new R,$s=new R,Ks=new R,Js=new R,ua=new R,Qs=new R,ec=new R,tr=new R;class St extends _e{constructor(t=new he,e=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ua.fromBufferAttribute(u,t),a?Qs.addScaledVector(ua,h):Qs.addScaledVector(ua.sub(e),h))}e.add(Qs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Zs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Zs,tc)===null||ti.origin.distanceToSquared(tc)>(t.far-t.near)**2))&&(Ql.copy(r).invert(),ti.copy(t.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,D=M;v<D;v+=3){const E=o.getX(v),T=o.getX(v+1),P=o.getX(v+2);s=er(this,f,t,n,c,h,u,E,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const x=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=er(this,a,t,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,D=M;v<D;v+=3){const E=v,T=v+1,P=v+2;s=er(this,f,t,n,c,h,u,E,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const x=m,M=m+1,v=m+2;s=er(this,a,t,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function $d(i,t,e,n,s,r,a,o){let l;if(t.side===Ne?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yn,o),l===null)return null;tr.copy(o),tr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(tr);return c<e.near||c>e.far?null:{distance:c,point:tr.clone(),object:i}}function er(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,$s),i.getVertexPosition(l,Ks),i.getVertexPosition(c,Js);const h=$d(i,t,e,n,$s,Ks,Js,ec);if(h){const u=new R;tn.getBarycoord(ec,$s,Ks,Js,u),s&&(h.uv=tn.getInterpolatedAttribute(s,o,l,c,u,new et)),r&&(h.uv1=tn.getInterpolatedAttribute(r,o,l,c,u,new et)),a&&(h.normal=tn.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new R,materialIndex:0};tn.getNormal($s,Ks,Js,d.normal),h.face=d,h.barycoord=u}return h}class He extends he{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(_,m,f,x,M,v,D,E,T,P,S){const y=v/T,C=D/P,N=v/2,O=D/2,k=E/2,W=T+1,B=P+1;let $=0,G=0;const J=new R;for(let it=0;it<B;it++){const ut=it*C-O;for(let At=0;At<W;At++){const kt=At*y-N;J[_]=kt*x,J[m]=ut*M,J[f]=k,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[f]=E>0?1:-1,h.push(J.x,J.y,J.z),u.push(At/T),u.push(1-it/P),$+=1}}for(let it=0;it<P;it++)for(let ut=0;ut<T;ut++){const At=d+ut+W*it,kt=d+ut+W*(it+1),q=d+(ut+1)+W*(it+1),Q=d+(ut+1)+W*it;l.push(At,kt,Q),l.push(kt,q,Q),G+=6}o.addGroup(p,G,S),p+=G,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ts(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){const t={};for(let e=0;e<i.length;e++){const n=ts(i[e]);for(const s in n)t[s]=n[s]}return t}function Kd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ch(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Jd={clone:ts,merge:Le};var Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends gi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ph extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new R,nc=new et,ic=new et;class Ye extends Ph{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,nc,ic),e.subVectors(ic,nc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pi=-90,Di=1;class ef extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ye(Pi,Di,t,e);s.layers=this.layers,this.add(s);const r=new Ye(Pi,Di,t,e);r.layers=this.layers,this.add(r);const a=new Ye(Pi,Di,t,e);a.layers=this.layers,this.add(a);const o=new Ye(Pi,Di,t,e);o.layers=this.layers,this.add(o);const l=new Ye(Pi,Di,t,e);l.layers=this.layers,this.add(l);const c=new Ye(Pi,Di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Dh extends Fe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nf extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new He(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Xn});r.uniforms.tEquirect.value=e;const a=new St(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=gn),new ef(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const da=new R,sf=new R,rf=new It;class ln{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=da.subVectors(n,e).cross(sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rf.getNormalMatrix(t),s=this.coplanarPoint(da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new kr,nr=new R;class Xo{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],x=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-p,v-f).normalize(),n[1].setComponents(l+r,d+c,m+p,v+f).normalize(),n[2].setComponents(l+a,d+h,m+g,v+x).normalize(),n[3].setComponents(l-a,d-h,m-g,v-x).normalize(),n[4].setComponents(l-o,d-u,m-_,v-M).normalize(),e===Rn)n[5].setComponents(l+o,d+u,m+_,v+M).normalize();else if(e===Tr)n[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Lh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function af(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Br extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const x=f*d-a;for(let M=0;M<c;M++){const v=M*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const M=x+c*f,v=x+c*(f+1),D=x+1+c*(f+1),E=x+1+c*f;p.push(M,v,E),p.push(v,D,E)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.width,t.height,t.widthSegments,t.heightSegments)}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ff=`#ifdef USE_AOMAP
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
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mf=`#ifdef USE_IRIDESCENCE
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
#endif`,yf=`#ifdef USE_BUMPMAP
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Df=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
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
}`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Qf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,rp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ap=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Xp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pm=`#define DISTANCE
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
}`,mm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,wm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rm=`#define PHONG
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
}`,Cm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Pm=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Lm=`#define TOON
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
}`,Im=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Um=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,km=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:of,alphahash_pars_fragment:lf,alphamap_fragment:cf,alphamap_pars_fragment:hf,alphatest_fragment:uf,alphatest_pars_fragment:df,aomap_fragment:ff,aomap_pars_fragment:pf,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:_f,beginnormal_vertex:vf,bsdfs:xf,iridescence_fragment:Mf,bumpmap_pars_fragment:yf,clipping_planes_fragment:bf,clipping_planes_pars_fragment:Sf,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Ef,color_fragment:Tf,color_pars_fragment:Af,color_pars_vertex:Rf,color_vertex:Cf,common:Pf,cube_uv_reflection_fragment:Df,defaultnormal_vertex:Lf,displacementmap_pars_vertex:If,displacementmap_vertex:Uf,emissivemap_fragment:Nf,emissivemap_pars_fragment:Ff,colorspace_fragment:Of,colorspace_pars_fragment:kf,envmap_fragment:zf,envmap_common_pars_fragment:Bf,envmap_pars_fragment:Gf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:Qf,envmap_vertex:Vf,fog_vertex:Wf,fog_pars_vertex:Xf,fog_fragment:qf,fog_pars_fragment:jf,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:Zf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Kf,lights_pars_begin:Jf,lights_toon_fragment:tp,lights_toon_pars_fragment:ep,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:dp,map_fragment:fp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:vp,morphinstance_vertex:xp,morphcolor_vertex:Mp,morphnormal_vertex:yp,morphtarget_pars_vertex:bp,morphtarget_vertex:Sp,normal_fragment_begin:wp,normal_fragment_maps:Ep,normal_pars_fragment:Tp,normal_pars_vertex:Ap,normal_vertex:Rp,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Ip,opaque_fragment:Up,packing:Np,premultiplied_alpha_fragment:Fp,project_vertex:Op,dithering_fragment:kp,dithering_pars_fragment:zp,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Wp,shadowmask_pars_fragment:Xp,skinbase_vertex:qp,skinning_pars_vertex:jp,skinning_vertex:Yp,skinnormal_vertex:Zp,specularmap_fragment:$p,specularmap_pars_fragment:Kp,tonemapping_fragment:Jp,tonemapping_pars_fragment:Qp,transmission_fragment:tm,transmission_pars_fragment:em,uv_pars_fragment:nm,uv_pars_vertex:im,uv_vertex:sm,worldpos_vertex:rm,background_vert:am,background_frag:om,backgroundCube_vert:lm,backgroundCube_frag:cm,cube_vert:hm,cube_frag:um,depth_vert:dm,depth_frag:fm,distanceRGBA_vert:pm,distanceRGBA_frag:mm,equirect_vert:gm,equirect_frag:_m,linedashed_vert:vm,linedashed_frag:xm,meshbasic_vert:Mm,meshbasic_frag:ym,meshlambert_vert:bm,meshlambert_frag:Sm,meshmatcap_vert:wm,meshmatcap_frag:Em,meshnormal_vert:Tm,meshnormal_frag:Am,meshphong_vert:Rm,meshphong_frag:Cm,meshphysical_vert:Pm,meshphysical_frag:Dm,meshtoon_vert:Lm,meshtoon_frag:Im,points_vert:Um,points_frag:Nm,shadow_vert:Fm,shadow_frag:Om,sprite_vert:km,sprite_frag:zm},rt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},pn={basic:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Le([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Le([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Le([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Le([rt.points,rt.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Le([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Le([rt.common,rt.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Le([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Le([rt.sprite,rt.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:Le([rt.common,rt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:Le([rt.lights,rt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};pn.physical={uniforms:Le([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const ir={r:0,b:0,g:0},ni=new _n,Bm=new se;function Gm(i,t,e,n,s,r,a){const o=new Ft(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const v=g(x);v===null?f(o,l):v&&v.isColor&&(f(v,1),M=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===Fr)?(h===void 0&&(h=new St(new He(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:ts(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ni.copy(M.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(ni)),h.material.toneMapped=jt.getTransfer(v.colorSpace)!==Qt,(u!==v||d!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new St(new Br(2,2),new Zn({name:"BackgroundMaterial",uniforms:ts(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=jt.getTransfer(v.colorSpace)!==Qt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,M){x.getRGB(ir,Ch(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:_,addToRenderList:m}}function Hm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(y,C,N,O,k){let W=!1;const B=u(O,N,C);r!==B&&(r=B,c(r.object)),W=p(y,O,N,k),W&&g(y,O,N,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(y,C,N,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,N){const O=N.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let W=k[C.id];W===void 0&&(W={},k[C.id]=W);let B=W[O];return B===void 0&&(B=d(l()),W[O]=B),B}function d(y){const C=[],N=[],O=[];for(let k=0;k<e;k++)C[k]=0,N[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,C,N,O){const k=r.attributes,W=C.attributes;let B=0;const $=N.getAttributes();for(const G in $)if($[G].location>=0){const it=k[G];let ut=W[G];if(ut===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),it===void 0||it.attribute!==ut||ut&&it.data!==ut.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function g(y,C,N,O){const k={},W=C.attributes;let B=0;const $=N.getAttributes();for(const G in $)if($[G].location>=0){let it=W[G];it===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));const ut={};ut.attribute=it,it&&it.data&&(ut.data=it.data),k[G]=ut,B++}r.attributes=k,r.attributesNum=B,r.index=O}function _(){const y=r.newAttributes;for(let C=0,N=y.length;C<N;C++)y[C]=0}function m(y){f(y,0)}function f(y,C){const N=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;N[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),k[y]!==C&&(i.vertexAttribDivisor(y,C),k[y]=C)}function x(){const y=r.newAttributes,C=r.enabledAttributes;for(let N=0,O=C.length;N<O;N++)C[N]!==y[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function M(y,C,N,O,k,W,B){B===!0?i.vertexAttribIPointer(y,C,N,k,W):i.vertexAttribPointer(y,C,N,O,k,W)}function v(y,C,N,O){_();const k=O.attributes,W=N.getAttributes(),B=C.defaultAttributeValues;for(const $ in W){const G=W[$];if(G.location>=0){let J=k[$];if(J===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const it=J.normalized,ut=J.itemSize,At=t.get(J);if(At===void 0)continue;const kt=At.buffer,q=At.type,Q=At.bytesPerElement,ft=q===i.INT||q===i.UNSIGNED_INT||J.gpuType===ko;if(J.isInterleavedBufferAttribute){const st=J.data,Tt=st.stride,Pt=J.offset;if(st.isInstancedInterleavedBuffer){for(let zt=0;zt<G.locationSize;zt++)f(G.location+zt,st.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let zt=0;zt<G.locationSize;zt++)M(G.location+zt,ut/G.locationSize,q,it,Tt*Q,(Pt+ut/G.locationSize*zt)*Q,ft)}else{if(J.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)f(G.location+st,J.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let st=0;st<G.locationSize;st++)m(G.location+st);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let st=0;st<G.locationSize;st++)M(G.location+st,ut/G.locationSize,q,it,ut*Q,ut/G.locationSize*st*Q,ft)}}else if(B!==void 0){const it=B[$];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(G.location,it);break;case 3:i.vertexAttrib3fv(G.location,it);break;case 4:i.vertexAttrib4fv(G.location,it);break;default:i.vertexAttrib1fv(G.location,it)}}}}x()}function D(){P();for(const y in n){const C=n[y];for(const N in C){const O=C[N];for(const k in O)h(O[k].object),delete O[k];delete C[N]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const N in C){const O=C[N];for(const k in O)h(O[k].object),delete O[k];delete C[N]}delete n[y.id]}function T(y){for(const C in n){const N=n[C];if(N[y.id]===void 0)continue;const O=N[y.id];for(const k in O)h(O[k].object),delete O[k];delete N[y.id]}}function P(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Vm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==cn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const P=T===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Dn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==An&&!P)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:D,maxSamples:E}}function Xm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ln,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,M=x*4;let v=f.clippingState||null;l.value=v,v=h(g,d,M,p);for(let D=0;D!==M;++D)v[D]=e[D];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,v=p;M!==_;++M,v+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function qm(i){let t=new WeakMap;function e(a,o){return o===Ha?a.mapping=$i:o===Va&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ha||o===Va)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new nf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ih extends Ph{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Bi=4,sc=[.125,.215,.35,.446,.526,.582],ai=20,fa=new Ih,rc=new Ft;let pa=null,ma=0,ga=0,_a=!1;const si=(1+Math.sqrt(5))/2,Li=1/si,ac=[new R(-si,Li,0),new R(si,Li,0),new R(-Li,0,si),new R(Li,0,si),new R(0,si,-Li),new R(0,si,Li),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class yo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=_a,t.scissorTest=!1,sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Ps,format:cn,colorSpace:es,depthBuffer:!1},s=oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(r)),this._blurMaterial=Ym(r,t,e)}return s}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,fa)}_sceneToCubeUV(t,e,n,s){const o=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(rc),h.toneMapping=qn,h.autoClear=!1;const p=new ji({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new St(new He,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(rc),_=!0);for(let f=0;f<6;f++){const x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const M=this._cubeSize;sr(s,x*M,f>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===$i||t.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new St(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,fa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ac[(s-r-1)%ac.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new St(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ai-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ai;m>ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ai}`);const f=[];let x=0;for(let T=0;T<ai;++T){const P=T/_,S=Math.exp(-P*P/2);f.push(S),T===0?x+=S:T<m&&(x+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const v=this._sizeLods[s],D=3*v*(s>M-Bi?s-M+Bi:0),E=4*(this._cubeSize-v);sr(e,D,E,3*v,2*v),l.setRenderTarget(e),l.render(u,fa)}}function jm(i){const t=[],e=[],n=[];let s=i;const r=i-Bi+1+sc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Bi?l=sc[a-i+Bi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,x=new Float32Array(_*g*p),M=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let E=0;E<p;E++){const T=E%3*2/3-1,P=E>2?0:-1,S=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];x.set(S,_*g*E),M.set(d,m*g*E);const y=[E,E,E,E,E,E];v.set(y,f*g*E)}const D=new he;D.setAttribute("position",new Te(x,_)),D.setAttribute("uv",new Te(M,m)),D.setAttribute("faceIndex",new Te(v,f)),t.push(D),s>Bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function oc(i,t,e){const n=new di(i,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ym(i,t,e){const n=new Float32Array(ai),s=new R(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function lc(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function cc(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function qo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ha||l===Va,h=l===$i||l===Ki;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new yo(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new yo(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function $m(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Km(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let M=0,v=x.length;M<v;M+=3){const D=x[M+0],E=x[M+1],T=x[M+2];d.push(D,E,E,T,T,D)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const D=M+0,E=M+1,T=M+2;d.push(D,E,E,T,T,D)}}else return;const m=new(Sh(d)?Rh:Ah)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Jm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*_[x];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t0(i,t,e){const n=new WeakMap,s=new ne;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const E=new Float32Array(v*D*4*u),T=new Eh(E,v,D,u);T.type=An,T.needsUpdate=!0;const P=M*4;for(let y=0;y<u;y++){const C=m[y],N=f[y],O=x[y],k=v*D*4*y;for(let W=0;W<C.count;W++){const B=W*P;p===!0&&(s.fromBufferAttribute(C,W),E[k+B+0]=s.x,E[k+B+1]=s.y,E[k+B+2]=s.z,E[k+B+3]=0),g===!0&&(s.fromBufferAttribute(N,W),E[k+B+4]=s.x,E[k+B+5]=s.y,E[k+B+6]=s.z,E[k+B+7]=0),_===!0&&(s.fromBufferAttribute(O,W),E[k+B+8]=s.x,E[k+B+9]=s.y,E[k+B+10]=s.z,E[k+B+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new et(v,D)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function e0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Uh extends Fe{constructor(t,e,n,s,r,a,o,l,c,h=Xi){if(h!==Xi&&h!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=ui),n===void 0&&h===Qi&&(n=Ji),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Nh=new Fe,hc=new Uh(1,1),Fh=new Eh,Oh=new Bd,kh=new Dh,uc=[],dc=[],fc=new Float32Array(16),pc=new Float32Array(9),mc=new Float32Array(4);function ns(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=uc[s];if(r===void 0&&(r=new Float32Array(s),uc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gr(i,t){let e=dc[t];e===void 0&&(e=new Int32Array(t),dc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),xe(e,t)}}function s0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),xe(e,t)}}function r0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),xe(e,t)}}function a0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(ve(e,n))return;mc.set(n),i.uniformMatrix2fv(this.addr,!1,mc),xe(e,n)}}function o0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(ve(e,n))return;pc.set(n),i.uniformMatrix3fv(this.addr,!1,pc),xe(e,n)}}function l0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(ve(e,n))return;fc.set(n),i.uniformMatrix4fv(this.addr,!1,fc),xe(e,n)}}function c0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),xe(e,t)}}function u0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),xe(e,t)}}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),xe(e,t)}}function f0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),xe(e,t)}}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),xe(e,t)}}function g0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),xe(e,t)}}function _0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hc.compareFunction=bh,r=hc):r=Nh,e.setTexture2D(t||r,s)}function v0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oh,s)}function x0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kh,s)}function M0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fh,s)}function y0(i){switch(i){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return a0;case 35675:return o0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return d0;case 5125:return f0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return M0}}function b0(i,t){i.uniform1fv(this.addr,t)}function S0(i,t){const e=ns(t,this.size,2);i.uniform2fv(this.addr,e)}function w0(i,t){const e=ns(t,this.size,3);i.uniform3fv(this.addr,e)}function E0(i,t){const e=ns(t,this.size,4);i.uniform4fv(this.addr,e)}function T0(i,t){const e=ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A0(i,t){const e=ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R0(i,t){const e=ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C0(i,t){i.uniform1iv(this.addr,t)}function P0(i,t){i.uniform2iv(this.addr,t)}function D0(i,t){i.uniform3iv(this.addr,t)}function L0(i,t){i.uniform4iv(this.addr,t)}function I0(i,t){i.uniform1uiv(this.addr,t)}function U0(i,t){i.uniform2uiv(this.addr,t)}function N0(i,t){i.uniform3uiv(this.addr,t)}function F0(i,t){i.uniform4uiv(this.addr,t)}function O0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Nh,r[a])}function k0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Oh,r[a])}function z0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||kh,r[a])}function B0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fh,r[a])}function G0(i){switch(i){case 5126:return b0;case 35664:return S0;case 35665:return w0;case 35666:return E0;case 35674:return T0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return P0;case 35668:case 35672:return D0;case 35669:case 35673:return L0;case 5125:return I0;case 36294:return U0;case 36295:return N0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return B0}}class H0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y0(e.type)}}class V0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G0(e.type)}}class W0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const va=/(\w+)(\])?(\[|\.)?/g;function gc(i,t){i.seq.push(t),i.map[t.id]=t}function X0(i,t,e){const n=i.name,s=n.length;for(va.lastIndex=0;;){const r=va.exec(n),a=va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gc(e,c===void 0?new H0(o,i,t):new V0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new W0(o),gc(e,u)),e=u}}}class yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);X0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function _c(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const q0=37297;let j0=0;function Y0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const vc=new It;function Z0(i){jt._getMatrix(vc,jt.workingColorSpace,i);const t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Y0(i.getShaderSource(t),a)}else return s}function $0(i,t){const e=Z0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K0(i,t){let e;switch(t){case fd:e="Linear";break;case pd:e="Reinhard";break;case md:e="Cineon";break;case ch:e="ACESFilmic";break;case _d:e="AgX";break;case vd:e="Neutral";break;case gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const rr=new R;function J0(){jt.getLuminanceCoefficients(rr);const i=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function tg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xs(i){return i!==""}function Mc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(i){return i.replace(ng,sg)}const ig=new Map;function sg(i,t){let e=Nt[t];if(e===void 0){const n=ig.get(t);if(n!==void 0)e=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bo(e)}const rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(i){return i.replace(rg,ag)}function ag(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function og(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function lg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Ki:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ki:t="ENVMAP_MODE_REFRACTION";break}return t}function hg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lh:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function ug(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function dg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=og(e),c=lg(e),h=cg(e),u=hg(e),d=ug(e),p=Q0(e),g=tg(r),_=s.createProgram();let m,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),f.length>0&&(f+=`
`)):(m=[Sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),f=[Sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Nt.tonemapping_pars_fragment:"",e.toneMapping!==qn?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,$0("linearToOutputTexel",e.outputColorSpace),J0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),a=bo(a),a=Mc(a,e),a=yc(a,e),o=bo(o),o=Mc(o,e),o=yc(o,e),a=bc(a),o=bc(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=x+m+a,v=x+f+o,D=_c(s,s.VERTEX_SHADER,M),E=_c(s,s.FRAGMENT_SHADER,v);s.attachShader(_,D),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(C){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(D).trim(),k=s.getShaderInfoLog(E).trim();let W=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,E);else{const $=xc(s,D,"vertex"),G=xc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+$+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||k==="")&&(B=!1);B&&(C.diagnostics={runnable:W,programLog:N,vertexShader:{log:O,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(D),s.deleteShader(E),P=new yr(s,_),S=eg(s,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,q0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=E,this}let fg=0;class pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mg(t),e.set(t,n)),n}}class mg{constructor(t){this.id=fg++,this.code=t,this.usedTimes=0}}function gg(i,t,e,n,s,r,a){const o=new Wo,l=new pg,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,N,O){const k=N.fog,W=O.geometry,B=S.isMeshStandardMaterial?N.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),G=$&&$.mapping===Fr?$.image.height:null,J=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ut=it!==void 0?it.length:0;let At=0;W.morphAttributes.position!==void 0&&(At=1),W.morphAttributes.normal!==void 0&&(At=2),W.morphAttributes.color!==void 0&&(At=3);let kt,q,Q,ft;if(J){const Jt=pn[J];kt=Jt.vertexShader,q=Jt.fragmentShader}else kt=S.vertexShader,q=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),ft=l.getFragmentShaderID(S);const st=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Pt=O.isInstancedMesh===!0,zt=O.isBatchedMesh===!0,ue=!!S.map,Xt=!!S.matcap,fe=!!$,F=!!S.aoMap,$e=!!S.lightMap,Ht=!!S.bumpMap,Vt=!!S.normalMap,wt=!!S.displacementMap,oe=!!S.emissiveMap,bt=!!S.metalnessMap,A=!!S.roughnessMap,b=S.anisotropy>0,z=S.clearcoat>0,Y=S.dispersion>0,K=S.iridescence>0,j=S.sheen>0,Mt=S.transmission>0,lt=b&&!!S.anisotropyMap,pt=z&&!!S.clearcoatMap,qt=z&&!!S.clearcoatNormalMap,tt=z&&!!S.clearcoatRoughnessMap,mt=K&&!!S.iridescenceMap,Et=K&&!!S.iridescenceThicknessMap,Rt=j&&!!S.sheenColorMap,gt=j&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,Ut=!!S.specularColorMap,re=!!S.specularIntensityMap,L=Mt&&!!S.transmissionMap,at=Mt&&!!S.thicknessMap,X=!!S.gradientMap,Z=!!S.alphaMap,dt=S.alphaTest>0,ct=!!S.alphaHash,Dt=!!S.extensions;let de=qn;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(de=i.toneMapping);const Ae={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:kt,fragmentShader:q,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:zt,batchingColor:zt&&O._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&O.instanceColor!==null,instancingMorph:Pt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:es,alphaToCoverage:!!S.alphaToCoverage,map:ue,matcap:Xt,envMap:fe,envMapMode:fe&&$.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:$e,bumpMap:Ht,normalMap:Vt,displacementMap:d&&wt,emissiveMap:oe,normalMapObjectSpace:Vt&&S.normalMapType===bd,normalMapTangentSpace:Vt&&S.normalMapType===yh,metalnessMap:bt,roughnessMap:A,anisotropy:b,anisotropyMap:lt,clearcoat:z,clearcoatMap:pt,clearcoatNormalMap:qt,clearcoatRoughnessMap:tt,dispersion:Y,iridescence:K,iridescenceMap:mt,iridescenceThicknessMap:Et,sheen:j,sheenColorMap:Rt,sheenRoughnessMap:gt,specularMap:Wt,specularColorMap:Ut,specularIntensityMap:re,transmission:Mt,transmissionMap:L,thicknessMap:at,gradientMap:X,opaque:S.transparent===!1&&S.blending===Wi&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:dt,alphaHash:ct,combine:S.combine,mapUv:ue&&_(S.map.channel),aoMapUv:F&&_(S.aoMap.channel),lightMapUv:$e&&_(S.lightMap.channel),bumpMapUv:Ht&&_(S.bumpMap.channel),normalMapUv:Vt&&_(S.normalMap.channel),displacementMapUv:wt&&_(S.displacementMap.channel),emissiveMapUv:oe&&_(S.emissiveMap.channel),metalnessMapUv:bt&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:lt&&_(S.anisotropyMap.channel),clearcoatMapUv:pt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(S.sheenRoughnessMap.channel),specularMapUv:Wt&&_(S.specularMap.channel),specularColorMapUv:Ut&&_(S.specularColorMap.channel),specularIntensityMapUv:re&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:at&&_(S.thicknessMap.channel),alphaMapUv:Z&&_(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Vt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(ue||Z),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:At,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:ue&&S.map.isVideoTexture===!0&&jt.getTransfer(S.map.colorSpace)===Qt,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&jt.getTransfer(S.emissiveMap.colorSpace)===Qt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ee,flipSided:S.side===Ne,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Dt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&S.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(y,S),M(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const y=g[S.type];let C;if(y){const N=pn[y];C=Jd.clone(N.uniforms)}else C=S.uniforms;return C}function D(S,y){let C;for(let N=0,O=h.length;N<O;N++){const k=h[N];if(k.cacheKey===y){C=k,++C.usedTimes;break}}return C===void 0&&(C=new dg(i,y,S,r),h.push(C)),C}function E(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:D,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:P}}function _g(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ec(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||vg),n.length>1&&n.sort(d||wc),s.length>1&&s.sort(d||wc)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function xg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ec,i.set(n,[a])):s>=r.length?(a=new Ec,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Ft};break;case"SpotLight":e={position:new R,direction:new R,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function yg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let bg=0;function Sg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wg(i){const t=new Mg,e=yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const s=new R,r=new se,a=new se;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,x=0,M=0,v=0,D=0,E=0,T=0;c.sort(Sg);for(let S=0,y=c.length;S<y;S++){const C=c[S],N=C.color,O=C.intensity,k=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*O,u+=N.g*O,d+=N.b*O;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],O);T++}else if(C.isDirectionalLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,G=e.get(C);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=C.shadow.matrix,x++}n.directional[p]=B,p++}else if(C.isSpotLight){const B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(N).multiplyScalar(O),B.distance=k,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[_]=B;const $=C.shadow;if(C.map&&(n.spotLightMap[D]=C.map,D++,$.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=$.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=W,v++}_++}else if(C.isRectAreaLight){const B=t.get(C);B.color.copy(N).multiplyScalar(O),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=B,m++}else if(C.isPointLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const $=C.shadow,G=e.get(C);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=B,g++}else if(C.isHemisphereLight){const B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(O),B.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[f]=B,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==x||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==D||P.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+D-E,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=x,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=D,P.numLightProbes=T,n.version=bg++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const M=c[f];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Tc(i){const t=new wg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Eg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Tc(i),t.set(s,[o])):r>=a.length?(o=new Tc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Tg extends gi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ag extends gi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Pg(i,t,e){let n=new Xo;const s=new et,r=new et,a=new ne,o=new Tg({depthPacking:yd}),l=new Ag,c={},h=e.maxTextureSize,u={[Yn]:Ne,[Ne]:Yn,[Ee]:Ee},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Rg,fragmentShader:Cg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new he;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new St(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let f=this.type;this.render=function(E,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Xn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=f!==Tn&&this.type===Tn,k=f===Tn&&this.type!==Tn;for(let W=0,B=E.length;W<B;W++){const $=E[W],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const J=G.getFrameExtents();if(s.multiply(J),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,G.mapSize.y=r.y)),G.map===null||O===!0||k===!0){const ut=this.type!==Tn?{minFilter:hn,magFilter:hn}:{};G.map!==null&&G.map.dispose(),G.map=new di(s.x,s.y,ut),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const it=G.getViewportCount();for(let ut=0;ut<it;ut++){const At=G.getViewport(ut);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),N.viewport(a),G.updateMatrices($,ut),n=G.getFrustum(),v(T,P,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Tn&&x(G,P),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,C)};function x(E,T){const P=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,P,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,P,p,_,null)}function M(E,T,P,S){let y=null;const C=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)y=C;else if(y=P.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=y.uuid,O=T.uuid;let k=c[N];k===void 0&&(k={},c[N]=k);let W=k[O];W===void 0&&(W=y.clone(),k[O]=W,T.addEventListener("dispose",D)),y=W}if(y.visible=T.visible,y.wireframe=T.wireframe,S===Tn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=i.properties.get(y);N.light=P}return y}function v(E,T,P,S,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Tn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const O=t.update(E),k=E.material;if(Array.isArray(k)){const W=O.groups;for(let B=0,$=W.length;B<$;B++){const G=W[B],J=k[G.materialIndex];if(J&&J.visible){const it=M(E,J,S,y);E.onBeforeShadow(i,E,T,P,O,it,G),i.renderBufferDirect(P,null,O,it,E,G),E.onAfterShadow(i,E,T,P,O,it,G)}}}else if(k.visible){const W=M(E,k,S,y);E.onBeforeShadow(i,E,T,P,O,W,null),i.renderBufferDirect(P,null,O,W,E,null),E.onAfterShadow(i,E,T,P,O,W,null)}}const N=E.children;for(let O=0,k=N.length;O<k;O++)v(N[O],T,P,S,y)}function D(E){E.target.removeEventListener("dispose",D);for(const P in c){const S=c[P],y=E.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Dg={[Na]:Fa,[Oa]:Ba,[ka]:Ga,[Zi]:za,[Fa]:Na,[Ba]:Oa,[Ga]:ka,[za]:Zi};function Lg(i,t){function e(){let L=!1;const at=new ne;let X=null;const Z=new ne(0,0,0,0);return{setMask:function(dt){X!==dt&&!L&&(i.colorMask(dt,dt,dt,dt),X=dt)},setLocked:function(dt){L=dt},setClear:function(dt,ct,Dt,de,Ae){Ae===!0&&(dt*=de,ct*=de,Dt*=de),at.set(dt,ct,Dt,de),Z.equals(at)===!1&&(i.clearColor(dt,ct,Dt,de),Z.copy(at))},reset:function(){L=!1,X=null,Z.set(-1,0,0,0)}}}function n(){let L=!1,at=!1,X=null,Z=null,dt=null;return{setReversed:function(ct){if(at!==ct){const Dt=t.get("EXT_clip_control");at?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const de=dt;dt=null,this.setClear(de)}at=ct},getReversed:function(){return at},setTest:function(ct){ct?st(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(ct){X!==ct&&!L&&(i.depthMask(ct),X=ct)},setFunc:function(ct){if(at&&(ct=Dg[ct]),Z!==ct){switch(ct){case Na:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ct}},setLocked:function(ct){L=ct},setClear:function(ct){dt!==ct&&(at&&(ct=1-ct),i.clearDepth(ct),dt=ct)},reset:function(){L=!1,X=null,Z=null,dt=null,at=!1}}}function s(){let L=!1,at=null,X=null,Z=null,dt=null,ct=null,Dt=null,de=null,Ae=null;return{setTest:function(Jt){L||(Jt?st(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Jt){at!==Jt&&!L&&(i.stencilMask(Jt),at=Jt)},setFunc:function(Jt,nn,vn){(X!==Jt||Z!==nn||dt!==vn)&&(i.stencilFunc(Jt,nn,vn),X=Jt,Z=nn,dt=vn)},setOp:function(Jt,nn,vn){(ct!==Jt||Dt!==nn||de!==vn)&&(i.stencilOp(Jt,nn,vn),ct=Jt,Dt=nn,de=vn)},setLocked:function(Jt){L=Jt},setClear:function(Jt){Ae!==Jt&&(i.clearStencil(Jt),Ae=Jt)},reset:function(){L=!1,at=null,X=null,Z=null,dt=null,ct=null,Dt=null,de=null,Ae=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,x=null,M=null,v=null,D=null,E=null,T=new Ft(0,0,0),P=0,S=!1,y=null,C=null,N=null,O=null,k=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=$>=2);let J=null,it={};const ut=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),kt=new ne().fromArray(ut),q=new ne().fromArray(At);function Q(L,at,X,Z){const dt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(L,ct),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<X;Dt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(at+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ct}const ft={};ft[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Zi),Ht(!1),Vt(Ll),st(i.CULL_FACE),F(Xn);function st(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Tt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Pt(L,at){return u[L]!==at?(i.bindFramebuffer(L,at),u[L]=at,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function zt(L,at){let X=p,Z=!1;if(L){X=d.get(at),X===void 0&&(X=[],d.set(at,X));const dt=L.textures;if(X.length!==dt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Dt=dt.length;ct<Dt;ct++)X[ct]=i.COLOR_ATTACHMENT0+ct;X.length=dt.length,Z=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Z=!0);Z&&i.drawBuffers(X)}function ue(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const Xt={[ri]:i.FUNC_ADD,[Yu]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};Xt[$u]=i.MIN,Xt[Ku]=i.MAX;const fe={[Ju]:i.ZERO,[Qu]:i.ONE,[td]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function F(L,at,X,Z,dt,ct,Dt,de,Ae,Jt){if(L===Xn){_===!0&&(Tt(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),L!==ju){if(L!==m||Jt!==S){if((f!==ri||v!==ri)&&(i.blendEquation(i.FUNC_ADD),f=ri,v=ri),Jt)switch(L){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,M=null,D=null,E=null,T.set(0,0,0),P=0,m=L,S=Jt}return}dt=dt||at,ct=ct||X,Dt=Dt||Z,(at!==f||dt!==v)&&(i.blendEquationSeparate(Xt[at],Xt[dt]),f=at,v=dt),(X!==x||Z!==M||ct!==D||Dt!==E)&&(i.blendFuncSeparate(fe[X],fe[Z],fe[ct],fe[Dt]),x=X,M=Z,D=ct,E=Dt),(de.equals(T)===!1||Ae!==P)&&(i.blendColor(de.r,de.g,de.b,Ae),T.copy(de),P=Ae),m=L,S=!1}function $e(L,at){L.side===Ee?Tt(i.CULL_FACE):st(i.CULL_FACE);let X=L.side===Ne;at&&(X=!X),Ht(X),L.blending===Wi&&L.transparent===!1?F(Xn):F(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const Z=L.stencilWrite;o.setTest(Z),Z&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function Vt(L){L!==Xu?(st(i.CULL_FACE),L!==C&&(L===Ll?i.cullFace(i.BACK):L===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),C=L}function wt(L){L!==N&&(B&&i.lineWidth(L),N=L)}function oe(L,at,X){L?(st(i.POLYGON_OFFSET_FILL),(O!==at||k!==X)&&(i.polygonOffset(at,X),O=at,k=X)):Tt(i.POLYGON_OFFSET_FILL)}function bt(L){L?st(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function A(L){L===void 0&&(L=i.TEXTURE0+W-1),J!==L&&(i.activeTexture(L),J=L)}function b(L,at,X){X===void 0&&(J===null?X=i.TEXTURE0+W-1:X=J);let Z=it[X];Z===void 0&&(Z={type:void 0,texture:void 0},it[X]=Z),(Z.type!==L||Z.texture!==at)&&(J!==X&&(i.activeTexture(X),J=X),i.bindTexture(L,at||ft[L]),Z.type=L,Z.texture=at)}function z(){const L=it[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Et(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Rt(L){kt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),kt.copy(L))}function gt(L){q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function Wt(L,at){let X=c.get(at);X===void 0&&(X=new WeakMap,c.set(at,X));let Z=X.get(L);Z===void 0&&(Z=i.getUniformBlockIndex(at,L.name),X.set(L,Z))}function Ut(L,at){const Z=c.get(at).get(L);l.get(at)!==Z&&(i.uniformBlockBinding(at,Z,L.__bindingPointIndex),l.set(at,Z))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,it={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,x=null,M=null,v=null,D=null,E=null,T=new Ft(0,0,0),P=0,S=!1,y=null,C=null,N=null,O=null,k=null,kt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Tt,bindFramebuffer:Pt,drawBuffers:zt,useProgram:ue,setBlending:F,setMaterial:$e,setFlipSided:Ht,setCullFace:Vt,setLineWidth:wt,setPolygonOffset:oe,setScissorTest:bt,activeTexture:A,bindTexture:b,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:mt,texImage3D:Et,updateUBOMapping:Wt,uniformBlockBinding:Ut,texStorage2D:qt,texStorage3D:tt,texSubImage2D:j,texSubImage3D:Mt,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:Rt,viewport:gt,reset:re}}function Ac(i,t,e,n){const s=Ig(n);switch(e){case ph:return i*t;case gh:return i*t;case _h:return i*t*2;case vh:return i*t/s.components*s.byteLength;case Go:return i*t/s.components*s.byteLength;case xh:return i*t*2/s.components*s.byteLength;case Ho:return i*t*2/s.components*s.byteLength;case mh:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case Vo:return i*t*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _r:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:case Za:return Math.max(i,16)*Math.max(t,8)/4;case qa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xr:case po:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mh:case go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _o:case vo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ig(i){switch(i){case Dn:case uh:return{byteLength:1,components:1};case Cs:case dh:case Ps:return{byteLength:2,components:1};case zo:case Bo:return{byteLength:2,components:4};case ui:case ko:case An:return{byteLength:4,components:1};case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ug(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return p?new OffscreenCanvas(A,b):Ar("canvas")}function _(A,b,z){let Y=1;const K=bt(A);if((K.width>z||K.height>z)&&(Y=z/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor(Y*K.width),Mt=Math.floor(Y*K.height);u===void 0&&(u=g(j,Mt));const lt=b?g(j,Mt):u;return lt.width=j,lt.height=Mt,lt.getContext("2d").drawImage(A,0,0,j,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+j+"x"+Mt+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,b,z,Y,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=b;if(b===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),b===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RG8UI),z===i.UNSIGNED_SHORT&&(j=i.RG16UI),z===i.UNSIGNED_INT&&(j=i.RG32UI),z===i.BYTE&&(j=i.RG8I),z===i.SHORT&&(j=i.RG16I),z===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),z===i.UNSIGNED_INT&&(j=i.RGB32UI),z===i.BYTE&&(j=i.RGB8I),z===i.SHORT&&(j=i.RGB16I),z===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),z===i.UNSIGNED_INT&&(j=i.RGBA32UI),z===i.BYTE&&(j=i.RGBA8I),z===i.SHORT&&(j=i.RGBA16I),z===i.INT&&(j=i.RGBA32I)),b===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),b===i.RGBA){const Mt=K?Or:jt.getTransfer(Y);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=Mt===Qt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(A,b){let z;return A?b===null||b===ui||b===Ji?z=i.DEPTH24_STENCIL8:b===An?z=i.DEPTH32F_STENCIL8:b===Cs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ui||b===Ji?z=i.DEPTH_COMPONENT24:b===An?z=i.DEPTH_COMPONENT32F:b===Cs&&(z=i.DEPTH_COMPONENT16),z}function D(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==hn&&A.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){const b=A.target;b.removeEventListener("dispose",E),P(b),b.isVideoTexture&&h.delete(b)}function T(A){const b=A.target;b.removeEventListener("dispose",T),y(b)}function P(A){const b=n.get(A);if(b.__webglInit===void 0)return;const z=A.source,Y=d.get(z);if(Y){const K=Y[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(A),Object.keys(Y).length===0&&d.delete(z)}n.remove(A)}function S(A){const b=n.get(A);i.deleteTexture(b.__webglTexture);const z=A.source,Y=d.get(z);delete Y[b.__cacheKey],a.memory.textures--}function y(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let K=0;K<b.__webglFramebuffer[Y].length;K++)i.deleteFramebuffer(b.__webglFramebuffer[Y][K]);else i.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[Y]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=A.textures;for(let Y=0,K=z.length;Y<K;Y++){const j=n.get(z[Y]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(z[Y])}n.remove(A)}let C=0;function N(){C=0}function O(){const A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function k(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function W(A,b){const z=n.get(A);if(A.isVideoTexture&&wt(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,A,b);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function B(A,b){const z=n.get(A);if(A.version>0&&z.__version!==A.version){q(z,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function $(A,b){const z=n.get(A);if(A.version>0&&z.__version!==A.version){q(z,A,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function G(A,b){const z=n.get(A);if(A.version>0&&z.__version!==A.version){Q(z,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}const J={[Wa]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},it={[hn]:i.NEAREST,[xd]:i.NEAREST_MIPMAP_NEAREST,[zs]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Xr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},ut={[Sd]:i.NEVER,[Cd]:i.ALWAYS,[wd]:i.LESS,[bh]:i.LEQUAL,[Ed]:i.EQUAL,[Rd]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function At(A,b){if(b.type===An&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===Xr||b.magFilter===zs||b.magFilter===li||b.minFilter===gn||b.minFilter===Xr||b.minFilter===zs||b.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,J[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,J[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,J[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,it[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,it[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn||b.minFilter!==zs&&b.minFilter!==li||b.type===An&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function kt(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));const Y=b.source;let K=d.get(Y);K===void 0&&(K={},d.set(Y,K));const j=k(b);if(j!==A.__cacheKey){K[j]===void 0&&(K[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[j].usedTimes++;const Mt=K[A.__cacheKey];Mt!==void 0&&(K[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(b)),A.__cacheKey=j,A.__webglTexture=K[j].texture}return z}function q(A,b,z){let Y=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=i.TEXTURE_3D);const K=kt(A,b),j=b.source;e.bindTexture(Y,A.__webglTexture,i.TEXTURE0+z);const Mt=n.get(j);if(j.version!==Mt.__version||K===!0){e.activeTexture(i.TEXTURE0+z);const lt=jt.getPrimaries(jt.workingColorSpace),pt=b.colorSpace===Hn?null:jt.getPrimaries(b.colorSpace),qt=b.colorSpace===Hn||lt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let tt=_(b.image,!1,s.maxTextureSize);tt=oe(b,tt);const mt=r.convert(b.format,b.colorSpace),Et=r.convert(b.type);let Rt=M(b.internalFormat,mt,Et,b.colorSpace,b.isVideoTexture);At(Y,b);let gt;const Wt=b.mipmaps,Ut=b.isVideoTexture!==!0,re=Mt.__version===void 0||K===!0,L=j.dataReady,at=D(b,tt);if(b.isDepthTexture)Rt=v(b.format===Qi,b.type),re&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,Rt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Rt,tt.width,tt.height,0,mt,Et,null));else if(b.isDataTexture)if(Wt.length>0){Ut&&re&&e.texStorage2D(i.TEXTURE_2D,at,Rt,Wt[0].width,Wt[0].height);for(let X=0,Z=Wt.length;X<Z;X++)gt=Wt[X],Ut?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,Et,gt.data):e.texImage2D(i.TEXTURE_2D,X,Rt,gt.width,gt.height,0,mt,Et,gt.data);b.generateMipmaps=!1}else Ut?(re&&e.texStorage2D(i.TEXTURE_2D,at,Rt,tt.width,tt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,mt,Et,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Rt,tt.width,tt.height,0,mt,Et,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ut&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Rt,Wt[0].width,Wt[0].height,tt.depth);for(let X=0,Z=Wt.length;X<Z;X++)if(gt=Wt[X],b.format!==cn)if(mt!==null)if(Ut){if(L)if(b.layerUpdates.size>0){const dt=Ac(gt.width,gt.height,b.format,b.type);for(const ct of b.layerUpdates){const Dt=gt.data.subarray(ct*dt/gt.data.BYTES_PER_ELEMENT,(ct+1)*dt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ct,gt.width,gt.height,1,mt,Dt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,tt.depth,mt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Rt,gt.width,gt.height,tt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,tt.depth,mt,Et,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Rt,gt.width,gt.height,tt.depth,0,mt,Et,gt.data)}else{Ut&&re&&e.texStorage2D(i.TEXTURE_2D,at,Rt,Wt[0].width,Wt[0].height);for(let X=0,Z=Wt.length;X<Z;X++)gt=Wt[X],b.format!==cn?mt!==null?Ut?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Rt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,Et,gt.data):e.texImage2D(i.TEXTURE_2D,X,Rt,gt.width,gt.height,0,mt,Et,gt.data)}else if(b.isDataArrayTexture)if(Ut){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Rt,tt.width,tt.height,tt.depth),L)if(b.layerUpdates.size>0){const X=Ac(tt.width,tt.height,b.format,b.type);for(const Z of b.layerUpdates){const dt=tt.data.subarray(Z*X/tt.data.BYTES_PER_ELEMENT,(Z+1)*X/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,tt.width,tt.height,1,mt,Et,dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,Et,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,tt.width,tt.height,tt.depth,0,mt,Et,tt.data);else if(b.isData3DTexture)Ut?(re&&e.texStorage3D(i.TEXTURE_3D,at,Rt,tt.width,tt.height,tt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,Et,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,tt.width,tt.height,tt.depth,0,mt,Et,tt.data);else if(b.isFramebufferTexture){if(re)if(Ut)e.texStorage2D(i.TEXTURE_2D,at,Rt,tt.width,tt.height);else{let X=tt.width,Z=tt.height;for(let dt=0;dt<at;dt++)e.texImage2D(i.TEXTURE_2D,dt,Rt,X,Z,0,mt,Et,null),X>>=1,Z>>=1}}else if(Wt.length>0){if(Ut&&re){const X=bt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,at,Rt,X.width,X.height)}for(let X=0,Z=Wt.length;X<Z;X++)gt=Wt[X],Ut?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,mt,Et,gt):e.texImage2D(i.TEXTURE_2D,X,Rt,mt,Et,gt);b.generateMipmaps=!1}else if(Ut){if(re){const X=bt(tt);e.texStorage2D(i.TEXTURE_2D,at,Rt,X.width,X.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Et,tt)}else e.texImage2D(i.TEXTURE_2D,0,Rt,mt,Et,tt);m(b)&&f(Y),Mt.__version=j.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Q(A,b,z){if(b.image.length!==6)return;const Y=kt(A,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);const j=n.get(K);if(K.version!==j.__version||Y===!0){e.activeTexture(i.TEXTURE0+z);const Mt=jt.getPrimaries(jt.workingColorSpace),lt=b.colorSpace===Hn?null:jt.getPrimaries(b.colorSpace),pt=b.colorSpace===Hn||Mt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const qt=b.isCompressedTexture||b.image[0].isCompressedTexture,tt=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let Z=0;Z<6;Z++)!qt&&!tt?mt[Z]=_(b.image[Z],!0,s.maxCubemapSize):mt[Z]=tt?b.image[Z].image:b.image[Z],mt[Z]=oe(b,mt[Z]);const Et=mt[0],Rt=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),Wt=M(b.internalFormat,Rt,gt,b.colorSpace),Ut=b.isVideoTexture!==!0,re=j.__version===void 0||Y===!0,L=K.dataReady;let at=D(b,Et);At(i.TEXTURE_CUBE_MAP,b);let X;if(qt){Ut&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Wt,Et.width,Et.height);for(let Z=0;Z<6;Z++){X=mt[Z].mipmaps;for(let dt=0;dt<X.length;dt++){const ct=X[dt];b.format!==cn?Rt!==null?Ut?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,0,0,ct.width,ct.height,Rt,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,Wt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,0,0,ct.width,ct.height,Rt,gt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,Wt,ct.width,ct.height,0,Rt,gt,ct.data)}}}else{if(X=b.mipmaps,Ut&&re){X.length>0&&at++;const Z=bt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Wt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(tt){Ut?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,mt[Z].width,mt[Z].height,Rt,gt,mt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Wt,mt[Z].width,mt[Z].height,0,Rt,gt,mt[Z].data);for(let dt=0;dt<X.length;dt++){const Dt=X[dt].image[Z].image;Ut?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,0,0,Dt.width,Dt.height,Rt,gt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,Wt,Dt.width,Dt.height,0,Rt,gt,Dt.data)}}else{Ut?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Rt,gt,mt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Wt,Rt,gt,mt[Z]);for(let dt=0;dt<X.length;dt++){const ct=X[dt];Ut?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,0,0,Rt,gt,ct.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,Wt,Rt,gt,ct.image[Z])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),j.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ft(A,b,z,Y,K,j){const Mt=r.convert(z.format,z.colorSpace),lt=r.convert(z.type),pt=M(z.internalFormat,Mt,lt,z.colorSpace),qt=n.get(b),tt=n.get(z);if(tt.__renderTarget=b,!qt.__hasExternalTextures){const mt=Math.max(1,b.width>>j),Et=Math.max(1,b.height>>j);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,j,pt,mt,Et,b.depth,0,Mt,lt,null):e.texImage2D(K,j,pt,mt,Et,0,Mt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,tt.__webglTexture,0,Ht(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,tt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(A,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){const Y=b.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,j=v(b.stencilBuffer,K),Mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Ht(b);Vt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,j,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,A)}else{const Y=b.textures;for(let K=0;K<Y.length;K++){const j=Y[K],Mt=r.convert(j.format,j.colorSpace),lt=r.convert(j.type),pt=M(j.internalFormat,Mt,lt,j.colorSpace),qt=Ht(b);z&&Vt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,pt,b.width,b.height):Vt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const K=Y.__webglTexture,j=Ht(b);if(b.depthTexture.format===Xi)Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(b.depthTexture.format===Qi)Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Pt(A){const b=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=Y}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Tt(b.__webglFramebuffer,A)}else if(z){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=i.createRenderbuffer(),st(b.__webglDepthbuffer[Y],A,!1);else{const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),st(b.__webglDepthbuffer,A,!1);else{const Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(A,b,z){const Y=n.get(A);b!==void 0&&ft(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Pt(A)}function ue(A){const b=A.texture,z=n.get(A),Y=n.get(b);A.addEventListener("dispose",T);const K=A.textures,j=A.isWebGLCubeRenderTarget===!0,Mt=K.length>1;if(Mt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=b.version,a.memory.textures++),j){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let pt=0;pt<b.mipmaps.length;pt++)z.__webglFramebuffer[lt][pt]=i.createFramebuffer()}else z.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)z.__webglFramebuffer[lt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let lt=0,pt=K.length;lt<pt;lt++){const qt=n.get(K[lt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Vt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<K.length;lt++){const pt=K[lt];z.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);const qt=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),mt=M(pt.internalFormat,qt,tt,pt.colorSpace,A.isXRRenderTarget===!0),Et=Ht(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,mt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),st(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),At(i.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)ft(z.__webglFramebuffer[lt][pt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else ft(z.__webglFramebuffer[lt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let lt=0,pt=K.length;lt<pt;lt++){const qt=K[lt],tt=n.get(qt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),At(i.TEXTURE_2D,qt),ft(z.__webglFramebuffer,A,qt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(qt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Y.__webglTexture),At(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)ft(z.__webglFramebuffer[pt],A,b,i.COLOR_ATTACHMENT0,lt,pt);else ft(z.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,lt,0);m(b)&&f(lt),e.unbindTexture()}A.depthBuffer&&Pt(A)}function Xt(A){const b=A.textures;for(let z=0,Y=b.length;z<Y;z++){const K=b[z];if(m(K)){const j=x(A),Mt=n.get(K).__webglTexture;e.bindTexture(j,Mt),f(j),e.unbindTexture()}}}const fe=[],F=[];function $e(A){if(A.samples>0){if(Vt(A)===!1){const b=A.textures,z=A.width,Y=A.height;let K=i.COLOR_BUFFER_BIT;const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(A),lt=b.length>1;if(lt)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const qt=n.get(b[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,K,i.NEAREST),l===!0&&(fe.length=0,F.length=0,fe.push(i.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(fe.push(j),F.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const qt=n.get(b[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ht(A){return Math.min(s.maxSamples,A.samples)}function Vt(A){const b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(A){const b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function oe(A,b){const z=A.colorSpace,Y=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==es&&z!==Hn&&(jt.getTransfer(z)===Qt?(Y!==cn||K!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=zt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Vt}function Ng(i,t){function e(n,s=Hn){let r;const a=jt.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.BYTE;if(n===dh)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===cn)return i.RGBA;if(n===gh)return i.LUMINANCE;if(n===_h)return i.LUMINANCE_ALPHA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===xh)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===mr||n===gr||n===_r||n===vr)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===ja||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ka||n===Ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ka)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===to)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===no)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===io)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===so)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ro)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===po||n===mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xr)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===go||n===_o||n===vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Fg extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ie extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Og={type:"move"};class xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Bg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Zn({vertexShader:kg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new Br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gg extends mi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=new Bg,m=e.getContextAttributes();let f=null,x=null;const M=[],v=[],D=new et;let E=null;const T=new Ye;T.viewport=new ne;const P=new Ye;P.viewport=new ne;const S=[T,P],y=new Fg;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=M[q];return Q===void 0&&(Q=new xa,M[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=M[q];return Q===void 0&&(Q=new xa,M[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=M[q];return Q===void 0&&(Q=new xa,M[q]=Q),Q.getHandSpace()};function O(q){const Q=v.indexOf(q.inputSource);if(Q===-1)return;const ft=M[Q];ft!==void 0&&(ft.update(q.inputSource,q.frame,c||a),ft.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let q=0;q<M.length;q++){const Q=v[q];Q!==null&&(v[q]=null,M[q].disconnect(Q))}C=null,N=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,x=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new di(p.framebufferWidth,p.framebufferHeight,{format:cn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,ft=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Qi:Xi,ft=m.stencil?Ji:ui);const Tt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new di(d.textureWidth,d.textureHeight,{format:cn,type:Dn,depthTexture:new Uh(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(q){for(let Q=0;Q<q.removed.length;Q++){const ft=q.removed[Q],st=v.indexOf(ft);st>=0&&(v[st]=null,M[st].disconnect(ft))}for(let Q=0;Q<q.added.length;Q++){const ft=q.added[Q];let st=v.indexOf(ft);if(st===-1){for(let Pt=0;Pt<M.length;Pt++)if(Pt>=v.length){v.push(ft),st=Pt;break}else if(v[Pt]===null){v[Pt]=ft,st=Pt;break}if(st===-1)break}const Tt=M[st];Tt&&Tt.connect(ft)}}const B=new R,$=new R;function G(q,Q,ft){B.setFromMatrixPosition(Q.matrixWorld),$.setFromMatrixPosition(ft.matrixWorld);const st=B.distanceTo($),Tt=Q.projectionMatrix.elements,Pt=ft.projectionMatrix.elements,zt=Tt[14]/(Tt[10]-1),ue=Tt[14]/(Tt[10]+1),Xt=(Tt[9]+1)/Tt[5],fe=(Tt[9]-1)/Tt[5],F=(Tt[8]-1)/Tt[0],$e=(Pt[8]+1)/Pt[0],Ht=zt*F,Vt=zt*$e,wt=st/(-F+$e),oe=wt*-F;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(oe),q.translateZ(wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Tt[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const bt=zt+wt,A=ue+wt,b=Ht-oe,z=Vt+(st-oe),Y=Xt*ue/A*bt,K=fe*ue/A*bt;q.projectionMatrix.makePerspective(b,z,Y,K,bt,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function J(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,ft=q.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),y.near=P.near=T.near=Q,y.far=P.far=T.far=ft,(C!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,N=y.far),T.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,y.layers.mask=T.layers.mask|P.layers.mask;const st=q.parent,Tt=y.cameras;J(y,st);for(let Pt=0;Pt<Tt.length;Pt++)J(Tt[Pt],st);Tt.length===2?G(y,T,P):y.projectionMatrix.copy(T.projectionMatrix),it(q,y,st)};function it(q,Q,ft){ft===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(ft.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Mo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ut=null;function At(q,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){const ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let st=!1;ft.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Pt=0;Pt<ft.length;Pt++){const zt=ft[Pt];let ue=null;if(p!==null)ue=p.getViewport(zt);else{const fe=u.getViewSubImage(d,zt);ue=fe.viewport,Pt===0&&(t.setRenderTargetTextures(x,fe.colorTexture,d.ignoreDepthValues?void 0:fe.depthStencilTexture),t.setRenderTarget(x))}let Xt=S[Pt];Xt===void 0&&(Xt=new Ye,Xt.layers.enable(Pt),Xt.viewport=new ne,S[Pt]=Xt),Xt.matrix.fromArray(zt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(zt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ue.x,ue.y,ue.width,ue.height),Pt===0&&(y.matrix.copy(Xt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Xt)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const Pt=u.getDepthInformation(ft[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let ft=0;ft<M.length;ft++){const st=v[ft],Tt=M[ft];st!==null&&Tt!==void 0&&Tt.update(st,Q,c||a)}ut&&ut(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const kt=new Lh;kt.setAnimationLoop(At),this.setAnimationLoop=function(q){ut=q},this.dispose=function(){}}}const ii=new _n,Hg=new se;function Vg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ch(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,M,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ne&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ne&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=t.get(f),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,ii.copy(v),ii.x*=-1,ii.y*=-1,ii.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),m.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(ii)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ne&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const D=M.program;n.updateUBOMapping(x,D);const E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){const M=u();x.__bindingPointIndex=M;const v=i.createBuffer(),D=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,D,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=s[x.id],v=x.uniforms,D=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,T=v.length;E<T;E++){const P=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,y=P.length;S<y;S++){const C=P[S];if(p(C,E,S,D)===!0){const N=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let W=0;W<O.length;W++){const B=O[W],$=_(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+k,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,k),k+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,M,v,D){const E=x.value,T=M+"_"+v;if(D[T]===void 0)return typeof E=="number"||typeof E=="boolean"?D[T]=E:D[T]=E.clone(),!0;{const P=D[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return D[T]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(x){const M=x.uniforms;let v=0;const D=16;for(let T=0,P=M.length;T<P;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,C=S.length;y<C;y++){const N=S[y],O=Array.isArray(N.value)?N.value:[N.value];for(let k=0,W=O.length;k<W;k++){const B=O[k],$=_(B),G=v%D,J=G%$.boundary,it=G+J;v+=J,it!==0&&D-it<$.storage&&(v+=D-it),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=$.storage}}}const E=v%D;return E>0&&(v+=D-E),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Xg{constructor(t={}){const{canvas:e=Ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=qn,this.toneMappingExposure=1;const v=this;let D=!1,E=0,T=0,P=null,S=-1,y=null;const C=new ne,N=new ne;let O=null;const k=new Ft(0);let W=0,B=e.width,$=e.height,G=1,J=null,it=null;const ut=new ne(0,0,B,$),At=new ne(0,0,B,$);let kt=!1;const q=new Xo;let Q=!1,ft=!1;const st=new se,Tt=new se,Pt=new R,zt=new ne,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function fe(){return P===null?G:1}let F=n;function $e(w,I){return e.getContext(w,I)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oo}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),F===null){const I="webgl2";if(F=$e(I,w),F===null)throw $e(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ht,Vt,wt,oe,bt,A,b,z,Y,K,j,Mt,lt,pt,qt,tt,mt,Et,Rt,gt,Wt,Ut,re,L;function at(){Ht=new $m(F),Ht.init(),Ut=new Ng(F,Ht),Vt=new Wm(F,Ht,t,Ut),wt=new Lg(F,Ht),Vt.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),oe=new Qm(F),bt=new _g,A=new Ug(F,Ht,wt,bt,Vt,Ut,oe),b=new qm(v),z=new Zm(v),Y=new af(F),re=new Hm(F,Y),K=new Km(F,Y,oe,re),j=new e0(F,K,Y,oe),Rt=new t0(F,Vt,A),tt=new Xm(bt),Mt=new gg(v,b,z,Ht,Vt,re,tt),lt=new Vg(v,bt),pt=new xg,qt=new Eg(Ht),Et=new Gm(v,b,z,wt,j,p,l),mt=new Pg(v,j,Vt),L=new Wg(F,oe,Vt,wt),gt=new Vm(F,Ht,oe),Wt=new Jm(F,Ht,oe),oe.programs=Mt.programs,v.capabilities=Vt,v.extensions=Ht,v.properties=bt,v.renderLists=pt,v.shadowMap=mt,v.state=wt,v.info=oe}at();const X=new Gg(v,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(B,$,!1))},this.getSize=function(w){return w.set(B,$)},this.setSize=function(w,I,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,$=I,e.width=Math.floor(w*G),e.height=Math.floor(I*G),H===!0&&(e.style.width=w+"px",e.style.height=I+"px"),this.setViewport(0,0,w,I)},this.getDrawingBufferSize=function(w){return w.set(B*G,$*G).floor()},this.setDrawingBufferSize=function(w,I,H){B=w,$=I,G=H,e.width=Math.floor(w*H),e.height=Math.floor(I*H),this.setViewport(0,0,w,I)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,I,H,V){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,I,H,V),wt.viewport(C.copy(ut).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(At)},this.setScissor=function(w,I,H,V){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,I,H,V),wt.scissor(N.copy(At).multiplyScalar(G).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(w){wt.setScissorTest(kt=w)},this.setOpaqueSort=function(w){J=w},this.setTransparentSort=function(w){it=w},this.getClearColor=function(w){return w.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(w=!0,I=!0,H=!0){let V=0;if(w){let U=!1;if(P!==null){const nt=P.texture.format;U=nt===Vo||nt===Ho||nt===Go}if(U){const nt=P.texture.type,ht=nt===Dn||nt===ui||nt===Cs||nt===Ji||nt===zo||nt===Bo,_t=Et.getClearColor(),vt=Et.getClearAlpha(),Ct=_t.r,Lt=_t.g,xt=_t.b;ht?(g[0]=Ct,g[1]=Lt,g[2]=xt,g[3]=vt,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Ct,_[1]=Lt,_[2]=xt,_[3]=vt,F.clearBufferiv(F.COLOR,0,_))}else V|=F.COLOR_BUFFER_BIT}I&&(V|=F.DEPTH_BUFFER_BIT),H&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),pt.dispose(),qt.dispose(),bt.dispose(),b.dispose(),z.dispose(),j.dispose(),re.dispose(),L.dispose(),Mt.dispose(),X.dispose(),X.removeEventListener("sessionstart",ul),X.removeEventListener("sessionend",dl),Kn.stop()};function Z(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const w=oe.autoReset,I=mt.enabled,H=mt.autoUpdate,V=mt.needsUpdate,U=mt.type;at(),oe.autoReset=w,mt.enabled=I,mt.autoUpdate=H,mt.needsUpdate=V,mt.type=U}function ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Dt(w){const I=w.target;I.removeEventListener("dispose",Dt),de(I)}function de(w){Ae(w),bt.remove(w)}function Ae(w){const I=bt.get(w).programs;I!==void 0&&(I.forEach(function(H){Mt.releaseProgram(H)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,I,H,V,U,nt){I===null&&(I=ue);const ht=U.isMesh&&U.matrixWorld.determinant()<0,_t=hu(w,I,H,V,U);wt.setMaterial(V,ht);let vt=H.index,Ct=1;if(V.wireframe===!0){if(vt=K.getWireframeAttribute(H),vt===void 0)return;Ct=2}const Lt=H.drawRange,xt=H.attributes.position;let Zt=Lt.start*Ct,ae=(Lt.start+Lt.count)*Ct;nt!==null&&(Zt=Math.max(Zt,nt.start*Ct),ae=Math.min(ae,(nt.start+nt.count)*Ct)),vt!==null?(Zt=Math.max(Zt,0),ae=Math.min(ae,vt.count)):xt!=null&&(Zt=Math.max(Zt,0),ae=Math.min(ae,xt.count));const le=ae-Zt;if(le<0||le===1/0)return;re.setup(U,V,_t,H,vt);let Oe,$t=gt;if(vt!==null&&(Oe=Y.get(vt),$t=Wt,$t.setIndex(Oe)),U.isMesh)V.wireframe===!0?(wt.setLineWidth(V.wireframeLinewidth*fe()),$t.setMode(F.LINES)):$t.setMode(F.TRIANGLES);else if(U.isLine){let yt=V.linewidth;yt===void 0&&(yt=1),wt.setLineWidth(yt*fe()),U.isLineSegments?$t.setMode(F.LINES):U.isLineLoop?$t.setMode(F.LINE_LOOP):$t.setMode(F.LINE_STRIP)}else U.isPoints?$t.setMode(F.POINTS):U.isSprite&&$t.setMode(F.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)$t.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))$t.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const yt=U._multiDrawStarts,xn=U._multiDrawCounts,Kt=U._multiDrawCount,sn=vt?Y.get(vt).bytesPerElement:1,vi=bt.get(V).currentProgram.getUniforms();for(let Ve=0;Ve<Kt;Ve++)vi.setValue(F,"_gl_DrawID",Ve),$t.render(yt[Ve]/sn,xn[Ve])}else if(U.isInstancedMesh)$t.renderInstances(Zt,le,U.count);else if(H.isInstancedBufferGeometry){const yt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,xn=Math.min(H.instanceCount,yt);$t.renderInstances(Zt,le,xn)}else $t.render(Zt,le)};function Jt(w,I,H){w.transparent===!0&&w.side===Ee&&w.forceSinglePass===!1?(w.side=Ne,w.needsUpdate=!0,Os(w,I,H),w.side=Yn,w.needsUpdate=!0,Os(w,I,H),w.side=Ee):Os(w,I,H)}this.compile=function(w,I,H=null){H===null&&(H=w),f=qt.get(H),f.init(I),M.push(f),H.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),w!==H&&w.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const V=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const nt=U.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){const _t=nt[ht];Jt(_t,H,U),V.add(_t)}else Jt(nt,H,U),V.add(nt)}),M.pop(),f=null,V},this.compileAsync=function(w,I,H=null){const V=this.compile(w,I,H);return new Promise(U=>{function nt(){if(V.forEach(function(ht){bt.get(ht).currentProgram.isReady()&&V.delete(ht)}),V.size===0){U(w);return}setTimeout(nt,10)}Ht.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let nn=null;function vn(w){nn&&nn(w)}function ul(){Kn.stop()}function dl(){Kn.start()}const Kn=new Lh;Kn.setAnimationLoop(vn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(w){nn=w,X.setAnimationLoop(w),w===null?Kn.stop():Kn.start()},X.addEventListener("sessionstart",ul),X.addEventListener("sessionend",dl),this.render=function(w,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(I),I=X.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,I,P),f=qt.get(w,M.length),f.init(I),M.push(f),Tt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),q.setFromProjectionMatrix(Tt),ft=this.localClippingEnabled,Q=tt.init(this.clippingPlanes,ft),m=pt.get(w,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){const nt=v.xr.getDepthSensingMesh();nt!==null&&Vr(nt,I,-1/0,v.sortObjects)}Vr(w,I,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(J,it),Xt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Xt&&Et.addToRenderList(m,w),this.info.render.frame++,Q===!0&&tt.beginShadows();const H=f.state.shadowsArray;mt.render(H,w,I),Q===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,U=m.transmissive;if(f.setupLights(),I.isArrayCamera){const nt=I.cameras;if(U.length>0)for(let ht=0,_t=nt.length;ht<_t;ht++){const vt=nt[ht];pl(V,U,w,vt)}Xt&&Et.render(w);for(let ht=0,_t=nt.length;ht<_t;ht++){const vt=nt[ht];fl(m,w,vt,vt.viewport)}}else U.length>0&&pl(V,U,w,I),Xt&&Et.render(w),fl(m,w,I);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(v,w,I),re.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],Q===!0&&tt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Vr(w,I,H,V){if(w.visible===!1)return;if(w.layers.test(I.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(I);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){V&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Tt);const ht=j.update(w),_t=w.material;_t.visible&&m.push(w,ht,_t,H,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){const ht=j.update(w),_t=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),zt.copy(ht.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(Tt)),Array.isArray(_t)){const vt=ht.groups;for(let Ct=0,Lt=vt.length;Ct<Lt;Ct++){const xt=vt[Ct],Zt=_t[xt.materialIndex];Zt&&Zt.visible&&m.push(w,ht,Zt,H,zt.z,xt)}}else _t.visible&&m.push(w,ht,_t,H,zt.z,null)}}const nt=w.children;for(let ht=0,_t=nt.length;ht<_t;ht++)Vr(nt[ht],I,H,V)}function fl(w,I,H,V){const U=w.opaque,nt=w.transmissive,ht=w.transparent;f.setupLightsView(H),Q===!0&&tt.setGlobalState(v.clippingPlanes,H),V&&wt.viewport(C.copy(V)),U.length>0&&Fs(U,I,H),nt.length>0&&Fs(nt,I,H),ht.length>0&&Fs(ht,I,H),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function pl(w,I,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new di(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Ps:Dn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const nt=f.state.transmissionRenderTarget[V.id],ht=V.viewport||C;nt.setSize(ht.z,ht.w);const _t=v.getRenderTarget();v.setRenderTarget(nt),v.getClearColor(k),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Xt&&Et.render(H);const vt=v.toneMapping;v.toneMapping=qn;const Ct=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),Q===!0&&tt.setGlobalState(v.clippingPlanes,V),Fs(w,H,V),A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let xt=0,Zt=I.length;xt<Zt;xt++){const ae=I[xt],le=ae.object,Oe=ae.geometry,$t=ae.material,yt=ae.group;if($t.side===Ee&&le.layers.test(V.layers)){const xn=$t.side;$t.side=Ne,$t.needsUpdate=!0,ml(le,H,V,Oe,$t,yt),$t.side=xn,$t.needsUpdate=!0,Lt=!0}}Lt===!0&&(A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt))}v.setRenderTarget(_t),v.setClearColor(k,W),Ct!==void 0&&(V.viewport=Ct),v.toneMapping=vt}function Fs(w,I,H){const V=I.isScene===!0?I.overrideMaterial:null;for(let U=0,nt=w.length;U<nt;U++){const ht=w[U],_t=ht.object,vt=ht.geometry,Ct=V===null?ht.material:V,Lt=ht.group;_t.layers.test(H.layers)&&ml(_t,I,H,vt,Ct,Lt)}}function ml(w,I,H,V,U,nt){w.onBeforeRender(v,I,H,V,U,nt),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(v,I,H,V,w,nt),U.transparent===!0&&U.side===Ee&&U.forceSinglePass===!1?(U.side=Ne,U.needsUpdate=!0,v.renderBufferDirect(H,I,V,U,w,nt),U.side=Yn,U.needsUpdate=!0,v.renderBufferDirect(H,I,V,U,w,nt),U.side=Ee):v.renderBufferDirect(H,I,V,U,w,nt),w.onAfterRender(v,I,H,V,U,nt)}function Os(w,I,H){I.isScene!==!0&&(I=ue);const V=bt.get(w),U=f.state.lights,nt=f.state.shadowsArray,ht=U.state.version,_t=Mt.getParameters(w,U.state,nt,I,H),vt=Mt.getProgramCacheKey(_t);let Ct=V.programs;V.environment=w.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(w.isMeshStandardMaterial?z:b).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?I.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",Dt),Ct=new Map,V.programs=Ct);let Lt=Ct.get(vt);if(Lt!==void 0){if(V.currentProgram===Lt&&V.lightsStateVersion===ht)return _l(w,_t),Lt}else _t.uniforms=Mt.getUniforms(w),w.onBeforeCompile(_t,v),Lt=Mt.acquireProgram(_t,vt),Ct.set(vt,Lt),V.uniforms=_t.uniforms;const xt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(xt.clippingPlanes=tt.uniform),_l(w,_t),V.needsLights=du(w),V.lightsStateVersion=ht,V.needsLights&&(xt.ambientLightColor.value=U.state.ambient,xt.lightProbe.value=U.state.probe,xt.directionalLights.value=U.state.directional,xt.directionalLightShadows.value=U.state.directionalShadow,xt.spotLights.value=U.state.spot,xt.spotLightShadows.value=U.state.spotShadow,xt.rectAreaLights.value=U.state.rectArea,xt.ltc_1.value=U.state.rectAreaLTC1,xt.ltc_2.value=U.state.rectAreaLTC2,xt.pointLights.value=U.state.point,xt.pointLightShadows.value=U.state.pointShadow,xt.hemisphereLights.value=U.state.hemi,xt.directionalShadowMap.value=U.state.directionalShadowMap,xt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,xt.spotShadowMap.value=U.state.spotShadowMap,xt.spotLightMatrix.value=U.state.spotLightMatrix,xt.spotLightMap.value=U.state.spotLightMap,xt.pointShadowMap.value=U.state.pointShadowMap,xt.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Lt,V.uniformsList=null,Lt}function gl(w){if(w.uniformsList===null){const I=w.currentProgram.getUniforms();w.uniformsList=yr.seqWithValue(I.seq,w.uniforms)}return w.uniformsList}function _l(w,I){const H=bt.get(w);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function hu(w,I,H,V,U){I.isScene!==!0&&(I=ue),A.resetTextureUnits();const nt=I.fog,ht=V.isMeshStandardMaterial?I.environment:null,_t=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:es,vt=(V.isMeshStandardMaterial?z:b).get(V.envMap||ht),Ct=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Lt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),xt=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,ae=!!H.morphAttributes.color;let le=qn;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(le=v.toneMapping);const Oe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,$t=Oe!==void 0?Oe.length:0,yt=bt.get(V),xn=f.state.lights;if(Q===!0&&(ft===!0||w!==y)){const Ke=w===y&&V.id===S;tt.setState(V,w,Ke)}let Kt=!1;V.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==xn.state.version||yt.outputColorSpace!==_t||U.isBatchedMesh&&yt.batching===!1||!U.isBatchedMesh&&yt.batching===!0||U.isBatchedMesh&&yt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&yt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&yt.instancing===!1||!U.isInstancedMesh&&yt.instancing===!0||U.isSkinnedMesh&&yt.skinning===!1||!U.isSkinnedMesh&&yt.skinning===!0||U.isInstancedMesh&&yt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&yt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&yt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&yt.instancingMorph===!1&&U.morphTexture!==null||yt.envMap!==vt||V.fog===!0&&yt.fog!==nt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==tt.numPlanes||yt.numIntersection!==tt.numIntersection)||yt.vertexAlphas!==Ct||yt.vertexTangents!==Lt||yt.morphTargets!==xt||yt.morphNormals!==Zt||yt.morphColors!==ae||yt.toneMapping!==le||yt.morphTargetsCount!==$t)&&(Kt=!0):(Kt=!0,yt.__version=V.version);let sn=yt.currentProgram;Kt===!0&&(sn=Os(V,I,U));let vi=!1,Ve=!1,ss=!1;const ce=sn.getUniforms(),dn=yt.uniforms;if(wt.useProgram(sn.program)&&(vi=!0,Ve=!0,ss=!0),V.id!==S&&(S=V.id,Ve=!0),vi||y!==w){wt.buffers.depth.getReversed()?(st.copy(w.projectionMatrix),Ud(st),Nd(st),ce.setValue(F,"projectionMatrix",st)):ce.setValue(F,"projectionMatrix",w.projectionMatrix),ce.setValue(F,"viewMatrix",w.matrixWorldInverse);const Un=ce.map.cameraPosition;Un!==void 0&&Un.setValue(F,Pt.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ce.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Ve=!0,ss=!0)}if(U.isSkinnedMesh){ce.setOptional(F,U,"bindMatrix"),ce.setOptional(F,U,"bindMatrixInverse");const Ke=U.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ce.setValue(F,"boneTexture",Ke.boneTexture,A))}U.isBatchedMesh&&(ce.setOptional(F,U,"batchingTexture"),ce.setValue(F,"batchingTexture",U._matricesTexture,A),ce.setOptional(F,U,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",U._indirectTexture,A),ce.setOptional(F,U,"batchingColorTexture"),U._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",U._colorsTexture,A));const rs=H.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&Rt.update(U,H,sn),(Ve||yt.receiveShadow!==U.receiveShadow)&&(yt.receiveShadow=U.receiveShadow,ce.setValue(F,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(dn.envMap.value=vt,dn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(dn.envMapIntensity.value=I.environmentIntensity),Ve&&(ce.setValue(F,"toneMappingExposure",v.toneMappingExposure),yt.needsLights&&uu(dn,ss),nt&&V.fog===!0&&lt.refreshFogUniforms(dn,nt),lt.refreshMaterialUniforms(dn,V,G,$,f.state.transmissionRenderTarget[w.id]),yr.upload(F,gl(yt),dn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yr.upload(F,gl(yt),dn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ce.setValue(F,"center",U.center),ce.setValue(F,"modelViewMatrix",U.modelViewMatrix),ce.setValue(F,"normalMatrix",U.normalMatrix),ce.setValue(F,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ke=V.uniformsGroups;for(let Un=0,Nn=Ke.length;Un<Nn;Un++){const vl=Ke[Un];L.update(vl,sn),L.bind(vl,sn)}}return sn}function uu(w,I){w.ambientLightColor.needsUpdate=I,w.lightProbe.needsUpdate=I,w.directionalLights.needsUpdate=I,w.directionalLightShadows.needsUpdate=I,w.pointLights.needsUpdate=I,w.pointLightShadows.needsUpdate=I,w.spotLights.needsUpdate=I,w.spotLightShadows.needsUpdate=I,w.rectAreaLights.needsUpdate=I,w.hemisphereLights.needsUpdate=I}function du(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,I,H){bt.get(w.texture).__webglTexture=I,bt.get(w.depthTexture).__webglTexture=H;const V=bt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,I){const H=bt.get(w);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(w,I=0,H=0){P=w,E=I,T=H;let V=!0,U=null,nt=!1,ht=!1;if(w){const vt=bt.get(w);if(vt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(vt.__hasExternalTextures)A.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const xt=w.depthTexture;if(vt.__boundDepthTexture!==xt){if(xt!==null&&bt.has(xt)&&(w.width!==xt.image.width||w.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Ct=w.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ht=!0);const Lt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Lt[I])?U=Lt[I][H]:U=Lt[I],nt=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?U=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Lt)?U=Lt[H]:U=Lt,C.copy(w.viewport),N.copy(w.scissor),O=w.scissorTest}else C.copy(ut).multiplyScalar(G).floor(),N.copy(At).multiplyScalar(G).floor(),O=kt;if(wt.bindFramebuffer(F.FRAMEBUFFER,U)&&V&&wt.drawBuffers(w,U),wt.viewport(C),wt.scissor(N),wt.setScissorTest(O),nt){const vt=bt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,vt.__webglTexture,H)}else if(ht){const vt=bt.get(w.texture),Ct=I||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,H||0,Ct)}S=-1},this.readRenderTargetPixels=function(w,I,H,V,U,nt,ht){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){wt.bindFramebuffer(F.FRAMEBUFFER,_t);try{const vt=w.texture,Ct=vt.format,Lt=vt.type;if(!Vt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=w.width-V&&H>=0&&H<=w.height-U&&F.readPixels(I,H,V,U,Ut.convert(Ct),Ut.convert(Lt),nt)}finally{const vt=P!==null?bt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,I,H,V,U,nt,ht){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){const vt=w.texture,Ct=vt.format,Lt=vt.type;if(!Vt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=w.width-V&&H>=0&&H<=w.height-U){wt.bindFramebuffer(F.FRAMEBUFFER,_t);const xt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,xt),F.bufferData(F.PIXEL_PACK_BUFFER,nt.byteLength,F.STREAM_READ),F.readPixels(I,H,V,U,Ut.convert(Ct),Ut.convert(Lt),0);const Zt=P!==null?bt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,Zt);const ae=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Id(F,ae,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,xt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,nt),F.deleteBuffer(xt),F.deleteSync(ae),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,I=null,H=0){w.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,w=arguments[1]);const V=Math.pow(2,-H),U=Math.floor(w.image.width*V),nt=Math.floor(w.image.height*V),ht=I!==null?I.x:0,_t=I!==null?I.y:0;A.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,ht,_t,U,nt),wt.unbindTexture()},this.copyTextureToTexture=function(w,I,H=null,V=null,U=0){w.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],I=arguments[2],U=arguments[3]||0,H=null);let nt,ht,_t,vt,Ct,Lt,xt,Zt,ae;const le=w.isCompressedTexture?w.mipmaps[U]:w.image;H!==null?(nt=H.max.x-H.min.x,ht=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,vt=H.min.x,Ct=H.min.y,Lt=H.isBox3?H.min.z:0):(nt=le.width,ht=le.height,_t=le.depth||1,vt=0,Ct=0,Lt=0),V!==null?(xt=V.x,Zt=V.y,ae=V.z):(xt=0,Zt=0,ae=0);const Oe=Ut.convert(I.format),$t=Ut.convert(I.type);let yt;I.isData3DTexture?(A.setTexture3D(I,0),yt=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(A.setTexture2DArray(I,0),yt=F.TEXTURE_2D_ARRAY):(A.setTexture2D(I,0),yt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const xn=F.getParameter(F.UNPACK_ROW_LENGTH),Kt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),sn=F.getParameter(F.UNPACK_SKIP_PIXELS),vi=F.getParameter(F.UNPACK_SKIP_ROWS),Ve=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,le.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,le.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,vt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ct),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Lt);const ss=w.isDataArrayTexture||w.isData3DTexture,ce=I.isDataArrayTexture||I.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const dn=bt.get(w),rs=bt.get(I),Ke=bt.get(dn.__renderTarget),Un=bt.get(rs.__renderTarget);wt.bindFramebuffer(F.READ_FRAMEBUFFER,Ke.__webglFramebuffer),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let Nn=0;Nn<_t;Nn++)ss&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,U,Lt+Nn),w.isDepthTexture?(ce&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(I).__webglTexture,U,ae+Nn),F.blitFramebuffer(vt,Ct,nt,ht,xt,Zt,nt,ht,F.DEPTH_BUFFER_BIT,F.NEAREST)):ce?F.copyTexSubImage3D(yt,U,xt,Zt,ae+Nn,vt,Ct,nt,ht):F.copyTexSubImage2D(yt,U,xt,Zt,ae+Nn,vt,Ct,nt,ht);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ce?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(yt,U,xt,Zt,ae,nt,ht,_t,Oe,$t,le.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(yt,U,xt,Zt,ae,nt,ht,_t,Oe,le.data):F.texSubImage3D(yt,U,xt,Zt,ae,nt,ht,_t,Oe,$t,le):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,U,xt,Zt,nt,ht,Oe,$t,le.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,U,xt,Zt,le.width,le.height,Oe,le.data):F.texSubImage2D(F.TEXTURE_2D,U,xt,Zt,nt,ht,Oe,$t,le);F.pixelStorei(F.UNPACK_ROW_LENGTH,xn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Kt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,sn),F.pixelStorei(F.UNPACK_SKIP_ROWS,vi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ve),U===0&&I.generateMipmaps&&F.generateMipmap(yt),wt.unbindTexture()},this.copyTextureToTexture3D=function(w,I,H=null,V=null,U=0){return w.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],I=arguments[3],U=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,I,H,V,U)},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){E=0,T=0,P=null,wt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class zh extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xo,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const De=new R;class Rr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array),r=te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Rr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class So extends gi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ii;const hs=new R,Ui=new R,Ni=new R,Fi=new et,us=new et,Bh=new se,ar=new R,ds=new R,or=new R,Rc=new et,Ma=new et,Cc=new et;class Pc extends _e{constructor(t=new So){if(super(),this.isSprite=!0,this.type="Sprite",Ii===void 0){Ii=new he;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qg(e,5);Ii.setIndex([0,1,2,0,2,3]),Ii.setAttribute("position",new Rr(n,3,0,!1)),Ii.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=Ii,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),Bh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-Ni.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;lr(ar.set(-.5,-.5,0),Ni,a,Ui,s,r),lr(ds.set(.5,-.5,0),Ni,a,Ui,s,r),lr(or.set(.5,.5,0),Ni,a,Ui,s,r),Rc.set(0,0),Ma.set(1,0),Cc.set(1,1);let o=t.ray.intersectTriangle(ar,ds,or,!1,hs);if(o===null&&(lr(ds.set(-.5,.5,0),Ni,a,Ui,s,r),Ma.set(0,1),o=t.ray.intersectTriangle(ar,or,ds,!1,hs),o===null))return;const l=t.ray.origin.distanceTo(hs);l<t.near||l>t.far||e.push({distance:l,point:hs.clone(),uv:tn.getInterpolation(hs,ar,ds,or,Rc,Ma,Cc,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function lr(i,t,e,n,s,r){Fi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(us.x=r*Fi.x-s*Fi.y,us.y=s*Fi.x+r*Fi.y):us.copy(Fi),i.copy(t),i.x+=us.x,i.y+=us.y,i.applyMatrix4(Bh)}class jo extends gi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Cr=new R,Pr=new R,Dc=new se,fs=new zr,cr=new kr,ya=new R,Lc=new R;class br extends _e{constructor(t=new he,e=new jo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Cr.fromBufferAttribute(e,s-1),Pr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Cr.distanceTo(Pr);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,t.ray.intersectsSphere(cr)===!1)return;Dc.copy(s).invert(),fs.copy(t.ray).applyMatrix4(Dc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=h.getX(_),x=h.getX(_+1),M=hr(this,t,fs,l,f,x);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=hr(this,t,fs,l,_,m);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=hr(this,t,fs,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=hr(this,t,fs,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function hr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Cr.fromBufferAttribute(a,s),Pr.fromBufferAttribute(a,r),e.distanceSqToSegment(Cr,Pr,ya,Lc)>n)return;ya.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ya);if(!(l<t.near||l>t.far))return{distance:l,point:Lc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ic=new R,Uc=new R;class jg extends br{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ic.fromBufferAttribute(e,s),Uc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ic.distanceTo(Uc);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gh extends Fe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,s=[],r=[],a=[],o=new R,l=new se;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hh extends In{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Yg extends Hh{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Yo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ur=new R,ba=new Yo,Sa=new Yo,wa=new Yo;class Vh extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ur.subVectors(s[0],s[1]).add(s[0]),c=ur);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ur.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ur),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ba.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Sa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),wa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ba.calc(l),Sa.calc(l),wa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Nc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Zg(i,t){const e=1-i;return e*e*t}function $g(i,t){return 2*(1-i)*i*t}function Kg(i,t){return i*i*t}function ws(i,t,e,n){return Zg(i,t)+$g(i,e)+Kg(i,n)}function Jg(i,t){const e=1-i;return e*e*e*t}function Qg(i,t){const e=1-i;return 3*e*e*i*t}function t_(i,t){return 3*(1-i)*i*i*t}function e_(i,t){return i*i*i*t}function Es(i,t,e,n,s){return Jg(i,t)+Qg(i,e)+t_(i,n)+e_(i,s)}class n_ extends In{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class i_ extends In{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y),Es(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class s_ extends In{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class r_ extends In{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a_ extends In{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ws(t,s.x,r.x,a.x),ws(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wh extends In{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ws(t,s.x,r.x,a.x),ws(t,s.y,r.y,a.y),ws(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class o_ extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Nc(o,l.x,c.x,h.x,u.x),Nc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new et().fromArray(s))}return this}}var l_=Object.freeze({__proto__:null,ArcCurve:Yg,CatmullRomCurve3:Vh,CubicBezierCurve:n_,CubicBezierCurve3:i_,EllipseCurve:Hh,LineCurve:s_,LineCurve3:r_,QuadraticBezierCurve:a_,QuadraticBezierCurve3:Wh,SplineCurve:o_});class Dr extends he{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new R,d=new et,p=new R,g=new R,_=new R;let m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let x=0;x<=e;x++){const M=n+x*h*s,v=Math.sin(M),D=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*D,a.push(u.x,u.y,u.z),d.x=x/e,d.y=E/(t.length-1),o.push(d.x,d.y);const T=l[3*E+0]*v,P=l[3*E+1],S=l[3*E+0]*D;c.push(T,P,S)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,D=v,E=v+t.length,T=v+t.length+1,P=v+1;r.push(D,E,P),r.push(T,P,E)}this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("uv",new Gt(o,2)),this.setAttribute("normal",new Gt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.points,t.segments,t.phiStart,t.phiLength)}}class Zo extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new R,h=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(o,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class je extends he{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(p,2));function x(){const v=new R,D=new R;let E=0;const T=(e-t)/n;for(let P=0;P<=r;P++){const S=[],y=P/r,C=y*(e-t)+t;for(let N=0;N<=s;N++){const O=N/s,k=O*l+o,W=Math.sin(k),B=Math.cos(k);D.x=C*W,D.y=-y*n+m,D.z=C*B,u.push(D.x,D.y,D.z),v.set(W,T,B).normalize(),d.push(v.x,v.y,v.z),p.push(O,1-y),S.push(g++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){const y=_[S][P],C=_[S+1][P],N=_[S+1][P+1],O=_[S][P+1];(t>0||S!==0)&&(h.push(y,C,O),E+=3),(e>0||S!==r-1)&&(h.push(C,N,O),E+=3)}c.addGroup(f,E,0),f+=E}function M(v){const D=g,E=new et,T=new R;let P=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;const C=g;for(let N=0;N<=s;N++){const k=N/s*l+o,W=Math.cos(k),B=Math.sin(k);T.x=S*B,T.y=m*y,T.z=S*W,u.push(T.x,T.y,T.z),d.push(0,y,0),E.x=W*.5+.5,E.y=B*.5*y+.5,p.push(E.x,E.y),g++}for(let N=0;N<s;N++){const O=D+N,k=C+N;v===!0?h.push(k,k+1,O):h.push(k+1,k,O),P+=3}c.addGroup(f,P,v===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $o extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new R,v=new R,D=new R;for(let E=0;E<e.length;E+=3)p(e[E+0],M),p(e[E+1],v),p(e[E+2],D),l(M,v,D,x)}function l(x,M,v,D){const E=D+1,T=[];for(let P=0;P<=E;P++){T[P]=[];const S=x.clone().lerp(v,P/E),y=M.clone().lerp(v,P/E),C=E-P;for(let N=0;N<=C;N++)N===0&&P===E?T[P][N]=S:T[P][N]=S.clone().lerp(y,N/C)}for(let P=0;P<E;P++)for(let S=0;S<2*(E-P)-1;S++){const y=Math.floor(S/2);S%2===0?(d(T[P][y+1]),d(T[P+1][y]),d(T[P][y])):(d(T[P][y+1]),d(T[P+1][y+1]),d(T[P+1][y]))}}function c(x){const M=new R;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const x=new R;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=m(x)/2/Math.PI+.5,D=f(x)/Math.PI+.5;a.push(v,1-D)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const M=a[x+0],v=a[x+2],D=a[x+4],E=Math.max(M,v,D),T=Math.min(M,v,D);E>.9&&T<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),D<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const x=new R,M=new R,v=new R,D=new R,E=new et,T=new et,P=new et;for(let S=0,y=0;S<r.length;S+=9,y+=6){x.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),E.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),D.copy(x).add(M).add(v).divideScalar(3);const C=m(D);_(E,y+0,x,C),_(T,y+2,M,C),_(P,y+4,v,C)}}function _(x,M,v,D){D<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=D/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.vertices,t.indices,t.radius,t.details)}}class Ko extends $o{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ko(t.radius,t.detail)}}class Jo extends he{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,p=new R,g=new et;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let f=0;f<n;f++){const x=f+m,M=x,v=x+n+1,D=x+n+2,E=x+1;o.push(M,v,E),o.push(v,D,E)}}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ts extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new R,d=new R,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const x=[],M=f/n;let v=0;f===0&&a===0?v=.5/e:f===n&&l===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){const E=D/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+v,1-M),x.push(c++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){const M=h[f][x+1],v=h[f][x],D=h[f+1][x],E=h[f+1][x+1];(f!==0||a>0)&&p.push(M,v,E),(f!==n-1||l<Math.PI)&&p.push(v,D,E)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Lr extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,x=(s+1)*p+g;a.push(_,m,x),a.push(m,f,x)}this.setIndex(a),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qo extends he{constructor(t=new Wh(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,l=new R,c=new et;let h=new R;const u=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(p,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),x(),f()}function m(M){h=t.getPointAt(M/e,h);const v=a.normals[M],D=a.binormals[M];for(let E=0;E<=s;E++){const T=E/s*Math.PI*2,P=Math.sin(T),S=-Math.cos(T);l.x=S*v.x+P*D.x,l.y=S*v.y+P*D.y,l.z=S*v.z+P*D.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){const D=(s+1)*(M-1)+(v-1),E=(s+1)*M+(v-1),T=(s+1)*M+v,P=(s+1)*(M-1)+v;g.push(D,E,P),g.push(E,T,P)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qo(new l_[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ci extends gi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ms extends ci{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ea extends jo{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class tl extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class c_ extends tl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ta=new se,Fc=new R,Oc=new R;class Xh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xo,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),Oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oc),e.updateMatrixWorld(),Ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ta),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const kc=new se,ps=new R,Aa=new R;class h_ extends Xh{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(ps),Aa.copy(n.position),Aa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Aa),n.updateMatrixWorld(),s.makeTranslation(-ps.x,-ps.y,-ps.z),kc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc)}}class u_ extends tl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new h_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class d_ extends Xh{constructor(){super(new Ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zc extends tl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new d_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Bc=new se;class f_{constructor(t,e,n=0,s=1/0){this.ray=new zr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bc),this}intersectObject(t,e=!0,n=[]){return wo(t,this,n,e),n.sort(Gc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wo(t[s],this,n,e);return n.sort(Gc),n}}function Gc(i,t){return i.distance-t.distance}function wo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)wo(r[a],t,e,!0)}}class Hc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class p_ extends mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oo);const Vc={type:"change"},el={type:"start"},qh={type:"end"},dr=new zr,Wc=new ln,m_=Math.cos(70*Dd.DEG2RAD),me=new R,ke=2*Math.PI,ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ra=1e-6;class g_ extends p_{constructor(t,e=null){super(t,e),this.state=ee.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:zi.ROTATE,TWO:zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Ln,this._lastTargetPosition=new R,this._quat=new Ln().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hc,this._sphericalDelta=new Hc,this._scale=1,this._panOffset=new R,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new R,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=v_.bind(this),this._onPointerDown=__.bind(this),this._onPointerUp=x_.bind(this),this._onContextMenu=T_.bind(this),this._onMouseWheel=b_.bind(this),this._onKeyDown=S_.bind(this),this._onTouchStart=w_.bind(this),this._onTouchMove=E_.bind(this),this._onMouseDown=M_.bind(this),this._onMouseMove=y_.bind(this),this._interceptControlDown=A_.bind(this),this._interceptControlUp=R_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vc),this.update(),this.state=ee.NONE}update(t=null){const e=this.object.position;me.copy(e).sub(this.target),me.applyQuaternion(this._quat),this._spherical.setFromVector3(me),this.autoRotate&&this.state===ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ke:n>Math.PI&&(n-=ke),s<-Math.PI?s+=ke:s>Math.PI&&(s-=ke),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(me.setFromSpherical(this._spherical),me.applyQuaternion(this._quatInverse),e.copy(this.target).add(me),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=me.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=me.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(dr.origin.copy(this.object.position),dr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dr.direction))<m_?this.object.lookAt(this.target):(Wc.setFromNormalAndCoplanarPoint(this.object.up,this.target),dr.intersectPlane(Wc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ra||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ra||this._lastTargetPosition.distanceToSquared(this.target)>Ra?(this.dispatchEvent(Vc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ke/60*this.autoRotateSpeed*t:ke/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){me.setFromMatrixColumn(e,0),me.multiplyScalar(-t),this._panOffset.add(me)}_panUp(t,e){this.screenSpacePanning===!0?me.setFromMatrixColumn(e,1):(me.setFromMatrixColumn(e,0),me.crossVectors(this.object.up,me)),me.multiplyScalar(t),this._panOffset.add(me)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;me.copy(s).sub(this.target);let r=me.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function __(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function v_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function x_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qh),this.state=ee.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function M_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ee.DOLLY;break;case Vi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ee.ROTATE}break;case Vi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ee.PAN}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(el)}function y_(i){switch(this.state){case ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function b_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ee.NONE||(i.preventDefault(),this.dispatchEvent(el),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qh))}function S_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function w_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ee.TOUCH_ROTATE;break;case zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ee.TOUCH_PAN;break;default:this.state=ee.NONE}break;case 2:switch(this.touches.TWO){case zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ee.TOUCH_DOLLY_PAN;break;case zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ee.TOUCH_DOLLY_ROTATE;break;default:this.state=ee.NONE}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(el)}function E_(i){switch(this._trackPointer(i),this.state){case ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ee.NONE}}function T_(i){this.enabled!==!1&&i.preventDefault()}function A_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function R_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class C_ extends zh{constructor(){super();const t=new He;t.deleteAttribute("uv");const e=new ci({side:Ne}),n=new ci,s=new u_(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new St(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new St(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new St(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new St(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new St(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new St(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new St(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new St(t,Oi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new St(t,Oi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new St(t,Oi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new St(t,Oi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new St(t,Oi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new St(t,Oi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Oi(i){const t=new ji;return t.color.setScalar(i),t}const ms=new R;function Qe(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ms.copy(t),ms[n]=0,ms.normalize();const c=.5*a/(a+o),h=1-ms.angleTo(i)/l;return Math.sign(ms[e])===1?h*c:o/(a+o)+c+c*(1-h)}class P_ extends He{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new R,l=new R,c=new R(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new R,_=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=Qe(g,l,"z","y",r,n),d[f+1]=1-Qe(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[f+0]=1-Qe(g,l,"z","y",r,n),d[f+1]=1-Qe(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[f+0]=1-Qe(g,l,"x","z",r,t),d[f+1]=Qe(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[f+0]=1-Qe(g,l,"x","z",r,t),d[f+1]=1-Qe(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[f+0]=1-Qe(g,l,"x","y",r,t),d[f+1]=1-Qe(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[f+0]=Qe(g,l,"x","y",r,t),d[f+1]=1-Qe(g,l,"y","x",r,e);break}}}const qe={move:16053492,drop:16751426,height:16762977,obsHeight:8248458,obsSize:6080767,obsAngle:15043839,drag:6080767},Se=(i,t,e)=>Math.min(e,Math.max(t,i)),Be=i=>Math.round(i*1e3)/1e3,fr=i=>i*180/Math.PI;function Ca(i,t,e,n){const s=t[0]-e,r=t[2]-n;return{id:"obsMove",pos:t,kind:"plane",color:qe.move,glyph:"move",label:`Move ${i.toLowerCase()}`,tip:`${i} — drag to move it (independent of the drop point)`,apply:(a,o,l)=>({obsX:Be(Se(a-s,-.8,.8)),obsZ:Be(Se(l-r,-.8,.8))})}}function D_(i,t){const e=[],n=i.size/100;e.push({id:"drop",pos:[i.dropX,.002,i.dropZ],kind:"plane",color:qe.drop,glyph:"target",label:"Drop point",tip:"Drop point — drag to move where objects are released",apply:(r,a,o)=>({dropX:Be(Se(r,-.6,.6)),dropZ:Be(Se(o,-.6,.6))})}),e.push({id:"object",pos:[i.dropX+n/2+.03,i.height+n/2,i.dropZ],kind:"plane",stem:[i.dropX,i.height+n/2,i.dropZ],color:qe.drop,glyph:"move",label:"Move object (Shift: height)",tip:"Object — drag to move it over the surface · Shift-drag for height",apply:(r,a,o)=>({dropX:Be(Se(r-n/2-.03,-.6,.6)),dropZ:Be(Se(o,-.6,.6))})});const s=n/2+.035;e.push({id:"height",pos:[i.dropX,i.height+n/2+s,i.dropZ],kind:"vertical",color:qe.height,glyph:"updown",label:"Drop height",tip:"Drop height — drag up / down",apply:(r,a)=>({height:Be(Se(a-n/2-s,.005,3))})});for(const r of t)if(r.type==="funnel"){const a=Math.PI*.8,o=Math.PI*.05;e.push(Ca("Funnel",[r.cx+r.rt*Math.cos(-Math.PI/2),r.y1,r.cz+r.rt*Math.sin(-Math.PI/2)],r.cx,r.cz)),e.push({id:"obsHeight",pos:[r.cx+r.rt*Math.cos(a),r.y1,r.cz+r.rt*Math.sin(a)],kind:"vertical",color:qe.obsHeight,glyph:"updown",label:"Funnel height",tip:"Funnel height — drag up / down",apply:(u,d)=>({obsHeight:Be(Se(d,.05,.8))})}),e.push({id:"obsSize",pos:[r.cx+r.rt*Math.cos(o),r.y1,r.cz+r.rt*Math.sin(o)],kind:"plane",color:qe.obsSize,glyph:"resize",label:"Funnel width",tip:"Funnel width — drag in / out",apply:(u,d,p)=>({obsSize:Be(Se(Math.hypot(u-r.cx,p-r.cz),.03,.3))})});const l=r.rb,c=r.rt,h=r.y1;e.push({id:"obsAngle",pos:[r.cx,r.y0,r.cz+l],kind:"vertical",color:qe.obsAngle,glyph:"angle",label:"Funnel steepness",tip:"Funnel steepness — drag the spout up / down",apply:(u,d)=>({obsAngle:Math.round(Se(fr(Math.atan2(Math.max(.001,h-d),Math.max(.001,c-l))),10,70))})})}else if(r.type==="ramp"){const a=g=>[0,1,2].map(_=>r.c[_]+g*r.u[_]*r.L/2+r.n[_]*r.t/2),o=a(-1),l=a(1),c=r.L,h=Math.asin(Se(-r.u[1],0,1)),u=i.obsX,d=i.obsZ,p=[r.c[0]+r.n[0]*r.t/2,r.c[1]+r.n[1]*r.t/2,r.c[2]+r.n[2]*r.t/2];e.push(Ca("Ramp",p,u,d)),e.push({id:"obsAngle",pos:o,kind:"vertical",color:qe.obsAngle,glyph:"angle",label:"Ramp slope",tip:"Ramp slope — drag the top end up / down",apply:(g,_)=>({obsAngle:Math.round(fr(Math.asin(Se((_-.012)/c,Math.sin(4*Math.PI/180),Math.sin(60*Math.PI/180)))))})}),e.push({id:"obsSize",pos:l,kind:"plane",color:qe.obsSize,glyph:"resize",label:"Ramp length / direction",tip:"Ramp length and direction — drag the low end around",apply:(g,_,m)=>({obsSize:Be(Se(Math.hypot(g-u,m-d)/Math.max(.1,Math.cos(h))/2.5,.03,.3)),obsDir:Math.round(fr(Math.atan2(m-d,g-u)))})})}else if(r.type==="pegs"&&r.pegs.length){const a=Math.max(...r.pegs.map(c=>c[1])),o=Math.max(...r.pegs.map(c=>c[0])),l=r.z0+r.len;e.push(Ca("Peg field",[i.obsX,a/2,l],i.obsX,i.obsZ)),e.push({id:"obsHeight",pos:[i.obsX,a,l],kind:"vertical",color:qe.obsHeight,glyph:"updown",label:"Peg field height",tip:"Peg field height — drag up / down",apply:(c,h)=>({obsHeight:Be(Se(h,.05,.8))})}),e.push({id:"obsSize",pos:[o,a,l],kind:"plane",color:qe.obsSize,glyph:"resize",label:"Peg field width",tip:"Peg field width — drag sideways",apply:c=>({obsSize:Be(Se(Math.abs(c-i.obsX),.03,.3))})})}else if(r.type==="wallsRound"||r.type==="wallsRect"){const a=r.type==="wallsRound"?r.r:r.hz;e.push({id:"wallHeight",pos:[0,r.h,a],kind:"vertical",color:qe.obsHeight,glyph:"updown",label:"Wall height",tip:"Tray wall height — drag up / down",apply:(o,l)=>({wallHeight:Be(Se(l,.01,.2))})})}if(i.drag){const r=i.dragDir*Math.PI/180;e.push({id:"drag",pos:[i.dropX+Math.cos(r)*i.dragLength,.003,i.dropZ+Math.sin(r)*i.dragLength],kind:"plane",color:qe.drag,glyph:"scrape",label:"Scrape path",tip:"Scrape path end — drag to set direction and distance",apply:(a,o,l)=>{const c=a-i.dropX,h=l-i.dropZ;return{dragLength:Be(Se(Math.hypot(c,h),.01,1)),dragDir:Math.round(fr(Math.atan2(h,c)))}}})}return e}const Eo="#0b0d10",Xc=new Map,qc=new Map,jh=i=>"#"+i.toString(16).padStart(6,"0");function To(i,t,e,n,s){i.beginPath(),i.moveTo(t+Math.cos(n)*s,e+Math.sin(n)*s),i.lineTo(t+Math.cos(n+2.4)*s,e+Math.sin(n+2.4)*s),i.lineTo(t+Math.cos(n-2.4)*s,e+Math.sin(n-2.4)*s),i.closePath(),i.fill()}function pr(i,t,e,n,s,r){const a=Math.atan2(s-e,n-t),o=r*.55;i.beginPath(),i.moveTo(t+Math.cos(a)*o,e+Math.sin(a)*o),i.lineTo(n-Math.cos(a)*o,s-Math.sin(a)*o),i.stroke(),To(i,n,s,a,r),To(i,t,e,a+Math.PI,r)}function L_(i,t,e){i.strokeStyle=Eo,i.fillStyle=Eo,i.lineWidth=7,i.lineCap="round";const n=30,s=13;switch(t){case"move":pr(i,e-n,e,e+n,e,s),pr(i,e,e-n,e,e+n,s);break;case"updown":pr(i,e,e-n-2,e,e+n+2,s+1);break;case"resize":pr(i,e-n*.78,e+n*.78,e+n*.78,e-n*.78,s);break;case"angle":{i.beginPath(),i.moveTo(e-n,e+n*.6),i.lineTo(e+n,e+n*.6),i.moveTo(e-n,e+n*.6),i.lineTo(e+n*.55,e-n*.85),i.stroke(),i.beginPath(),i.arc(e-n,e+n*.6,n*1.15,-.72,-.05),i.stroke();break}case"target":i.beginPath(),i.arc(e,e,n*.62,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(e,e,7,0,Math.PI*2),i.fill();for(let r=0;r<4;r++){const a=r*Math.PI/2;i.beginPath(),i.moveTo(e+Math.cos(a)*n*.85,e+Math.sin(a)*n*.85),i.lineTo(e+Math.cos(a)*n*1.2,e+Math.sin(a)*n*1.2),i.stroke()}break;case"scrape":i.beginPath(),i.moveTo(e-n,e),i.lineTo(e+n*.5,e),i.stroke(),To(i,e+n*.75,e,0,s+3),i.lineWidth=5;for(const r of[-16,16])i.beginPath(),i.moveTo(e-n*.9,e+r),i.lineTo(e+n*.1,e+r),i.stroke();break}}function jc(i,t,e){const n=`${i}:${t}:${e}`;let s=Xc.get(n);if(s)return s;const r=128,a=r/2,o=document.createElement("canvas");o.width=o.height=r;const l=o.getContext("2d"),c=l.createRadialGradient(a,a,40,a,a,64);return c.addColorStop(0,"rgba(0,0,0,0.55)"),c.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=c,l.fillRect(0,0,r,r),l.beginPath(),l.arc(a,a,50,0,Math.PI*2),l.fillStyle=e?"#ffffff":"#f4f4f4",l.fill(),l.beginPath(),l.arc(a,a,45,0,Math.PI*2),l.fillStyle=Eo,l.fill(),l.beginPath(),l.arc(a,a,41,0,Math.PI*2),l.fillStyle=e?"#"+new Ft(t).lerp(new Ft(16777215),.45).getHexString():jh(t),l.fill(),L_(l,i,a),s=new Gh(o),s.colorSpace=Ge,s.anisotropy=4,Xc.set(n,s),s}function I_(i,t){const e=`${i}:${t}`;let n=qc.get(e);if(n)return n;const s='600 30px system-ui, -apple-system, "Segoe UI", sans-serif',r=document.createElement("canvas");let a=r.getContext("2d");a.font=s;const o=Math.ceil(a.measureText(i).width)+44,l=52;r.width=o,r.height=l,a=r.getContext("2d"),a.fillStyle="rgba(11,13,16,0.88)",a.beginPath(),a.roundRect(1,1,o-2,l-2,12),a.fill(),a.fillStyle=jh(t),a.fillRect(12,14,5,l-28),a.font=s,a.fillStyle="#f4f4f4",a.textBaseline="middle",a.fillText(i,28,l/2+1);const c=new Gh(r);return c.colorSpace=Ge,n={tex:c,aspect:o/l},qc.set(e,n),n}const Yc={steel:{color:13225684,metalness:1,roughness:.18},aluminium:{color:14672872,metalness:1,roughness:.32},brass:{color:14198862,metalness:1,roughness:.25},glass:{color:15267583,metalness:0,roughness:.02,transmission:.95,thickness:.02,ior:1.5},ceramic:{color:15986662,metalness:0,roughness:.15,clearcoat:1},granite:{color:9078144,metalness:0,roughness:.75},ice:{color:13955327,metalness:0,roughness:.08,transmission:.85,thickness:.03,ior:1.31},rosewood:{color:4856334,metalness:0,roughness:.42,clearcoat:.35,clearcoatRoughness:.3},maple:{color:14267004,metalness:0,roughness:.5,clearcoat:.4},pine:{color:13146719,metalness:0,roughness:.6},plastic:{color:14831662,metalness:0,roughness:.35},celluloid:{color:16250351,metalness:0,roughness:.3},rubber:{color:2827297,metalness:0,roughness:.92},felt:{color:2054714,metalness:0,roughness:1},concrete:{color:9408914,metalness:0,roughness:.95},mylar:{color:13617594,metalness:0,roughness:.6},calfskin:{color:14271642,metalness:0,roughness:.7}};function be(i){return new Ms({...Yc[i]??Yc.steel})}class Gi{constructor(t){this.host=t,this.renderer=new Xg({antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=oh,this.renderer.toneMapping=ch,this.renderer.toneMappingExposure=1,t.appendChild(this.renderer.domElement),this.camera=new Ye(38,1,.005,50),this.camera.position.set(.55,.5,.75),this.controls=new g_(this.camera,this.renderer.domElement),this.controls.target.set(0,.03,0),this.controls.enableDamping=!0,this.controls.maxPolarAngle=Math.PI*.495;const e=new yo(this.renderer);this.scene.environment=e.fromScene(new C_,.04).texture,this.scene.background=null;const n=new zc(16773600,2.2);n.position.set(1.2,2.4,.8),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=n.shadow.camera;s.left=-1.2,s.right=1.2,s.top=1.2,s.bottom=-1.2,s.near=.5,s.far=6,n.shadow.bias=-4e-4,this.scene.add(n);const r=new zc(8961023,.6);r.position.set(-1.5,1,-1.2),this.scene.add(r),this.scene.add(new c_(8952234,2234898,.35)),this.world.add(this.surfGroup,this.bodyGroup,this.ghost,this.obsGroup,this.handGroup,this.micGroup,this.micResGroup),this.scene.add(this.world),this.marker=new Ie;const a=new St(new Jo(.008,.011,40),new ji({color:16751426,side:Ee,transparent:!0,opacity:.9,depthTest:!1}));a.rotation.x=-Math.PI/2,a.renderOrder=10,this.marker.add(a),this.world.add(this.marker),this.world.add(this.handleGroup),new ResizeObserver(()=>this.resize()).observe(t),this.resize();let l=null;const c=this.renderer.domElement;t.addEventListener("pointerdown",h=>{if(!(h.target!==c||h.button!==0)){if(this.startDrag(h)){h.stopPropagation(),h.preventDefault(),c.setPointerCapture(h.pointerId);return}l={x:h.clientX,y:h.clientY}}},!0),c.addEventListener("pointermove",h=>{if(this.dragging){this.moveDrag(h);return}h.buttons===0&&this.hover(h)}),c.addEventListener("pointerup",h=>{if(this.dragging){this.endDrag(),c.releasePointerCapture(h.pointerId);return}l&&Math.hypot(h.clientX-l.x,h.clientY-l.y)<4&&this.pick(h),l=null}),c.addEventListener("pointercancel",()=>{this.dragging&&this.endDrag()}),c.addEventListener("pointerleave",()=>{this.dragging||this.setHover(null)})}renderer;scene=new zh;camera;controls;surfGroup=new Ie;bodyGroup=new Ie;ghost=new Ie;obsGroup=new Ie;handGroup=new Ie;micGroup=new Ie;micResGroup=new Ie;world=new Ie;hand=null;surfMesh=null;surfRest=null;bodies=[];result=null;visScale=1;autoScale=1;visGain=1;raycaster=new f_;pickPlane=new ln(new R(0,1,0),0);onPick=null;marker;q0=new Ln;q1=new Ln;lastDecorKey="";handleGroup=new Ie;handleMeshes=[];handleStems=null;handleLabel=null;obsDecor=[];params=null;dragging=null;hoverId=null;handlesVisible=!0;onEdit=null;onHover=null;ndc(t){const e=this.renderer.domElement.getBoundingClientRect();return new et((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1)}localRay(t){return this.raycaster.setFromCamera(this.ndc(t),this.camera),this.raycaster.ray.clone().applyMatrix4(this.world.matrixWorld.clone().invert())}hitHandle(t){if(!this.handleGroup.visible||!this.handleMeshes.length)return null;this.raycaster.setFromCamera(this.ndc(t),this.camera);const e=this.raycaster.intersectObjects(this.handleMeshes.map(s=>s.mesh),!1);if(e.length)return this.handleMeshes.find(s=>s.mesh===e[0].object)??null;const n=this.ghost.children[0];return this.ghost.visible&&n&&this.raycaster.intersectObject(n,!1).length?this.handleMeshes.find(s=>s.spec.id==="object")??null:null}hover(t){this.setHover(this.hitHandle(t)?.spec.id??null)}setHover(t){if(t===this.hoverId)return;this.hoverId=t,this.renderer.domElement.style.cursor=t?"grab":"",this.paintHandles();const e=this.handleMeshes.find(n=>n.spec.id===t);this.onHover?.(e?e.spec.tip:null)}startDrag(t){let e=this.hitHandle(t);if(!e)return!1;t.shiftKey&&e.spec.id==="object"&&(e=this.handleMeshes.find(a=>a.spec.id==="height")??e);const n=new R(...e.spec.pos);let s;if(e.spec.kind==="plane")s=new ln(new R(0,1,0),-n.y);else{const a=this.world.worldToLocal(this.camera.position.clone()),o=new R(a.x-n.x,0,a.z-n.z);o.lengthSq()<1e-10&&o.set(0,0,1),s=new ln().setFromNormalAndCoplanarPoint(o.normalize(),n)}const r=new R;return this.localRay(t).intersectPlane(s,r)?(this.dragging={id:e.spec.id,plane:s,offset:n.clone().sub(r)},this.controls.enabled=!1,this.renderer.domElement.style.cursor="grabbing",this.hoverId=e.spec.id,this.paintHandles(),this.onHover?.(e.spec.tip),!0):!1}moveDrag(t){const e=this.dragging,n=new R;if(!this.localRay(t).intersectPlane(e.plane,n))return;n.add(e.offset);const s=this.handleMeshes.find(r=>r.spec.id===e.id)?.spec;s&&this.onEdit?.(s.apply(n.x,n.y,n.z),!1)}endDrag(){this.dragging=null,this.controls.enabled=!0,this.renderer.domElement.style.cursor=this.hoverId?"grab":"",this.onEdit?.({},!0)}get isDragging(){return!!this.dragging}setHandlesVisible(t){this.handlesVisible=t,this.handleGroup.visible=t,t||this.setHover(null)}rebuildHandles(){this.handleGroup.clear();for(const s of this.handleMeshes)s.mesh.material.dispose();if(this.handleMeshes=[],this.handleStems&&(this.handleStems.geometry.dispose(),this.handleStems.material.dispose(),this.handleStems=null),this.handleLabel&&(this.handleLabel.material.dispose(),this.handleLabel=null),!this.params)return;const t=[],e=[],n=new Ft;for(const s of D_(this.params,this.obsDecor)){const r=new So({map:jc(s.glyph,s.color,!1),depthTest:!1,depthWrite:!1,transparent:!0}),a=new Pc(r);if(a.position.set(...s.pos),a.renderOrder=20,this.handleGroup.add(a),this.handleMeshes.push({mesh:a,spec:s}),s.stem&&s.stem[1]>.012){const[o,l,c]=s.stem;n.set(s.color),t.push(o,l,c,o,0,c),e.push(n.r,n.g,n.b,n.r,n.g,n.b)}}if(t.length){const s=new he;s.setAttribute("position",new Gt(t,3)),s.setAttribute("color",new Gt(e,3));const r=new jg(s,new Ea({vertexColors:!0,dashSize:.008,gapSize:.006,transparent:!0,opacity:.75,depthTest:!1}));r.computeLineDistances(),r.renderOrder=18,r.raycast=()=>{},this.handleStems=r,this.handleGroup.add(r)}this.paintHandles()}paintHandles(){let t=null;for(const e of this.handleMeshes){const n=e.spec.id===this.hoverId||e.spec.id===this.dragging?.id;n&&(t=e);const s=jc(e.spec.glyph,e.spec.color,n);e.mesh.material.map!==s&&(e.mesh.material.map=s,e.mesh.material.needsUpdate=!0),e.mesh.userData.boost=n?1.3:1,e.mesh.renderOrder=n?22:20}if(this.handleLabel&&(this.handleGroup.remove(this.handleLabel),this.handleLabel.material.dispose(),this.handleLabel=null),t){const{tex:e,aspect:n}=I_(t.spec.label,t.spec.color),s=new Pc(new So({map:e,depthTest:!1,depthWrite:!1,transparent:!0}));s.center.set(-.18/n-.02,.5),s.position.copy(t.mesh.position),s.userData.aspect=n,s.renderOrder=23,s.raycast=()=>{},this.handleLabel=s,this.handleGroup.add(s)}}sizeHandles(){const t=new R;let e=0;for(const{mesh:n}of this.handleMeshes){n.getWorldPosition(t);const s=this.camera.position.distanceTo(t);n.scale.setScalar(s*.042*(n.userData.boost??1)),this.handleLabel&&n.position.equals(this.handleLabel.position)&&(e=s)}if(this.handleLabel){e||(e=this.camera.position.distanceTo(this.handleLabel.getWorldPosition(t)));const n=e*.026;this.handleLabel.scale.set(n*this.handleLabel.userData.aspect,n,1),this.handleLabel.center.x=-(e*.042*.65)/(n*this.handleLabel.userData.aspect)}}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}pick(t){const e=this.renderer.domElement.getBoundingClientRect(),n=new et((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1);this.raycaster.setFromCamera(n,this.camera);const s=this.world.matrixWorld.clone().invert(),r=this.raycaster.ray.clone().applyMatrix4(s),a=new R;r.intersectPlane(this.pickPlane,a)&&this.onPick?.(a.x,a.z)}buildScenery(t,e){const n=JSON.stringify(e??{s:t.surface});if(n===this.lastDecorKey&&this.surfMesh)return;this.lastDecorKey=n,this.surfGroup.clear(),this.surfMesh=null;const s=e?.groundY??-.3,r=new St(new Zo(4,64),new ci({color:1382170,roughness:.95}));if(r.rotation.x=-Math.PI/2,r.position.y=s,r.receiveShadow=!0,this.surfGroup.add(r),!!e){if(e.type==="membrane"){const a=e.radius,o=e.depth??Math.min(.45,a*1.3),l=new St(new je(a+.004,a+.004,o,96,1,!0),new Ms({color:8003354,roughness:.25,clearcoat:1,side:Ee}));if(l.position.y=-o/2-.001,l.castShadow=!0,l.receiveShadow=!0,this.surfGroup.add(l),e.hoop){const c=new St(new Lr(a+.009,.0065,16,128),be("steel"));c.rotation.x=Math.PI/2,c.position.y=.004,c.castShadow=!0,this.surfGroup.add(c);const h=10;for(let u=0;u<h;u++){const d=u/h*Math.PI*2,p=new St(new He(.012,.05,.016),be("steel"));p.position.set((a+.012)*Math.cos(d),-.04,(a+.012)*Math.sin(d)),p.rotation.y=-d,this.surfGroup.add(p)}}for(let c=0;c<3;c++){const h=c/3*Math.PI*2+.5,u=-s-o;if(u>.01){const d=new St(new je(.006,.006,u,12),be("steel"));d.position.set((a+.015)*Math.cos(h),-o-u/2,(a+.015)*Math.sin(h)),this.surfGroup.add(d)}}}else if(e.type==="plate"){const a=new St(new He(e.w,Math.max(e.thick,.002),e.d),be(e.material));a.position.y=-Math.max(e.thick,.002)/2-5e-4,a.receiveShadow=!0,this.surfGroup.add(a)}else if(e.type==="bars"){const a=e.bars;if(a.length){const o=a[0].x-a[0].width,l=a[a.length-1].x+a[0].width;if(a[0].tongue){const h=Math.max(...a.map(p=>p.len)),u=new St(new He(l-o+.04,a[0].thick,.05),be(e.material));u.position.set((o+l)/2,-a[0].thick/2,-h/2-.025+.001),u.castShadow=!0,u.receiveShadow=!0,this.surfGroup.add(u);const d=new St(new He(l-o+.04,-s-.01,h+.06),new Ms({color:2303531,metalness:.6,roughness:.4}));d.position.set((o+l)/2,(s-.01)/2-.006,-.02),this.surfGroup.add(d)}else{for(const h of[-1,1]){const u=a.map(g=>new R(g.x,-g.thick-.012,h*g.len*.276)),d=new Vh(u.length>1?u:[u[0].clone().add(new R(-.05,0,0)),u[0].clone().add(new R(.05,0,0))]),p=new St(new Qo(d,Math.max(8,a.length*6),.008,8,!1),be("maple"));p.castShadow=!0,this.surfGroup.add(p)}if(e.resonators)for(const h of a){const u=Math.min(h.tubeLen,-s-.04),d=new St(new je(h.width*.4,h.width*.4,u,32,1,!0),new Ms({color:13146949,metalness:1,roughness:.3,side:Ee}));d.position.set(h.x,-h.thick-.03-u/2,0),d.castShadow=!0,this.surfGroup.add(d)}}}}}}setPreview(t,e,n,s=[],r=[0,0]){this.result=null,this.setTilt(r),this.buildObstacles(s),this.handGroup.clear(),this.hand=null,this.lastDecorKey="",this.buildScenery(t,n);const a=new he;a.setAttribute("position",new Te(new Float32Array(e.positions),3)),a.setIndex(new Te(e.indices,1)),a.computeVertexNormals();const o=t.surface==="membrane"?t.memMaterial:t.surface==="plate"?t.plateMaterial:t.barMaterial,l=be(o);t.surface==="membrane"&&(l.side=Ee),t.surface==="bars"&&(l.flatShading=!0),this.surfMesh=new St(a,l),this.surfMesh.receiveShadow=!0,this.surfMesh.castShadow=t.surface==="bars",t.surface==="plate"&&(this.surfMesh.position.y=2e-4),this.surfRest=null,this.surfGroup.add(this.surfMesh),this.bodyGroup.clear(),this.bodies=[]}get hasResult(){return!!this.result}setResult(t,e){this.result=t,this.buildScenery(e,t.decor);const n=t.surfMesh;this.surfMesh&&(this.surfGroup.remove(this.surfMesh),this.surfMesh.geometry.dispose());const s=new he;s.setAttribute("position",new Te(new Float32Array(n.positions),3)),s.setIndex(new Te(n.indices,1)),s.computeVertexNormals(),this.surfRest=n.positions;const r=e.surface==="membrane"?e.memMaterial:e.surface==="plate"?e.plateMaterial:e.barMaterial,a=be(r);e.surface==="membrane"&&(a.side=Ee),e.surface==="bars"&&(a.flatShading=!0),this.surfMesh=new St(s,a),this.surfMesh.receiveShadow=!0,this.surfMesh.castShadow=e.surface==="bars",e.surface==="plate"&&(this.surfMesh.position.y=2e-4),this.surfGroup.add(this.surfMesh);const o=n.visModes.length;let l=0;if(o>0){const d=n.positions.length/3,p=Math.max(1,Math.floor(t.frameCount/300)),g=Math.max(1,Math.floor(d/400));for(let _=0;_<t.frameCount;_+=p)for(let m=0;m<d;m+=g){let f=0;for(let x=0;x<o;x++)f+=n.phi[m*o+x]*t.surfFrames[_*o+x];l=Math.max(l,Math.abs(f))}}const c=e.surface==="membrane"?.012:.006;this.autoScale=l>0?Math.max(1,c/l):1,this.bodyGroup.clear(),this.bodies=[];const h=t.objects.map(d=>this.bodyGeometry(d,d.mesh)),u=t.objects.map(d=>be(d.material));for(let d=0;d<t.nBodies;d++){const p=t.bodySlot[d]??0,g=new St(h[p],u[p]);g.castShadow=!0,g.receiveShadow=!0,this.bodies.push(g),this.bodyGroup.add(g)}this.setTilt(t.tilt),this.buildObstacles(t.obstacles),this.micResGroup.clear();for(const d of t.mics??[]){if(d.kind!=="contact"||d.target==="surface")continue;const p=Gi.piezo(d.slot),g=new R(...d.pos);d.body!==void 0&&this.bodies[d.body]?(p.position.copy(g),p.quaternion.setFromUnitVectors(new R(0,1,0),g.lengthSq()>0?g.clone().normalize():new R(0,1,0)),this.bodies[d.body].add(p)):d.target==="obstacle"&&(p.position.copy(g),this.micResGroup.add(p))}if(this.handGroup.clear(),this.hand=null,t.handFrames){this.hand=new St(new Ts(.006,16,12),new ji({color:6080767,transparent:!0,opacity:.85})),this.handGroup.add(this.hand);const d=[];for(let p=0;p<t.frameCount;p+=10)t.handFrames[p*4+3]>0&&d.push(new R(t.handFrames[p*4],.003,t.handFrames[p*4+2]));d.length>1&&this.handGroup.add(new br(new he().setFromPoints(d),new jo({color:6080767,transparent:!0,opacity:.6})))}this.showTime(0)}bodyGeometry(t,e){const n=t.size/100;switch(t.shape){case"sphere":case"shell":return new Ts(n/2,48,32);case"cube":return new P_(n,n,n,4,Math.min(t.edgeRadius/1e3,n*.45));case"cylinder":case"disc":return new je(n/2,n/2,Math.max(n*t.aspect,5e-4),64);case"rod":{const s=n/Math.max(t.aspect,1)/2;return new je(s,s,n,32)}case"tube":{const s=n/Math.max(t.aspect,1)/2,r=Math.max(s-t.wall/1e3,s*.1),a=n/2,o=[new et(r,-a),new et(s,-a),new et(s,a),new et(r,a),new et(r,-a)];return new Dr(o,48)}default:{const s=new he;if(e)s.setAttribute("position",new Te(new Float32Array(e.positions),3)),s.setIndex(new Te(new Uint32Array(e.indices),1)),s.computeVertexNormals();else return new Ko(n/2,1);return s}}}setTilt(t){const e=t[0]*Math.PI/180,n=t[1]*Math.PI/180,s=new R(Math.sin(e)*Math.cos(n),-Math.cos(e),Math.sin(e)*Math.sin(n)).normalize();this.world.quaternion.setFromUnitVectors(s,new R(0,-1,0))}setObstacles(t){this.buildObstacles(t)}buildObstacles(t){this.obsGroup.clear(),this.obsDecor=t,this.params&&this.rebuildHandles();for(const e of t)if(e.type==="funnel"){const n=e.y1-e.y0,s=be(e.material);s.side=Ee;const r=new St(new je(e.rt,e.rb,n,72,1,!0),s);r.position.set(e.cx,(e.y0+e.y1)/2,e.cz),r.castShadow=!0,r.receiveShadow=!0,this.obsGroup.add(r);const a=new St(new Lr(e.rt,.002,8,72),be(e.material));a.rotation.x=Math.PI/2,a.position.set(e.cx,e.y1,e.cz),this.obsGroup.add(a);for(let o=0;o<3;o++){const l=o/3*Math.PI*2+.3,c=e.y1,h=new St(new je(.0015,.0015,c,6),be("steel"));h.position.set(e.cx+(e.rt+.004)*Math.cos(l),c/2-0,e.cz+(e.rt+.004)*Math.sin(l)),this.obsGroup.add(h)}}else if(e.type==="ramp"){const n=new St(new He(e.L,e.t,e.W),be(e.material)),s=new R(...e.u),r=new R(...e.n),a=new se().makeBasis(s,r,new R().crossVectors(s,r));n.quaternion.setFromRotationMatrix(a),n.position.set(...e.c),n.castShadow=!0,n.receiveShadow=!0,this.obsGroup.add(n)}else if(e.type==="pegs"){const n=be(e.material),s=new je(e.r,e.r,e.len,16);for(const[l,c]of e.pegs){const h=new St(s,n);h.rotation.x=Math.PI/2,h.position.set(l,c,e.z0+e.len/2),h.castShadow=!0,this.obsGroup.add(h)}const r=e.pegs.map(l=>l[0]),a=Math.max(...e.pegs.map(l=>l[1])),o=new St(new He(Math.max(...r)-Math.min(...r)+.04,a+.02,.004),new Ms({color:11065599,transparent:!0,opacity:.12,roughness:.1,transmission:.6}));o.position.set((Math.max(...r)+Math.min(...r))/2,(a+.02)/2,e.z0-.003),this.obsGroup.add(o)}else if(e.type==="wallsRound"){const n=be("maple");n.side=Ee;const s=new St(new je(e.r+e.t/2,e.r+e.t/2,e.h+.02,96,1,!0),n);s.position.y=e.h/2-.01,s.receiveShadow=!0,this.obsGroup.add(s)}else if(e.type==="wallsRect"){const n=be("maple"),s=e.h+.02;for(const[r,a,o,l]of[[e.t,2*e.hz+2*e.t,e.hx+e.t/2,0],[e.t,2*e.hz+2*e.t,-e.hx-e.t/2,0],[2*e.hx,e.t,0,e.hz+e.t/2],[2*e.hx,e.t,0,-e.hz-e.t/2]]){const c=new St(new He(r,s,a),n);c.position.set(o,e.h/2-.01,l),c.castShadow=!0,c.receiveShadow=!0,this.obsGroup.add(c)}}}showGhost(t){this.ghost.clear();const e=this.bodyGeometry(t,this.result?.objects?.[0]?.mesh??null),n=be(t.objMaterial);n.transparent=!0,n.opacity=.35,n.depthWrite=!1;const s=new St(e,n),r=t.size/100;s.position.set(t.dropX,t.height+r/2,t.dropZ),s.rotation.z=t.tilt*Math.PI/180,this.ghost.add(s);const a=new he().setFromPoints([new R(t.dropX,0,t.dropZ),new R(t.dropX,t.height,t.dropZ)]),o=new br(a,new Ea({color:16751426,dashSize:.01,gapSize:.008,transparent:!0,opacity:.6}));o.computeLineDistances(),this.ghost.add(o),this.marker.position.set(t.dropX,.002,t.dropZ),this.params={...t},this.rebuildHandles()}setGhostVisible(t){this.ghost.visible=t}static MIC_COLORS=[7328767,16743129,10354543,16765807];static piezo(t){const e=new St(new je(.006,.006,.0015,24),new ci({color:Gi.MIC_COLORS[t%4],metalness:.6,roughness:.35}));return e.renderOrder=5,e}showMics(t){this.micGroup.clear(),(t.mics??[]).forEach((e,n)=>{if(!e.on)return;const s=Gi.MIC_COLORS[n%4];if(e.kind==="contact"){if(e.target!=="surface")return;const _=Gi.piezo(n),m=Math.max(.5,e.disc)/2e3;_.scale.set(m/.006,1,m/.006),_.position.set(e.x,.0012,e.z),this.micGroup.add(_);return}const r=new R(...Su(e,t)),a=new Ie,o=new ci({color:2830134,metalness:.8,roughness:.3}),l=new ji({color:s}),c=e.pattern==="shotgun"?Math.max(.05,e.tube/100):.03,h=new St(new je(.006,.006,c,20),o);h.position.y=-c/2,a.add(h);const u=new St(new Ts(.0065,20,12),l);if(a.add(u),e.pattern==="parabolic"){const _=Math.max(.1,e.dish/200),m=_*.6,f=[];for(let M=0;M<=16;M++){const v=M/16*_;f.push(new et(v,v*v/(4*m)-m))}const x=new St(new Dr(f,40),new ci({color:s,metalness:.2,roughness:.5,side:Ee,transparent:!0,opacity:.55}));a.add(x)}a.quaternion.setFromUnitVectors(new R(0,1,0),r),a.position.set(e.x,e.y,e.z),this.micGroup.add(a);const d=Math.min(Math.hypot(e.x-t.dropX,e.y,e.z-t.dropZ),3),p=new he().setFromPoints([new R(e.x,e.y,e.z),new R(e.x,e.y,e.z).addScaledVector(r,d)]),g=new br(p,new Ea({color:s,dashSize:.012,gapSize:.01,transparent:!0,opacity:.55}));g.computeLineDistances(),this.micGroup.add(g)})}showTime(t){const e=this.result;if(!e||!e.frameCount)return;const n=Math.min(Math.max(t*e.frameRate,0),e.frameCount-1),s=Math.floor(n),r=Math.min(s+1,e.frameCount-1),a=n-s,o=e.nBodies;for(let l=0;l<o;l++){const c=(s*o+l)*7,h=(r*o+l)*7,u=e.bodyFrames,d=this.bodies[l];d.visible=t>=e.dropTimes[l]-1e-4||!0,d.position.set(u[c]+(u[h]-u[c])*a,u[c+1]+(u[h+1]-u[c+1])*a,u[c+2]+(u[h+2]-u[c+2])*a),this.q0.set(u[c+3],u[c+4],u[c+5],u[c+6]),this.q1.set(u[h+3],u[h+4],u[h+5],u[h+6]),d.quaternion.slerpQuaternions(this.q0,this.q1,a)}if(this.hand&&e.handFrames){const l=e.handFrames,c=s*4;this.hand.position.set(l[c],l[c+1],l[c+2]),this.hand.visible=l[c+3]>0}if(this.surfMesh&&this.surfRest){const l=e.surfMesh,c=l.visModes.length,h=this.surfMesh.geometry.getAttribute("position"),u=h.array,d=u.length/3,p=e.surfFrames,g=s*c,_=r*c,m=this.autoScale*this.visGain,f=new Float32Array(c);for(let v=0;v<c;v++)f[v]=(p[g+v]+(p[_+v]-p[g+v])*a)*m;const x=l.phi,M=this.surfRest;for(let v=0;v<d;v++){let D=0;const E=v*c;for(let T=0;T<c;T++)D+=x[E+T]*f[T];u[v*3+1]=M[v*3+1]+D}h.needsUpdate=!0,this.surfMesh.geometry.computeVertexNormals()}this.visScale=this.autoScale*this.visGain}frameCamera(t){let e=.4;t.surface==="membrane"?e=t.memDiameter/100:t.surface==="plate"?e=Math.min(Math.max(t.plateW,t.plateD),1.6):e=Math.max(.3,Math.min(1.4,t.barCount*(t.barWidth+t.barGap)/1e3));const n=Math.min(1.5,Math.max(t.height+t.size/100,t.obstacle==="none"?0:t.obsHeight)),s=.02+n*.45,r=Math.max(e*1.15+.25,n*1.6+.2);this.camera.position.set(r*.55,s+r*.55,r*.85),this.controls.target.set(0,s,0)}render(){this.controls.update(),this.handleGroup.visible&&this.sizeHandles(),this.renderer.render(this.scene,this.camera)}get scaleInfo(){return this.visScale}}const Hi=95;let Pa=null;function U_(){if(Pa)return Pa;const i=new Float32Array(Hi),t=Hi-1,e=.23;let n=0;for(let s=0;s<Hi;s++){const r=s-t/2,a=r===0?2*e:Math.sin(2*Math.PI*e*r)/(Math.PI*r),o=.35875-.48829*Math.cos(2*Math.PI*s/t)+.14128*Math.cos(4*Math.PI*s/t)-.01168*Math.cos(6*Math.PI*s/t);i[s]=a*o,n+=i[s]}for(let s=0;s<Hi;s++)i[s]/=n;return Pa=i,i}function Zc(i){const t=U_(),e=(Hi-1)/2,n=Math.floor(i.length/2),s=new Float32Array(n);for(let r=0;r<n;r++){const a=2*r;let o=0;const l=Math.max(0,e-a),c=Math.min(Hi,i.length+e-a);for(let h=l;h<c;h++)o+=t[h]*i[a+h-e];s[r]=o}return s}function N_(i,t,e,n){const s=[{L:i,R:t,rate:e}];let r=s[0];for(;r.rate/2>=n/4-1&&r.L.length>256;)r={L:Zc(r.L),R:Zc(r.R),rate:r.rate/2},s.push(r);return s}function nl(i,t){const e=i.length,n=i[0].length,s=4,r=new ArrayBuffer(44+n*e*s),a=new DataView(r),o=(c,h)=>{for(let u=0;u<h.length;u++)a.setUint8(c+u,h.charCodeAt(u))};o(0,"RIFF"),a.setUint32(4,36+n*e*s,!0),o(8,"WAVE"),o(12,"fmt "),a.setUint32(16,16,!0),a.setUint16(20,3,!0),a.setUint16(22,e,!0),a.setUint32(24,t,!0),a.setUint32(28,t*e*s,!0),a.setUint16(32,e*s,!0),a.setUint16(34,32,!0),o(36,"data"),a.setUint32(40,n*e*s,!0);const l=new Float32Array(r,44);for(let c=0;c<n;c++)for(let h=0;h<e;h++)l[c*e+h]=i[h][c];return new Blob([r],{type:"audio/wav"})}function il(i,t){const e=document.createElement("a");e.href=URL.createObjectURL(i),e.download=t,document.body.appendChild(e),e.click(),setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},2e3)}const F_={plSource:"take",plSpeed:1,plReverse:!1,plLoop:!1,plGain:1,grOn:!1,grSource:"take",grGain:.8,grScan:.05,grPosition:.1,grSize:220,grDensity:28,grPitch:-12,grPitchRand:0,grQuant:"off",grPosRand:.03,grSpread:.7,grReverse:.15,grShape:.8,stFactor:16,stWindow:.4,stTape:1,stRegion:!0,wpOn:!1,wpShift:12,wpFine:0,wpSpread:0,wpWindow:80,wpFb:.4,wpDamp:6e3,wpFreq:0,wpRing:0,wpRingMix:0,wpBits:24,wpDown:1,wpMix:.4,filterType:"off",filterFreq:2400,filterQ:.8,lfoRate:.1,lfoDepth:0,resOn:!1,resRoot:45,resChord:"minor 9",resQ:60,resMix:.5,delayOn:!1,delayTime:420,delayFb:.45,delayTone:3500,delayMix:.3,revOn:!0,revDecay:4.5,revDamp:.5,revPre:20,revMix:.25,master:.8},Ao={"unison/octaves":[0,12,24,36],fifths:[0,7,14,19,26],major:[0,4,7,12,16,19],minor:[0,3,7,12,15,19],"minor 9":[0,3,7,10,14,19],"major 7":[0,4,7,11,14,19],sus4:[0,5,7,12,17,19],cluster:[0,1,2,3,5,6],"harmonic series":[0,12,19,24,28,31]},O_={grOn:!1,wpOn:!1,resOn:!1,delayOn:!1,filterType:"off",lfoDepth:0,wpShift:12,wpFine:0,wpSpread:0,wpWindow:80,wpFb:0,wpDamp:6e3,wpFreq:0,wpRing:0,wpRingMix:0,wpBits:24,wpDown:1,wpMix:.4,revOn:!0,revDecay:4.5,revDamp:.5,revPre:20,revMix:.25},$c={"Clean room":{},"Shimmer cathedral (octave up loop)":{wpOn:!0,wpShift:12,wpWindow:90,wpFb:.62,wpDamp:9e3,wpMix:.45,revDecay:14,revDamp:.3,revPre:40,revMix:.55},"Down the well (octave down cascade)":{wpOn:!0,wpShift:-12,wpWindow:120,wpFb:.6,wpDamp:2200,wpMix:.55,revDecay:9,revDamp:1.2,revMix:.45},"Tritone staircase":{wpOn:!0,wpShift:6,wpWindow:70,wpFb:.72,wpDamp:7e3,wpMix:.5,delayOn:!0,delayTime:380,delayFb:.3,delayMix:.2,revDecay:6,revMix:.35},"Falling fifths spiral":{wpOn:!0,wpShift:-7,wpFreq:-1.5,wpWindow:100,wpFb:.78,wpDamp:4e3,wpMix:.55,revDecay:8,revMix:.4},"Barber-pole rise (frequency shifter)":{wpOn:!0,wpShift:0,wpWindow:60,wpFreq:5,wpFb:.86,wpDamp:8e3,wpMix:.6,revDecay:5,revMix:.3},"Inharmonic bell (freq shift down)":{wpOn:!0,wpShift:0,wpWindow:25,wpFreq:-137,wpFb:.15,wpMix:.7,revDecay:7,revMix:.35},"Robot ring mod":{wpOn:!0,wpShift:0,wpWindow:20,wpRing:220,wpRingMix:1,wpMix:1,filterType:"bandpass",filterFreq:1400,filterQ:.9,revDecay:1.5,revMix:.2},"Alien radio (ring + crusher)":{wpOn:!0,wpShift:0,wpWindow:20,wpRing:1370,wpRingMix:.85,wpBits:6,wpDown:5,wpMix:.9,filterType:"bandpass",filterFreq:1800,filterQ:2.5,lfoRate:.3,lfoDepth:1200,delayOn:!0,delayTime:230,delayFb:.55,delayTone:2500,delayMix:.35,revMix:.2},"Bitcrushed toy":{wpOn:!0,wpShift:0,wpWindow:20,wpBits:4,wpDown:10,wpMix:1,revDecay:1.2,revMix:.15},"Detuned haze (stereo chorus)":{wpOn:!0,wpShift:0,wpSpread:28,wpWindow:45,wpFb:.25,wpMix:.5,revDecay:6,revMix:.4},"Tuned comb (metallic drone)":{wpOn:!0,wpShift:0,wpWindow:9,wpFb:.93,wpDamp:12e3,wpMix:.6,revDecay:4,revMix:.3},"Frozen choir (granular fifths)":{grOn:!0,grScan:0,grSize:420,grDensity:30,grPitch:-12,grPitchRand:19,grQuant:"fifths",grPosRand:.08,grSpread:.9,grReverse:.3,grShape:1,resOn:!0,resRoot:45,resChord:"sus4",resQ:80,resMix:.45,revDecay:16,revDamp:.6,revMix:.6},"Ultrasonic slowdown drone":{grOn:!0,grScan:.01,grSize:600,grDensity:20,grPitch:-36,grPitchRand:.5,grQuant:"off",grPosRand:.02,grSpread:.8,grReverse:.5,grShape:1,wpOn:!0,wpShift:12,wpWindow:140,wpFb:.45,wpDamp:5e3,wpMix:.3,revDecay:20,revDamp:.8,revMix:.6},"Glitch swarm (granular octaves)":{grOn:!0,grScan:.2,grSize:18,grDensity:140,grPitch:0,grPitchRand:24,grQuant:"octaves",grPosRand:.4,grSpread:1,grReverse:.5,grShape:.1,wpOn:!0,wpShift:0,wpWindow:20,wpBits:8,wpDown:2,wpMix:.5,delayOn:!0,delayTime:125,delayFb:.5,delayMix:.3,revMix:.25},"Underwater wobble":{wpOn:!0,wpShift:-5,wpSpread:60,wpWindow:160,wpFb:.3,wpDamp:1500,wpMix:.7,filterType:"lowpass",filterFreq:900,filterQ:4,lfoRate:.4,lfoDepth:1800,revDecay:5,revDamp:1.5,revMix:.45},"Resonant minor 9 + long delay":{resOn:!0,resRoot:45,resChord:"minor 9",resQ:120,resMix:.6,delayOn:!0,delayTime:640,delayFb:.6,delayTone:2800,delayMix:.35,revDecay:10,revMix:.45}},Kc=i=>i.map(t=>({L:t.L.slice(),R:t.R.slice(),rate:t.rate}));class k_{ctx;srcBus;playerGain;filter;lfo;lfoGain;resDry;resWet;resBands=[];resBandGains=[];delayDry;delayWet;dL;dR;dFb;dTone;revDry;revWet;conv;masterGain;limiter;recorder;granular;warp;granGain;analyser;sources={};tape;tapeLoaded="";playId=0;playing=null;tapePos=null;grHead=0;peak=0;recChunks=[];recResolve=null;recording=!1;irTimer=0;lastIR="";onPlayerEnded=null;async init(){if(this.ctx)return;this.ctx=new AudioContext({latencyHint:"interactive",sampleRate:48e3});const t=this.ctx;await t.audioWorklet.addModule(new URL("/object-synth/assets/granular-Sb4c45Dq.js",import.meta.url)),await t.audioWorklet.addModule(new URL("/object-synth/assets/recorder-DmER26zP.js",import.meta.url)),await t.audioWorklet.addModule(new URL("/object-synth/assets/tape-IO5f-yvG.js",import.meta.url)),await t.audioWorklet.addModule(new URL("/object-synth/assets/warp-DRilSBZz.js",import.meta.url)),this.srcBus=t.createGain(),this.playerGain=t.createGain(),this.playerGain.connect(this.srcBus),this.tape=new AudioWorkletNode(t,"tape",{numberOfInputs:0,outputChannelCount:[2]}),this.tape.connect(this.playerGain),this.tape.port.onmessage=l=>{const c=l.data;!this.playing||c.id!==this.playing.id||(c.type==="pos"?this.tapePos={pos:c.pos,t:c.t,speed:c.speed}:c.type==="ended"&&(this.playing=null,this.tapePos=null,this.onPlayerEnded?.()))},this.granular=new AudioWorkletNode(t,"granular",{numberOfInputs:0,outputChannelCount:[2]}),this.granGain=t.createGain(),this.granular.connect(this.granGain),this.granGain.connect(this.srcBus),this.granular.port.onmessage=l=>{l.data.type==="head"&&(this.grHead=l.data.abs)},this.filter=t.createBiquadFilter(),this.lfo=t.createOscillator(),this.lfo.type="sine",this.lfoGain=t.createGain(),this.lfo.connect(this.lfoGain),this.lfoGain.connect(this.filter.detune),this.lfo.start(),this.warp=new AudioWorkletNode(t,"warp",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:"explicit"}),this.srcBus.connect(this.warp),this.warp.connect(this.filter);const e=this.filter;this.resDry=t.createGain(),this.resWet=t.createGain();const n=t.createGain();e.connect(this.resDry),this.resDry.connect(n);for(let l=0;l<6;l++){const c=t.createBiquadFilter();c.type="bandpass";const h=t.createGain();e.connect(c),c.connect(h),h.connect(this.resWet),this.resBands.push(c),this.resBandGains.push(h)}this.resWet.connect(n),this.delayDry=t.createGain(),this.delayWet=t.createGain();const s=t.createGain();n.connect(this.delayDry),this.delayDry.connect(s);const r=t.createGain();r.channelCount=1,r.channelCountMode="explicit",n.connect(r),this.dL=t.createDelay(3),this.dR=t.createDelay(3),this.dFb=t.createGain(),this.dTone=t.createBiquadFilter(),this.dTone.type="lowpass";const a=t.createChannelMerger(2);r.connect(this.dL),this.dL.connect(this.dR),this.dR.connect(this.dTone),this.dTone.connect(this.dFb),this.dFb.connect(this.dL),this.dL.connect(a,0,0),this.dR.connect(a,0,1),a.connect(this.delayWet),this.delayWet.connect(s),this.revDry=t.createGain(),this.revWet=t.createGain(),this.conv=t.createConvolver();const o=t.createGain();s.connect(this.revDry),this.revDry.connect(o),s.connect(this.conv),this.conv.connect(this.revWet),this.revWet.connect(o),this.masterGain=t.createGain(),this.limiter=t.createDynamicsCompressor(),this.limiter.threshold.value=-3,this.limiter.knee.value=2,this.limiter.ratio.value=20,this.limiter.attack.value=.002,this.limiter.release.value=.15,o.connect(this.masterGain),this.masterGain.connect(this.limiter),this.recorder=new AudioWorkletNode(t,"recorder",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:"explicit"}),this.limiter.connect(this.recorder),this.analyser=t.createAnalyser(),this.analyser.fftSize=2048,this.recorder.connect(this.analyser),this.analyser.connect(t.destination),this.recorder.port.onmessage=l=>{const c=l.data;if(c.type==="peak")this.peak=c.v;else if(c.type==="chunk")this.recChunks.push({L:c.L,R:c.R});else if(c.type==="done"&&this.recResolve){const h=this.recChunks.reduce((g,_)=>g+_.L.length,0),u=new Float32Array(h),d=new Float32Array(h);let p=0;for(const g of this.recChunks)u.set(g.L,p),d.set(g.R,p),p+=g.L.length;this.recResolve(nl([u,d],this.ctx.sampleRate)),this.recResolve=null,this.recChunks=[]}}}async resume(){this.ctx.state!=="running"&&await this.ctx.resume()}setSource(t,e,n,s){this.sources[t]={L:e,R:n,rate:s,mips:N_(e,n,s,this.ctx.sampleRate),ver:++this.srcVer}}srcVer=0;feedGranular(t){const e=this.sources[t];e&&this.granular.port.postMessage({type:"buffer",levels:Kc(e.mips)})}setGranular(t){this.granular?.port.postMessage({type:"params",params:t})}play(t,e){this.stop();const n=this.sources[t];if(!n)return 0;const s=t+":"+n.ver;this.tapeLoaded!==s&&(this.tape.port.postMessage({type:"levels",levels:Kc(n.mips)}),this.tapeLoaded=s);let[r,a]=e.region;a-r<.001&&(r=0,a=1),this.playerGain.gain.value=e.gain??1;const o=++this.playId;return this.playing={id:o,which:t,dur:n.L.length/n.rate},this.tapePos={pos:(e.reverse?a:r)*this.playing.dur,t:this.ctx.currentTime,speed:e.reverse?-e.speed:e.speed},this.tape.port.postMessage({type:"play",id:o,speed:e.speed,loop:e.loop,reverse:e.reverse,region:[r,a]}),this.ctx.currentTime}stop(){this.playing&&this.tape.port.postMessage({type:"stop"}),this.playing=null,this.tapePos=null}isPlaying(){return!!this.playing}playerTime(){const t=this.playing,e=this.tapePos;if(!t||!e)return null;const n=Math.min(.05,Math.max(0,this.ctx.currentTime-e.t));return{t:Math.min(t.dur,Math.max(0,e.pos+n*e.speed)),which:t.which}}setPlayerSpeed(t){this.playing&&this.tape.port.postMessage({type:"speed",speed:t})}applyFx(t,e){if(!this.ctx)return;const n=this.ctx.currentTime,s=.03,r=!e;if((r||e.startsWith("filter")||e.startsWith("lfo"))&&(this.filter.type=t.filterType==="off"?"allpass":t.filterType,t.filterType==="off"?(this.filter.frequency.setTargetAtTime(2e4,n,s),this.filter.Q.value=1e-4,this.lfoGain.gain.value=0):(this.filter.frequency.setTargetAtTime(t.filterFreq,n,s),this.filter.Q.setTargetAtTime(t.filterQ,n,s),this.lfo.frequency.setTargetAtTime(t.lfoRate,n,s),this.lfoGain.gain.setTargetAtTime(t.lfoDepth,n,s))),r||e.startsWith("res")){const a=Ao[t.resChord]??Ao.minor,o=Math.sqrt(t.resQ)*.5;for(let l=0;l<6;l++){const c=440*Math.pow(2,(t.resRoot+a[l%a.length]+(l>=a.length?12:0)-69)/12);this.resBands[l].frequency.setTargetAtTime(Math.min(c,2e4),n,s),this.resBands[l].Q.setTargetAtTime(t.resQ,n,s),this.resBandGains[l].gain.setTargetAtTime(o/Math.sqrt(1+l*.4),n,s)}this.resDry.gain.setTargetAtTime(t.resOn?1-t.resMix:1,n,s),this.resWet.gain.setTargetAtTime(t.resOn?t.resMix:0,n,s)}if((r||e.startsWith("delay"))&&(this.dL.delayTime.setTargetAtTime(t.delayTime/1e3,n,.05),this.dR.delayTime.setTargetAtTime(t.delayTime/1e3,n,.05),this.dFb.gain.setTargetAtTime(t.delayOn?t.delayFb:0,n,s),this.dTone.frequency.setTargetAtTime(t.delayTone,n,s),this.delayWet.gain.setTargetAtTime(t.delayOn?t.delayMix:0,n,s),this.delayDry.gain.setTargetAtTime(1,n,s)),r||e.startsWith("rev")){this.revWet.gain.setTargetAtTime(t.revOn?t.revMix:0,n,s),this.revDry.gain.setTargetAtTime(t.revOn?1-t.revMix*.5:1,n,s);const a=`${t.revDecay}|${t.revDamp}|${t.revPre}`;a!==this.lastIR&&(this.lastIR=a,clearTimeout(this.irTimer),this.irTimer=window.setTimeout(()=>this.conv.buffer=this.makeIR(t.revDecay,t.revDamp,t.revPre),120))}(r||e.startsWith("wp"))&&this.warp.port.postMessage({on:t.wpOn,shift:t.wpShift,fine:t.wpFine,spread:t.wpSpread,window:t.wpWindow,fb:t.wpFb,damp:t.wpDamp,freq:t.wpFreq,ring:t.wpRing,ringMix:t.wpRingMix,bits:t.wpBits,down:t.wpDown,mix:t.wpMix}),(r||e==="master")&&this.masterGain.gain.setTargetAtTime(t.master,n,s),(r||e.startsWith("gr"))&&(this.granGain.gain.setTargetAtTime(t.grOn?1:0,n,s),this.setGranular({on:t.grOn,gain:t.grGain,scan:t.grScan,sizeMs:t.grSize,density:t.grDensity,pitch:t.grPitch,pitchRand:t.grPitchRand,quant:t.grQuant,posRand:t.grPosRand,spread:t.grSpread,reverse:t.grReverse,shape:t.grShape,...e==="grPosition"?{position:t.grPosition}:{}})),(r||e==="plGain")&&this.playerGain.gain.setTargetAtTime(t.plGain,n,s)}makeIR(t,e,n){const s=this.ctx.sampleRate,r=Math.round(n/1e3*s),a=r+Math.round(Math.min(t*1.3,30)*s),o=this.ctx.createBuffer(2,a,s);for(let l=0;l<2;l++){const c=o.getChannelData(l);let h=0,u=1234+l*777;for(let d=r;d<a;d++){const p=(d-r)/s;u=u*1664525+1013904223>>>0;const g=u/2147483648-1,_=Math.exp(-6.9078*p/t),m=16e3*Math.exp(-p*e*6/t)+300,f=Math.exp(-2*Math.PI*m/s);h=(1-f)*g+f*h;const x=p<.08?1+2*Math.exp(-p*60)*(g>.7?1:0):1;c[d]=h*_*x}}return o}startRecording(){this.recChunks=[],this.recording=!0,this.recorder.port.postMessage("start")}stopRecording(){return this.recording=!1,new Promise(t=>{this.recResolve=t,this.recorder.port.postMessage("stop")})}}function Jc(i,t){let e=i;if(t<1){const r=.45*t,a=Math.exp(-2*Math.PI*r);e=new Float32Array(i);for(let o=0;o<2;o++){let l=0;for(let c=0;c<e.length;c++)l=(1-a)*e[c]+a*l,e[c]=l;l=0;for(let c=e.length-1;c>=0;c--)l=(1-a)*e[c]+a*l,e[c]=l}}const n=Math.max(1,Math.floor(e.length*t)),s=new Float32Array(n);for(let r=0;r<n;r++){const a=r/t,o=Math.floor(a),l=a-o,c=e[o]??0,h=e[o+1]??0;s[r]=c+(h-c)*l}return s}function Yh(i,t){try{const e=localStorage.getItem(i);if(e)return{...t,...JSON.parse(e)}}catch{}return{...t}}function Ls(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}const ot=Yh("os.params.v1",pu);ot.mics=fu(ot.mics);try{const i=JSON.parse(localStorage.getItem("os.params.v1")??"{}");i.obstacle&&i.obsX===void 0&&(ot.obsX=ot.dropX,ot.obsZ=ot.dropZ,ot.obsDir=Zh(ot.dropX,ot.dropZ))}catch{}function Zh(i,t){return Math.hypot(i,t)<.02?0:Math.round(Math.atan2(-t,-i)*180/Math.PI)}function $h(i){return i.obstacle&&i.obstacle!=="none"&&ot.obstacle==="none"?{obsX:ot.dropX,obsZ:ot.dropZ,obsDir:Zh(ot.dropX,ot.dropZ),...i}:i}const ie=Yh("os.fx.v1",F_),Bt=new k_,Ot=i=>document.getElementById(i),Yt=new Gi(Ot("viewport")),un=new Vu(Ot("wave"));let Wn=null,Kh=null,ye=null,Vn=null,we=48e3,ys=[],bs=null,fi=!1,Ir=Ur(),Ro=Ur();function Ur(){const i=new Worker(new URL("/object-synth/assets/sim.worker-Po-f_JaF.js",import.meta.url),{type:"module"});return i.onmessage=B_,i}function Ue(i,t){Ot("progBar").style.width=`${Math.round(i*100)}%`,Ot("progText").textContent=t}let Pe=null,z_=0,As=null;function B_(i){const t=i.data;if(t.type==="progress"){if(t.info==="stretching"){Ue(t.f,`stretching ${Math.round(t.f*100)}%`);return}if(!Pe||t.id!==Pe.id)return;t.tag==="full"&&(Pe.previewDone||!Pe.preview)?Ue(t.f,`${Pe.preview?"full quality":"simulating"} ${Math.round(t.f*100)}%`):t.tag==="preview"&&!Pe.previewDone&&Ue(t.f,`preview ${Math.round(t.f*100)}%`)}else if(t.type==="result"){if(!Pe||t.id!==Pe.id)return;G_(t.result,t.tag==="preview")}else if(t.type==="stretched")W_(t);else if(t.type==="error"){if(t.tag==="preview"){console.warn("preview failed:",t.message);return}sl(),Pe=null,Ue(0,"error: "+t.message),console.error(t.message)}}function sl(){fi=!1,Ot("btnDrop").disabled=!1,Ot("btnCancel").hidden=!0}async function Jh(){if(Pe&&tu(!0),fi)return;await Is(),fi=!0,Ot("btnDrop").disabled=!0,Ot("btnCancel").hidden=!1,Ue(0,"building model…");const i={...ot},t=Ot("quickPreview").checked,e={...i,sampleRate:48e3,maxModes:Math.min(i.maxModes,160),fmax:Math.min(i.fmax,16e3),quality:Math.min(i.quality,.5)},n=t&&(i.sampleRate>48e3||i.maxModes>160||i.fmax>16e3),s=Ot("takeMode").value;Pe={id:++z_,mode:s,params:i,preview:n,previewDone:!1,start:performance.now(),base:ye&&s!=="replace"?{L:ye,R:Vn,rate:we,marks:ys.slice()}:null},As=null,Ir.postMessage({type:"simulate",params:i,id:Pe.id,tag:"full"}),n&&Ro.postMessage({type:"simulate",params:e,id:Pe.id,tag:"preview"})}function G_(i,t){const e=Pe;if(t)e.previewDone=!0,Ot("btnDrop").disabled=!1,fi=!1;else if(sl(),Pe=null,e.preview&&$n&&Bt.isPlaying()){As=i,Sr=e,Ue(1,"full quality ready (applies after replay)");return}Qh(i,e,t)}let Sr=null;function H_(){if(As&&Sr){const i=As,t=Sr;As=null,Sr=null,Qh(i,t,!1)}}function Qh(i,t,e){Wn=i,Kh=t.params,Yt.setResult(i,t.params),Yt.setGhostVisible(!1),Bt.setSource("sim",i.left,i.right,i.sampleRate);const n=t.base;if(!n)ye=i.left,Vn=i.right,we=i.sampleRate,ys=i.dropTimes.slice();else{we=n.rate;let l=i.left,c=i.right;if(i.sampleRate!==we){const h=we/i.sampleRate;l=Jc(l,h),c=Jc(c,h)}if(t.mode==="append"){const h=n.L.length,u=new Float32Array(h+l.length),d=new Float32Array(h+l.length);u.set(n.L),u.set(l,h),d.set(n.R),d.set(c,h),ys=n.marks.concat(i.dropTimes.map(p=>p+h/we)),ye=u,Vn=d}else{const h=Math.max(n.L.length,l.length),u=new Float32Array(h),d=new Float32Array(h);u.set(n.L),d.set(n.R);for(let g=0;g<l.length;g++)u[g]+=l[g],d[g]+=c[g];let p=0;for(let g=0;g<h;g++)p=Math.max(p,Math.abs(u[g]),Math.abs(d[g]));if(p>.95){const g=.89/p;for(let _=0;_<h;_++)u[_]*=g,d[_]*=g}ys=n.marks.concat(i.dropTimes),ye=u,Vn=d}}Bt.setSource("take",ye,Vn,we),un.setAudio(ye,Vn,we,ys),ie.grSource==="take"&&Bt.feedGranular("take"),is();const s=i.stats,r=s.wallSeconds,a=i.left.length/i.sampleRate;Ot("takeInfo").textContent=`${(ye.length/we).toFixed(2)} s · ${we/1e3} kHz · 32-bit float${e?" · PREVIEW":""}`;const o=(s.bodyHits?` · ${s.bodyHits} object hits`:"")+(s.obsHits?` · ${s.obsHits} obstacle hits`:"");Ot("stats").innerHTML=`${s.modes} surface modes (lowest ${s.lowestHz.toFixed(1)} Hz) · ${s.contacts} impacts${o}<br>object modes: ${s.objectModes.slice(0,5).map(l=>l>=1e3?(l/1e3).toFixed(1)+"k":l).join(", ")}${s.objectModes.length>5?"…":""} · max ${s.maxSubsteps} substeps<br>${a.toFixed(2)} s ${e?"previewed":"simulated"} in ${r.toFixed(1)} s (${(a/r).toFixed(2)}× realtime)`,e?Ue(0,"preview ready · rendering full quality…"):Ue(1,`done · ${a.toFixed(2)} s`),Ot("autoPlay").checked&&(e||!t.preview)&&rl()}function tu(i=!1){Ir.terminate(),Ir=Ur(),Ro.terminate(),Ro=Ur(),Pe=null,sl(),i||Ue(0,"cancelled")}async function Is(){Bt.ctx||(await Bt.init(),Bt.applyFx(ie),Bt.onPlayerEnded=()=>{$n=!1,Hr(),H_()}),await Bt.resume()}let $n=!1;async function rl(){if(!Wn)return;await Is(),Yt.hasResult||Yt.setResult(Wn,Kh),Yt.setGhostVisible(!1);const i=parseFloat(Ot("replaySpeed").value);Bt.play("sim",{speed:i,loop:!1,reverse:!1,region:[0,1],gain:1}),$n=!0,Hr()}function is(){const[i,t]=un.region;ie.grSource==="take"?Bt.setGranular({regionStart:i,regionEnd:t<i+.001?1:t}):Bt.setGranular({regionStart:0,regionEnd:1})}async function eu(){await Is();const i=ie.plSource;if(!Bt.sources[i]){Ue(0,i==="stretched"?"render a stretch first":"no take yet");return}const t=i==="take"?un.region:[0,1];Bt.play(i,{speed:ie.plSpeed,loop:ie.plLoop,reverse:ie.plReverse,region:t,gain:ie.plGain}),$n=!1,Hr()}function al(){Bt.stop(),$n=!1,Hr()}function Hr(){const i=document.getElementById("btnPlay");i&&i.classList.toggle("on",Bt.isPlaying()&&!$n),Ot("btnReplay").classList.toggle("on",$n)}async function V_(i){if(!ye||fi){Ue(0,"no take to stretch");return}await Is(),fi=!0,i.disabled=!0;let t=ye,e=Vn;if(ie.stRegion){const[n,s]=un.region;if(s-n>.001&&s-n<.999){const r=Math.floor(n*t.length),a=Math.floor(s*t.length);t=t.slice(r,a),e=e.slice(r,a)}}Ue(0,"stretching…"),Ir.postMessage({type:"stretch",L:t.slice(),R:e.slice(),rate:we,outRate:Bt.ctx.sampleRate,tape:ie.stTape,stretch:ie.stFactor,windowSec:ie.stWindow,maxSeconds:600,seed:Math.floor(Math.random()*1e9)}),Co=i}let Co=null;function W_(i){fi=!1,Co&&(Co.disabled=!1),bs={L:i.L,R:i.R,rate:i.rate},Bt.setSource("stretched",i.L,i.R,i.rate),ie.grSource==="stretched"&&(Bt.feedGranular("stretched"),is());const t=i.L.length/i.rate;Ue(1,`stretched ×${i.stretch.toFixed(1)} → ${t.toFixed(1)} s`);const e=document.getElementById("stretchInfo");e&&(e.textContent=`Stretched buffer: ${t.toFixed(1)} s (×${i.stretch.toFixed(1)}). Play it in Player or feed it to Granular.`),ie.plSource="stretched",en.refreshAll(),eu()}const ze=i=>i.surface==="membrane",ki=i=>i.surface==="plate",fn=i=>i.surface==="bars",X_=i=>["cylinder","disc","rod","tube"].includes(i.shape),Yi=i=>i.map(t=>[t,Rs[t].name]);let Qc=0;const q_=new Set(["surface","memDiameter","memTension","memMaterial","memThickness","memAir","memHoop","memShell","memDepth","memBottom","snares","plateW","plateD","plateThickness","plateMaterial","barCount","barScale","barRoot","barNotes","barMaterial","barTuning","barThickness","barWidth","barGap","resonators","resTune","maxModes","fmax","sampleRate","decay","hfDamp","memGlide","resQ","resMix","obstacle","obsX","obsZ","obsDir","obsHeight","obsSize","obsAngle","obsMaterial","walls","wallHeight","tiltAngle","tiltDir","dropX","dropZ","size","bSize","cSize","bOn","cOn","drag","dragDir","dragLength"]);function Us(i){Ls("os.params.v1",ot),Ns(),q_.has(i)&&ol(["surface","memDiameter","plateW","plateD","barCount","barWidth","barGap"].includes(i)),Yt.showGhost(ot),Yt.showMics(ot),Yt.setGhostVisible(!0)}function nu(i){const t=Math.max(ot.size,ot.bOn?ot.bSize:0,ot.cOn?ot.cSize:0)/100;let e;if(i.kind==="membrane")e={kind:"round",r:ot.memDiameter/200+(ot.memHoop?.02:.004)};else if(i.kind==="plate")e={kind:"rect",hx:ot.plateW/2,hz:ot.plateD/2};else{const n=i;e={kind:"rect",hx:Math.max(...n.bars.map(s=>Math.abs(s.x)))+n.width/2+.01,hz:Math.max(...n.bars.map(s=>s.len))/2+.01}}return Cu(ot,{surfTop:0,extent:e,maxObjD:t,fmax:2e4}).map(n=>n.decor)}let Po=null;function ol(i=!1){clearTimeout(Qc),Qc=window.setTimeout(()=>{try{const t={...ot,maxModes:Math.min(ot.maxModes,160),fmax:Math.min(ot.fmax,8e3),snares:!1},e=Gu(t);Po=e,Yt.setPreview(ot,e.visual(),e.decor(),nu(e),[ot.tiltAngle,ot.tiltDir]),i&&Yt.frameCamera(ot),Yt.showGhost(ot)}catch(t){console.warn(t)}},180)}function _i(i){Object.assign(ot,i),Ze.refreshAll(),Ns(),Ls("os.params.v1",ot),ol(!0),Yt.showGhost(ot),Yt.showMics(ot),Yt.setGhostVisible(!0)}function j_(i,t){const e={shape:"Shape",size:"Size",aspect:"Aspect",wall:"Wall",edgeRadius:"EdgeRadius",roughness:"Roughness",objMaterial:"Material"},n={[i+"On"]:!0};for(const[s,r]of Object.entries(t))e[s]&&(n[i+e[s]]=r);_i(n)}const iu=[["sphere","Sphere (solid)"],["shell","Hollow sphere"],["cube","Cube"],["cylinder","Cylinder / puck"],["disc","Disc / coin"],["rod","Rod"],["tube","Tube"],["rock","Rock (irregular)"]],Ze=new Nr(Ot("left"),ot,Us),su=Object.keys(Uo);Ze.addSection({title:"Scene",controls:[{type:"preset",label:"Scene",options:Object.keys(Ml),onPick:i=>{const{rig:t,...e}=Ml[i];_i({...mu,...e}),t&&Io[t]&&au(t)}},{type:"note",text:"A scene sets the surface, objects, drop and obstacles together; the later ones also pick a microphone rig. Clear keeps the surface and object A and removes everything else."}]});Ze.addSection({title:"Object A",controls:[{type:"preset",label:"Object",options:su,onPick:i=>_i(Uo[i])},{key:"shape",label:"Shape",type:"select",options:iu},{key:"objMaterial",label:"Material",type:"select",options:Yi(ih)},{key:"size",label:"Size",type:"range",min:.3,max:40,log:!0,unit:"cm",digits:2},{key:"aspect",label:"Aspect (L/⌀)",type:"range",min:.03,max:40,log:!0,digits:2,show:X_},{key:"wall",label:"Wall",type:"range",min:.1,max:10,log:!0,unit:"mm",show:i=>i.shape==="shell"||i.shape==="tube"},{key:"edgeRadius",label:"Edge radius",type:"range",min:.1,max:10,log:!0,unit:"mm",show:i=>i.shape!=="sphere"&&i.shape!=="shell"},{key:"roughness",label:"Irregularity",type:"range",min:0,max:1,show:i=>i.shape==="rock"},{key:"objRing",label:"Object ring",type:"range",min:-40,max:20,step:.5,unit:"dB",digits:1},{key:"click",label:"Impact click",type:"range",min:-40,max:20,step:.5,unit:"dB",digits:1},{key:"objFem",label:"Vibration analysis",type:"toggle"},{type:"note",text:i=>{const t=Rs[i.objMaterial];return(t?`${t.name}: E ${(t.E/1e9).toFixed(t.E<1e9?3:0)} GPa, ρ ${t.rho} kg/m³, restitution ${t.e}. `:"")+(["cube","rock","cylinder"].includes(i.shape)&&i.objFem?"Tones from a voxel FEM analysis of the actual shape.":"")}}]});for(const i of["b","c"]){const t=i.toUpperCase(),e=s=>!!s[i+"On"],n=s=>s[i+"Shape"];Ze.addSection({title:`Object ${t}`,enableKey:`${i}On`,closed:!e(ot),controls:[{type:"preset",label:"Object",options:su,onPick:s=>j_(i,Uo[s])},{key:`${i}Shape`,label:"Shape",type:"select",options:iu},{key:`${i}Material`,label:"Material",type:"select",options:Yi(ih)},{key:`${i}Size`,label:"Size",type:"range",min:.3,max:40,log:!0,unit:"cm",digits:2},{key:`${i}Aspect`,label:"Aspect (L/⌀)",type:"range",min:.03,max:40,log:!0,digits:2,show:s=>["cylinder","disc","rod","tube"].includes(n(s))},{key:`${i}Wall`,label:"Wall",type:"range",min:.1,max:10,log:!0,unit:"mm",show:s=>n(s)==="shell"||n(s)==="tube"},{key:`${i}EdgeRadius`,label:"Edge radius",type:"range",min:.1,max:10,log:!0,unit:"mm",show:s=>n(s)!=="sphere"&&n(s)!=="shell"},{key:`${i}Roughness`,label:"Irregularity",type:"range",min:0,max:1,show:s=>n(s)==="rock"}]})}Ze.addSection({title:"Drop",controls:[{type:"preset",label:"Release",options:Object.keys(bl),onPick:i=>_i(bl[i])},{key:"count",label:"Count (A)",type:"range",min:1,max:24,step:1},{key:"bCount",label:"Count (B)",type:"range",min:1,max:24,step:1,show:i=>i.bOn},{key:"cCount",label:"Count (C)",type:"range",min:1,max:24,step:1,show:i=>i.cOn},{key:"height",label:"Height",type:"range",min:.005,max:3,log:!0,unit:"m",digits:3},{key:"dropX",label:"Position X",type:"range",min:-.6,max:.6,step:.001,unit:"m",digits:3},{key:"dropZ",label:"Position Z",type:"range",min:-.6,max:.6,step:.001,unit:"m",digits:3},{key:"randomOrient",label:"Random orient.",type:"toggle"},{key:"tilt",label:"Tilt",type:"range",min:0,max:90,step:.5,unit:"°",digits:1,show:i=>!i.randomOrient},{key:"spin",label:"Spin",type:"range",min:0,max:60,unit:"rad/s",digits:1},{key:"toss",label:"Toss speed",type:"range",min:0,max:3,unit:"m/s",digits:2},{key:"tossDir",label:"Toss direction",type:"range",min:-180,max:180,step:1,unit:"°",show:i=>i.toss>0},{key:"interval",label:"Interval",type:"range",min:.02,max:3,log:!0,unit:"s"},{key:"scatter",label:"Scatter",type:"range",min:0,max:.4,unit:"m",digits:3},{key:"seed",label:"Seed",type:"range",min:1,max:999,step:1},{type:"buttons",buttons:[{label:"🎲 New seed",onClick:()=>{ot.seed=1+Math.floor(Math.random()*998),Ze.refreshAll(),Us("seed")}}]}]});Ze.addSection({title:"Collisions & obstacles",closed:ot.obstacle==="none"&&!ot.walls,controls:[{type:"preset",label:"Obstacles",options:Object.keys(yl),onPick:i=>_i($h(yl[i]))},{key:"collide",label:"Objects collide",type:"toggle"},{key:"obstacle",label:"Obstacle",type:"select",options:[["none","None"],["funnel","Funnel"],["ramp","Ramp"],["pegs","Peg field"]]},{key:"obsX",label:"Position X",type:"range",min:-.8,max:.8,step:.001,unit:"m",digits:3,show:i=>i.obstacle!=="none"},{key:"obsZ",label:"Position Z",type:"range",min:-.8,max:.8,step:.001,unit:"m",digits:3,show:i=>i.obstacle!=="none"},{key:"obsDir",label:"Downhill dir.",type:"range",min:-180,max:180,step:1,unit:"°",show:i=>i.obstacle==="ramp"},{key:"obsMaterial",label:"Material",type:"select",options:Yi(["steel","brass","aluminium","glass","maple","plastic"]),show:i=>i.obstacle!=="none"},{key:"obsHeight",label:"Height",type:"range",min:.05,max:.8,unit:"m",digits:3,show:i=>i.obstacle==="funnel"||i.obstacle==="pegs"},{key:"obsSize",label:"Size",type:"range",min:.03,max:.3,unit:"m",digits:3,show:i=>i.obstacle!=="none"},{key:"obsAngle",label:"Angle",type:"range",min:4,max:70,unit:"°",show:i=>i.obstacle==="funnel"||i.obstacle==="ramp"},{key:"obsRing",label:"Obstacle ring",type:"range",min:-40,max:12,unit:"dB",digits:1,show:i=>i.obstacle!=="none"},{key:"walls",label:"Tray walls",type:"toggle"},{key:"wallHeight",label:"Wall height",type:"range",min:.01,max:.2,unit:"m",digits:3,show:i=>i.walls},{type:"note",text:i=>(i.obstacle==="funnel"?"Objects dropped into the funnel rattle down it and meet at the opening.":i.obstacle==="ramp"?"Position is the ramp's top end; it runs downhill along its direction.":i.obstacle==="pegs"?"Objects bounce down through the pegs (a Galton board) and scatter.":"")+(i.obstacle!=="none"?" Drag the white handle in the 3D view to move it; the drop point moves separately.":"")}]});Ze.addSection({title:"Surface",controls:[{type:"preset",label:"Surface",options:Object.keys(xl),onPick:i=>_i(xl[i])},{key:"surface",label:"Type",type:"select",options:[["membrane","Membrane (drum skin)"],["plate","Plate / floor"],["bars","Bars / tongues"]]},{key:"memMaterial",label:"Skin",type:"select",options:Yi(Au),show:ze},{key:"memDiameter",label:"Diameter",type:"range",min:10,max:100,unit:"cm",digits:1,show:ze},{key:"memTension",label:"Tension",type:"range",min:100,max:2e4,log:!0,unit:"N/m",show:ze},{key:"memThickness",label:"Thickness",type:"range",min:.05,max:1,log:!0,unit:"mm",show:ze},{key:"memAir",label:"Air loading",type:"range",min:0,max:3,show:ze},{key:"memGlide",label:"Pitch glide",type:"range",min:0,max:5,show:ze},{key:"memHoop",label:"Rim / hoop",type:"toggle",show:ze},{key:"memShell",label:"Closed shell",type:"toggle",show:ze},{key:"memDepth",label:"Shell depth",type:"range",min:5,max:80,unit:"cm",show:i=>ze(i)&&i.memShell},{key:"memBottom",label:"Bottom head",type:"toggle",show:i=>ze(i)&&i.memShell},{key:"memBottomTension",label:"Bottom tension",type:"range",min:200,max:2e4,log:!0,unit:"N/m",show:i=>ze(i)&&i.memShell&&i.memBottom},{key:"snares",label:"Snares",type:"toggle",show:i=>ze(i)&&i.memShell&&i.memBottom},{key:"snareTension",label:"Snare tension",type:"range",min:.3,max:15,log:!0,unit:"N",show:i=>ze(i)&&i.memShell&&i.memBottom&&i.snares},{type:"note",text:i=>{const t=Rs[i.memMaterial].rho*i.memThickness/1e3,e=Math.sqrt(i.memTension/t);return`wave speed ${e.toFixed(0)} m/s · ideal (0,1) mode ${(2.405*e/(2*Math.PI*i.memDiameter/200)).toFixed(1)} Hz before air loading`+(i.memShell&&i.memBottom?" · the enclosed air couples both heads":"")},show:ze},{key:"plateMaterial",label:"Material",type:"select",options:Yi(Tu),show:ki},{key:"plateW",label:"Width",type:"range",min:.1,max:4,log:!0,unit:"m",show:ki},{key:"plateD",label:"Depth",type:"range",min:.1,max:4,log:!0,unit:"m",show:ki},{key:"plateThickness",label:"Thickness",type:"range",min:.3,max:200,log:!0,unit:"mm",show:ki},{key:"plateNonlin",label:"Stretching (bloom)",type:"range",min:0,max:5,show:ki},{key:"plateCurve",label:"Curvature (gong)",type:"range",min:0,max:10,show:ki},{key:"barTuning",label:"Bar type",type:"select",options:[["marimba","Marimba (1:4:10)"],["xylophone","Xylophone (1:3)"],["uniform","Untuned bar (1:2.76:5.4)"],["tongue","Tongue / kalimba (clamped)"]],show:fn},{key:"barMaterial",label:"Material",type:"select",options:Yi(Eu),show:fn},{key:"barCount",label:"Bars",type:"range",min:1,max:36,step:1,show:fn},{key:"barScale",label:"Scale",type:"select",options:Object.keys(Da),show:fn},{key:"barRoot",label:"Root note",type:"range",min:24,max:96,step:1,fmt:Do,show:fn},{key:"barNotes",label:"Notes (MIDI)",type:"text",show:i=>i.surface==="bars"&&i.barScale==="custom"},{key:"barThickness",label:"Thickness",type:"range",min:1,max:40,unit:"mm",show:fn},{key:"barWidth",label:"Width",type:"range",min:10,max:90,unit:"mm",step:1,show:fn},{key:"barGap",label:"Gap",type:"range",min:1,max:40,unit:"mm",step:1,show:fn},{key:"resonators",label:"Resonators",type:"toggle",show:fn},{key:"resTune",label:"Res. tuning",type:"range",min:-200,max:200,step:1,unit:"¢",show:i=>i.surface==="bars"&&i.resonators},{key:"resQ",label:"Res. Q",type:"range",min:3,max:300,log:!0,show:i=>i.surface==="bars"&&i.resonators},{key:"resMix",label:"Res. level",type:"range",min:0,max:3,show:i=>i.surface==="bars"&&i.resonators},{type:"note",text:i=>"Notes: "+eh(i).slice(0,i.barCount).map(Do).join(" "),show:fn},{key:"decay",label:"Decay (T60)",type:"range",min:.05,max:20,log:!0,unit:"s"},{key:"hfDamp",label:"HF damping",type:"range",min:0,max:2}]});const Y_=[["omni","Omni"],["cardioid","Cardioid"],["supercardioid","Supercardioid"],["hypercardioid","Hypercardioid"],["figure8","Figure-8"],["shotgun","Shotgun (interference tube)"],["parabolic","Parabolic dish"]],En=i=>i.kind!=="contact",gs=i=>i.kind==="contact",th=i=>20*Math.log10(i);let hi=null;const ll=[],ru={micPreset:"—"};function au(i){const t=Io[i];t&&(t.forEach((e,n)=>{Object.keys(e).some(s=>s!=="on")?Object.assign(ot.mics[n],_s,e):Object.assign(ot.mics[n],e)}),ru.micPreset=i,ou.refreshAll(),ll.forEach(e=>e.refreshAll()),cl())}const ou=new Nr(Ot("left"),ru,(i,t)=>au(t));ou.addSection({title:"Microphones",closed:!1,controls:[{key:"micPreset",label:"Rig",type:"select",options:["—",...Object.keys(Io)]},{type:"note",text:"Up to four mics, mixed to stereo. Air mics hear the surface (Rayleigh integral), the objects and obstacles with real distance, delay and polar pattern; contact mics read vibration. Turn the gain up for quiet or distant sources: the preamp hisses and saturates like a real one."}]});function cl(){Ls("os.params.v1",ot),Yt.showMics(ot)}ot.mics.forEach((i,t)=>{const e=new Nr(Ot("left"),i,()=>cl());ll.push(e);const n=s=>{hi=hi===t?null:t,s.textContent=hi===t?"… click the surface":"📍 Place on surface",Ue(0,hi===t?`click the surface to place mic ${t+1}`:"")};e.addSection({title:`Mic ${t+1}`,enableKey:"on",closed:!i.on,controls:[{key:"kind",label:"Type",type:"select",options:[["air","Air microphone"],["contact","Contact mic (piezo)"]]},{key:"pattern",label:"Pattern",type:"select",options:Y_,show:En},{key:"tube",label:"Tube length",type:"range",min:10,max:80,unit:"cm",show:s=>En(s)&&s.pattern==="shotgun"},{key:"dish",label:"Dish ⌀",type:"range",min:20,max:120,unit:"cm",show:s=>En(s)&&s.pattern==="parabolic"},{key:"x",label:"Position X",type:"range",min:-2,max:2,step:.001,unit:"m",digits:3},{key:"y",label:"Height",type:"range",min:-1,max:3,step:.001,unit:"m",digits:3,show:En},{key:"z",label:"Position Z",type:"range",min:-2,max:8,step:.001,unit:"m",digits:3},{key:"aim",label:"Aim at",type:"select",options:[["drop","Drop point"],["centre","Surface centre"],["manual","Manual"]],show:En},{key:"az",label:"Azimuth",type:"range",min:-180,max:180,step:1,unit:"°",show:s=>En(s)&&s.aim==="manual"},{key:"el",label:"Elevation",type:"range",min:-90,max:90,step:1,unit:"°",show:s=>En(s)&&s.aim==="manual"},{key:"target",label:"Mounted on",type:"select",options:[["surface","Surface"],["obstacle","Obstacle"],["a","Object A"],["b","Object B"],["c","Object C"]],show:gs},{key:"body",label:"Which object",type:"range",min:1,max:24,step:1,show:s=>gs(s)&&["a","b","c"].includes(s.target)},{key:"disc",label:"Piezo ⌀",type:"range",min:3,max:50,unit:"mm",show:gs},{type:"buttons",buttons:[{label:"📍 Place on surface",onClick:n}],show:s=>En(s)||s.target==="surface"},{key:"gain",label:"Preamp gain",type:"range",min:-20,max:100,step:.5,unit:"dB",digits:1},{key:"noise",label:"Self-noise",type:"range",min:-10,max:60,step:.5,unit:"dB SPL",digits:1,show:En},{key:"noise",label:"Noise floor",type:"range",min:-40,max:40,step:.5,unit:"dB re 1 mm/s²",digits:1,show:gs},{key:"hpf",label:"Low cut",type:"range",min:0,max:1e3,step:1,unit:"Hz"},{key:"clip",label:"Preamp saturates",type:"toggle"},{key:"pan",label:"Pan",type:"range",min:-1,max:1,step:.01},{key:"level",label:"Fader",type:"range",min:-40,max:12,step:.5,unit:"dB",digits:1},{type:"note",text:s=>{if(gs(s)){const l=bu*Math.pow(10,-s.gain/20);return`0 dBFS = ${l>=100?l.toFixed(0):l.toPrecision(2)} m/s² (${(l/9.81).toPrecision(2)} g) · noise at ${th(.001*Math.pow(10,s.noise/20)/l).toFixed(0)} dBFS · senses acceleration normal to the mount`+(["a","b","c"].includes(s.target)?", including the jolt of every impact":"")}const r=th(yu*Math.pow(10,-s.gain/20)/2e-5),a=Math.hypot(s.x-ot.dropX,s.y,s.z-ot.dropZ),o=s.pattern==="shotgun"?` · narrows above ${(343/(2*s.tube/100)).toFixed(0)} Hz`:s.pattern==="parabolic"?` · beam narrows and gain rises above ${(343/(s.dish/100)).toFixed(0)} Hz (up to +30 dB)`:"";return`0 dBFS = ${r.toFixed(0)} dB SPL · self-noise at ${(s.noise-r).toFixed(0)} dBFS · ${a.toFixed(2)} m from the drop (${(a/.343).toFixed(1)} ms)${o}`}}]})});Ze.addSection({title:"Friction & scraping",closed:!ot.drag&&!ot.tiltAngle,controls:[{key:"surfTexture",label:"Surface rough.",type:"range",min:0,max:20,unit:"µm",digits:2},{key:"objTexture",label:"Object rough.",type:"range",min:0,max:20,unit:"µm",digits:2},{key:"grain",label:"Grain size",type:"range",min:.05,max:5,log:!0,unit:"mm",digits:2},{key:"squeak",label:"Squeak (stick-slip)",type:"range",min:0,max:2},{key:"frictionDrive",label:"Friction drive",type:"range",min:0,max:1,show:i=>i.surface!=="membrane"},{key:"tiltAngle",label:"Surface tilt",type:"range",min:0,max:30,unit:"°",digits:1},{key:"tiltDir",label:"Downhill dir.",type:"range",min:-180,max:180,step:1,unit:"°",show:i=>i.tiltAngle>0},{key:"drag",label:"Drag object A",type:"toggle"},{key:"dragSpeed",label:"Drag speed",type:"range",min:.005,max:1.5,log:!0,unit:"m/s",digits:3,show:i=>i.drag},{key:"dragPressure",label:"Pressure",type:"range",min:0,max:30,unit:"N",show:i=>i.drag},{key:"dragLength",label:"Distance",type:"range",min:.01,max:1,unit:"m",digits:3,show:i=>i.drag},{key:"dragDir",label:"Direction",type:"range",min:-180,max:180,step:1,unit:"°",show:i=>i.drag},{key:"dragStart",label:"Start",type:"range",min:0,max:3,unit:"s",show:i=>i.drag},{type:"note",text:"Sliding or rolling over microscopic bumps makes scraping and rolling noise: the pitch follows speed ÷ grain size, and bumps smaller than the contact patch are smoothed out. Squeak adds static friction for stick-slip."}]});Ze.addSection({title:"World & simulation",controls:[{type:"preset",label:"Gravity",options:Object.keys(Sl),onPick:i=>_i({gravity:Sl[i]})},{key:"gravity",label:"Gravity",type:"range",min:.1,max:40,log:!0,unit:"m/s²"},{key:"airDrag",label:"Air drag",type:"range",min:0,max:20},{key:"sampleRate",label:"Sample rate",type:"select",options:[["48000","48 kHz"],["96000","96 kHz"],["192000","192 kHz"],["384000","384 kHz"]]},{key:"fmax",label:"Highest mode",type:"range",min:2e3,max:16e4,log:!0,unit:"Hz"},{key:"maxModes",label:"Mode budget",type:"range",min:32,max:2e3,step:1,log:!0},{key:"quality",label:"Contact res.",type:"range",min:.5,max:8,log:!0,digits:2},{key:"duration",label:"Max duration",type:"range",min:.5,max:30,unit:"s",digits:1},{type:"note",text:i=>`Rendered at ${i.sampleRate/1e3} kHz / 32-bit float. Modes up to ${Math.round(Math.min(i.fmax,.45*i.sampleRate)/1e3)} kHz are simulated; content above 20 kHz becomes audible when slowed ×${Math.max(1,Math.round(Math.min(i.fmax,.45*i.sampleRate)/2e4))}+.`}]});const en=new Nr(Ot("right"),ie,i=>{Ls("os.fx.v1",ie),Bt.ctx&&(i==="grSource"&&(Bt.feedGranular(ie.grSource),is()),i==="plSpeed"&&Bt.setPlayerSpeed(ie.plSpeed),Bt.applyFx(ie,i))});en.addSection({title:"Sound presets",cls:"sect-audio",controls:[{type:"preset",label:"Effects",options:Object.keys($c),onPick:i=>Z_($c[i])},{type:"note",text:"Sets warp, granular, filter, resonator, delay and reverb together. Player and stretch settings are kept."}]});function Z_(i){const t=ie.grSource;Object.assign(ie,O_,i),en.refreshAll(),Ls("os.fx.v1",ie),Bt.ctx&&(ie.grSource!==t&&(Bt.feedGranular(ie.grSource),is()),Bt.applyFx(ie))}en.addSection({title:"Player",badge:"tape-style varispeed",cls:"sect-audio",controls:[{key:"plSource",label:"Source",type:"select",options:[["take","Take (selection)"],["stretched","Stretched buffer"]]},{key:"plSpeed",label:"Speed",type:"range",min:1/64,max:4,log:!0,fmt:i=>i<1?`1/${(1/i).toFixed(i<.1?0:1)}×`:`${i.toFixed(2)}×`},{key:"plReverse",label:"Reverse",type:"toggle"},{key:"plLoop",label:"Loop",type:"toggle"},{key:"plGain",label:"Level",type:"range",min:0,max:2},{type:"buttons",buttons:[{label:"▶ Play",id:"btnPlay",onClick:eu},{label:"■ Stop",onClick:al}]},{type:"note",text:"Slowing a 192 kHz take by ¼ pitches 20–80 kHz content into the audible range."}]});en.addSection({title:"Granular",enableKey:"grOn",badge:"stretch / freeze",cls:"sect-audio",controls:[{key:"grSource",label:"Source",type:"select",options:[["take","Take (selection)"],["stretched","Stretched buffer"]]},{key:"grScan",label:"Scan speed",type:"range",min:-1,max:1,step:.001,digits:3,fmt:i=>Math.abs(i)<.001?"freeze":`${i.toFixed(3)} (×${(1/Math.abs(i)).toFixed(0)})`},{key:"grPosition",label:"Position",type:"range",min:0,max:1,step:.001,digits:3},{key:"grSize",label:"Grain size",type:"range",min:5,max:2e3,log:!0,unit:"ms",step:1},{key:"grDensity",label:"Density",type:"range",min:1,max:300,log:!0,unit:"/s"},{key:"grPitch",label:"Pitch",type:"range",min:-48,max:24,step:.1,unit:"st",digits:1},{key:"grPitchRand",label:"Pitch random",type:"range",min:0,max:24,unit:"st",digits:1},{key:"grQuant",label:"Pitch quantize",type:"select",options:["off","semitones","octaves","fifths"]},{key:"grPosRand",label:"Position jitter",type:"range",min:0,max:2,log:!1,unit:"s",digits:3},{key:"grSpread",label:"Stereo spread",type:"range",min:0,max:1},{key:"grReverse",label:"Reverse prob.",type:"range",min:0,max:1},{key:"grShape",label:"Envelope",type:"range",min:.02,max:1},{key:"grGain",label:"Level",type:"range",min:0,max:2}]});en.addSection({title:"Spectral stretch",badge:"PaulStretch",cls:"sect-audio",controls:[{key:"stFactor",label:"Stretch",type:"range",min:1.5,max:400,log:!0,fmt:i=>`×${i.toFixed(i<10?1:0)}`},{key:"stWindow",label:"Window",type:"range",min:.02,max:3,log:!0,unit:"s",digits:3},{key:"stTape",label:"Tape speed",type:"range",min:1/32,max:2,log:!0,fmt:i=>i<1?`1/${(1/i).toFixed(1)}×`:`${i.toFixed(2)}×`},{key:"stRegion",label:"Selection only",type:"toggle"},{type:"buttons",buttons:[{label:"⟿ Render stretch",onClick:i=>V_(i)},{label:"Export stretched",onClick:()=>{bs&&il(nl([bs.L,bs.R],bs.rate),`stretched-${Date.now()}.wav`)}}]},{type:"note",text:"Tape speed pitches the take down before stretching (reveals ultrasonic partials). Long windows give smooth drones; short windows keep texture."}]});document.querySelector("#right .section:last-child .sb").insertAdjacentHTML("beforeend",'<div class="note" id="stretchInfo"></div>');en.addSection({title:"Warp",enableKey:"wpOn",badge:"pitch / freq shift",cls:"sect-audio",closed:!ie.wpOn,controls:[{key:"wpShift",label:"Pitch shift",type:"range",min:-24,max:24,step:1,unit:"st",digits:0},{key:"wpFine",label:"Fine",type:"range",min:-100,max:100,step:1,unit:"¢",digits:0},{key:"wpSpread",label:"Stereo detune",type:"range",min:0,max:100,step:1,unit:"¢",digits:0},{key:"wpWindow",label:"Window",type:"range",min:3,max:300,log:!0,unit:"ms",digits:1},{key:"wpFreq",label:"Freq. shift",type:"range",min:-1e3,max:1e3,step:.1,unit:"Hz",digits:1,fmt:i=>`${i>0?"+":""}${Math.abs(i)<10?i.toFixed(1):i.toFixed(0)} Hz`},{key:"wpFb",label:"Feedback",type:"range",min:0,max:.97},{key:"wpDamp",label:"Loop tone",type:"range",min:200,max:2e4,log:!0,unit:"Hz"},{key:"wpRing",label:"Ring mod",type:"range",min:0,max:5e3,step:1,unit:"Hz"},{key:"wpRingMix",label:"Ring depth",type:"range",min:0,max:1},{key:"wpBits",label:"Bits",type:"range",min:1,max:24,step:1,fmt:i=>i>=24?"off":`${i} bit`},{key:"wpDown",label:"Downsample",type:"range",min:1,max:64,step:1,log:!0,fmt:i=>i<=1?"off":`÷${Math.round(i)}`},{key:"wpMix",label:"Mix",type:"range",min:0,max:1},{type:"note",text:"Pitch and frequency shift run inside a feedback loop: each echo is shifted again, so an octave up shimmers and a small frequency shift spirals forever (barber-pole). With 0 st shift the loop is a comb tuned by the window. Ring mod and crusher colour the wet signal."}]});en.addSection({title:"Filter",cls:"sect-audio",closed:!0,controls:[{key:"filterType",label:"Type",type:"select",options:["off","lowpass","highpass","bandpass","notch","peaking"]},{key:"filterFreq",label:"Cutoff",type:"range",min:20,max:2e4,log:!0,unit:"Hz"},{key:"filterQ",label:"Resonance",type:"range",min:.1,max:30,log:!0},{key:"lfoRate",label:"Sweep rate",type:"range",min:.01,max:10,log:!0,unit:"Hz"},{key:"lfoDepth",label:"Sweep depth",type:"range",min:0,max:4800,step:10,unit:"¢"}]});en.addSection({title:"Resonator chord",enableKey:"resOn",cls:"sect-audio",closed:!0,controls:[{key:"resRoot",label:"Root",type:"range",min:24,max:84,step:1,fmt:Do},{key:"resChord",label:"Chord",type:"select",options:Object.keys(Ao)},{key:"resQ",label:"Q",type:"range",min:2,max:400,log:!0},{key:"resMix",label:"Mix",type:"range",min:0,max:1}]});en.addSection({title:"Delay",enableKey:"delayOn",cls:"sect-audio",closed:!0,controls:[{key:"delayTime",label:"Time",type:"range",min:10,max:2500,log:!0,unit:"ms",step:1},{key:"delayFb",label:"Feedback",type:"range",min:0,max:.97},{key:"delayTone",label:"Tone",type:"range",min:300,max:18e3,log:!0,unit:"Hz"},{key:"delayMix",label:"Mix",type:"range",min:0,max:1}]});en.addSection({title:"Reverb",enableKey:"revOn",cls:"sect-audio",controls:[{key:"revDecay",label:"Decay",type:"range",min:.3,max:30,log:!0,unit:"s"},{key:"revDamp",label:"Damping",type:"range",min:0,max:2},{key:"revPre",label:"Pre-delay",type:"range",min:0,max:250,unit:"ms",step:1},{key:"revMix",label:"Mix",type:"range",min:0,max:1}]});en.addSection({title:"Master & record",cls:"sect-audio",controls:[{key:"master",label:"Volume",type:"range",min:0,max:1.5},{type:"buttons",buttons:[{label:"● Record output",id:"btnRec",cls:"rec",onClick:i=>$_(i)}]},{type:"note",text:"Records everything you hear (post-FX) as a 32-bit float WAV."}]});document.querySelector("#right .section:last-child .sb").insertAdjacentHTML("beforeend",'<div class="meter"><div id="meterBar"></div></div><div class="recinfo" id="recInfo"></div>');let lu=0;async function $_(i){if(await Is(),!Bt.recording)Bt.startRecording(),lu=performance.now(),i.classList.add("active"),i.textContent="■ Stop recording";else{i.classList.remove("active"),i.textContent="● Record output";const t=await Bt.stopRecording();il(t,`object-synth-${new Date().toISOString().replace(/[:.]/g,"-")}.wav`),Ot("recInfo").textContent=""}}function Do(i){const t=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],e=Math.round(i),n=Math.round((i-e)*100);return`${t[(e%12+12)%12]}${Math.floor(e/12)-1}${n?(n>0?"+":"")+n+"¢":""}`}Ot("btnDrop").addEventListener("click",Jh);Ot("btnCancel").addEventListener("click",()=>tu());Ot("btnReplay").addEventListener("click",()=>$n?al():rl());Ot("visGain").addEventListener("input",i=>{Yt.visGain=Math.pow(10,+i.target.value-1)});Ot("btnSelAll").addEventListener("click",()=>{un.region=[0,1],un.draw(),is()});Ot("btnExportTake").addEventListener("click",()=>{ye&&il(nl([ye,Vn],we),`take-${we/1e3}k-${Date.now()}.wav`)});document.querySelectorAll("#viewMode button").forEach(i=>i.addEventListener("click",()=>{document.querySelectorAll("#viewMode button").forEach(t=>t.classList.remove("on")),i.classList.add("on"),un.setMode(i.dataset.v)}));un.onRegion=()=>is();Yt.onPick=(i,t)=>{if(hi!==null){const e=ot.mics[hi];e.x=Math.round(i*1e3)/1e3,e.z=Math.round(t*1e3)/1e3,hi=null,ll.forEach(n=>n.refreshAll()),document.querySelectorAll("#left button").forEach(n=>{n.textContent==="… click the surface"&&(n.textContent="📍 Place on surface")}),Ue(0,""),cl();return}ot.dropX=Math.round(i*1e3)/1e3,ot.dropZ=Math.round(t*1e3)/1e3,Ze.refreshAll(),Us("dropX")};const K_=Ot("viewHint").textContent??"";Yt.onHover=i=>{Ot("viewHint").textContent=i??K_};Yt.onEdit=(i,t)=>{if(Object.assign(ot,i),Ze.refreshAll(),t){Us("dropX");return}if(Po)try{Yt.setObstacles(nu(Po))}catch(e){console.warn(e)}Yt.showGhost(ot),Yt.setGhostVisible(!0)};function hl(i){Object.assign(ot,i),Ze.refreshAll(),Us(Object.keys(i)[0])}function Ns(){document.querySelectorAll("#toolObstacle button").forEach(i=>i.classList.toggle("on",i.dataset.v===ot.obstacle)),Ot("toolWalls").classList.toggle("on",ot.walls),Ot("toolScrape").classList.toggle("on",ot.drag),Ot("toolHandles").classList.toggle("on",Yt.handlesVisible)}document.querySelectorAll("#toolObstacle button").forEach(i=>i.addEventListener("click",()=>{const t=i.dataset.v,e=$h({obstacle:t});(t==="funnel"||t==="pegs")&&ot.height<ot.obsHeight+.05&&(e.height=Math.round((ot.obsHeight+.1)*1e3)/1e3),hl(e)}));Ot("toolWalls").addEventListener("click",()=>hl({walls:!ot.walls}));Ot("toolScrape").addEventListener("click",()=>hl({drag:!ot.drag}));Ot("toolHandles").addEventListener("click",()=>{Yt.setHandlesVisible(!Yt.handlesVisible),Ns()});Ot("toolFrame").addEventListener("click",()=>Yt.frameCamera(ot));Ns();window.addEventListener("keydown",i=>{const t=i.target.tagName;t==="INPUT"&&i.target.type==="text"||t!=="SELECT"&&(i.code==="Space"?(i.preventDefault(),Jh()):i.key==="r"||i.key==="R"?rl():i.key==="Escape"?al():(i.key==="h"||i.key==="H")&&(Yt.setHandlesVisible(!Yt.handlesVisible),Ns()))});function cu(){requestAnimationFrame(cu);const i=Bt.ctx?Bt.playerTime():null;i&&i.which==="sim"&&Wn&&(Yt.showTime(i.t),Ot("timeReadout").textContent=`${i.t.toFixed(3)} s`);const t=[];if(i&&i.which==="take"&&ye&&t.push({pos:i.t/(ye.length/we),color:"#ffffff"}),i&&i.which==="sim"&&ye&&Wn){const n=(ye.length-Wn.left.length*(we/Wn.sampleRate))/we,s=Ot("takeMode").value==="append";t.push({pos:((s?n:0)+i.t)/(ye.length/we),color:"#ffffff"})}if(ie.grOn&&ie.grSource==="take"&&ye&&t.push({pos:Bt.grHead,color:"#5cc8ff"}),JSON.stringify(t)!==JSON.stringify(un.heads)&&(un.heads=t,un.draw()),Bt.ctx){const n=Bt.peak;Ot("meterBar").style.width=`${Math.min(100,Math.max(0,(20*Math.log10(n+1e-6)+60)/60*100))}%`,Bt.recording&&(Ot("recInfo").textContent=`recording ${((performance.now()-lu)/1e3).toFixed(1)} s`)}Yt.render()}ol(!0);Yt.showGhost(ot);Yt.showMics(ot);requestAnimationFrame(cu);window.__os={scene:Yt,engine:Bt,get result(){return Wn},params:ot};
