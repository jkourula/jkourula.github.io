(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ms={on:!1,kind:"air",pattern:"omni",x:0,y:.3,z:.2,aim:"drop",az:0,el:-45,tube:30,dish:50,target:"surface",body:1,disc:20,gain:12,noise:12,hpf:0,clip:!0,pan:0,level:0};function zo(){return[{...Ms,on:!0,x:-.12,pan:-.8},{...Ms,on:!0,x:.12,pan:.8},{...Ms,pattern:"shotgun",x:0,y:.6,z:1.6,gain:30},{...Ms,kind:"contact",x:.08,y:0,z:.05,gain:6,noise:0}]}const Bo={"Spaced omni pair (AB)":zo().map((i,t)=>t<2?i:{on:!1}),"XY cardioids, close":[{on:!0,kind:"air",pattern:"cardioid",x:-.01,y:.12,z:.1,aim:"manual",az:-135,el:-40,gain:0,pan:-1,hpf:0},{on:!0,kind:"air",pattern:"cardioid",x:.01,y:.12,z:.1,aim:"manual",az:-45,el:-40,gain:0,pan:1,hpf:0},{on:!1},{on:!1}],"Shotgun from 2 m (high gain)":[{on:!0,kind:"air",pattern:"shotgun",x:0,y:.8,z:2,aim:"drop",tube:40,gain:30,noise:10,hpf:60,pan:0},{on:!1},{on:!1},{on:!1}],"Parabolic dish from 6 m":[{on:!0,kind:"air",pattern:"parabolic",x:0,y:1.5,z:6,aim:"drop",dish:60,gain:12,noise:14,hpf:120,pan:0},{on:!1},{on:!1},{on:!1}],"Contact mics: surface + object A":[{on:!0,kind:"contact",target:"surface",x:.08,z:.05,disc:20,gain:6,noise:0,pan:-.6},{on:!0,kind:"contact",target:"a",body:1,disc:10,gain:0,noise:0,pan:.6},{on:!1},{on:!1}],"Close mic + contact + far shotgun":[{on:!0,kind:"air",pattern:"hypercardioid",x:.06,y:.06,z:.08,aim:"drop",gain:0,pan:-.5},{on:!0,kind:"contact",target:"surface",x:-.1,z:-.05,disc:20,gain:6,noise:0,pan:.5},{on:!0,kind:"air",pattern:"shotgun",x:0,y:.8,z:2,aim:"drop",tube:40,gain:30,hpf:60,pan:0,level:-6},{on:!1}],"Blumlein figure-8 pair":[{on:!0,kind:"air",pattern:"figure8",x:0,y:.35,z:.35,aim:"manual",az:-135,el:-45,gain:6,pan:-1},{on:!0,kind:"air",pattern:"figure8",x:0,y:.35,z:.35,aim:"manual",az:-45,el:-45,gain:6,pan:1},{on:!1},{on:!1}],"ORTF cardioids at 50 cm":[{on:!0,kind:"air",pattern:"cardioid",x:-.085,y:.4,z:.3,aim:"drop",gain:6,pan:-.9},{on:!0,kind:"air",pattern:"cardioid",x:.085,y:.4,z:.3,aim:"drop",gain:6,pan:.9},{on:!1},{on:!1}],"Under the surface (omni below)":[{on:!0,kind:"air",pattern:"omni",x:-.05,y:-.15,z:.03,aim:"centre",gain:6,pan:-.5},{on:!0,kind:"air",pattern:"omni",x:.05,y:-.15,z:-.03,aim:"centre",gain:6,pan:.5},{on:!1},{on:!1}],"Grazing boundary mic":[{on:!0,kind:"air",pattern:"omni",x:.18,y:.004,z:.12,aim:"drop",gain:6,noise:8,pan:0},{on:!1},{on:!1},{on:!1}],"Ultrasonic close mic (for slowdown)":[{on:!0,kind:"air",pattern:"omni",x:.03,y:.04,z:.03,aim:"drop",gain:-6,noise:0,hpf:0,clip:!1,pan:-.3},{on:!0,kind:"air",pattern:"hypercardioid",x:-.04,y:.05,z:.02,aim:"drop",gain:-6,noise:0,hpf:0,clip:!1,pan:.3},{on:!1},{on:!1}],"Distant room pair (4 m, hissy)":[{on:!0,kind:"air",pattern:"omni",x:-1,y:1.6,z:4,aim:"drop",gain:34,noise:18,hpf:40,pan:-1},{on:!0,kind:"air",pattern:"omni",x:1,y:1.6,z:4,aim:"drop",gain:34,noise:18,hpf:40,pan:1},{on:!1},{on:!1}],"Two parabolic dishes, wide":[{on:!0,kind:"air",pattern:"parabolic",x:-2.5,y:1.2,z:4,aim:"drop",dish:50,gain:12,noise:14,hpf:150,pan:-1},{on:!0,kind:"air",pattern:"parabolic",x:2.5,y:1.2,z:4,aim:"drop",dish:80,gain:12,noise:14,hpf:100,pan:1},{on:!1},{on:!1}],"Four corners (folded to stereo)":[{on:!0,kind:"air",pattern:"omni",x:-.4,y:.2,z:-.3,aim:"centre",gain:12,pan:-1},{on:!0,kind:"air",pattern:"omni",x:.4,y:.2,z:-.3,aim:"centre",gain:12,pan:1},{on:!0,kind:"air",pattern:"cardioid",x:-.4,y:.2,z:.3,aim:"centre",gain:12,pan:-.4},{on:!0,kind:"air",pattern:"cardioid",x:.4,y:.2,z:.3,aim:"centre",gain:12,pan:.4}],"Piezos on objects A, B, C":[{on:!0,kind:"contact",target:"a",body:1,disc:10,gain:0,noise:0,pan:-.8},{on:!0,kind:"contact",target:"b",body:1,disc:10,gain:0,noise:0,pan:0},{on:!0,kind:"contact",target:"c",body:1,disc:10,gain:0,noise:0,pan:.8},{on:!1}],"Piezo on obstacle + surface":[{on:!0,kind:"contact",target:"obstacle",disc:15,gain:6,noise:0,pan:-.7},{on:!0,kind:"contact",target:"surface",x:.1,z:.06,disc:25,gain:6,noise:0,pan:.7},{on:!0,kind:"air",pattern:"omni",x:0,y:.5,z:.3,aim:"drop",gain:6,pan:0,level:-8},{on:!1}],"Cranked piezo (saturating)":[{on:!0,kind:"contact",target:"surface",x:.06,z:-.04,disc:8,gain:40,noise:6,hpf:180,clip:!0,pan:-.3},{on:!0,kind:"contact",target:"a",body:1,disc:8,gain:30,noise:6,hpf:180,clip:!0,pan:.3},{on:!1},{on:!1}]};function wu(i){return zo().map((e,n)=>({...e,...i?.[n]??{}}))}const Tu={shape:"sphere",size:2.5,aspect:1,wall:1,edgeRadius:1,roughness:.4,objMaterial:"steel",objRing:0,click:0,objFem:!0,objTexture:.5,bOn:!1,bShape:"cube",bSize:1.5,bAspect:1,bWall:1,bEdgeRadius:1.5,bRoughness:.4,bMaterial:"maple",bCount:3,cOn:!1,cShape:"rock",cSize:2,cAspect:1,cWall:1,cEdgeRadius:1,cRoughness:.6,cMaterial:"granite",cCount:3,collide:!0,obstacle:"none",obsX:0,obsZ:0,obsDir:0,obsHeight:.25,obsSize:.12,obsAngle:35,obsMaterial:"steel",obsRing:-6,walls:!1,wallHeight:.06,surfTexture:1,grain:.6,squeak:0,frictionDrive:.5,tiltAngle:0,tiltDir:0,drag:!1,dragSpeed:.25,dragPressure:2,dragLength:.25,dragDir:0,dragStart:.3,height:.4,dropX:.03,dropZ:.02,tilt:15,randomOrient:!0,spin:2,toss:0,tossDir:0,count:1,interval:.6,scatter:.05,seed:1,gravity:9.81,airDrag:1,surface:"membrane",memDiameter:35,memTension:2500,memMaterial:"mylar",memThickness:.19,memAir:1,memGlide:1,memHoop:!0,memShell:!0,memDepth:35,memBottom:!0,memBottomTension:2e3,snares:!1,snareTension:4,plateW:1.2,plateD:.9,plateThickness:18,plateMaterial:"pine",plateNonlin:1,plateCurve:0,barCount:12,barScale:"pentatonic",barRoot:60,barNotes:"60 62 64 67 69 72",barMaterial:"rosewood",barTuning:"marimba",barThickness:20,barWidth:45,barGap:8,resonators:!0,resTune:0,resQ:40,resMix:1,decay:1.5,hfDamp:.9,mics:zo(),sampleRate:192e3,duration:8,maxModes:480,fmax:24e3,quality:1},za={chromatic:[0,1,2,3,4,5,6,7,8,9,10,11],major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],pentatonic:[0,2,4,7,9],"minor pentatonic":[0,3,5,7,10],"whole tone":[0,2,4,6,8,10],hirajoshi:[0,2,3,7,8],pelog:[0,1,3,7,8],"harmonic series":[],custom:[]};function lh(i){if(i.barScale==="custom"){const n=i.barNotes.split(/[\s,]+/).map(Number).filter(s=>isFinite(s)&&s>0);return n.length?n:[i.barRoot]}if(i.barScale==="harmonic series"){const n=[];for(let s=1;n.length<i.barCount;s++)n.push(i.barRoot+12*Math.log2(s));return n}const t=za[i.barScale]??za.chromatic,e=[];for(let n=0;e.length<i.barCount;n++)e.push(i.barRoot+12*Math.floor(n/t.length)+t[n%t.length]);return e}const El={"Floor tom":{surface:"membrane",memDiameter:40,memTension:2200,memMaterial:"mylar",memThickness:.25,memAir:1,memGlide:1,decay:1.6,hfDamp:.9,memHoop:!0},"Snare-ish (tight)":{surface:"membrane",memDiameter:35,memTension:9e3,memMaterial:"mylar",memThickness:.19,memAir:1,memGlide:.6,decay:.7,hfDamp:.7,memHoop:!0},Timpani:{surface:"membrane",memDiameter:70,memTension:4500,memMaterial:"calfskin",memThickness:.35,memAir:1.6,memGlide:1,decay:3.5,hfDamp:1.1,memHoop:!0},"Frame drum (slack)":{surface:"membrane",memDiameter:50,memTension:500,memMaterial:"calfskin",memThickness:.3,memAir:1.2,memGlide:2,decay:.9,hfDamp:.8,memHoop:!0},Marimba:{surface:"bars",barMaterial:"rosewood",barTuning:"marimba",barRoot:57,barScale:"pentatonic",barCount:12,barThickness:22,barWidth:50,barGap:10,resonators:!0,resQ:40,resMix:1,decay:1.4,hfDamp:1.2},Xylophone:{surface:"bars",barMaterial:"rosewood",barTuning:"xylophone",barRoot:72,barScale:"major",barCount:14,barThickness:22,barWidth:38,barGap:8,resonators:!0,resQ:30,resMix:.7,decay:.8,hfDamp:1},Vibraphone:{surface:"bars",barMaterial:"aluminium",barTuning:"marimba",barRoot:53,barScale:"whole tone",barCount:12,barThickness:13,barWidth:50,barGap:10,resonators:!0,resQ:60,resMix:.8,decay:6,hfDamp:1.1},"Steel tongue drum":{surface:"bars",barMaterial:"steel",barTuning:"tongue",barRoot:62,barScale:"hirajoshi",barCount:9,barThickness:3,barWidth:30,barGap:6,resonators:!0,resQ:15,resMix:.5,decay:4,hfDamp:1},"Wood plank tongues":{surface:"bars",barMaterial:"maple",barTuning:"uniform",barRoot:48,barScale:"harmonic series",barCount:10,barThickness:25,barWidth:60,barGap:12,resonators:!1,decay:.7,hfDamp:1},"Wooden floor":{surface:"plate",plateMaterial:"pine",plateW:2.4,plateD:1.8,plateThickness:22,decay:.35,hfDamp:.6},"Concrete slab":{surface:"plate",plateMaterial:"concrete",plateW:3,plateD:3,plateThickness:120,decay:.15,hfDamp:.5},"Steel sheet (thunder)":{surface:"plate",plateMaterial:"steel",plateW:1.2,plateD:.8,plateThickness:.8,decay:6,hfDamp:.5},"Glass pane":{surface:"plate",plateMaterial:"glass",plateW:.6,plateD:.45,plateThickness:5,decay:2.5,hfDamp:.7},"Granite tabletop":{surface:"plate",plateMaterial:"granite",plateW:1,plateD:.6,plateThickness:30,decay:1.2,hfDamp:.6},"Snare drum":{surface:"membrane",memDiameter:35,memTension:7e3,memMaterial:"mylar",memThickness:.19,memAir:1,memGlide:.6,decay:.8,hfDamp:.7,memHoop:!0,memShell:!0,memDepth:14,memBottom:!0,memBottomTension:9e3,snares:!0,snareTension:3},"Gong (shallow shell)":{surface:"plate",plateMaterial:"brass",plateW:.7,plateD:.7,plateThickness:1.5,decay:9,hfDamp:.4,plateNonlin:1,plateCurve:3},"Thunder sheet (nonlinear)":{surface:"plate",plateMaterial:"steel",plateW:1.4,plateD:.9,plateThickness:.5,decay:7,hfDamp:.45,plateNonlin:2,plateCurve:.5}},Au={bOn:!1,cOn:!1,collide:!0,count:1,interval:.6,scatter:.05,height:.4,dropX:0,dropZ:0,toss:0,tossDir:0,spin:2,randomOrient:!0,tilt:15,obstacle:"none",walls:!1,drag:!1,squeak:0,tiltAngle:0,tiltDir:0,surfTexture:1,objTexture:.5,plateCurve:0,plateNonlin:1,gravity:9.81,airDrag:1},wl={"Clear (empty scene)":{},"Marbles through a funnel onto a marimba":{surface:"bars",barMaterial:"rosewood",barTuning:"marimba",barRoot:57,barScale:"pentatonic",barCount:12,barThickness:22,barWidth:50,barGap:10,resonators:!0,decay:1.4,hfDamp:1.2,shape:"sphere",size:1.6,objMaterial:"glass",count:10,interval:.05,scatter:.03,height:.4,dropX:0,dropZ:.03,obstacle:"funnel",obsX:0,obsZ:.03,obsSize:.07,obsHeight:.22,obsAngle:35,obsMaterial:"steel",obsRing:-6,bOn:!1,cOn:!1,drag:!1,tiltAngle:0,walls:!1},"Dice and bearings through pegs onto glass":{surface:"plate",plateMaterial:"glass",plateW:.6,plateD:.45,plateThickness:5,decay:2.5,hfDamp:.7,plateNonlin:1,plateCurve:0,shape:"cube",size:1.5,edgeRadius:2,objMaterial:"maple",count:4,bOn:!0,bShape:"sphere",bSize:1.2,bMaterial:"steel",bCount:4,cOn:!1,interval:.12,scatter:.04,dropX:0,dropZ:0,obstacle:"pegs",obsX:0,obsZ:0,obsHeight:.25,obsSize:.1,obsMaterial:"brass",obsRing:-3,walls:!0,wallHeight:.05,drag:!1,tiltAngle:0},"Marbles rolling down a tilted marimba":{surface:"bars",barMaterial:"rosewood",barTuning:"marimba",barRoot:55,barScale:"major",barCount:14,barThickness:22,barWidth:48,barGap:6,resonators:!0,decay:1.4,hfDamp:1.2,shape:"sphere",size:1.6,objMaterial:"glass",count:5,interval:.5,scatter:.01,height:.08,dropX:-.3,dropZ:.04,obstacle:"ramp",obsX:-.3,obsZ:.04,obsDir:0,obsSize:.06,obsAngle:18,tiltAngle:5,tiltDir:0,bOn:!1,cOn:!1,drag:!1,walls:!1},"Stone scraped across a steel sheet":{surface:"plate",plateMaterial:"steel",plateW:1.2,plateD:.8,plateThickness:.8,decay:6,hfDamp:.5,plateNonlin:1,plateCurve:0,shape:"rock",size:4,roughness:.3,edgeRadius:3,objMaterial:"granite",count:1,bOn:!1,cOn:!1,drag:!0,dragSpeed:.25,dragPressure:4,dragLength:.35,dragDir:0,dragStart:.3,surfTexture:3,objTexture:2,grain:.8,squeak:0,frictionDrive:.6,obstacle:"none",tiltAngle:0,walls:!1,dropX:-.15,dropZ:0},"Glass rubbed on glass (squeak)":{surface:"plate",plateMaterial:"glass",plateW:.6,plateD:.45,plateThickness:5,decay:2.5,hfDamp:.6,plateNonlin:1,plateCurve:0,shape:"cylinder",size:4,aspect:.5,edgeRadius:1,objMaterial:"glass",count:1,bOn:!1,cOn:!1,drag:!0,dragSpeed:.04,dragPressure:5,dragLength:.08,dragDir:30,dragStart:.2,surfTexture:.2,objTexture:.2,squeak:1,frictionDrive:.8,randomOrient:!1,tilt:0,obstacle:"none",tiltAngle:0,walls:!1,dropX:-.04,dropZ:-.02},"Bead rain on a snare drum":{surface:"membrane",memDiameter:35,memTension:7e3,memMaterial:"mylar",memThickness:.19,memAir:1,memGlide:.6,decay:.8,hfDamp:.7,memHoop:!0,memShell:!0,memDepth:14,memBottom:!0,memBottomTension:9e3,snares:!0,snareTension:3,shape:"sphere",size:.45,objMaterial:"plastic",count:24,interval:.03,scatter:.08,height:.5,dropX:0,dropZ:0,bOn:!1,cOn:!1,obstacle:"none",drag:!1,tiltAngle:0,walls:!1},"Coin spun onto a glass pane":{surface:"plate",plateMaterial:"glass",plateW:.6,plateD:.45,plateThickness:5,decay:2.5,hfDamp:.7,shape:"disc",size:2.4,aspect:.08,edgeRadius:.3,objMaterial:"brass",height:.08,randomOrient:!1,tilt:70,spin:30,dropX:.02,dropZ:0},"Dice tossed into a wooden tray":{surface:"plate",plateMaterial:"pine",plateW:.5,plateD:.35,plateThickness:12,decay:.5,hfDamp:.6,shape:"cube",size:1.6,edgeRadius:2,objMaterial:"maple",count:3,interval:.05,scatter:.02,height:.25,toss:.8,tossDir:0,spin:15,dropX:-.15,dropZ:0,walls:!0,wallHeight:.05},"Pebbles on a steel tongue drum":{surface:"bars",barMaterial:"steel",barTuning:"tongue",barRoot:62,barScale:"hirajoshi",barCount:9,barThickness:3,barWidth:30,barGap:6,resonators:!0,resQ:15,resMix:.5,decay:4,hfDamp:1,shape:"rock",size:1.2,roughness:.5,edgeRadius:1.5,objMaterial:"granite",count:6,interval:.35,scatter:.05,height:.25},"Ping-pong balls on timpani":{surface:"membrane",memDiameter:70,memTension:4500,memMaterial:"calfskin",memThickness:.35,memAir:1.6,memGlide:1,decay:3.5,hfDamp:1.1,memHoop:!0,memShell:!0,memDepth:50,memBottom:!1,shape:"shell",size:4,wall:.4,objMaterial:"celluloid",count:3,interval:.7,scatter:.1,height:.6},"Bearings and glass beads in a funnel over a gong":{surface:"plate",plateMaterial:"brass",plateW:.7,plateD:.7,plateThickness:1.5,decay:9,hfDamp:.4,plateNonlin:1,plateCurve:3,shape:"sphere",size:1.2,objMaterial:"steel",count:6,bOn:!0,bShape:"sphere",bSize:.8,bMaterial:"glass",bCount:6,interval:.06,scatter:.03,height:.4,obstacle:"funnel",obsX:0,obsZ:0,obsSize:.08,obsHeight:.25,obsAngle:30,obsMaterial:"steel",obsRing:-10},"Steel rod dropped on concrete":{surface:"plate",plateMaterial:"concrete",plateW:3,plateD:3,plateThickness:120,decay:.15,hfDamp:.5,shape:"rod",size:25,aspect:25,edgeRadius:1,objMaterial:"steel",randomOrient:!1,tilt:12,spin:0,height:.3},"Ice cubes in a glass tray (piezo on a cube)":{rig:"Contact mics: surface + object A",surface:"plate",plateMaterial:"glass",plateW:.4,plateD:.3,plateThickness:6,decay:1.8,hfDamp:.7,shape:"cube",size:2.2,edgeRadius:3,objMaterial:"ice",count:5,interval:.18,scatter:.05,height:.2,spin:6,walls:!0,wallHeight:.04},"Bearings on a thunder sheet, dish from 6 m":{rig:"Parabolic dish from 6 m",surface:"plate",plateMaterial:"steel",plateW:1.4,plateD:.9,plateThickness:.5,decay:7,hfDamp:.45,plateNonlin:2,plateCurve:.5,shape:"sphere",size:1.6,objMaterial:"steel",count:8,interval:.22,scatter:.2,height:.7},"Ping-pong on a snare, mic underneath":{rig:"Under the surface (omni below)",surface:"membrane",memDiameter:35,memTension:7e3,memMaterial:"mylar",memThickness:.19,memAir:1,memGlide:.6,decay:.8,hfDamp:.7,memHoop:!0,memShell:!0,memDepth:14,memBottom:!0,memBottomTension:9e3,snares:!0,snareTension:3,shape:"shell",size:4,wall:.4,objMaterial:"celluloid",count:4,interval:.4,scatter:.06,height:.5},"Hail on a frame drum, distant room pair":{rig:"Distant room pair (4 m, hissy)",surface:"membrane",memDiameter:50,memTension:500,memMaterial:"calfskin",memThickness:.3,memAir:1.2,memGlide:2,decay:.9,hfDamp:.8,memHoop:!0,memShell:!1,shape:"sphere",size:.8,objMaterial:"ice",count:30,interval:.025,scatter:.15,height:1.2,bOn:!0,bShape:"rock",bSize:1.2,bRoughness:.4,bEdgeRadius:2,bMaterial:"ice",bCount:6},"Coins through a steel funnel, piezo on the funnel":{rig:"Piezo on obstacle + surface",surface:"plate",plateMaterial:"granite",plateW:1,plateD:.6,plateThickness:30,decay:1.2,hfDamp:.6,shape:"disc",size:2.4,aspect:.08,edgeRadius:.3,objMaterial:"brass",count:7,interval:.09,scatter:.03,height:.4,spin:10,obstacle:"funnel",obsX:0,obsZ:0,obsSize:.09,obsHeight:.25,obsAngle:32,obsMaterial:"steel",obsRing:0},"Moon marbles on a vibraphone (Blumlein)":{rig:"Blumlein figure-8 pair",gravity:1.62,surface:"bars",barMaterial:"aluminium",barTuning:"marimba",barRoot:53,barScale:"whole tone",barCount:12,barThickness:13,barWidth:50,barGap:10,resonators:!0,resQ:60,resMix:.8,decay:6,hfDamp:1.1,shape:"sphere",size:1.6,objMaterial:"glass",count:6,interval:.6,scatter:.2,height:.5},"Rods on concrete, cranked piezo":{rig:"Cranked piezo (saturating)",surface:"plate",plateMaterial:"concrete",plateW:3,plateD:3,plateThickness:120,decay:.15,hfDamp:.5,shape:"rod",size:18,aspect:18,edgeRadius:1,objMaterial:"steel",count:3,interval:.5,scatter:.1,randomOrient:!1,tilt:20,spin:3,height:.25},"Dice, pebbles and a bearing tossed in a tray (four corners)":{rig:"Four corners (folded to stereo)",surface:"plate",plateMaterial:"pine",plateW:.6,plateD:.45,plateThickness:12,decay:.5,hfDamp:.6,shape:"cube",size:1.6,edgeRadius:2,objMaterial:"maple",count:3,bOn:!0,bShape:"rock",bSize:1.4,bRoughness:.5,bEdgeRadius:1.5,bMaterial:"granite",bCount:3,cOn:!0,cShape:"sphere",cSize:1.2,cMaterial:"steel",cCount:1,interval:.06,scatter:.03,height:.2,toss:.9,tossDir:0,spin:15,dropX:-.2,dropZ:0,walls:!0,wallHeight:.05},"Glass beads on a gong, ultrasonic close mics":{rig:"Ultrasonic close mic (for slowdown)",surface:"plate",plateMaterial:"brass",plateW:.7,plateD:.7,plateThickness:1.5,decay:9,hfDamp:.4,plateNonlin:1,plateCurve:3,shape:"sphere",size:.6,objMaterial:"glass",count:16,interval:.07,scatter:.06,height:.3},"Rubber puck squeaked on glass, boundary mic":{rig:"Grazing boundary mic",surface:"plate",plateMaterial:"glass",plateW:.6,plateD:.45,plateThickness:5,decay:2.5,hfDamp:.6,shape:"cylinder",size:7.6,aspect:.33,edgeRadius:2,objMaterial:"rubber",randomOrient:!1,tilt:0,spin:0,height:.02,drag:!0,dragSpeed:.08,dragPressure:8,dragLength:.15,dragDir:20,dragStart:.2,squeak:1.5,frictionDrive:.8,surfTexture:.3,objTexture:1,dropX:-.08,dropZ:-.02},"Aluminium tubes on a wooden floor (Jupiter, XY)":{rig:"XY cardioids, close",gravity:24.79,surface:"plate",plateMaterial:"pine",plateW:2.4,plateD:1.8,plateThickness:22,decay:.35,hfDamp:.6,shape:"tube",size:30,aspect:12,wall:1.5,edgeRadius:.5,objMaterial:"aluminium",count:2,interval:.7,scatter:.08,randomOrient:!1,tilt:8,spin:1,height:.2},"Pebbles, dice and ball on xylophone (piezo on each)":{rig:"Piezos on objects A, B, C",surface:"bars",barMaterial:"rosewood",barTuning:"xylophone",barRoot:72,barScale:"major",barCount:14,barThickness:22,barWidth:38,barGap:8,resonators:!0,resQ:30,resMix:.7,decay:.8,hfDamp:1,shape:"rock",size:2,roughness:.5,edgeRadius:2,objMaterial:"granite",count:1,bOn:!0,bShape:"cube",bSize:1.6,bEdgeRadius:2,bMaterial:"maple",bCount:1,cOn:!0,cShape:"sphere",cSize:3,cMaterial:"rubber",cCount:1,interval:.4,scatter:.15,height:.35}},Tl={None:{obstacle:"none",walls:!1},"Small steel funnel":{obstacle:"funnel",obsSize:.07,obsHeight:.22,obsAngle:35,obsMaterial:"steel",obsRing:-6},"Wide glass funnel":{obstacle:"funnel",obsSize:.15,obsHeight:.3,obsAngle:25,obsMaterial:"glass",obsRing:-12},"Brass Galton pegs in a tray":{obstacle:"pegs",obsHeight:.25,obsSize:.1,obsMaterial:"brass",obsRing:-3,walls:!0,wallHeight:.05},"Gentle maple ramp":{obstacle:"ramp",obsSize:.08,obsAngle:15,obsMaterial:"maple",obsRing:-20},"Steep steel chute":{obstacle:"ramp",obsSize:.06,obsAngle:40,obsMaterial:"steel",obsRing:-6},"Tray walls only":{obstacle:"none",walls:!0,wallHeight:.05}},Al={"Single drop":{count:1,height:.4,toss:0,spin:2,randomOrient:!0,scatter:.05},Handful:{count:8,interval:.04,scatter:.06,height:.3,toss:0,spin:4,randomOrient:!0},Rain:{count:24,interval:.03,scatter:.12,height:.6,toss:0,randomOrient:!0},"Slow trickle":{count:10,interval:.4,scatter:.02,height:.3,toss:0},"Gentle toss":{count:1,height:.15,toss:.6,tossDir:0,spin:6,randomOrient:!0},"Flat, no spin":{count:1,randomOrient:!1,tilt:0,spin:0,toss:0},"Spinning tumble":{count:1,randomOrient:!1,tilt:40,spin:25,toss:0}},Go={"Steel ball bearing":{shape:"sphere",size:1.6,objMaterial:"steel"},"Glass marble":{shape:"sphere",size:1.6,objMaterial:"glass"},"Ping-pong ball":{shape:"shell",size:4,wall:.4,objMaterial:"celluloid"},"Rubber ball":{shape:"sphere",size:4,objMaterial:"rubber"},"Wooden die":{shape:"cube",size:2,edgeRadius:2,objMaterial:"maple"},"Ice cube":{shape:"cube",size:2.5,edgeRadius:3,objMaterial:"ice"},Coin:{shape:"disc",size:2.4,aspect:.08,edgeRadius:.3,objMaterial:"brass"},"Steel rod (chime)":{shape:"rod",size:25,aspect:25,edgeRadius:1,objMaterial:"steel"},"Aluminium tube":{shape:"tube",size:30,aspect:12,wall:1.5,edgeRadius:.5,objMaterial:"aluminium"},"Hockey puck":{shape:"cylinder",size:7.6,aspect:.33,edgeRadius:2,objMaterial:"rubber"},Pebble:{shape:"rock",size:3,roughness:.5,edgeRadius:2,objMaterial:"granite"},"Ceramic shard":{shape:"rock",size:5,roughness:.9,edgeRadius:.5,objMaterial:"ceramic"},"Glass bead":{shape:"sphere",size:.6,objMaterial:"glass"},"Wooden ball":{shape:"sphere",size:3,objMaterial:"maple"},"Plastic bead":{shape:"sphere",size:.45,objMaterial:"plastic"}},Rl={Earth:9.81,Moon:1.62,Mars:3.71,Jupiter:24.79,"Zero-ish":.2};function ch(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ba(i,t){if(t===0)return i===0?1:0;const e=Math.abs(t);if(e>i){let c=Ru(e),u=Cu(e);if(i===0)return c;for(let d=1;d<i;d++){const p=2*d/e*u-c;c=u,u=p}return u}const s=2*Math.floor((i+Math.floor(Math.sqrt(160*i)))/2);let r=!1,a=0,o=0,l=1,h=0;for(let c=s;c>0;c--){const u=2*c/e*l-a;a=l,l=u,Math.abs(l)>1e10&&(l*=1e-10,a*=1e-10,h*=1e-10,o*=1e-10),r&&(o+=l),r=!r,c===i&&(h=a)}return o=2*o-l,h/o}function Ru(i){const t=Math.abs(i);if(t<8){const o=i*i,l=57568490574+o*(-13362590354+o*(6516196407e-1+o*(-1121442418e-2+o*(77392.33017+o*-184.9052456)))),h=57568490411+o*(1029532985+o*(9494680718e-3+o*(59272.64853+o*(267.8532712+o))));return l/h}const e=8/t,n=e*e,s=t-.785398164,r=1+n*(-.001098628627+n*(2734510407e-14+n*(-2073370639e-15+n*2093887211e-16))),a=-.01562499995+n*(.0001430488765+n*(-6911147651e-15+n*(7621095161e-16-n*934935152e-16)));return Math.sqrt(.636619772/t)*(Math.cos(s)*r-e*Math.sin(s)*a)}function Cu(i){const t=Math.abs(i);if(t<8){const l=i*i,h=i*(72362614232+l*(-7895059235+l*(2423968531e-1+l*(-2972611439e-3+l*(15704.4826+l*-30.16036606))))),c=144725228442+l*(2300535178+l*(1858330474e-2+l*(99447.43394+l*(376.9991397+l))));return h/c}const e=8/t,n=e*e,s=t-2.356194491,r=1+n*(.00183105+n*(-3516396496e-14+n*(2457520174e-15+n*-240337019e-15))),a=.04687499995+n*(-.0002002690873+n*(8449199096e-15+n*(-88228987e-14+n*105787412e-15))),o=Math.sqrt(.636619772/t)*(Math.cos(s)*r-e*Math.sin(s)*a);return i<0?-o:o}function Cl(i){const t=[4.730040745,7.853204624,10.99560784,14.13716549,17.27875966];return i<=t.length?t[i-1]:(2*i+1)*Math.PI/2}function Pl(i){const t=[1.875104069,4.694091133,7.854757438,10.99554073,14.13716839];return i<=t.length?t[i-1]:(2*i-1)*Math.PI/2}function Pu(i,t){const e=(Math.cosh(i)-Math.cos(i))/(Math.sinh(i)-Math.sin(i)),n=i*t;return .5*((1-e)*Math.exp(n)+(1+e)*Math.exp(-n))+Math.cos(n)-e*Math.sin(n)}function Du(i,t){const e=(Math.cosh(i)+Math.cos(i))/(Math.sinh(i)+Math.sin(i)),n=i*t;return .5*((1-e)*Math.exp(n)+(1+e)*Math.exp(-n))-Math.cos(n)+e*Math.sin(n)}function Vs(i,t=513){const e=new Float32Array(t);let n=0;for(let r=0;r<t;r++)e[r]=i(r/(t-1)),n+=e[r]*e[r];n/=t;const s=1/Math.sqrt(n||1);for(let r=0;r<t;r++)e[r]*=s;return e}function Dl(i,t){const e=i.length-1,n=Math.min(Math.max(t,0),1)*e,s=Math.min(Math.floor(n),e-1),r=n-s;return i[s]+(i[s+1]-i[s])*r}function Lu(i){return 440*Math.pow(2,(i-69)/12)}const Iu=1e3,Uu=1e5;function Nu(i,t){if(i.aim==="manual"){const l=i.az*Math.PI/180,h=i.el*Math.PI/180;return[Math.cos(h)*Math.cos(l),Math.sin(h),Math.cos(h)*Math.sin(l)]}const e=i.aim==="drop"?t.dropX:0,n=i.aim==="drop"?t.dropZ:0,s=e-i.x,r=-i.y,a=n-i.z,o=Math.hypot(s,r,a);return o>1e-9?[s/o,r/o,a/o]:[0,-1,0]}const Fu=120,Jr=8192;(()=>{const i=new Float64Array(Jr+1);for(let t=0;t<=Jr;t++){const e=t/Jr*Fu;i[t]=e<1e-9?1:2*Ba(1,e)/e}return i})();const Is={steel:{name:"Steel",E:2e11,nu:.29,rho:7850,hc:.04,mu:.35,eta:2e-4,e:.92},aluminium:{name:"Aluminium",E:69e9,nu:.33,rho:2700,hc:.05,mu:.45,eta:5e-4,e:.85},brass:{name:"Brass",E:1e11,nu:.34,rho:8500,hc:.05,mu:.4,eta:4e-4,e:.88},glass:{name:"Glass",E:7e10,nu:.22,rho:2500,hc:.06,mu:.5,eta:8e-4,e:.93},ceramic:{name:"Ceramic",E:3e11,nu:.22,rho:3900,hc:.06,mu:.5,eta:6e-4,e:.9},granite:{name:"Stone (granite)",E:5e10,nu:.25,rho:2700,hc:.1,mu:.6,eta:.002,e:.8},ice:{name:"Ice",E:9e9,nu:.33,rho:917,hc:.1,mu:.05,eta:.003,e:.75},rosewood:{name:"Rosewood",E:18e9,nu:.3,rho:1050,hc:.2,mu:.5,eta:.006,e:.8},maple:{name:"Maple",E:12e9,nu:.3,rho:700,hc:.25,mu:.5,eta:.009,e:.75},pine:{name:"Pine",E:9e9,nu:.3,rho:500,hc:.3,mu:.5,eta:.014,e:.7},plastic:{name:"Plastic (ABS)",E:23e8,nu:.35,rho:1050,hc:.3,mu:.4,eta:.02,e:.75},celluloid:{name:"Celluloid",E:2e9,nu:.35,rho:1100,hc:.25,mu:.4,eta:.015,e:.88},rubber:{name:"Rubber",E:5e7,nu:.48,rho:1100,hc:1.2,mu:.9,eta:.1,e:.82},felt:{name:"Felt",E:4e6,nu:.3,rho:300,hc:3,mu:.7,eta:.3,e:.3},concrete:{name:"Concrete",E:3e10,nu:.2,rho:2400,hc:.15,mu:.7,eta:.02,e:.75},mylar:{name:"Mylar (PET)",E:45e8,nu:.38,rho:1390,hc:.2,mu:.4,eta:.01,e:.9},calfskin:{name:"Calfskin",E:6e8,nu:.4,rho:1100,hc:.3,mu:.6,eta:.03,e:.75}},hh=["steel","aluminium","brass","glass","ceramic","granite","ice","rosewood","maple","pine","plastic","celluloid","rubber","felt"],Ou=["rosewood","maple","pine","aluminium","steel","brass","glass","granite"],ku=["pine","maple","concrete","steel","aluminium","brass","glass","granite","ice","plastic"],zu=["mylar","calfskin"];function gi(i){return Is[i]??Is.steel}const Ll=1e-9;class In{M;omega0;sigma;invMass;q;v;f;freqScale=1;cache=new Map;kern;mp;slots=[];static COEFF_SLOTS=16;constructor(t,e,n,s=null){this.M=t.length,this.mp=this.M+(this.M&1),this.omega0=Float64Array.from(t),this.sigma=Float64Array.from(e),this.invMass=new Float64Array(this.M);for(let r=0;r<this.M;r++)this.invMass[r]=1/n[r];this.kern=s,s?(this.q=s.alloc(this.mp).subarray(0,this.M),this.v=s.alloc(this.mp).subarray(0,this.M),this.f=s.alloc(this.mp).subarray(0,this.M)):(this.q=new Float64Array(this.M),this.v=new Float64Array(this.M),this.f=new Float64Array(this.M))}static wasmDoubles(t){return(t+(t&1))*(3+6*In.COEFF_SLOTS)+64}setFreqScale(t){Math.abs(t-this.freqScale)>2e-4&&(this.freqScale=t,this.cache.clear())}coeffs(t){let e=this.cache.get(t);if(e)return e;const n=!!this.kern;if(n){this.cache.size>=In.COEFF_SLOTS&&this.cache.clear();const r=this.cache.size;this.slots[r]||(this.slots[r]=this.kern.alloc(this.mp*6)),e=this.slots[r],e.fill(0)}else this.cache.size>24&&this.cache.clear(),e=new Float64Array(this.M*6);const s=this.mp;for(let r=0;r<this.M;r++){const a=this.omega0[r]*this.freqScale,o=Math.min(this.sigma[r],a*.999),l=Math.sqrt(a*a-o*o),h=Math.exp(-o*t),c=Math.cos(l*t),u=Math.sin(l*t),d=h*(c+o/l*u),p=h*u/l,g=-h*(a*a/l)*u,_=h*(c-o/l*u),m=(1-d)/(a*a),f=p;if(n)e[r]=d,e[s+r]=p,e[2*s+r]=g,e[3*s+r]=_,e[4*s+r]=m,e[5*s+r]=f;else{const x=r*6;e[x]=d,e[x+1]=p,e[x+2]=g,e[x+3]=_,e[x+4]=m,e[x+5]=f}}return this.cache.set(t,e),e}sweepSilent(){const t=this.q,e=this.v,n=this.omega0,s=Ll;for(let r=0;r<this.M;r++){const a=e[r];a!==0&&a<s&&a>-s&&Math.abs(t[r])*n[r]<s&&this.f[r]===0&&(t[r]=0,e[r]=0)}}step(t){const e=this.coeffs(t);if(this.kern){this.kern.step(e,this.mp,this.q,this.v,this.f,this.mp);return}const n=this.q,s=this.v,r=this.f,a=this.omega0,o=Ll;for(let l=0,h=0;l<this.M;l++,h+=6){const c=n[l],u=s[l],d=r[l];if(d===0){if(c===0&&u===0)continue;if(u<o&&u>-o&&Math.abs(c)*a[l]<o){n[l]=0,s[l]=0;continue}}n[l]=e[h]*c+e[h+1]*u+e[h+4]*d,s[l]=e[h+2]*c+e[h+3]*u+e[h+5]*d,r[l]=0}}stepKeep(t){if(this.kern)throw new Error("stepKeep is JS-only");const e=this.coeffs(t),n=this.q,s=this.v,r=this.f;for(let a=0,o=0;a<this.M;a++,o+=6){const l=n[a],h=s[a],c=r[a];n[a]=e[o]*l+e[o+1]*h+e[o+4]*c,s[a]=e[o+2]*l+e[o+3]*h+e[o+5]*c}}energy(){let t=0;for(let e=0;e<this.M;e++){const n=this.omega0[e];t+=(this.v[e]*this.v[e]+n*n*this.q[e]*this.q[e])/this.invMass[e]}return .5*t}}function Cr(i,t,e,n){const s=new Float64Array(i.length);let r=1/0;for(let o=0;o<i.length;o++)r=Math.min(r,i[o]);const a=6.9078/Math.max(t,.001);for(let o=0;o<i.length;o++)s[o]=a*Math.pow(i[o]/r,e);return s}const Bu=1.2,Il=343;function Gu(i,t){const e=[],n=gi(i.obsMaterial),s=Math.pow(10,(i.obsRing??-6)/20);return i.obstacle==="funnel"?e.push(Hu(i,t,n,s)):i.obstacle==="ramp"?e.push(Vu(i,t,n,s)):i.obstacle==="pegs"&&e.push(Wu(i,t,n,s)),i.walls&&e.push(Xu(i,t)),e}function Ho(i,t,e,n,s,r){const a=i.filter(u=>u>30&&u<r);if(!a.length||s<=0)return{bank:null,gain:new Float64Array(0)};const o=a.map(u=>2*Math.PI*u),l=a.map(u=>t.eta*2*Math.PI*u/2+1.5),h=new In(o,l,new Float64Array(a.length).fill(e)),c=Float64Array.from(a.map(u=>{const d=2*Math.PI*u/Il*n;return Bu*Il*s*(d*d)/(1+d*d)}));return{bank:h,gain:c}}function Hu(i,t,e,n){const s=i.obsX??i.dropX,r=i.obsZ??i.dropZ,a=Math.max(.03,i.obsSize),o=Math.max(.01,Math.min(a*.7,t.maxObjD*.75)),l=Math.min(80,Math.max(10,i.obsAngle))*Math.PI/180,h=(a-o)*Math.tan(l);let c=t.surfTop+Math.max(i.obsHeight,.05),u=c-h;u<t.surfTop+.02&&(u=t.surfTop+.02,c=u+h);const d=.0015,p=a-o,g=c-u,_=Math.hypot(p,g),m=(a+o)/2,f=d/(2*Math.PI*m*m)*Math.sqrt(e.E/(12*e.rho*(1-e.nu*e.nu))),x=[];for(let T=2;T<=9;T++)x.push(f*(T*(T*T-1))/Math.sqrt(T*T+1)*(1+.6*g/_));const M=Math.PI*(a+o)*_,{bank:v,gain:D}=Ho(x,e,e.rho*M*d,m,n,t.fmax);return{mat:e,min:[s-a-d,u-d,r-a-d],max:[s+a+d,c+d,r+a+d],bank:v,gain:D,sdf(T,P,S,y){const C=T-s,I=S-r,F=Math.hypot(C,I),k=F-o,W=P-u,B=Math.min(1,Math.max(0,(k*p+W*g)/(_*_))),Z=k-B*p,G=W-B*g,J=Math.hypot(Z,G)||1e-12,it=F>1e-9?C/F:1,ut=F>1e-9?I/F:0;return y[0]=Z/J*it,y[1]=G/J,y[2]=Z/J*ut,J-d/2},excite(T,P,S,y){if(!v)return;const C=Math.atan2(S-r,T-s);for(let I=0;I<v.M;I++)v.f[I]+=Math.cos((I+2)*C+I)*y*v.invMass[I]},mount:[s+m,(u+c)/2,r],decor:{type:"funnel",cx:s,cz:r,y0:u,y1:c,rb:o,rt:a,t:d,material:i.obsMaterial}}}function Vu(i,t,e,n){const s=Math.max(.08,i.obsSize*2.5),r=.1,a=.008,o=Math.min(60,Math.max(4,i.obsAngle))*Math.PI/180,l=i.obsX??i.dropX,h=i.obsZ??i.dropZ,c=(i.obsDir??0)*Math.PI/180,u=Math.cos(c),d=Math.sin(c),p=t.surfTop+.012,g=[u*Math.cos(o),-Math.sin(o),d*Math.cos(o)],_=[u*Math.sin(o),Math.cos(o),d*Math.sin(o)],m=[_[1]*g[2]-_[2]*g[1],_[2]*g[0]-_[0]*g[2],_[0]*g[1]-_[1]*g[0]],f=[l+u*(s/2)*Math.cos(o)-_[0]*a/2,p+s/2*Math.sin(o)-_[1]*a/2,h+d*(s/2)*Math.cos(o)-_[2]*a/2],x=e.E*a**3/(12*(1-e.nu*e.nu)),M=[];for(let T=1;T<=3;T++)for(let P=1;P<=3;P++)M.push(Math.PI/2*Math.sqrt(x/(e.rho*a))*((T/s)**2+(P/r)**2));M.sort((T,P)=>T-P);const{bank:v,gain:D}=Ho(M.slice(0,8),e,e.rho*s*r*a,Math.max(s,r)/2,n,t.fmax),w=s/2+r/2+a;return{mat:e,min:[f[0]-w,f[1]-w,f[2]-w],max:[f[0]+w,f[1]+w,f[2]+w],bank:v,gain:D,sdf(T,P,S,y){const C=T-f[0],I=P-f[1],F=S-f[2],k=C*g[0]+I*g[1]+F*g[2],W=C*_[0]+I*_[1]+F*_[2],B=C*m[0]+I*m[1]+F*m[2],Z=Math.abs(k)-s/2,G=Math.abs(W)-a/2,J=Math.abs(B)-r/2,it=Math.max(Z,0),ut=Math.max(G,0),Rt=Math.max(J,0),Bt=Math.hypot(it,ut,Rt);let q,Q,ft,st;return Bt>0?(q=it/Bt*Math.sign(k),Q=ut/Bt*Math.sign(W),ft=Rt/Bt*Math.sign(B),st=Bt):G>=Z&&G>=J?(q=0,Q=Math.sign(W)||1,ft=0,st=G):Z>=J?(q=Math.sign(k)||1,Q=0,ft=0,st=Z):(q=0,Q=0,ft=Math.sign(B)||1,st=J),y[0]=q*g[0]+Q*_[0]+ft*m[0],y[1]=q*g[1]+Q*_[1]+ft*m[1],y[2]=q*g[2]+Q*_[2]+ft*m[2],st},excite(T,P,S,y){if(!v)return;const C=T-f[0],I=P-f[1],F=S-f[2],k=(C*g[0]+I*g[1]+F*g[2])/s+.5,W=(C*m[0]+I*m[1]+F*m[2])/r+.5;for(let B=0;B<v.M;B++)v.f[B]+=2*Math.sin(Math.PI*(1+B%3)*k)*Math.sin(Math.PI*(1+Math.floor(B/3))*W)*y*v.invMass[B]},mount:[f[0]+g[0]*s/4,f[1]+g[1]*s/4,f[2]+g[2]*s/4],decor:{type:"ramp",c:f,u:g,n:_,w:m,L:s,W:r,t:a,material:i.obsMaterial}}}function Wu(i,t,e,n){const a=Math.max(.025,t.maxObjD*2.2),o=t.surfTop+Math.max(i.obsHeight,.08),l=Math.max(a*2,i.obsSize*2),h=a*.866,c=[];for(let I=0;;I++){const F=o-I*h;if(F<t.surfTop+Math.max(.03,t.maxObjD*1.5))break;const k=I%2?a/2:0;for(let W=-l/2+k;W<=l/2+1e-9;W+=a)c.push([(i.obsX??i.dropX)+W,F]);if(c.length>60)break}const u=(i.obsZ??i.dropZ)-.12/2,d=.003*.003/4,p=Math.sqrt(e.E*d/e.rho),g=ch(i.seed*31+7),_=[],m=[],f=[4.73,7.853,10.996];c.forEach((I,F)=>{const k=.12*(1+.04*(g()-.5));for(const W of f)_.push(W*W/(2*Math.PI*k*k)*p),m.push(F)});const{bank:x,gain:M}=Ho(_,e,e.rho*Math.PI*.003*.003*.12,.003*4,n,t.fmax),v=c.map(()=>[]);if(x){let I=0;_.forEach((F,k)=>{F>30&&F<t.fmax&&(v[m[k]].push(I),I++)})}const D=c.map(I=>I[0]),w=c.map(I=>I[1]),T=Math.min(...D)-.003,P=Math.max(...D)+.003,S=Math.min(...w)-.003,y=Math.max(...w)+.003;let C=0;return{mat:e,min:[T,S,u],max:[P,y,u+.12],bank:x,gain:M,sdf(I,F,k,W){if(k<u-.02||k>u+.12+.02)return W[0]=0,W[1]=1,W[2]=0,1;let B=1e9,Z=0,G=0,J=1;for(let Rt=0;Rt<c.length;Rt++){const Bt=I-c[Rt][0],q=F-c[Rt][1];if(Math.abs(Bt)>.05||Math.abs(q)>.05)continue;const Q=Math.hypot(Bt,q);Q<B&&(B=Q,Z=Rt,G=Bt,J=q)}C=Z;const it=k<u?u-k:k>u+.12?k-(u+.12):0,ut=Math.hypot(B,it)||1e-12;return W[0]=G/(B||1)*(B/ut),W[1]=J/(B||1)*(B/ut),W[2]=(k<u?-it:it)/ut,ut-.003},excite(I,F,k,W){if(!x)return;const B=Math.min(1,Math.max(0,(k-u)/.12)),Z=v[C];for(let G=0;G<Z.length;G++)x.f[Z[G]]+=1.6*Math.sin(Math.PI*(G+1)*B)*W*x.invMass[Z[G]]},mount:[c[0][0],c[0][1]+.003,u+.3*.12],decor:{type:"pegs",pegs:c,z0:u,len:.12,r:.003,material:i.obsMaterial}}}function Xu(i,t){const e=t.surfTop+Math.max(.01,i.wallHeight),n=.008,s=gi("maple");if(t.extent.kind==="round"){const u=t.extent.r;return{mat:s,min:[-u-n,-1,-u-n],max:[u+n,e,u+n],bank:null,gain:new Float64Array(0),mount:[0,0,0],sdf(d,p,g,_){const m=Math.hypot(d,g),f=Math.max(u-m,m-(u+n)),x=p-e,M=m>1e-9?d/m:1,v=m>1e-9?g/m:0,D=m<u+n/2?-1:1;if(x>0&&f>0){const w=Math.hypot(f,x);return _[0]=D*(f/w)*M,_[1]=x/w,_[2]=D*(f/w)*v,w}return x>f?(_[0]=0,_[1]=1,_[2]=0,x):(_[0]=D*M,_[1]=0,_[2]=D*v,f)},excite(){},decor:{type:"wallsRound",r:u,h:e,t:n}}}const{hx:r,hz:a}=t.extent,o=(e-.5)/2,l=(e+.5)/2,h=[[r+n/2,o,0,n/2,l,a+n],[-r-n/2,o,0,n/2,l,a+n],[0,o,a+n/2,r+n,l,n/2],[0,o,-a-n/2,r+n,l,n/2]],c=new Float64Array(3);return{mat:s,min:[-r-n,-1,-a-n],max:[r+n,e,a+n],bank:null,gain:new Float64Array(0),mount:[0,0,0],sdf(u,d,p,g){let _=1/0;for(const[m,f,x,M,v,D]of h){const w=qu(u-m,d-f,p-x,M,v,D,c);w<_&&(_=w,g[0]=c[0],g[1]=c[1],g[2]=c[2])}return _},excite(){},decor:{type:"wallsRect",hx:r,hz:a,h:e,t:n}}}function qu(i,t,e,n,s,r,a){const o=Math.abs(i)-n,l=Math.abs(t)-s,h=Math.abs(e)-r,c=Math.max(o,0),u=Math.max(l,0),d=Math.max(h,0),p=Math.hypot(c,u,d);return p>0?(a[0]=c/p*Math.sign(i),a[1]=u/p*Math.sign(t),a[2]=d/p*Math.sign(e),p):o>=l&&o>=h?(a[0]=Math.sign(i)||1,a[1]=0,a[2]=0,o):l>=h?(a[0]=0,a[1]=Math.sign(t)||1,a[2]=0,l):(a[0]=0,a[1]=0,a[2]=Math.sign(e)||1,h)}const Pr=1.2,ws=343;function uh(i,t,e,n){const s=Math.sqrt(4*i*t/e),r=Math.max(2,Math.round(2*i/s)),a=Math.max(2,Math.round(2*t/s)),o=2*i/r,l=2*t/a,h=[],c=[];for(let u=0;u<a;u++)for(let d=0;d<r;d++){const p=-i+(d+.5)*o,g=-t+(u+.5)*l;n(p,g)&&(h.push(p),c.push(g))}return{px:Float64Array.from(h),pz:Float64Array.from(c),dA:new Float64Array(h.length).fill(o*l),spacing:Math.max(o,l)}}class Vo{bank;mat;groundY=-.3;maxDepth=.01;maxPhi;comp=null;pointModal(){return[]}pointSources(){return[]}audioStep(t,e){}slowUpdate(){}preStep(t){}nonlinOmega(){return 0}bendLever=0;phiGrad(t,e,n,s,r,a){const[l,h]=this.range(t);this.phi(t,e+2e-4,n,s),this.phi(t,e-2e-4,n,a);for(let c=l;c<l+h;c++)s[c]=(s[c]-a[c])/(2*2e-4);this.phi(t,e,n+2e-4,r),this.phi(t,e,n-2e-4,a);for(let c=l;c<l+h;c++)r[c]=(r[c]-a[c])/(2*2e-4)}wBound(){const t=this.bank.q,e=this.maxPhi;let n=0;for(let s=0;s<t.length;s++)n+=Math.abs(t[s])*e[s];return n}rigid(t,e,n,s,r){const a=this.groundY-(e-s);return a>0?(r.delta=a,r.nx=0,r.ny=1,r.nz=0,r.mat=ju,!0):!1}}const ju=gi("maple"),Yu=gi("steel");function dh(i,t,e){if(i.sort((u,d)=>u.f-d.f),i.length<=t)return{modes:i,comp:i.map(()=>1)};const n=Math.floor(t*.65),s=i.slice(n),r=ch(e);for(let u=s.length-1;u>0;u--){const d=Math.floor(r()*(u+1));[s[u],s[d]]=[s[d],s[u]]}const a=s.slice(0,t-n),o=Math.sqrt(s.length/a.length),l=i.slice(0,n).concat(a),h=l.map((u,d)=>d<n?1:o),c=l.map((u,d)=>[u,h[d]]).sort((u,d)=>u[0].f-d[0].f);return{modes:c.map(u=>u[0]),comp:c.map(u=>u[1])}}function $u(i){const e=Math.ceil(i)+2;let n=new Float64Array(e+1),s=new Float64Array(e+1);const r=[],a=new Float64Array(e+64+Math.ceil(Math.sqrt(40*(i+2)))+40);Ul(.04,e,a),n.set(a.subarray(0,e+1));for(let o=2*.04;o<i;o+=.04){const l=Math.min(e,Math.ceil(o));Ul(o,l,a);for(let c=0;c<=l;c++)s[c]=a[c];for(let c=0;c<=l;c++){const u=n[c],d=s[c];u!==0&&u*d<0&&r.push({m:c,j:o-.04+.04*u/(u-d)})}const h=n;n=s,s=h}return r}function Ul(i,t,e){let n=Math.max(t,Math.ceil(i))+20+Math.ceil(Math.sqrt(40*Math.max(i,t)));if(n%2&&n++,e.length<n+2)throw new Error("besselAll buffer");let s=0,r=1e-30,a=0;for(let l=n;l>0;l--){const h=2*l/i*r-s;if(s=r,r=h,l-1<=t&&(e[l-1]=r),(l-1)%2===0&&l-1>0&&(a+=r),Math.abs(r)>1e250){r*=1e-250,s*=1e-250,a*=1e-250;for(let c=l-1;c<=Math.min(t,n);c++)e[c]*=1e-250}}const o=2*a+r;for(let l=0;l<=t;l++)e[l]/=o}class Nl{constructor(t,e,n,s,r,a,o){this.a=t;const l=Math.sqrt(n/e),h=Math.min(2*Math.PI*r*t/l*1.02,1400),c=$u(h),u=s*(Pr*t/e),d=[];for(const m of c){const f=u*.75/m.j*(m.m===0?1.6:1),x=m.j*l/(2*Math.PI*t)/Math.sqrt(1+f);x>r||(d.push({m:m.m,j:m.j,f:x,sin:!1,table:-1}),m.m>0&&d.push({m:m.m,j:m.j,f:x,sin:!0,table:-1}))}const p=dh(d,a,o);this.modes=p.modes,this.comp=p.comp;const g=new Map;for(const m of this.modes){const f=m.m+":"+m.j.toFixed(6);let x=g.get(f);if(x===void 0){const M=(m.m===0?1:Math.SQRT2)/Math.abs(Ba(m.m+1,m.j)),v=new Float32Array(257);for(let D=0;D<257;D++)v[D]=M*Ba(m.m,m.j*D/256);x=this.tables.length,this.tables.push(v),g.set(f,x)}m.table=x}this.mMax=this.modes.reduce((m,f)=>Math.max(m,f.m),0),this.cosm=new Float64Array(this.mMax+1),this.sinm=new Float64Array(this.mMax+1);const _=this.modes.length;this.mean=new Float64Array(_),this.maxPhi=new Float64Array(_);for(let m=0;m<_;m++){const f=this.tables[this.modes[m].table];let x=0;for(let M=0;M<f.length;M++)x=Math.max(x,Math.abs(f[M]));if(this.maxPhi[m]=x,this.modes[m].m===0){let M=0;for(let v=0;v<256;v++){const D=v/256,w=(v+1)/256;M+=.5*(f[v]*D+f[v+1]*w)/256}this.mean[m]=2*M}}}modes;comp;tables=[];mMax;mean;maxPhi;cosm;sinm;phi(t,e,n){const s=Math.hypot(t,e),r=Math.min(s/this.a,1),a=s>1e-12?t/s:1,o=s>1e-12?e/s:0,l=this.cosm,h=this.sinm;l[0]=1,h[0]=0;for(let _=1;_<=this.mMax;_++)l[_]=l[_-1]*a-h[_-1]*o,h[_]=h[_-1]*a+l[_-1]*o;const c=r*256,u=Math.min(Math.floor(c),255),d=c-u,p=this.modes,g=this.tables;for(let _=0;_<p.length;_++){const m=p[_],f=g[m.table];n[_]=(f[u]+(f[u+1]-f[u])*d)*(m.sin?h[m.m]:l[m.m])}}}class Zu extends Vo{kind="membrane";a;set;kappa2;glideK;hoop;vis;shell;depth;bottom=null;cavK=0;m0Top=new Int32Array(0);m0Bot=new Int32Array(0);snare=null;constructor(t,e=null){super(),this.a=t.memDiameter/200;const n=gi(t.memMaterial);this.mat=n;const s=n.rho*t.memThickness/1e3,r=Math.min(t.fmax,.45*t.sampleRate);this.set=new Nl(this.a,s,t.memTension,t.memAir,r,t.maxModes,t.seed*7+3);const a=this.set.modes,o=this.set.comp,l=a.length,h=a.map(p=>2*Math.PI*p.f),c=Math.PI*this.a*this.a,u=new Float64Array(l).fill(s*c),d=Cr(h,t.decay,t.hfDamp);for(let p=0;p<l;p++)a[p].m===0&&(d[p]*=1.6);if(this.bank=new In(h,d,u,e),this.kappa2=Float64Array.from(a.map(p=>(p.j/this.a)**2)),this.glideK=t.memGlide*(n.E*t.memThickness/1e3)/(2*(1-n.nu)*t.memTension),this.maxPhi=this.set.maxPhi,this.hoop=t.memHoop,this.groundY=-.45,this.comp=Float64Array.from(o),this.vis=Math.min(l,140),this.shell=t.memShell!==!1,this.depth=Math.max(.02,(t.memDepth??35)/100),this.shell&&t.memBottom){const p=new Nl(this.a,s,t.memBottomTension,t.memAir,Math.min(r,12e3),Math.min(160,t.maxModes),t.seed*7+9),g=p.modes.map(f=>2*Math.PI*f.f),_=Cr(g,t.decay*.8,t.hfDamp),m=new In(g,_,new Float64Array(g.length).fill(s*c),e);this.bottom={set:p,bank:m,comp:Float64Array.from(p.comp)},this.m0Bot=Int32Array.from(p.modes.map((f,x)=>f.m===0?x:-1).filter(f=>f>=0))}if(this.shell&&(this.m0Top=Int32Array.from(a.map((p,g)=>p.m===0?g:-1).filter(p=>p>=0)),this.cavK=this.bottom?Pr*ws*ws/(c*this.depth):0),this.bottom&&t.snares){const g=new Float64Array(18),_=[];for(let M=0;M<18;M++){g[M]=(-.75+1.5*M/17)*this.a;const v=new Float64Array(this.bottom.set.modes.length);this.bottom.set.phi(g[M],M%2?.006:-.006,v),_.push(v)}const m=Math.max(.1,t.snareTension),f=300*m,x=.02*m;this.snare={n:18,x:g,s:new Float64Array(18).fill(x/f),v:new Float64Array(18),phi:_,m:15e-5,k:f,s0:x/f,kc:15e4,c:.02},this.settleSnares()}}settleSnares(){const t=this.snare,e=this.bottom.bank,n=t.n,s=e.M,r=new Float64Array(n*n),a=new Float64Array(n).fill(t.kc*t.s0);for(let l=0;l<n;l++)for(let h=0;h<n;h++){let c=0;for(let u=0;u<s;u++)c+=t.phi[l][u]*t.phi[h][u]*e.invMass[u]/e.omega0[u]**2;r[l*n+h]=t.kc*c+(l===h?1+t.kc/t.k:0)}for(let l=0;l<n;l++){let h=l;for(let c=l+1;c<n;c++)Math.abs(r[c*n+l])>Math.abs(r[h*n+l])&&(h=c);if(h!==l){for(let u=0;u<n;u++){const d=r[l*n+u];r[l*n+u]=r[h*n+u],r[h*n+u]=d}const c=a[l];a[l]=a[h],a[h]=c}for(let c=l+1;c<n;c++){const u=r[c*n+l]/r[l*n+l];for(let d=l;d<n;d++)r[c*n+d]-=u*r[l*n+d];a[c]-=u*a[l]}}const o=new Float64Array(n);for(let l=n-1;l>=0;l--){let h=a[l];for(let c=l+1;c<n;c++)h-=r[l*n+c]*o[c];o[l]=h/r[l*n+l]}for(let l=0;l<s;l++){let h=0;for(let c=0;c<n;c++)h+=o[c]*t.phi[c][l];e.q[l]=h*e.invMass[l]/e.omega0[l]**2}for(let l=0;l<n;l++)t.s[l]=t.s0-o[l]/t.k}preStep(t){if(!this.shell||!this.bottom)return;const e=this.bank,n=this.bottom.bank,s=Math.PI*this.a*this.a,r=this.set.mean,a=this.bottom.set.mean;let o=0;for(let c=0;c<this.m0Top.length;c++){const u=this.m0Top[c];o+=s*r[u]*e.q[u]}for(let c=0;c<this.m0Bot.length;c++){const u=this.m0Bot[c];o-=s*a[u]*n.q[u]}const l=-this.cavK*o;for(let c=0;c<this.m0Top.length;c++){const u=this.m0Top[c];e.v[u]+=t*l*s*r[u]*e.invMass[u]}for(let c=0;c<this.m0Bot.length;c++){const u=this.m0Bot[c];n.v[u]-=t*l*s*a[u]*n.invMass[u]}const h=this.snare;if(h){const c=.24*Math.sqrt(h.kc*h.m),u=2*.05*Math.sqrt(h.k/h.m);for(let d=0;d<h.n;d++){const p=h.phi[d];let g=0,_=0;for(let M=0;M<p.length;M++)g+=n.q[M]*p[M],_+=n.v[M]*p[M];const m=h.s[d]-g,f=m>0?Math.max(0,h.kc*m+c*(h.v[d]-_)):0;if(f>0)for(let M=0;M<p.length;M++)n.f[M]+=f*p[M]*n.invMass[M];const x=(-f-h.k*(h.s[d]-h.s0))/h.m-u*h.v[d];h.v[d]+=t*x,h.s[d]+=t*h.v[d]}}n.step(t)}radiators(){const t=this.a,e=(s,r,a,o,l,h,c)=>{const u=uh(t,t,5e3,(d,p)=>d*d+p*p<=t*t);return{bank:r,y0:o,up:l,...u,area:Math.PI*t*t,back:h,shortCircuit:c,comp:a,phiAt:(d,p)=>s.phi(u.px[d],u.pz[d],p),phiNear:(d,p,g)=>{const _=Math.hypot(d,p),m=_>t?t/_:1;s.phi(d*m,p*m,g)},kappa:Float64Array.from(s.modes.map(d=>d.j/t))}},n=[e(this.set,this.bank,this.comp,0,!0,this.shell?.08:-1,this.shell?0:2*t)];return this.bottom&&n.push(e(this.bottom.set,this.bottom.bank,this.bottom.comp,-this.depth,!1,.5,0)),n}pointSources(){return this.snare?[{x:0,y:-this.depth-.005,z:0,ref:.05}]:[]}audioStep(t,e){if(!this.snare)return;let n=0;for(let s=0;s<this.snare.n;s++)n+=this.snare.v[s];e[0]=n*Pr*ws*.15}locate(t,e,n,s){const r=Math.hypot(t,e);if(r>this.a+n*.999)return-1;if(r>this.a){const a=this.a/r;s.xc=t*a,s.zc=e*a}else s.xc=t,s.zc=e;return s.baseY=0,0}range(){return[0,this.bank.M]}phi(t,e,n,s){this.set.phi(e,n,s)}slowUpdate(){if(this.glideK<=0)return;const t=this.bank;let e=0;for(let n=0;n<t.M;n++){const s=t.omega0[n];e+=this.kappa2[n]*.5*(t.q[n]*t.q[n]+t.v[n]*t.v[n]/(s*s))}t.setFreqScale(Math.sqrt(1+this.glideK*e))}rigid(t,e,n,s,r){if(super.rigid(t,e,n,s,r))return!0;if(!this.hoop)return!1;const a=this.a+.009,o=.0065,l=.004,h=Math.hypot(t,n),c=h-a,u=e-l,d=Math.hypot(c,u),p=d-o-s;if(p>=0||d<1e-9)return!1;const g=h>1e-9?t/h:1,_=h>1e-9?n/h:0;return r.delta=-p,r.nx=c/d*g,r.ny=u/d,r.nz=c/d*_,r.mat=Yu,!0}visual(){const s=new Float32Array(16131);for(let c=1;c<=48;c++){const u=this.a*Math.pow(c/48,.85);for(let d=0;d<112;d++){const p=d/112*Math.PI*2,g=(1+(c-1)*112+d)*3;s[g]=u*Math.cos(p),s[g+1]=0,s[g+2]=u*Math.sin(p)}}const r=[];for(let c=0;c<112;c++)r.push(0,1+(c+1)%112,1+c);for(let c=1;c<48;c++)for(let u=0;u<112;u++){const d=1+(c-1)*112+u,p=1+(c-1)*112+(u+1)%112;r.push(d,p,d+112,p,p+112,d+112)}const a=this.vis,o=new Float32Array(5377*a),l=new Float64Array(this.bank.M);for(let c=0;c<5377;c++){this.set.phi(s[c*3],s[c*3+2],l);for(let u=0;u<a;u++)o[c*a+u]=l[u]}const h=new Int32Array(a);for(let c=0;c<a;c++)h[c]=c;return{positions:s,indices:new Uint32Array(r),phi:o,visModes:h}}decor(){return{type:"membrane",radius:this.a,hoop:this.hoop,groundY:this.groundY,depth:this.shell?this.depth:Math.min(.45,this.a*1.3),snares:!!this.snare,bottom:!!this.bottom}}}class Ku extends Vo{kind="plate";Lx;Lz;thick;mx;nz;vis;matKey;constructor(t,e=null){super(),this.Lx=t.plateW,this.Lz=t.plateD,this.thick=t.plateThickness/1e3;const n=gi(t.plateMaterial);this.mat=n,this.matKey=t.plateMaterial;const s=this.thick,r=n.E*s**3/(12*(1-n.nu*n.nu)),a=n.rho*s,o=Math.PI*Math.PI*Math.sqrt(r/a),l=Math.min(t.fmax,.45*t.sampleRate),h=2*Math.PI*l,c=[],u=Math.floor(this.Lx*Math.sqrt(h/o));for(let m=1;m<=u;m++){const f=h/o-(m/this.Lx)**2;if(f<=0)break;const x=Math.floor(this.Lz*Math.sqrt(f));for(let M=1;M<=x;M++){const v=o*((m/this.Lx)**2+(M/this.Lz)**2);if(c.push({f:v/(2*Math.PI),m,n:M}),c.length>4e5)break}}const{modes:d,comp:p}=dh(c,t.maxModes,t.seed*13+5),g=d.length;this.mx=Int32Array.from(d.map(m=>m.m)),this.nz=Int32Array.from(d.map(m=>m.n));const _=d.map(m=>2*Math.PI*m.f);this.bank=new In(_,Cr(_,t.decay,t.hfDamp),new Float64Array(g).fill(a*this.Lx*this.Lz),e),this.maxPhi=new Float64Array(g).fill(2),this.bendLever=s/2,this.kappa2=Float64Array.from(d.map(m=>(Math.PI*m.m/this.Lx)**2+(Math.PI*m.n/this.Lz)**2)),this.bergerK=(t.plateNonlin??0)*n.E/(n.rho*(1-n.nu*n.nu)),this.invR=(t.plateCurve??0)*.6/Math.max(this.Lx,this.Lz),this.invR>0&&this.bergerK===0&&(this.bergerK=n.E/(n.rho*(1-n.nu*n.nu))),this.mu=Float64Array.from(d.map(m=>m.m%2&&m.n%2?8/(m.m*m.n*Math.PI*Math.PI):0)),this.groundY=-.04,this.maxDepth=Math.max(this.thick,.004),this.comp=Float64Array.from(p),this.vis=Math.min(g,160)}kappa2;bergerK=0;invR=0;mu=new Float64Array(0);preStep(t){const e=this.bergerK;if(e<=0)return;const n=this.bank,s=n.q,r=n.v,a=n.M,o=this.kappa2,l=this.mu,h=this.invR;let c=0,u=0;for(let m=0;m<a;m++){const f=s[m];f!==0&&(c+=o[m]*f*f,u+=l[m]*f)}const d=.5*c+u*h;if(d===0){this.nlOmega2=0;return}const p=e*d;let g=0,_=0;for(let m=0;m<a;m++){const f=s[m],x=o[m]*f+l[m]*h;x!==0&&(r[m]-=t*p*x,g+=x*x,f!==0&&o[m]>_&&(_=o[m]))}this.nlOmega2=Math.max(0,p)*_+e*g}nlOmega2=0;nonlinOmega(){return Math.sqrt(this.nlOmega2)}locate(t,e,n,s){const r=this.Lx/2,a=this.Lz/2;return Math.abs(t)>r+n||Math.abs(e)>a+n?-1:(s.xc=Math.min(Math.max(t,-r),r),s.zc=Math.min(Math.max(e,-a),a),s.baseY=0,0)}range(){return[0,this.bank.M]}radiators(){const t=this.Lx/2,e=this.Lz/2,n=uh(t,e,6e3,()=>!0);return[{bank:this.bank,y0:0,up:!0,...n,area:this.Lx*this.Lz,back:-1,shortCircuit:0,comp:this.comp,phiAt:(s,r)=>this.phi(0,n.px[s],n.pz[s],r),phiNear:(s,r,a)=>this.phi(0,Math.min(Math.max(s,-t),t),Math.min(Math.max(r,-e),e),a),kappa:Float64Array.from(this.kappa2,Math.sqrt)}]}phi(t,e,n,s){const r=(e/this.Lx+.5)*Math.PI,a=(n/this.Lz+.5)*Math.PI;for(let o=0;o<s.length&&o<this.mx.length;o++)s[o]=2*Math.sin(this.mx[o]*r)*Math.sin(this.nz[o]*a)}visual(){const e=Math.max(8,Math.round(72*this.Lz/this.Lx)),n=new Float32Array(73*(e+1)*3);let s=0;for(let u=0;u<=e;u++)for(let d=0;d<=72;d++)n[s++]=(d/72-.5)*this.Lx,n[s++]=0,n[s++]=(u/e-.5)*this.Lz;const r=[];for(let u=0;u<e;u++)for(let d=0;d<72;d++){const p=u*73+d,g=p+1,_=p+72+1,m=_+1;r.push(p,_,g,g,_,m)}const a=n.length/3,o=this.vis,l=new Float32Array(a*o),h=new Float64Array(this.bank.M);for(let u=0;u<a;u++){this.phi(0,n[u*3],n[u*3+2],h);for(let d=0;d<o;d++)l[u*o+d]=h[d]}const c=new Int32Array(o);for(let u=0;u<o;u++)c[u]=u;return{positions:n,indices:new Uint32Array(r),phi:l,visModes:c}}decor(){return{type:"plate",w:this.Lx,d:this.Lz,thick:this.thick,groundY:this.groundY,material:this.matKey}}}const Fl={uniform:[1,2.756,5.404,8.933,13.34,19.9],xylophone:[1,3,6.1,10.3,14.8],marimba:[1,4,9.9,16.6,22.4],tongue:[1,6.267,17.55,34.39,56.84]};class Ju extends Vo{kind="bars";bars=[];width;thick;gap;tongue;res=null;resMix;resDrive;barCenterPhi=[];matKey;resOn;constructor(t,e=null){super();const n=gi(t.barMaterial);this.mat=n,this.matKey=t.barMaterial,this.width=t.barWidth/1e3,this.thick=t.barThickness/1e3,this.gap=t.barGap/1e3,this.tongue=t.barTuning==="tongue";const s=Fl[t.barTuning]??Fl.uniform,r=lh(t).slice(0,Math.max(1,t.barCount)),a=Math.min(t.fmax,.45*t.sampleRate),o=r.length,l=this.width+this.gap,h=n.E/(2*(1+n.nu)),c=this.width,u=this.thick,d=c*u**3/3*(1-.63*u/c),p=c*u*(c*c+u*u)/12,g=Math.sqrt(h*d/(n.rho*p)),_=[],m=[];for(let T=1;T<=6;T++)if(this.tongue){const P=Pl(T);_.push(Vs(S=>Du(P,S))),m.push(Vs(S=>Math.sin((2*T-1)*Math.PI*S/2)))}else{const P=Cl(T);_.push(Vs(S=>Pu(P,S))),m.push(Vs(S=>Math.cos(T*Math.PI*S)))}const f=[],x=[],M=[],v=[];for(let T=0;T<o;T++){const P=Lu(r[T]),S=Math.sqrt(n.E*u*u/(12*n.rho)),y=this.tongue?Pl(1):Cl(1);let C=Math.sqrt(y*y*S/(2*Math.PI*P));!this.tongue&&t.barTuning!=="uniform"&&(C*=.84),C=Math.min(Math.max(C,.04),1.6);const I=(T-(o-1)/2)*l,F=f.length,k=[],W=[],B=n.rho*C*c*u,Z=Cr(s.map(J=>2*Math.PI*P*J),t.decay,t.hfDamp);s.forEach((J,it)=>{const ut=P*J;ut>a||(f.push(2*Math.PI*ut),x.push(Z[it]),M.push(B),k.push(0),W.push(_[it]),v.push((this.tongue,2)))});for(let J=1;J<=3;J++){const it=this.tongue?(2*J-1)/(4*C)*g:J/(2*C)*g;if(it>a)break;const ut=2*Math.PI*it;f.push(ut),x.push(6.9078/t.decay*Math.pow(ut/(2*Math.PI*P),t.hfDamp)*1.5),M.push(B),k.push(1),W.push(m[J-1]),v.push(2*Math.sqrt(3))}const G=ws/(4*P*Math.pow(2,t.resTune/1200));this.bars.push({x:I,len:C,hz:P,start:F,count:f.length-F,kinds:Int8Array.from(k),tables:W,tubeLen:G})}this.bank=new In(f,x,M,e),this.maxPhi=Float64Array.from(v),this.groundY=-.16,this.bendLever=this.thick/2,this.maxDepth=Math.max(this.thick*.9,.002),this.resOn=t.resonators,this.resMix=t.resMix;const D=[],w=[];for(const T of this.bars){const P=T.hz*Math.pow(2,t.resTune/1200);for(const C of[1,3]){const I=2*Math.PI*Math.min(P*C,a);D.push(I),w.push(I/(2*t.resQ*(C===1?1:.7)))}const S=new Float64Array(T.count),y=this.tongue?.85:.5;for(let C=0;C<T.count;C++)S[C]=T.kinds[C]===0?Dl(T.tables[C],y):0;this.barCenterPhi.push(S)}this.resOn&&(this.res=new In(D,w,new Float64Array(D.length).fill(1))),this.resDrive=new Float64Array(D.length)}locate(t,e,n,s){const r=this.width+this.gap,a=this.bars.length,o=Math.round(t/r+(a-1)/2);let l=-1,h=1/0;for(let u=Math.max(0,o-1);u<=Math.min(a-1,o+1);u++){const d=this.bars[u],p=this.width/2,g=d.len/2,_=Math.max(Math.abs(t-d.x)-p,0),m=Math.max(Math.abs(e)-g,0),f=Math.hypot(_,m);if(f<=n&&f<h&&(h=f,l=u),f===0){l=u;break}}if(l<0)return-1;const c=this.bars[l];return s.xc=Math.min(Math.max(t,c.x-this.width/2),c.x+this.width/2),s.zc=Math.min(Math.max(e,-c.len/2),c.len/2),s.baseY=0,l}range(t){const e=this.bars[t];return[e.start,e.count]}phi(t,e,n,s){const r=this.bars[t],a=n/r.len+.5,o=Math.sqrt(3)*(2*(e-r.x)/this.width);for(let l=0;l<r.count;l++){const h=Dl(r.tables[l],a);s[r.start+l]=r.kinds[l]===0?h:h*o}}radiators(){const t=[],e=[],n=[],s=[];let a=0;this.bars.forEach((c,u)=>{for(let d=0;d<48;d++)for(const p of[-.25,.25])t.push(c.x+p*this.width),e.push((d+.5)/48*c.len-c.len/2),n.push(c.len/48*this.width/2),s.push(u);a+=c.len*this.width});const o=Float64Array.from(t),l=Float64Array.from(e),h={xc:0,zc:0,baseY:0};return[{bank:this.bank,y0:0,up:!0,px:o,pz:l,dA:Float64Array.from(n),spacing:Math.max(...this.bars.map(c=>c.len))/48,area:a,back:-1,shortCircuit:this.width,comp:null,kappa:null,phiAt:(c,u)=>{u.fill(0),this.phi(s[c],o[c],l[c],u)},phiNear:(c,u,d)=>{d.fill(0);const p=this.locate(c,u,10,h);p>=0&&this.phi(p,h.xc,h.zc,d)}}]}pointModal(){const t=this.res;if(!t)return[];const e=new Float64Array(t.M*3),n=new Float64Array(t.M),s=Math.PI*(this.width/2)**2;return this.bars.forEach((r,a)=>{for(const o of[2*a,2*a+1])e[o*3]=r.x,e[o*3+1]=-this.thick-.02,e[o*3+2]=this.tongue?.35*r.len:0,n[o]=Pr*ws*this.resMix*Math.sqrt(s/(2*Math.PI))}),[{bank:t,pos:e,gain:n}]}audioStep(t,e){const n=this.res;if(!n)return;const s=this.bank.v;for(let r=0;r<this.bars.length;r++){const a=this.bars[r],o=this.barCenterPhi[r];let l=0;for(let h=0;h<a.count;h++)l+=o[h]*s[a.start+h];n.f[2*r]=2*n.sigma[2*r]*l,n.f[2*r+1]=2*n.sigma[2*r+1]*l*.5}n.step(t)}visual(){const e=[],n=[],s=[];for(const u of this.bars)for(let d=0;d<u.count;d++)u.kinds[d]===0&&d<3&&s.push(u.start+d);for(const u of this.bars)for(let d=0;d<u.count;d++)if(u.kinds[d]===1&&d<u.count){s.push(u.start+d);break}const r=s.length,a=new Map;s.forEach((u,d)=>a.set(u,d));const o=[],l=new Float64Array(this.bank.M),h=this.width/2;for(let u=0;u<this.bars.length;u++){const d=this.bars[u],p=e.length/3;for(let m=0;m<=48;m++){const f=(m/48-.5)*d.len;for(const[x,M]of[[-h,0],[h,0],[h,-this.thick],[-h,-this.thick]]){e.push(d.x+x,M,f),l.fill(0),this.phi(u,d.x+x,f,l);const v=new Array(r).fill(0);for(let D=0;D<d.count;D++){const w=a.get(d.start+D);w!==void 0&&(v[w]=l[d.start+D])}o.push(v)}}for(let m=0;m<48;m++){const f=p+m*4,x=f+4;for(let M=0;M<4;M++){const v=f+M,D=f+(M+1)%4,w=x+M,T=x+(M+1)%4;n.push(v,w,D,D,w,T)}}const g=p,_=p+48*4;n.push(g,g+1,g+2,g,g+2,g+3),n.push(_,_+2,_+1,_,_+3,_+2)}const c=new Float32Array(o.length*r);return o.forEach((u,d)=>u.forEach((p,g)=>c[d*r+g]=p)),{positions:Float32Array.from(e),indices:Uint32Array.from(n),phi:c,visModes:Int32Array.from(s)}}decor(){return{type:"bars",groundY:this.groundY,material:this.matKey,resonators:this.resOn,bars:this.bars.map(t=>({x:t.x,len:t.len,width:this.width,thick:this.thick,tubeLen:t.tubeLen,hz:t.hz,tongue:this.tongue}))}}}function Qu(i,t=null){return i.surface==="plate"?new Ku(i,t):i.surface==="bars"?new Ju(i,t):new Zu(i,t)}class Gr{constructor(t,e,n){this.root=t,this.state=e,this.onChange=n}bound=[];addSection(t){const e=document.createElement("div");e.className="section"+(t.closed?" closed":"")+(t.cls?" "+t.cls:"");const n=document.createElement("div");if(n.className="sh",t.enableKey){const o=document.createElement("input");o.type="checkbox",o.checked=!!this.state[t.enableKey],o.addEventListener("click",l=>l.stopPropagation()),o.addEventListener("change",()=>this.set(t.enableKey,o.checked)),n.appendChild(o),this.bound.push({el:o,ctl:{key:t.enableKey,label:"",type:"toggle"},refresh:()=>o.checked=!!this.state[t.enableKey]})}const s=document.createElement("span");if(s.textContent=t.title,n.appendChild(s),t.badge){const o=document.createElement("span");o.className="badge",o.textContent=t.badge,n.appendChild(o)}const r=document.createElement("span");r.className="chev",r.textContent="▾",n.appendChild(r),n.addEventListener("click",()=>e.classList.toggle("closed"));const a=document.createElement("div");a.className="sb",e.append(n,a);for(const o of t.controls)a.appendChild(this.build(o));return this.root.appendChild(e),this.refreshVisibility(),e}set(t,e){this.state[t]=e,this.onChange(t,e),this.refreshVisibility()}build(t){const e=document.createElement("div");if(t.type==="note"){e.className="note";const s=()=>e.textContent=typeof t.text=="function"?t.text(this.state):t.text;return s(),this.bound.push({el:e,ctl:t,refresh:s}),e}if(t.type==="preset"){e.className="row full preset";const s=document.createElement("span");s.className="lab",s.textContent=t.label;const r=document.createElement("select"),a=document.createElement("option");a.value="",a.textContent="Load preset…",a.disabled=!0,r.appendChild(a);for(const o of t.options){const l=document.createElement("option");l.value=o,l.textContent=o,r.appendChild(l)}return r.value="",r.addEventListener("change",()=>{const o=r.value;r.value="",o&&t.onPick(o)}),e.append(s,r),this.bound.push({el:e,ctl:t,refresh:()=>{}}),e}if(t.type==="buttons"){e.className="btnrow";for(const s of t.buttons){const r=document.createElement("button");r.className="small "+(s.cls??""),r.textContent=s.label,s.id&&(r.id=s.id),r.addEventListener("click",()=>s.onClick(r)),e.appendChild(r)}return this.bound.push({el:e,ctl:t,refresh:()=>{}}),e}e.className="row";const n=document.createElement("span");if(n.className="lab",n.textContent=t.label,n.title=t.label,e.appendChild(n),t.type==="range"){const s=document.createElement("input");s.type="range";const r=document.createElement("input");r.className="val",r.type="text";const a=1e3,o=u=>t.log?Math.log(u/t.min)/Math.log(t.max/t.min)*a:(u-t.min)/(t.max-t.min)*a,l=u=>{let d=t.log?t.min*Math.pow(t.max/t.min,u/a):t.min+u/a*(t.max-t.min);return t.step&&(d=Math.round(d/t.step)*t.step),+d.toPrecision(10)};s.min="0",s.max=String(a),s.step="1";const h=u=>t.fmt?t.fmt(u):(Math.abs(u)>=1e3?u.toFixed(0):u.toFixed(t.digits??(t.step&&t.step>=1?0:2)))+(t.unit?" "+t.unit:""),c=()=>{const u=this.state[t.key];s.value=String(o(u)),r.value=h(u)};s.addEventListener("input",()=>{const u=l(+s.value);r.value=h(u),this.set(t.key,u)}),s.addEventListener("dblclick",()=>{}),r.addEventListener("change",()=>{const u=parseFloat(r.value);if(isFinite(u)){const d=Math.min(t.max,Math.max(t.min,u));this.set(t.key,d)}c()}),e.append(s,r),c(),this.bound.push({el:e,ctl:t,refresh:c})}else if(t.type==="select"){e.classList.add("full");const s=document.createElement("select");for(const a of t.options){const o=document.createElement("option");Array.isArray(a)?(o.value=a[0],o.textContent=a[1]):(o.value=a,o.textContent=a),s.appendChild(o)}const r=()=>s.value=String(this.state[t.key]);s.addEventListener("change",()=>{const a=this.state[t.key];this.set(t.key,typeof a=="number"?Number(s.value):s.value)}),e.appendChild(s),r(),this.bound.push({el:e,ctl:t,refresh:r})}else if(t.type==="toggle"){e.classList.add("full");const s=document.createElement("input");s.type="checkbox";const r=()=>s.checked=!!this.state[t.key];s.addEventListener("change",()=>this.set(t.key,s.checked));const a=document.createElement("div");a.appendChild(s),e.appendChild(a),r(),this.bound.push({el:e,ctl:t,refresh:r})}else if(t.type==="text"){e.classList.add("full");const s=document.createElement("input");s.type="text";const r=()=>s.value=String(this.state[t.key]);s.addEventListener("change",()=>this.set(t.key,s.value)),e.appendChild(s),r(),this.bound.push({el:e,ctl:t,refresh:r})}return e}refreshAll(){for(const t of this.bound)t.refresh();this.refreshVisibility()}refreshVisibility(){for(const t of this.bound){const e="show"in t.ctl&&t.ctl.show?t.ctl.show(this.state):!0;t.el.style.display=e?"":"none",t.ctl.type==="note"&&t.refresh()}}}class td{n;cos;sin;rev;constructor(t){if(t&t-1)throw new Error("FFT size must be a power of two");this.n=t,this.cos=new Float64Array(t/2),this.sin=new Float64Array(t/2);for(let n=0;n<t/2;n++)this.cos[n]=Math.cos(2*Math.PI*n/t),this.sin[n]=Math.sin(2*Math.PI*n/t);this.rev=new Uint32Array(t);const e=Math.log2(t);for(let n=0;n<t;n++){let s=0;for(let r=0;r<e;r++)s|=(n>>r&1)<<e-1-r;this.rev[n]=s}}transform(t,e,n=!1){const s=this.n,r=this.rev;for(let o=0;o<s;o++){const l=r[o];if(l>o){let h=t[o];t[o]=t[l],t[l]=h,h=e[o],e[o]=e[l],e[l]=h}}const a=n?1:-1;for(let o=2;o<=s;o<<=1){const l=o>>1,h=s/o;for(let c=0;c<s;c+=o)for(let u=0,d=0;u<l;u++,d+=h){const p=this.cos[d],g=a*this.sin[d],_=c+u,m=_+l,f=t[m]*p-e[m]*g,x=t[m]*g+e[m]*p;t[m]=t[_]-f,e[m]=e[_]-x,t[_]+=f,e[_]+=x}}}}class ed{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),new ResizeObserver(()=>{this.peaks=null,this.draw()}).observe(t),t.addEventListener("pointerdown",e=>{t.setPointerCapture(e.pointerId);const n=this.frac(e);this.drag={x0:n,moving:!1}}),t.addEventListener("pointermove",e=>{if(!this.drag)return;const n=this.frac(e);Math.abs(n-this.drag.x0)>.003&&(this.drag.moving=!0),this.drag.moving&&(this.region=[Math.min(n,this.drag.x0),Math.max(n,this.drag.x0)],this.draw())}),t.addEventListener("pointerup",()=>{this.drag&&!this.drag.moving&&(this.region=[0,1]),this.drag=null,this.draw(),this.onRegion?.(this.region)})}ctx;L=null;R=null;rate=48e3;peaks=null;spec=null;specCanvas=null;mode="wave";region=[0,1];heads=[];onRegion=null;drag=null;dropMarks=[];frac(t){const e=this.canvas.getBoundingClientRect();return Math.min(1,Math.max(0,(t.clientX-e.left)/e.width))}setAudio(t,e,n,s=[]){this.L=t,this.R=e,this.rate=n,this.peaks=null,this.spec=null,this.specCanvas=null,this.region=[0,1],this.dropMarks=s,this.draw()}setMode(t){this.mode=t,this.draw()}computePeaks(t){const e=this.L,n=this.R,s=e.length,r=new Float32Array(t*2);for(let a=0;a<t;a++){const o=Math.floor(a/t*s),l=Math.max(o+1,Math.floor((a+1)/t*s));let h=0,c=0;for(let u=o;u<l;u++){const d=.5*(e[u]+n[u]);d<h&&(h=d),d>c&&(c=d)}r[a*2]=h,r[a*2+1]=c}this.peaks=r}computeSpec(t,e){const n=this.L,s=this.R,r=n.length,a=4096,o=new td(a),l=new Float64Array(a),h=new Float64Array(a),c=new Float64Array(a);for(let x=0;x<a;x++)c[x]=.5-.5*Math.cos(2*Math.PI*x/a);const u=Math.min(t,900),d=new ImageData(u,e),p=20,g=this.rate/2,_=new Float32Array(u*e);let m=-200;for(let x=0;x<u;x++){const M=Math.floor((x+.5)/u*r);for(let v=0;v<a;v++){const D=M-a/2+v,w=D>=0&&D<r?.5*(n[D]+s[D]):0;l[v]=w*c[v],h[v]=0}o.transform(l,h);for(let v=0;v<e;v++){const D=p*Math.pow(g/p,1-v/(e-1)),w=p*Math.pow(g/p,1-(v+1)/(e-1)),T=Math.max(1,Math.floor(w/this.rate*a)),P=Math.max(T,Math.ceil(D/this.rate*a));let S=0;for(let C=T;C<=Math.min(P,a/2);C++)S=Math.max(S,l[C]*l[C]+h[C]*h[C]);const y=10*Math.log10(S+1e-20);_[x*e+v]=y,y>m&&(m=y)}}for(let x=0;x<u;x++)for(let M=0;M<e;M++){const v=Math.min(1,Math.max(0,(_[x*e+M]-(m-100))/100)),[D,w,T]=nd(v),P=(M*u+x)*4;d.data[P]=D,d.data[P+1]=w,d.data[P+2]=T,d.data[P+3]=255}this.spec=d;const f=document.createElement("canvas");f.width=u,f.height=e,f.getContext("2d").putImageData(d,0,0),this.specCanvas=f}draw(){const t=this.canvas,e=Math.min(devicePixelRatio,2),n=Math.max(1,Math.floor(t.clientWidth*e)),s=Math.max(1,Math.floor(t.clientHeight*e));(t.width!==n||t.height!==s)&&(t.width=n,t.height=s,this.peaks=null);const r=this.ctx;if(r.fillStyle="#0f1216",r.fillRect(0,0,n,s),!this.L){r.fillStyle="#5c6470",r.font=`${12*e}px Inter, sans-serif`,r.textAlign="center",r.fillText("Press Drop (Space) to simulate. The recorded take appears here.",n/2,s/2);return}if(this.mode==="wave"){(!this.peaks||this.peaks.length!==n*2)&&this.computePeaks(n);const h=this.peaks,c=s/2;r.strokeStyle="#1e242c",r.beginPath(),r.moveTo(0,c),r.lineTo(n,c),r.stroke(),r.fillStyle="#ff9b42";for(let u=0;u<n;u++){const d=c-h[u*2+1]*c*.95,p=c-h[u*2]*c*.95;r.fillRect(u,d,1,Math.max(1,p-d))}}else{this.specCanvas||this.computeSpec(n,Math.min(s,300)),r.imageSmoothingEnabled=!0,r.drawImage(this.specCanvas,0,0,n,s),r.fillStyle="#ffffffaa",r.font=`${10*e}px JetBrains Mono, monospace`,r.textAlign="left";const h=this.rate/2;for(const u of[100,1e3,1e4,2e4,4e4,8e4]){if(u>=h)continue;const d=(1-Math.log(u/20)/Math.log(h/20))*(s-1);r.fillStyle=u===2e4?"#5cc8ff":"#ffffff55",r.fillRect(0,d,n,u===2e4?1.5:1),r.fillStyle="#ffffffbb",r.fillText(u>=1e3?`${u/1e3}k`:`${u}`,4,d-2)}r.fillStyle="#5cc8ff",r.textAlign="right";const c=(1-Math.log(2e4/20)/Math.log(h/20))*(s-1);h>2e4&&r.fillText("↑ ultrasonic: audible when slowed",n-6,c-4)}const a=this.L.length/this.rate;r.fillStyle="#5cc8ff66";for(const h of this.dropMarks)r.fillRect(h/a*n,0,1,s);const[o,l]=this.region;l-o<.999&&(r.fillStyle="#00000088",r.fillRect(0,0,o*n,s),r.fillRect(l*n,0,n-l*n,s),r.fillStyle="#5cc8ff",r.fillRect(o*n,0,1.5,s),r.fillRect(l*n-1,0,1.5,s));for(const h of this.heads)r.fillStyle=h.color,r.fillRect(h.pos*n,0,1.5*e,s)}}function nd(i){const t=[[0,0,4],[40,11,84],[101,21,110],[159,42,99],[212,72,66],[245,125,21],[250,193,39],[252,255,164]],e=i*(t.length-1),n=Math.min(Math.floor(e),t.length-2),s=e-n,r=t[n],a=t[n+1];return[r[0]+(a[0]-r[0])*s,r[1]+(a[1]-r[1])*s,r[2]+(a[2]-r[2])*s]}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="170",Xi={ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},id=0,Ol=1,sd=2,fh=1,ph=2,Rn=3,Kn=0,Ne=1,we=2,Yn=0,qi=1,kl=2,zl=3,Bl=4,rd=5,oi=100,ad=101,od=102,ld=103,cd=104,hd=200,ud=201,dd=202,fd=203,Ga=204,Ha=205,pd=206,md=207,gd=208,_d=209,vd=210,xd=211,Md=212,yd=213,bd=214,Va=0,Wa=1,Xa=2,Ki=3,qa=4,ja=5,Ya=6,$a=7,mh=0,Sd=1,Ed=2,$n=0,wd=1,Td=2,Ad=3,gh=4,Rd=5,Cd=6,Pd=7,_h=300,Ji=301,Qi=302,Za=303,Ka=304,Hr=306,Ja=1e3,ci=1001,Qa=1002,un=1003,Dd=1004,Ws=1005,_n=1006,Qr=1007,hi=1008,Un=1009,vh=1010,xh=1011,Us=1012,Xo=1013,fi=1014,Pn=1015,Ns=1016,qo=1017,jo=1018,ts=1020,Mh=35902,yh=1021,bh=1022,hn=1023,Sh=1024,Eh=1025,ji=1026,es=1027,wh=1028,Yo=1029,Th=1030,$o=1031,Zo=1033,Mr=33776,yr=33777,br=33778,Sr=33779,to=35840,eo=35841,no=35842,io=35843,so=36196,ro=37492,ao=37496,oo=37808,lo=37809,co=37810,ho=37811,uo=37812,fo=37813,po=37814,mo=37815,go=37816,_o=37817,vo=37818,xo=37819,Mo=37820,yo=37821,Er=36492,bo=36494,So=36495,Ah=36283,Eo=36284,wo=36285,To=36286,Ld=3200,Id=3201,Rh=0,Ud=1,qn="",Ge="srgb",is="srgb-linear",Vr="linear",te="srgb",yi=7680,Gl=519,Nd=512,Fd=513,Od=514,Ch=515,kd=516,zd=517,Bd=518,Gd=519,Ao=35044,Hl="300 es",Dn=2e3,Dr=2001;class _i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wr=Math.PI/180,Ro=180/Math.PI;function Zn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Hd(i,t){return(i%t+t)%t}function ta(i,t,e){return(1-e)*i+e*t}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Vd={DEG2RAD:wr};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,s,r,a,o,l,h){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],x=s[1],M=s[4],v=s[7],D=s[2],w=s[5],T=s[8];return r[0]=a*_+o*x+l*D,r[3]=a*m+o*M+l*w,r[6]=a*f+o*v+l*T,r[1]=h*_+c*x+u*D,r[4]=h*m+c*M+u*w,r[7]=h*f+c*v+u*T,r[2]=d*_+p*x+g*D,r[5]=d*m+p*M+g*w,r[8]=d*f+p*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*r,p=h*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*h-c*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(c*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ea.makeScale(t,e)),this}rotate(t){return this.premultiply(ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ea=new Nt;function Ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){const i=Lr("canvas");return i.style.display="block",i}const Vl={};function ys(i){i in Vl||(Vl[i]=!0,console.warn(i))}function Xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:is,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Vr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Wl=[.64,.33,.3,.6,.15,.06],Xl=[.2126,.7152,.0722],ql=[.3127,.329],jl=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yl=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[is]:{primaries:Wl,whitePoint:ql,transfer:Vr,toXYZ:jl,fromXYZ:Yl,luminanceCoefficients:Xl,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:Wl,whitePoint:ql,transfer:te,toXYZ:jl,fromXYZ:Yl,luminanceCoefficients:Xl,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});let bi;class Yd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=Lr("canvas")),bi.width=t.width,bi.height=t.height;const n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ln(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $d=0;class Dh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(na(s[a].image)):r.push(na(s[a]))}else r=na(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zd=0;class Fe extends _i{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=ci,s=ci,r=_n,a=hi,o=hn,l=Un,h=Fe.DEFAULT_ANISOTROPY,c=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Zn(),this.name="",this.source=new Dh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ja:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ja:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=_h;Fe.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,s=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(h+1)/2,v=(p+1)/2,D=(f+1)/2,w=(c+d)/4,T=(u+_)/4,P=(g+m)/4;return M>v&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=T/n):v>D?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=T/r,s=P/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-c)/x,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kd extends _i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Dh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends Kd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Lh extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||h!==p||c!==g){let m=1-o;const f=l*d+h*p+c*g+u*_,x=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const D=Math.sqrt(M),w=Math.atan2(D,f*x);m=Math.sin(m*w)/D,o=Math.sin(o*w)/D}const v=o*x;if(l=l*m+d*v,h=h*m+p*v,c=c*m+g*v,u=u*m+_*v,m===1-o){const D=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=D,h*=D,c*=D,u*=D}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+c*u+l*p-h*d,t[e+1]=l*g+c*d+h*u-o*p,t[e+2]=h*g+c*p+o*d-l*u,t[e+3]=c*g-o*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u-d*p*g;break;case"YXZ":this._x=d*c*u+h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u+d*p*g;break;case"ZXY":this._x=d*c*u-h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u-d*p*g;break;case"ZYX":this._x=d*c*u-h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u+d*p*g;break;case"YZX":this._x=d*c*u+h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u-d*p*g;break;case"XZY":this._x=d*c*u-h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new R,$l=new Nn;class Fs{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),qs.subVectors(this.max,cs),Si.subVectors(t.a,cs),Ei.subVectors(t.b,cs),wi.subVectors(t.c,cs),Bn.subVectors(Ei,Si),Gn.subVectors(wi,Ei),ti.subVectors(Si,wi);let e=[0,-Bn.z,Bn.y,0,-Gn.z,Gn.y,0,-ti.z,ti.y,Bn.z,0,-Bn.x,Gn.z,0,-Gn.x,ti.z,0,-ti.x,-Bn.y,Bn.x,0,-Gn.y,Gn.x,0,-ti.y,ti.x,0];return!sa(e,Si,Ei,wi,qs)||(e=[1,0,0,0,1,0,0,0,1],!sa(e,Si,Ei,wi,qs))?!1:(js.crossVectors(Bn,Gn),e=[js.x,js.y,js.z],sa(e,Si,Ei,wi,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new R,new R,new R,new R,new R,new R,new R,new R],an=new R,Xs=new Fs,Si=new R,Ei=new R,wi=new R,Bn=new R,Gn=new R,ti=new R,cs=new R,qs=new R,js=new R,ei=new R;function sa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ei.fromArray(i,r);const o=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),l=t.dot(ei),h=e.dot(ei),c=n.dot(ei);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Qd=new Fs,hs=new R,ra=new R;class Wr{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);const e=hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(ra)),this.expandByPoint(hs.copy(t.center).sub(ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new R,aa=new R,Ys=new R,Hn=new R,oa=new R,$s=new R,la=new R;class Xr{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){aa.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(aa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ys),o=Hn.dot(this.direction),l=-Hn.dot(Ys),h=Hn.lengthSq(),c=Math.abs(1-a*a);let u,d,p,g;if(c>0)if(u=a*l-o,d=a*o-l,g=r*c,u>=0)if(d>=-g)if(d<=g){const _=1/c;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(aa).addScaledVector(Ys,d),p}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,s,r){oa.subVectors(e,t),$s.subVectors(n,t),la.crossVectors(oa,$s);let a=this.direction.dot(la),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hn.subVectors(this.origin,t);const l=o*this.direction.dot($s.crossVectors(Hn,$s));if(l<0)return null;const h=o*this.direction.dot(oa.cross(Hn));if(h<0||l+h>a)return null;const c=-o*Hn.dot(la);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,a,o,l,h,c,u,d,p,g,_,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,u,d,p,g,_,m)}set(t,e,n,s,r,a,o,l,h,c,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),a=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*c,p=a*u,g=o*c,_=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=p+g*h,e[5]=d-_*h,e[9]=-o*l,e[2]=_-d*h,e[6]=g+p*h,e[10]=a*l}else if(t.order==="YXZ"){const d=l*c,p=l*u,g=h*c,_=h*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*c,p=l*u,g=h*c,_=h*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*c,e[9]=_-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*c,p=a*u,g=o*c,_=o*u;e[0]=l*c,e[4]=g*h-p,e[8]=d*h+_,e[1]=l*u,e[5]=_*h+d,e[9]=p*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,p=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+_,e[5]=a*c,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*c,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tf,t,ef)}lookAt(t,e,n){const s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Vn.crossVectors(n,Xe),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Vn.crossVectors(n,Xe)),Vn.normalize(),Zs.crossVectors(Xe,Vn),s[0]=Vn.x,s[4]=Zs.x,s[8]=Xe.x,s[1]=Vn.y,s[5]=Zs.y,s[9]=Xe.y,s[2]=Vn.z,s[6]=Zs.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],x=n[3],M=n[7],v=n[11],D=n[15],w=s[0],T=s[4],P=s[8],S=s[12],y=s[1],C=s[5],I=s[9],F=s[13],k=s[2],W=s[6],B=s[10],Z=s[14],G=s[3],J=s[7],it=s[11],ut=s[15];return r[0]=a*w+o*y+l*k+h*G,r[4]=a*T+o*C+l*W+h*J,r[8]=a*P+o*I+l*B+h*it,r[12]=a*S+o*F+l*Z+h*ut,r[1]=c*w+u*y+d*k+p*G,r[5]=c*T+u*C+d*W+p*J,r[9]=c*P+u*I+d*B+p*it,r[13]=c*S+u*F+d*Z+p*ut,r[2]=g*w+_*y+m*k+f*G,r[6]=g*T+_*C+m*W+f*J,r[10]=g*P+_*I+m*B+f*it,r[14]=g*S+_*F+m*Z+f*ut,r[3]=x*w+M*y+v*k+D*G,r[7]=x*T+M*C+v*W+D*J,r[11]=x*P+M*I+v*B+D*it,r[15]=x*S+M*F+v*Z+D*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*h*u-r*o*d+n*h*d+s*o*p-n*l*p)+_*(+e*l*p-e*h*d+r*a*d-s*a*p+s*h*c-r*l*c)+m*(+e*h*u-e*o*p-r*a*u+n*a*p+r*o*c-n*h*c)+f*(-s*o*c-e*l*u+e*o*d+s*a*u-n*a*d+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],x=u*m*h-_*d*h+_*l*p-o*m*p-u*l*f+o*d*f,M=g*d*h-c*m*h-g*l*p+a*m*p+c*l*f-a*d*f,v=c*_*h-g*u*h+g*o*p-a*_*p-c*o*f+a*u*f,D=g*u*l-c*_*l-g*o*d+a*_*d+c*o*m-a*u*m,w=e*x+n*M+s*v+r*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=x*T,t[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*T,t[2]=(o*m*r-_*l*r+_*s*h-n*m*h-o*s*f+n*l*f)*T,t[3]=(u*l*r-o*d*r-u*s*h+n*d*h+o*s*p-n*l*p)*T,t[4]=M*T,t[5]=(c*m*r-g*d*r+g*s*p-e*m*p-c*s*f+e*d*f)*T,t[6]=(g*l*r-a*m*r-g*s*h+e*m*h+a*s*f-e*l*f)*T,t[7]=(a*d*r-c*l*r+c*s*h-e*d*h-a*s*p+e*l*p)*T,t[8]=v*T,t[9]=(g*u*r-c*_*r-g*n*p+e*_*p+c*n*f-e*u*f)*T,t[10]=(a*_*r-g*o*r+g*n*h-e*_*h-a*n*f+e*o*f)*T,t[11]=(c*o*r-a*u*r-c*n*h+e*u*h+a*n*p-e*o*p)*T,t[12]=D*T,t[13]=(c*_*s-g*u*s+g*n*d-e*_*d-c*n*m+e*u*m)*T,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*T,t[15]=(a*u*s-c*o*s+c*n*l-e*u*l-a*n*d+e*o*d)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,d=r*h,p=r*c,g=r*u,_=a*c,m=a*u,f=o*u,x=l*h,M=l*c,v=l*u,D=n.x,w=n.y,T=n.z;return s[0]=(1-(_+f))*D,s[1]=(p+v)*D,s[2]=(g-M)*D,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(d+f))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+M)*T,s[9]=(m-x)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ti.set(s[0],s[1],s[2]).length();const a=Ti.set(s[4],s[5],s[6]).length(),o=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const h=1/r,c=1/a,u=1/o;return on.elements[0]*=h,on.elements[1]*=h,on.elements[2]*=h,on.elements[4]*=c,on.elements[5]*=c,on.elements[6]*=c,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Dn){const l=this.elements,h=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(o===Dn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Dn){const l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(a-r),d=(e+t)*h,p=(n+s)*c;let g,_;if(o===Dn)g=(a+r)*u,_=-2*u;else if(o===Dr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new R,on=new re,tf=new R(0,0,0),ef=new R(1,1,1),Vn=new R,Zs=new R,Xe=new R,Zl=new re,Kl=new Nn;class xn{constructor(t=0,e=0,n=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kl.setFromEuler(this),this.setFromQuaternion(Kl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Ko{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nf=0;const Jl=new R,Ai=new Nn,En=new re,Ks=new R,us=new R,sf=new R,rf=new Nn,Ql=new R(1,0,0),tc=new R(0,1,0),ec=new R(0,0,1),nc={type:"added"},af={type:"removed"},Ri={type:"childadded",child:null},ca={type:"childremoved",child:null};class xe extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new R,e=new xn,n=new Nn,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Nt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(Ql,t)}rotateY(t){return this.rotateOnAxis(tc,t)}rotateZ(t){return this.rotateOnAxis(ec,t)}translateOnAxis(t,e){return Jl.copy(t).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ql,t)}translateY(t){return this.translateOnAxis(tc,t)}translateZ(t){return this.translateOnAxis(ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(us,Ks,this.up):En.lookAt(Ks,us,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(En),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(af),ca.child=t,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}xe.DEFAULT_UP=new R(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new R,wn=new R,ha=new R,Tn=new R,Ci=new R,Pi=new R,ic=new R,ua=new R,da=new R,fa=new R,pa=new se,ma=new se,ga=new se;class nn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),wn.subVectors(n,e),ha.subVectors(t,e);const a=ln.dot(ln),o=ln.dot(wn),l=ln.dot(ha),h=wn.dot(wn),c=wn.dot(ha),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(h*l-o*c)*d,g=(a*c-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(t,e),ma.fromBufferAttribute(t,n),ga.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pa,r.x),a.addScaledVector(ma,r.y),a.addScaledVector(ga,r.z),a}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),wn.subVectors(t,e),ln.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),ln.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ci.subVectors(s,n),Pi.subVectors(r,n),ua.subVectors(t,n);const l=Ci.dot(ua),h=Pi.dot(ua);if(l<=0&&h<=0)return e.copy(n);da.subVectors(t,s);const c=Ci.dot(da),u=Pi.dot(da);if(c>=0&&u<=c)return e.copy(s);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Ci,a);fa.subVectors(t,r);const p=Ci.dot(fa),g=Pi.dot(fa);if(g>=0&&p<=g)return e.copy(r);const _=p*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(Pi,o);const m=c*g-p*u;if(m<=0&&u-c>=0&&p-g>=0)return ic.subVectors(r,s),o=(u-c)/(u-c+(p-g)),e.copy(s).addScaledVector(ic,o);const f=1/(m+_+d);return a=_*f,o=d*f,e.copy(n).addScaledVector(Ci,a).addScaledVector(Pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Js={h:0,s:0,l:0};function _a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Hd(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_a(a,r,t+1/3),this.g=_a(a,r,t),this.b=_a(a,r,t-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Yt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(ve(Ce.r*255,0,255))*65536+Math.round(ve(Ce.g*255,0,255))*256+Math.round(ve(Ce.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ge){Yt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,s=Ce.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Js);const n=ta(Wn.h,Js.h,e),s=ta(Wn.s,Js.s,e),r=ta(Wn.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new zt;zt.NAMES=Ih;let of=0;class vi extends _i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Zn(),this.name="",this.blending=qi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Ha,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ga&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $i extends vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new R,Qs=new et;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ao,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ao&&(t.usage=this.usage),t}}class Uh extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nh extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ht extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let lf=0;const tn=new re,va=new xe,Di=new R,qe=new Fs,ds=new Fs,be=new R;class ue extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ph(t)?Nh:Uh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return va.lookAt(t),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(qe.min,ds.min),qe.expandByPoint(be),be.addVectors(qe.max,ds.max),qe.expandByPoint(be)):(qe.expandByPoint(ds.min),qe.expandByPoint(ds.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)be.fromBufferAttribute(o,h),l&&(Di.fromBufferAttribute(t,h),be.add(Di)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new R,l[P]=new R;const h=new R,c=new R,u=new R,d=new et,p=new et,g=new et,_=new R,m=new R;function f(P,S,y){h.fromBufferAttribute(n,P),c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),c.sub(h),u.sub(h),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(C),o[P].add(_),o[S].add(_),o[y].add(_),l[P].add(m),l[S].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,S=x.length;P<S;++P){const y=x[P],C=y.start,I=y.count;for(let F=C,k=C+I;F<k;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new R,v=new R,D=new R,w=new R;function T(P){D.fromBufferAttribute(s,P),w.copy(D);const S=o[P];M.copy(S),M.sub(D.multiplyScalar(D.dot(S))).normalize(),v.crossVectors(w,S);const C=v.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,C)}for(let P=0,S=x.length;P<S;++P){const y=x[P],C=y.start,I=y.count;for(let F=C,k=C+I;F<k;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new R,r=new R,a=new R,o=new R,l=new R,h=new R,c=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*c;for(let f=0;f<c;f++)d[g++]=h[p++]}return new Te(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],u=r[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sc=new re,ni=new Xr,tr=new Wr,rc=new R,er=new R,nr=new R,ir=new R,xa=new R,sr=new R,ac=new R,rr=new R;class Et extends xe{constructor(t=new ue,e=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){sr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],u=r[l];c!==0&&(xa.fromBufferAttribute(u,t),a?sr.addScaledVector(xa,c):sr.addScaledVector(xa.sub(e),c))}e.add(sr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(r),ni.copy(t.ray).recast(t.near),!(tr.containsPoint(ni.origin)===!1&&(ni.intersectSphere(tr,rc)===null||ni.origin.distanceToSquared(rc)>(t.far-t.near)**2))&&(sc.copy(r).invert(),ni.copy(t.ray).applyMatrix4(sc),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,D=M;v<D;v+=3){const w=o.getX(v),T=o.getX(v+1),P=o.getX(v+2);s=ar(this,f,t,n,h,c,u,w,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const x=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=ar(this,a,t,n,h,c,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,D=M;v<D;v+=3){const w=v,T=v+1,P=v+2;s=ar(this,f,t,n,h,c,u,w,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const x=m,M=m+1,v=m+2;s=ar(this,a,t,n,h,c,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function cf(i,t,e,n,s,r,a,o){let l;if(t.side===Ne?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Kn,o),l===null)return null;rr.copy(o),rr.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(rr);return h<e.near||h>e.far?null:{distance:h,point:rr.clone(),object:i}}function ar(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,er),i.getVertexPosition(l,nr),i.getVertexPosition(h,ir);const c=cf(i,t,e,n,er,nr,ir,ac);if(c){const u=new R;nn.getBarycoord(ac,er,nr,ir,u),s&&(c.uv=nn.getInterpolatedAttribute(s,o,l,h,u,new et)),r&&(c.uv1=nn.getInterpolatedAttribute(r,o,l,h,u,new et)),a&&(c.normal=nn.getInterpolatedAttribute(a,o,l,h,u,new R),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new R,materialIndex:0};nn.getNormal(er,nr,ir,d.normal),c.face=d,c.barycoord=u}return c}class He extends ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(u,2));function g(_,m,f,x,M,v,D,w,T,P,S){const y=v/T,C=D/P,I=v/2,F=D/2,k=w/2,W=T+1,B=P+1;let Z=0,G=0;const J=new R;for(let it=0;it<B;it++){const ut=it*C-F;for(let Rt=0;Rt<W;Rt++){const Bt=Rt*y-I;J[_]=Bt*x,J[m]=ut*M,J[f]=k,h.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[f]=w>0?1:-1,c.push(J.x,J.y,J.z),u.push(Rt/T),u.push(1-it/P),Z+=1}}for(let it=0;it<P;it++)for(let ut=0;ut<T;ut++){const Rt=d+ut+W*it,Bt=d+ut+W*(it+1),q=d+(ut+1)+W*(it+1),Q=d+(ut+1)+W*it;l.push(Rt,Bt,Q),l.push(Bt,q,Q),G+=6}o.addGroup(p,G,S),p+=G,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ie(i){const t={};for(let e=0;e<i.length;e++){const n=ns(i[e]);for(const s in n)t[s]=n[s]}return t}function hf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const uf={clone:ns,merge:Ie};var df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Oh extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new R,oc=new et,lc=new et;class $e extends Oh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,oc,lc),e.subVectors(lc,oc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Ii=1;class pf extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $e(Li,Ii,t,e);s.layers=this.layers,this.add(s);const r=new $e(Li,Ii,t,e);r.layers=this.layers,this.add(r);const a=new $e(Li,Ii,t,e);a.layers=this.layers,this.add(a);const o=new $e(Li,Ii,t,e);o.layers=this.layers,this.add(o);const l=new $e(Li,Ii,t,e);l.layers=this.layers,this.add(l);const h=new $e(Li,Ii,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class kh extends Fe{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class mf extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Yn});r.uniforms.tEquirect.value=e;const a=new Et(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=_n),new pf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ma=new R,gf=new R,_f=new Nt;class cn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ma.subVectors(n,e).cross(gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ma),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_f.getNormalMatrix(t),s=this.coplanarPoint(Ma).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new Wr,or=new R;class Jo{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],x=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,d-h,m-p,v-f).normalize(),n[1].setComponents(l+r,d+h,m+p,v+f).normalize(),n[2].setComponents(l+a,d+c,m+g,v+x).normalize(),n[3].setComponents(l-a,d-c,m-g,v-x).normalize(),n[4].setComponents(l-o,d-u,m-_,v-M).normalize(),e===Dn)n[5].setComponents(l+o,d+u,m+_,v+M).normalize();else if(e===Dr)n[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(or.x=s.normal.x>0?t.max.x:t.min.x,or.y=s.normal.y>0?t.max.y:t.min.y,or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vf(i){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){const c=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];i.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}class qr extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,u=t/o,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<c;f++){const x=f*d-a;for(let M=0;M<h;M++){const v=M*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const M=x+h*f,v=x+h*(f+1),D=x+1+h*(f+1),w=x+1+h*f;p.push(M,v,w),p.push(v,D,w)}this.setIndex(p),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.width,t.height,t.widthSegments,t.heightSegments)}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Af=`#ifdef USE_BATCHING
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Vf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$f="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,_p=`struct PhysicalMaterial {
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
}`,vp=`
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:xf,alphahash_pars_fragment:Mf,alphamap_fragment:yf,alphamap_pars_fragment:bf,alphatest_fragment:Sf,alphatest_pars_fragment:Ef,aomap_fragment:wf,aomap_pars_fragment:Tf,batching_pars_vertex:Af,batching_vertex:Rf,begin_vertex:Cf,beginnormal_vertex:Pf,bsdfs:Df,iridescence_fragment:Lf,bumpmap_pars_fragment:If,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Ff,clipping_planes_vertex:Of,color_fragment:kf,color_pars_fragment:zf,color_pars_vertex:Bf,color_vertex:Gf,common:Hf,cube_uv_reflection_fragment:Vf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:Xf,displacementmap_vertex:qf,emissivemap_fragment:jf,emissivemap_pars_fragment:Yf,colorspace_fragment:$f,colorspace_pars_fragment:Zf,envmap_fragment:Kf,envmap_common_pars_fragment:Jf,envmap_pars_fragment:Qf,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:ap,lightmap_pars_fragment:op,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:_p,lights_fragment_begin:vp,lights_fragment_maps:xp,lights_fragment_end:Mp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:Ep,map_fragment:wp,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Dp,morphcolor_vertex:Lp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:kp,normal_pars_vertex:zp,normal_vertex:Bp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:jp,premultiplied_alpha_fragment:Yp,project_vertex:$p,dithering_fragment:Zp,dithering_pars_fragment:Kp,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:em,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:am,skinnormal_vertex:om,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:_m,background_vert:vm,background_frag:xm,backgroundCube_vert:Mm,backgroundCube_frag:ym,cube_vert:bm,cube_frag:Sm,depth_vert:Em,depth_frag:wm,distanceRGBA_vert:Tm,distanceRGBA_frag:Am,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Dm,meshbasic_vert:Lm,meshbasic_frag:Im,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:km,meshnormal_frag:zm,meshphong_vert:Bm,meshphong_frag:Gm,meshphysical_vert:Hm,meshphysical_frag:Vm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:jm,shadow_vert:Ym,shadow_frag:$m,sprite_vert:Zm,sprite_frag:Km},rt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},mn={basic:{uniforms:Ie([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ie([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ie([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ie([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ie([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ie([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ie([rt.points,rt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ie([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ie([rt.common,rt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ie([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ie([rt.sprite,rt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Ie([rt.common,rt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Ie([rt.lights,rt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};mn.physical={uniforms:Ie([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const lr={r:0,b:0,g:0},si=new xn,Jm=new re;function Qm(i,t,e,n,s,r,a){const o=new zt(0);let l=r===!0?0:1,h,c,u=null,d=0,p=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const v=g(x);v===null?f(o,l):v&&v.isColor&&(f(v,1),M=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===Hr)?(c===void 0&&(c=new Et(new He(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:ns(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),si.copy(M.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(si)),c.material.toneMapped=Yt.getTransfer(v.colorSpace)!==te,(u!==v||d!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new Et(new qr(2,2),new Jn({name:"BackgroundMaterial",uniforms:ns(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Yt.getTransfer(v.colorSpace)!==te,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function f(x,M){x.getRGB(lr,Fh(i)),n.buffers.color.setClear(lr.r,lr.g,lr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:_,addToRenderList:m}}function t0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(y,C,I,F,k){let W=!1;const B=u(F,I,C);r!==B&&(r=B,h(r.object)),W=p(y,F,I,k),W&&g(y,F,I,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(y,C,I,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function u(y,C,I){const F=I.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let W=k[C.id];W===void 0&&(W={},k[C.id]=W);let B=W[F];return B===void 0&&(B=d(l()),W[F]=B),B}function d(y){const C=[],I=[],F=[];for(let k=0;k<e;k++)C[k]=0,I[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:F,object:y,attributes:{},index:null}}function p(y,C,I,F){const k=r.attributes,W=C.attributes;let B=0;const Z=I.getAttributes();for(const G in Z)if(Z[G].location>=0){const it=k[G];let ut=W[G];if(ut===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),it===void 0||it.attribute!==ut||ut&&it.data!==ut.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(y,C,I,F){const k={},W=C.attributes;let B=0;const Z=I.getAttributes();for(const G in Z)if(Z[G].location>=0){let it=W[G];it===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));const ut={};ut.attribute=it,it&&it.data&&(ut.data=it.data),k[G]=ut,B++}r.attributes=k,r.attributesNum=B,r.index=F}function _(){const y=r.newAttributes;for(let C=0,I=y.length;C<I;C++)y[C]=0}function m(y){f(y,0)}function f(y,C){const I=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;I[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),k[y]!==C&&(i.vertexAttribDivisor(y,C),k[y]=C)}function x(){const y=r.newAttributes,C=r.enabledAttributes;for(let I=0,F=C.length;I<F;I++)C[I]!==y[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function M(y,C,I,F,k,W,B){B===!0?i.vertexAttribIPointer(y,C,I,k,W):i.vertexAttribPointer(y,C,I,F,k,W)}function v(y,C,I,F){_();const k=F.attributes,W=I.getAttributes(),B=C.defaultAttributeValues;for(const Z in W){const G=W[Z];if(G.location>=0){let J=k[Z];if(J===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const it=J.normalized,ut=J.itemSize,Rt=t.get(J);if(Rt===void 0)continue;const Bt=Rt.buffer,q=Rt.type,Q=Rt.bytesPerElement,ft=q===i.INT||q===i.UNSIGNED_INT||J.gpuType===Xo;if(J.isInterleavedBufferAttribute){const st=J.data,At=st.stride,Dt=J.offset;if(st.isInstancedInterleavedBuffer){for(let Gt=0;Gt<G.locationSize;Gt++)f(G.location+Gt,st.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Gt=0;Gt<G.locationSize;Gt++)m(G.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Gt=0;Gt<G.locationSize;Gt++)M(G.location+Gt,ut/G.locationSize,q,it,At*Q,(Dt+ut/G.locationSize*Gt)*Q,ft)}else{if(J.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)f(G.location+st,J.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let st=0;st<G.locationSize;st++)m(G.location+st);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let st=0;st<G.locationSize;st++)M(G.location+st,ut/G.locationSize,q,it,ut*Q,ut/G.locationSize*st*Q,ft)}}else if(B!==void 0){const it=B[Z];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(G.location,it);break;case 3:i.vertexAttrib3fv(G.location,it);break;case 4:i.vertexAttrib4fv(G.location,it);break;default:i.vertexAttrib1fv(G.location,it)}}}}x()}function D(){P();for(const y in n){const C=n[y];for(const I in C){const F=C[I];for(const k in F)c(F[k].object),delete F[k];delete C[I]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const I in C){const F=C[I];for(const k in F)c(F[k].object),delete F[k];delete C[I]}delete n[y.id]}function T(y){for(const C in n){const I=n[C];if(I[y.id]===void 0)continue;const F=I[y.id];for(const k in F)c(F[k].object),delete F[k];delete I[y.id]}}function P(){S(),a=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function e0(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let p=0;for(let g=0;g<u;g++)p+=c[g];e.update(p,n,1)}function l(h,c,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)a(h[g],c[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=c[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function n0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==hn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const P=T===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Un&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Pn&&!P)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:D,maxSamples:w}}function i0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new cn,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{const x=r?0:n,M=x*4;let v=f.clippingState||null;l.value=v,v=c(g,d,M,p);for(let D=0;D!==M;++D)v[D]=e[D];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,v=p;M!==_;++M,v+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function s0(i){let t=new WeakMap;function e(a,o){return o===Za?a.mapping=Ji:o===Ka&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Za||o===Ka)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new mf(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Bh extends Oh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Hi=4,cc=[.125,.215,.35,.446,.526,.582],li=20,ya=new Bh,hc=new zt;let ba=null,Sa=0,Ea=0,wa=!1;const ai=(1+Math.sqrt(5))/2,Ui=1/ai,uc=[new R(-ai,Ui,0),new R(ai,Ui,0),new R(-Ui,0,ai),new R(Ui,0,ai),new R(0,ai,-Ui),new R(0,ai,Ui),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Co{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ba=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ba,Sa,Ea),this._renderer.xr.enabled=wa,t.scissorTest=!1,cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ba=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Ns,format:hn,colorSpace:is,depthBuffer:!1},s=dc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r0(r)),this._blurMaterial=a0(r,t,e)}return s}_compileMaterial(t){const e=new Et(this._lodPlanes[0],t);this._renderer.compile(e,ya)}_sceneToCubeUV(t,e,n,s){const o=new $e(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(hc),c.toneMapping=$n,c.autoClear=!1;const p=new $i({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new Et(new He,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(hc),_=!0);for(let f=0;f<6;f++){const x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(h[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,h[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,h[f]));const M=this._cubeSize;cr(s,x*M,f>2?M:0,M,M),c.setRenderTarget(s),_&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ji||t.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;cr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ya)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=uc[(s-r-1)%uc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new Et(this._lodPlanes[s],h),d=h.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*li-1),_=r/g,m=isFinite(r)?1+Math.floor(c*_):li;m>li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);const f=[];let x=0;for(let T=0;T<li;++T){const P=T/_,S=Math.exp(-P*P/2);f.push(S),T===0?x+=S:T<m&&(x+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const v=this._sizeLods[s],D=3*v*(s>M-Hi?s-M+Hi:0),w=4*(this._cubeSize-v);cr(e,D,w,3*v,2*v),l.setRenderTarget(e),l.render(u,ya)}}function r0(i){const t=[],e=[],n=[];let s=i;const r=i-Hi+1+cc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Hi?l=cc[a-i+Hi-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,g=6,_=3,m=2,f=1,x=new Float32Array(_*g*p),M=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let w=0;w<p;w++){const T=w%3*2/3-1,P=w>2?0:-1,S=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];x.set(S,_*g*w),M.set(d,m*g*w);const y=[w,w,w,w,w,w];v.set(y,f*g*w)}const D=new ue;D.setAttribute("position",new Te(x,_)),D.setAttribute("uv",new Te(M,m)),D.setAttribute("faceIndex",new Te(v,f)),t.push(D),s>Hi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dc(i,t,e){const n=new pi(i,t,e);return n.texture.mapping=Hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function a0(i,t,e){const n=new Float32Array(li),s=new R(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function fc(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function pc(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function o0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Za||l===Ka,c=l===Ji||l===Qi;if(h||c){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Co(i)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return h&&p&&p.height>0||c&&p&&s(p)?(e===null&&(e=new Co(i)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function l0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function c0(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function h(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let M=0,v=x.length;M<v;M+=3){const D=x[M+0],w=x[M+1],T=x[M+2];d.push(D,w,w,T,T,D)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const D=M+0,w=M+1,T=M+2;d.push(D,w,w,T,T,D)}}else return;const m=new(Ph(d)?Nh:Uh)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function c(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function h0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function h(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function c(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*_[x];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function u0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d0(i,t,e){const n=new WeakMap,s=new se;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*D*4*u),T=new Lh(w,v,D,u);T.type=Pn,T.needsUpdate=!0;const P=M*4;for(let y=0;y<u;y++){const C=m[y],I=f[y],F=x[y],k=v*D*4*y;for(let W=0;W<C.count;W++){const B=W*P;p===!0&&(s.fromBufferAttribute(C,W),w[k+B+0]=s.x,w[k+B+1]=s.y,w[k+B+2]=s.z,w[k+B+3]=0),g===!0&&(s.fromBufferAttribute(I,W),w[k+B+4]=s.x,w[k+B+5]=s.y,w[k+B+6]=s.z,w[k+B+7]=0),_===!0&&(s.fromBufferAttribute(F,W),w[k+B+8]=s.x,w[k+B+9]=s.y,w[k+B+10]=s.z,w[k+B+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new et(v,D)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function f0(i,t,e,n){let s=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}class Gh extends Fe{constructor(t,e,n,s,r,a,o,l,h,c=ji){if(c!==ji&&c!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ji&&(n=fi),n===void 0&&c===es&&(n=ts),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Hh=new Fe,mc=new Gh(1,1),Vh=new Lh,Wh=new Jd,Xh=new kh,gc=[],_c=[],vc=new Float32Array(16),xc=new Float32Array(9),Mc=new Float32Array(4);function ss(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=gc[s];if(r===void 0&&(r=new Float32Array(s),gc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jr(i,t){let e=_c[t];e===void 0&&(e=new Int32Array(t),_c[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function g0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function v0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;Mc.set(n),i.uniformMatrix2fv(this.addr,!1,Mc),ye(e,n)}}function x0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;xc.set(n),i.uniformMatrix3fv(this.addr,!1,xc),ye(e,n)}}function M0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;vc.set(n),i.uniformMatrix4fv(this.addr,!1,vc),ye(e,n)}}function y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function E0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function w0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function T0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function A0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function C0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(mc.compareFunction=Ch,r=mc):r=Hh,e.setTexture2D(t||r,s)}function P0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wh,s)}function D0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xh,s)}function L0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vh,s)}function I0(i){switch(i){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return _0;case 35674:return v0;case 35675:return x0;case 35676:return M0;case 5124:case 35670:return y0;case 35667:case 35671:return b0;case 35668:case 35672:return S0;case 35669:case 35673:return E0;case 5125:return w0;case 36294:return T0;case 36295:return A0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return L0}}function U0(i,t){i.uniform1fv(this.addr,t)}function N0(i,t){const e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function F0(i,t){const e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function O0(i,t){const e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function k0(i,t){const e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function z0(i,t){const e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B0(i,t){const e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G0(i,t){i.uniform1iv(this.addr,t)}function H0(i,t){i.uniform2iv(this.addr,t)}function V0(i,t){i.uniform3iv(this.addr,t)}function W0(i,t){i.uniform4iv(this.addr,t)}function X0(i,t){i.uniform1uiv(this.addr,t)}function q0(i,t){i.uniform2uiv(this.addr,t)}function j0(i,t){i.uniform3uiv(this.addr,t)}function Y0(i,t){i.uniform4uiv(this.addr,t)}function $0(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Hh,r[a])}function Z0(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wh,r[a])}function K0(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Xh,r[a])}function J0(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vh,r[a])}function Q0(i){switch(i){case 5126:return U0;case 35664:return N0;case 35665:return F0;case 35666:return O0;case 35674:return k0;case 35675:return z0;case 35676:return B0;case 5124:case 35670:return G0;case 35667:case 35671:return H0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return j0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}class tg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I0(e.type)}}class eg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q0(e.type)}}class ng{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ta=/(\w+)(\])?(\[|\.)?/g;function yc(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){const n=i.name,s=n.length;for(Ta.lastIndex=0;;){const r=Ta.exec(n),a=Ta.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){yc(e,h===void 0?new tg(o,i,t):new eg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ng(o),yc(e,u)),e=u}}}class Tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ig(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function bc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const sg=37297;let rg=0;function ag(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Sc=new Nt;function og(i){Yt._getMatrix(Sc,Yt.workingColorSpace,i);const t=`mat3( ${Sc.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ec(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ag(i.getShaderSource(t),a)}else return s}function lg(i,t){const e=og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cg(i,t){let e;switch(t){case wd:e="Linear";break;case Td:e="Reinhard";break;case Ad:e="Cineon";break;case gh:e="ACESFilmic";break;case Cd:e="AgX";break;case Pd:e="Neutral";break;case Rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const hr=new R;function hg(){Yt.getLuminanceCoefficients(hr);const i=hr.x.toFixed(4),t=hr.y.toFixed(4),e=hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function dg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bs(i){return i!==""}function wc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(i){return i.replace(pg,gg)}const mg=new Map;function gg(i,t){let e=Ot[t];if(e===void 0){const n=mg.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Po(e)}const _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ac(i){return i.replace(_g,vg)}function vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function xg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case Hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qi:t="ENVMAP_MODE_REFRACTION";break}return t}function bg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mh:t="ENVMAP_BLENDING_MULTIPLY";break;case Sd:t="ENVMAP_BLENDING_MIX";break;case Ed:t="ENVMAP_BLENDING_ADD";break}return t}function Sg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Eg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=xg(e),h=Mg(e),c=yg(e),u=bg(e),d=Sg(e),p=ug(e),g=dg(r),_=s.createProgram();let m,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),f.length>0&&(f+=`
`)):(m=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),f=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Ot.tonemapping_pars_fragment:"",e.toneMapping!==$n?cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,lg("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),a=Po(a),a=wc(a,e),a=Tc(a,e),o=Po(o),o=wc(o,e),o=Tc(o,e),a=Ac(a),o=Ac(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=x+m+a,v=x+f+o,D=bc(s,s.VERTEX_SHADER,M),w=bc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,D),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(C){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(D).trim(),k=s.getShaderInfoLog(w).trim();let W=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,w);else{const Z=Ec(s,D,"vertex"),G=Ec(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+Z+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(F===""||k==="")&&(B=!1);B&&(C.diagnostics={runnable:W,programLog:I,vertexShader:{log:F,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(D),s.deleteShader(w),P=new Tr(s,_),S=fg(s,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,sg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=w,this}let wg=0;class Tg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ag(t),e.set(t,n)),n}}class Ag{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}}function Rg(i,t,e,n,s,r,a){const o=new Ko,l=new Tg,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,I,F){const k=I.fog,W=F.geometry,B=S.isMeshStandardMaterial?I.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),G=Z&&Z.mapping===Hr?Z.image.height:null,J=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ut=it!==void 0?it.length:0;let Rt=0;W.morphAttributes.position!==void 0&&(Rt=1),W.morphAttributes.normal!==void 0&&(Rt=2),W.morphAttributes.color!==void 0&&(Rt=3);let Bt,q,Q,ft;if(J){const Qt=mn[J];Bt=Qt.vertexShader,q=Qt.fragmentShader}else Bt=S.vertexShader,q=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),ft=l.getFragmentShaderID(S);const st=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,Gt=F.isBatchedMesh===!0,de=!!S.map,qt=!!S.matcap,pe=!!Z,O=!!S.aoMap,Je=!!S.lightMap,Vt=!!S.bumpMap,Wt=!!S.normalMap,wt=!!S.displacementMap,le=!!S.emissiveMap,St=!!S.metalnessMap,A=!!S.roughnessMap,b=S.anisotropy>0,z=S.clearcoat>0,Y=S.dispersion>0,K=S.iridescence>0,j=S.sheen>0,Mt=S.transmission>0,lt=b&&!!S.anisotropyMap,pt=z&&!!S.clearcoatMap,jt=z&&!!S.clearcoatNormalMap,tt=z&&!!S.clearcoatRoughnessMap,mt=K&&!!S.iridescenceMap,Tt=K&&!!S.iridescenceThicknessMap,Ct=j&&!!S.sheenColorMap,gt=j&&!!S.sheenRoughnessMap,Xt=!!S.specularMap,Ft=!!S.specularColorMap,ae=!!S.specularIntensityMap,L=Mt&&!!S.transmissionMap,at=Mt&&!!S.thicknessMap,X=!!S.gradientMap,$=!!S.alphaMap,dt=S.alphaTest>0,ct=!!S.alphaHash,It=!!S.extensions;let fe=$n;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(fe=i.toneMapping);const Ae={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:q,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Gt,batchingColor:Gt&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:is,alphaToCoverage:!!S.alphaToCoverage,map:de,matcap:qt,envMap:pe,envMapMode:pe&&Z.mapping,envMapCubeUVHeight:G,aoMap:O,lightMap:Je,bumpMap:Vt,normalMap:Wt,displacementMap:d&&wt,emissiveMap:le,normalMapObjectSpace:Wt&&S.normalMapType===Ud,normalMapTangentSpace:Wt&&S.normalMapType===Rh,metalnessMap:St,roughnessMap:A,anisotropy:b,anisotropyMap:lt,clearcoat:z,clearcoatMap:pt,clearcoatNormalMap:jt,clearcoatRoughnessMap:tt,dispersion:Y,iridescence:K,iridescenceMap:mt,iridescenceThicknessMap:Tt,sheen:j,sheenColorMap:Ct,sheenRoughnessMap:gt,specularMap:Xt,specularColorMap:Ft,specularIntensityMap:ae,transmission:Mt,transmissionMap:L,thicknessMap:at,gradientMap:X,opaque:S.transparent===!1&&S.blending===qi&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:dt,alphaHash:ct,combine:S.combine,mapUv:de&&_(S.map.channel),aoMapUv:O&&_(S.aoMap.channel),lightMapUv:Je&&_(S.lightMap.channel),bumpMapUv:Vt&&_(S.bumpMap.channel),normalMapUv:Wt&&_(S.normalMap.channel),displacementMapUv:wt&&_(S.displacementMap.channel),emissiveMapUv:le&&_(S.emissiveMap.channel),metalnessMapUv:St&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:lt&&_(S.anisotropyMap.channel),clearcoatMapUv:pt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(S.sheenRoughnessMap.channel),specularMapUv:Xt&&_(S.specularMap.channel),specularColorMapUv:Ft&&_(S.specularColorMap.channel),specularIntensityMapUv:ae&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:at&&_(S.thicknessMap.channel),alphaMapUv:$&&_(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Wt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(de||$),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:F.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:de&&S.map.isVideoTexture===!0&&Yt.getTransfer(S.map.colorSpace)===te,decodeVideoTextureEmissive:le&&S.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(S.emissiveMap.colorSpace)===te,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===we,flipSided:S.side===Ne,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=h.has(1),Ae.vertexUv2s=h.has(2),Ae.vertexUv3s=h.has(3),h.clear(),Ae}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(y,S),M(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const y=g[S.type];let C;if(y){const I=mn[y];C=uf.clone(I.uniforms)}else C=S.uniforms;return C}function D(S,y){let C;for(let I=0,F=c.length;I<F;I++){const k=c[I];if(k.cacheKey===y){C=k,++C.usedTimes;break}}return C===void 0&&(C=new Eg(i,y,S,r),c.push(C)),C}function w(S){if(--S.usedTimes===0){const y=c.indexOf(S);c[y]=c[c.length-1],c.pop(),S.destroy()}}function T(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:D,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:P}}function Cg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Cc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function h(u,d){e.length>1&&e.sort(u||Pg),n.length>1&&n.sort(d||Cc),s.length>1&&s.sort(d||Cc)}function c(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function Dg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Pc,i.set(n,[a])):s>=r.length?(a=new Pc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new zt};break;case"SpotLight":e={position:new R,direction:new R,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Ig(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ug=0;function Ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fg(i){const t=new Lg,e=Ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new R);const s=new R,r=new re,a=new re;function o(h){let c=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,x=0,M=0,v=0,D=0,w=0,T=0;h.sort(Ng);for(let S=0,y=h.length;S<y;S++){const C=h[S],I=C.color,F=C.intensity,k=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=I.r*F,u+=I.g*F,d+=I.b*F;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],F);T++}else if(C.isDirectionalLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Z=C.shadow,G=e.get(C);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=C.shadow.matrix,x++}n.directional[p]=B,p++}else if(C.isSpotLight){const B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(I).multiplyScalar(F),B.distance=k,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[_]=B;const Z=C.shadow;if(C.map&&(n.spotLightMap[D]=C.map,D++,Z.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[_]=Z.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=W,v++}_++}else if(C.isRectAreaLight){const B=t.get(C);B.color.copy(I).multiplyScalar(F),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=B,m++}else if(C.isPointLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const Z=C.shadow,G=e.get(C);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=B,g++}else if(C.isHemisphereLight){const B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(F),B.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[f]=B,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==x||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==D||P.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+D-w,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=x,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=D,P.numLightProbes=T,n.version=Ug++)}function l(h,c){let u=0,d=0,p=0,g=0,_=0;const m=c.matrixWorldInverse;for(let f=0,x=h.length;f<x;f++){const M=h[f];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Dc(i){const t=new Fg(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Og(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Dc(i),t.set(s,[o])):r>=a.length?(o=new Dc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class kg extends vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zg extends vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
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
}`;function Hg(i,t,e){let n=new Jo;const s=new et,r=new et,a=new se,o=new kg({depthPacking:Id}),l=new zg,h={},c=e.maxTextureSize,u={[Kn]:Ne,[Ne]:Kn,[we]:we},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Bg,fragmentShader:Gg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ue;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let f=this.type;this.render=function(w,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Yn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=f!==Rn&&this.type===Rn,k=f===Rn&&this.type!==Rn;for(let W=0,B=w.length;W<B;W++){const Z=w[W],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const J=G.getFrameExtents();if(s.multiply(J),r.copy(G.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/J.x),s.x=r.x*J.x,G.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/J.y),s.y=r.y*J.y,G.mapSize.y=r.y)),G.map===null||F===!0||k===!0){const ut=this.type!==Rn?{minFilter:un,magFilter:un}:{};G.map!==null&&G.map.dispose(),G.map=new pi(s.x,s.y,ut),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const it=G.getViewportCount();for(let ut=0;ut<it;ut++){const Rt=G.getViewport(ut);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),I.viewport(a),G.updateMatrices(Z,ut),n=G.getFrustum(),v(T,P,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Rn&&x(G,P),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,C)};function x(w,T){const P=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new pi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,P,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,P,p,_,null)}function M(w,T,P,S){let y=null;const C=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)y=C;else if(y=P.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=y.uuid,F=T.uuid;let k=h[I];k===void 0&&(k={},h[I]=k);let W=k[F];W===void 0&&(W=y.clone(),k[F]=W,T.addEventListener("dispose",D)),y=W}if(y.visible=T.visible,y.wireframe=T.wireframe,S===Rn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=i.properties.get(y);I.light=P}return y}function v(w,T,P,S,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Rn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const F=t.update(w),k=w.material;if(Array.isArray(k)){const W=F.groups;for(let B=0,Z=W.length;B<Z;B++){const G=W[B],J=k[G.materialIndex];if(J&&J.visible){const it=M(w,J,S,y);w.onBeforeShadow(i,w,T,P,F,it,G),i.renderBufferDirect(P,null,F,it,w,G),w.onAfterShadow(i,w,T,P,F,it,G)}}}else if(k.visible){const W=M(w,k,S,y);w.onBeforeShadow(i,w,T,P,F,W,null),i.renderBufferDirect(P,null,F,W,w,null),w.onAfterShadow(i,w,T,P,F,W,null)}}const I=w.children;for(let F=0,k=I.length;F<k;F++)v(I[F],T,P,S,y)}function D(w){w.target.removeEventListener("dispose",D);for(const P in h){const S=h[P],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Vg={[Va]:Wa,[Xa]:Ya,[qa]:$a,[Ki]:ja,[Wa]:Va,[Ya]:Xa,[$a]:qa,[ja]:Ki};function Wg(i,t){function e(){let L=!1;const at=new se;let X=null;const $=new se(0,0,0,0);return{setMask:function(dt){X!==dt&&!L&&(i.colorMask(dt,dt,dt,dt),X=dt)},setLocked:function(dt){L=dt},setClear:function(dt,ct,It,fe,Ae){Ae===!0&&(dt*=fe,ct*=fe,It*=fe),at.set(dt,ct,It,fe),$.equals(at)===!1&&(i.clearColor(dt,ct,It,fe),$.copy(at))},reset:function(){L=!1,X=null,$.set(-1,0,0,0)}}}function n(){let L=!1,at=!1,X=null,$=null,dt=null;return{setReversed:function(ct){if(at!==ct){const It=t.get("EXT_clip_control");at?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const fe=dt;dt=null,this.setClear(fe)}at=ct},getReversed:function(){return at},setTest:function(ct){ct?st(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(ct){X!==ct&&!L&&(i.depthMask(ct),X=ct)},setFunc:function(ct){if(at&&(ct=Vg[ct]),$!==ct){switch(ct){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=ct}},setLocked:function(ct){L=ct},setClear:function(ct){dt!==ct&&(at&&(ct=1-ct),i.clearDepth(ct),dt=ct)},reset:function(){L=!1,X=null,$=null,dt=null,at=!1}}}function s(){let L=!1,at=null,X=null,$=null,dt=null,ct=null,It=null,fe=null,Ae=null;return{setTest:function(Qt){L||(Qt?st(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Qt){at!==Qt&&!L&&(i.stencilMask(Qt),at=Qt)},setFunc:function(Qt,sn,Mn){(X!==Qt||$!==sn||dt!==Mn)&&(i.stencilFunc(Qt,sn,Mn),X=Qt,$=sn,dt=Mn)},setOp:function(Qt,sn,Mn){(ct!==Qt||It!==sn||fe!==Mn)&&(i.stencilOp(Qt,sn,Mn),ct=Qt,It=sn,fe=Mn)},setLocked:function(Qt){L=Qt},setClear:function(Qt){Ae!==Qt&&(i.clearStencil(Qt),Ae=Qt)},reset:function(){L=!1,at=null,X=null,$=null,dt=null,ct=null,It=null,fe=null,Ae=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap;let c={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,x=null,M=null,v=null,D=null,w=null,T=new zt(0,0,0),P=0,S=!1,y=null,C=null,I=null,F=null,k=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Z=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=Z>=2);let J=null,it={};const ut=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Bt=new se().fromArray(ut),q=new se().fromArray(Rt);function Q(L,at,X,$){const dt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(L,ct),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<X;It++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(at+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ct}const ft={};ft[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Ki),Vt(!1),Wt(Ol),st(i.CULL_FACE),O(Yn);function st(L){c[L]!==!0&&(i.enable(L),c[L]=!0)}function At(L){c[L]!==!1&&(i.disable(L),c[L]=!1)}function Dt(L,at){return u[L]!==at?(i.bindFramebuffer(L,at),u[L]=at,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Gt(L,at){let X=p,$=!1;if(L){X=d.get(at),X===void 0&&(X=[],d.set(at,X));const dt=L.textures;if(X.length!==dt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,It=dt.length;ct<It;ct++)X[ct]=i.COLOR_ATTACHMENT0+ct;X.length=dt.length,$=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,$=!0);$&&i.drawBuffers(X)}function de(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const qt={[oi]:i.FUNC_ADD,[ad]:i.FUNC_SUBTRACT,[od]:i.FUNC_REVERSE_SUBTRACT};qt[ld]=i.MIN,qt[cd]=i.MAX;const pe={[hd]:i.ZERO,[ud]:i.ONE,[dd]:i.SRC_COLOR,[Ga]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[fd]:i.ONE_MINUS_SRC_COLOR,[Ha]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[Md]:i.ONE_MINUS_CONSTANT_COLOR,[yd]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function O(L,at,X,$,dt,ct,It,fe,Ae,Qt){if(L===Yn){_===!0&&(At(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),L!==rd){if(L!==m||Qt!==S){if((f!==oi||v!==oi)&&(i.blendEquation(i.FUNC_ADD),f=oi,v=oi),Qt)switch(L){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,M=null,D=null,w=null,T.set(0,0,0),P=0,m=L,S=Qt}return}dt=dt||at,ct=ct||X,It=It||$,(at!==f||dt!==v)&&(i.blendEquationSeparate(qt[at],qt[dt]),f=at,v=dt),(X!==x||$!==M||ct!==D||It!==w)&&(i.blendFuncSeparate(pe[X],pe[$],pe[ct],pe[It]),x=X,M=$,D=ct,w=It),(fe.equals(T)===!1||Ae!==P)&&(i.blendColor(fe.r,fe.g,fe.b,Ae),T.copy(fe),P=Ae),m=L,S=!1}function Je(L,at){L.side===we?At(i.CULL_FACE):st(i.CULL_FACE);let X=L.side===Ne;at&&(X=!X),Vt(X),L.blending===qi&&L.transparent===!1?O(Yn):O(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const $=L.stencilWrite;o.setTest($),$&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function Wt(L){L!==id?(st(i.CULL_FACE),L!==C&&(L===Ol?i.cullFace(i.BACK):L===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),C=L}function wt(L){L!==I&&(B&&i.lineWidth(L),I=L)}function le(L,at,X){L?(st(i.POLYGON_OFFSET_FILL),(F!==at||k!==X)&&(i.polygonOffset(at,X),F=at,k=X)):At(i.POLYGON_OFFSET_FILL)}function St(L){L?st(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function A(L){L===void 0&&(L=i.TEXTURE0+W-1),J!==L&&(i.activeTexture(L),J=L)}function b(L,at,X){X===void 0&&(J===null?X=i.TEXTURE0+W-1:X=J);let $=it[X];$===void 0&&($={type:void 0,texture:void 0},it[X]=$),($.type!==L||$.texture!==at)&&(J!==X&&(i.activeTexture(X),J=X),i.bindTexture(L,at||ft[L]),$.type=L,$.texture=at)}function z(){const L=it[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ct(L){Bt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Bt.copy(L))}function gt(L){q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function Xt(L,at){let X=h.get(at);X===void 0&&(X=new WeakMap,h.set(at,X));let $=X.get(L);$===void 0&&($=i.getUniformBlockIndex(at,L.name),X.set(L,$))}function Ft(L,at){const $=h.get(at).get(L);l.get(at)!==$&&(i.uniformBlockBinding(at,$,L.__bindingPointIndex),l.set(at,$))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},J=null,it={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,x=null,M=null,v=null,D=null,w=null,T=new zt(0,0,0),P=0,S=!1,y=null,C=null,I=null,F=null,k=null,Bt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:At,bindFramebuffer:Dt,drawBuffers:Gt,useProgram:de,setBlending:O,setMaterial:Je,setFlipSided:Vt,setCullFace:Wt,setLineWidth:wt,setPolygonOffset:le,setScissorTest:St,activeTexture:A,bindTexture:b,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:mt,texImage3D:Tt,updateUBOMapping:Xt,uniformBlockBinding:Ft,texStorage2D:jt,texStorage3D:tt,texSubImage2D:j,texSubImage3D:Mt,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:Ct,viewport:gt,reset:ae}}function Lc(i,t,e,n){const s=Xg(n);switch(e){case yh:return i*t;case Sh:return i*t;case Eh:return i*t*2;case wh:return i*t/s.components*s.byteLength;case Yo:return i*t/s.components*s.byteLength;case Th:return i*t*2/s.components*s.byteLength;case $o:return i*t*2/s.components*s.byteLength;case bh:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Zo:return i*t*4/s.components*s.byteLength;case Mr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:case io:return Math.max(i,16)*Math.max(t,8)/4;case to:case no:return Math.max(i,8)*Math.max(t,8)/2;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Er:case bo:case So:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ah:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xg(i){switch(i){case Un:case vh:return{byteLength:1,components:1};case Us:case xh:case Ns:return{byteLength:2,components:1};case qo:case jo:return{byteLength:2,components:4};case fi:case Xo:case Pn:return{byteLength:4,components:1};case Mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function qg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,c=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return p?new OffscreenCanvas(A,b):Lr("canvas")}function _(A,b,z){let Y=1;const K=St(A);if((K.width>z||K.height>z)&&(Y=z/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor(Y*K.width),Mt=Math.floor(Y*K.height);u===void 0&&(u=g(j,Mt));const lt=b?g(j,Mt):u;return lt.width=j,lt.height=Mt,lt.getContext("2d").drawImage(A,0,0,j,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+j+"x"+Mt+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,b,z,Y,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=b;if(b===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),b===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RG8UI),z===i.UNSIGNED_SHORT&&(j=i.RG16UI),z===i.UNSIGNED_INT&&(j=i.RG32UI),z===i.BYTE&&(j=i.RG8I),z===i.SHORT&&(j=i.RG16I),z===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),z===i.UNSIGNED_INT&&(j=i.RGB32UI),z===i.BYTE&&(j=i.RGB8I),z===i.SHORT&&(j=i.RGB16I),z===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),z===i.UNSIGNED_INT&&(j=i.RGBA32UI),z===i.BYTE&&(j=i.RGBA8I),z===i.SHORT&&(j=i.RGBA16I),z===i.INT&&(j=i.RGBA32I)),b===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),b===i.RGBA){const Mt=K?Vr:Yt.getTransfer(Y);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=Mt===te?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(A,b){let z;return A?b===null||b===fi||b===ts?z=i.DEPTH24_STENCIL8:b===Pn?z=i.DEPTH32F_STENCIL8:b===Us&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===ts?z=i.DEPTH_COMPONENT24:b===Pn?z=i.DEPTH_COMPONENT32F:b===Us&&(z=i.DEPTH_COMPONENT16),z}function D(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==un&&A.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){const b=A.target;b.removeEventListener("dispose",w),P(b),b.isVideoTexture&&c.delete(b)}function T(A){const b=A.target;b.removeEventListener("dispose",T),y(b)}function P(A){const b=n.get(A);if(b.__webglInit===void 0)return;const z=A.source,Y=d.get(z);if(Y){const K=Y[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(A),Object.keys(Y).length===0&&d.delete(z)}n.remove(A)}function S(A){const b=n.get(A);i.deleteTexture(b.__webglTexture);const z=A.source,Y=d.get(z);delete Y[b.__cacheKey],a.memory.textures--}function y(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let K=0;K<b.__webglFramebuffer[Y].length;K++)i.deleteFramebuffer(b.__webglFramebuffer[Y][K]);else i.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[Y]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=A.textures;for(let Y=0,K=z.length;Y<K;Y++){const j=n.get(z[Y]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(z[Y])}n.remove(A)}let C=0;function I(){C=0}function F(){const A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function k(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function W(A,b){const z=n.get(A);if(A.isVideoTexture&&wt(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,A,b);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function B(A,b){const z=n.get(A);if(A.version>0&&z.__version!==A.version){q(z,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function Z(A,b){const z=n.get(A);if(A.version>0&&z.__version!==A.version){q(z,A,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function G(A,b){const z=n.get(A);if(A.version>0&&z.__version!==A.version){Q(z,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}const J={[Ja]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},it={[un]:i.NEAREST,[Dd]:i.NEAREST_MIPMAP_NEAREST,[Ws]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Qr]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},ut={[Nd]:i.NEVER,[Gd]:i.ALWAYS,[Fd]:i.LESS,[Ch]:i.LEQUAL,[Od]:i.EQUAL,[Bd]:i.GEQUAL,[kd]:i.GREATER,[zd]:i.NOTEQUAL};function Rt(A,b){if(b.type===Pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===Qr||b.magFilter===Ws||b.magFilter===hi||b.minFilter===_n||b.minFilter===Qr||b.minFilter===Ws||b.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,J[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,J[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,J[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,it[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,it[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===un||b.minFilter!==Ws&&b.minFilter!==hi||b.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Bt(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",w));const Y=b.source;let K=d.get(Y);K===void 0&&(K={},d.set(Y,K));const j=k(b);if(j!==A.__cacheKey){K[j]===void 0&&(K[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[j].usedTimes++;const Mt=K[A.__cacheKey];Mt!==void 0&&(K[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(b)),A.__cacheKey=j,A.__webglTexture=K[j].texture}return z}function q(A,b,z){let Y=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=i.TEXTURE_3D);const K=Bt(A,b),j=b.source;e.bindTexture(Y,A.__webglTexture,i.TEXTURE0+z);const Mt=n.get(j);if(j.version!==Mt.__version||K===!0){e.activeTexture(i.TEXTURE0+z);const lt=Yt.getPrimaries(Yt.workingColorSpace),pt=b.colorSpace===qn?null:Yt.getPrimaries(b.colorSpace),jt=b.colorSpace===qn||lt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let tt=_(b.image,!1,s.maxTextureSize);tt=le(b,tt);const mt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type);let Ct=M(b.internalFormat,mt,Tt,b.colorSpace,b.isVideoTexture);Rt(Y,b);let gt;const Xt=b.mipmaps,Ft=b.isVideoTexture!==!0,ae=Mt.__version===void 0||K===!0,L=j.dataReady,at=D(b,tt);if(b.isDepthTexture)Ct=v(b.format===es,b.type),ae&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Ct,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Ct,tt.width,tt.height,0,mt,Tt,null));else if(b.isDataTexture)if(Xt.length>0){Ft&&ae&&e.texStorage2D(i.TEXTURE_2D,at,Ct,Xt[0].width,Xt[0].height);for(let X=0,$=Xt.length;X<$;X++)gt=Xt[X],Ft?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,Tt,gt.data):e.texImage2D(i.TEXTURE_2D,X,Ct,gt.width,gt.height,0,mt,Tt,gt.data);b.generateMipmaps=!1}else Ft?(ae&&e.texStorage2D(i.TEXTURE_2D,at,Ct,tt.width,tt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,mt,Tt,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,tt.width,tt.height,0,mt,Tt,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ft&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Ct,Xt[0].width,Xt[0].height,tt.depth);for(let X=0,$=Xt.length;X<$;X++)if(gt=Xt[X],b.format!==hn)if(mt!==null)if(Ft){if(L)if(b.layerUpdates.size>0){const dt=Lc(gt.width,gt.height,b.format,b.type);for(const ct of b.layerUpdates){const It=gt.data.subarray(ct*dt/gt.data.BYTES_PER_ELEMENT,(ct+1)*dt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ct,gt.width,gt.height,1,mt,It)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,tt.depth,mt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ct,gt.width,gt.height,tt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,tt.depth,mt,Tt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Ct,gt.width,gt.height,tt.depth,0,mt,Tt,gt.data)}else{Ft&&ae&&e.texStorage2D(i.TEXTURE_2D,at,Ct,Xt[0].width,Xt[0].height);for(let X=0,$=Xt.length;X<$;X++)gt=Xt[X],b.format!==hn?mt!==null?Ft?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Ct,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,Tt,gt.data):e.texImage2D(i.TEXTURE_2D,X,Ct,gt.width,gt.height,0,mt,Tt,gt.data)}else if(b.isDataArrayTexture)if(Ft){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Ct,tt.width,tt.height,tt.depth),L)if(b.layerUpdates.size>0){const X=Lc(tt.width,tt.height,b.format,b.type);for(const $ of b.layerUpdates){const dt=tt.data.subarray($*X/tt.data.BYTES_PER_ELEMENT,($+1)*X/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,mt,Tt,dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,Tt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,tt.width,tt.height,tt.depth,0,mt,Tt,tt.data);else if(b.isData3DTexture)Ft?(ae&&e.texStorage3D(i.TEXTURE_3D,at,Ct,tt.width,tt.height,tt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,Tt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,tt.width,tt.height,tt.depth,0,mt,Tt,tt.data);else if(b.isFramebufferTexture){if(ae)if(Ft)e.texStorage2D(i.TEXTURE_2D,at,Ct,tt.width,tt.height);else{let X=tt.width,$=tt.height;for(let dt=0;dt<at;dt++)e.texImage2D(i.TEXTURE_2D,dt,Ct,X,$,0,mt,Tt,null),X>>=1,$>>=1}}else if(Xt.length>0){if(Ft&&ae){const X=St(Xt[0]);e.texStorage2D(i.TEXTURE_2D,at,Ct,X.width,X.height)}for(let X=0,$=Xt.length;X<$;X++)gt=Xt[X],Ft?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,mt,Tt,gt):e.texImage2D(i.TEXTURE_2D,X,Ct,mt,Tt,gt);b.generateMipmaps=!1}else if(Ft){if(ae){const X=St(tt);e.texStorage2D(i.TEXTURE_2D,at,Ct,X.width,X.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Tt,tt)}else e.texImage2D(i.TEXTURE_2D,0,Ct,mt,Tt,tt);m(b)&&f(Y),Mt.__version=j.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Q(A,b,z){if(b.image.length!==6)return;const Y=Bt(A,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);const j=n.get(K);if(K.version!==j.__version||Y===!0){e.activeTexture(i.TEXTURE0+z);const Mt=Yt.getPrimaries(Yt.workingColorSpace),lt=b.colorSpace===qn?null:Yt.getPrimaries(b.colorSpace),pt=b.colorSpace===qn||Mt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const jt=b.isCompressedTexture||b.image[0].isCompressedTexture,tt=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let $=0;$<6;$++)!jt&&!tt?mt[$]=_(b.image[$],!0,s.maxCubemapSize):mt[$]=tt?b.image[$].image:b.image[$],mt[$]=le(b,mt[$]);const Tt=mt[0],Ct=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),Xt=M(b.internalFormat,Ct,gt,b.colorSpace),Ft=b.isVideoTexture!==!0,ae=j.__version===void 0||Y===!0,L=K.dataReady;let at=D(b,Tt);Rt(i.TEXTURE_CUBE_MAP,b);let X;if(jt){Ft&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Xt,Tt.width,Tt.height);for(let $=0;$<6;$++){X=mt[$].mipmaps;for(let dt=0;dt<X.length;dt++){const ct=X[dt];b.format!==hn?Ct!==null?Ft?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,0,0,ct.width,ct.height,Ct,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,Xt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,0,0,ct.width,ct.height,Ct,gt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,Xt,ct.width,ct.height,0,Ct,gt,ct.data)}}}else{if(X=b.mipmaps,Ft&&ae){X.length>0&&at++;const $=St(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Xt,$.width,$.height)}for(let $=0;$<6;$++)if(tt){Ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,mt[$].width,mt[$].height,Ct,gt,mt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xt,mt[$].width,mt[$].height,0,Ct,gt,mt[$].data);for(let dt=0;dt<X.length;dt++){const It=X[dt].image[$].image;Ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,0,0,It.width,It.height,Ct,gt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,Xt,It.width,It.height,0,Ct,gt,It.data)}}else{Ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ct,gt,mt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xt,Ct,gt,mt[$]);for(let dt=0;dt<X.length;dt++){const ct=X[dt];Ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,0,0,Ct,gt,ct.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,Xt,Ct,gt,ct.image[$])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),j.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ft(A,b,z,Y,K,j){const Mt=r.convert(z.format,z.colorSpace),lt=r.convert(z.type),pt=M(z.internalFormat,Mt,lt,z.colorSpace),jt=n.get(b),tt=n.get(z);if(tt.__renderTarget=b,!jt.__hasExternalTextures){const mt=Math.max(1,b.width>>j),Tt=Math.max(1,b.height>>j);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,j,pt,mt,Tt,b.depth,0,Mt,lt,null):e.texImage2D(K,j,pt,mt,Tt,0,Mt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Wt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,tt.__webglTexture,0,Vt(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,tt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(A,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){const Y=b.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,j=v(b.stencilBuffer,K),Mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Vt(b);Wt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,j,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,A)}else{const Y=b.textures;for(let K=0;K<Y.length;K++){const j=Y[K],Mt=r.convert(j.format,j.colorSpace),lt=r.convert(j.type),pt=M(j.internalFormat,Mt,lt,j.colorSpace),jt=Vt(b);z&&Wt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,pt,b.width,b.height):Wt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const K=Y.__webglTexture,j=Vt(b);if(b.depthTexture.format===ji)Wt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(b.depthTexture.format===es)Wt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Dt(A){const b=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=Y}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");At(b.__webglFramebuffer,A)}else if(z){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=i.createRenderbuffer(),st(b.__webglDepthbuffer[Y],A,!1);else{const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),st(b.__webglDepthbuffer,A,!1);else{const Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(A,b,z){const Y=n.get(A);b!==void 0&&ft(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Dt(A)}function de(A){const b=A.texture,z=n.get(A),Y=n.get(b);A.addEventListener("dispose",T);const K=A.textures,j=A.isWebGLCubeRenderTarget===!0,Mt=K.length>1;if(Mt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=b.version,a.memory.textures++),j){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let pt=0;pt<b.mipmaps.length;pt++)z.__webglFramebuffer[lt][pt]=i.createFramebuffer()}else z.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)z.__webglFramebuffer[lt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let lt=0,pt=K.length;lt<pt;lt++){const jt=n.get(K[lt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Wt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<K.length;lt++){const pt=K[lt];z.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);const jt=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),mt=M(pt.internalFormat,jt,tt,pt.colorSpace,A.isXRRenderTarget===!0),Tt=Vt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,mt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),st(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)ft(z.__webglFramebuffer[lt][pt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else ft(z.__webglFramebuffer[lt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let lt=0,pt=K.length;lt<pt;lt++){const jt=K[lt],tt=n.get(jt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),Rt(i.TEXTURE_2D,jt),ft(z.__webglFramebuffer,A,jt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(jt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Y.__webglTexture),Rt(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)ft(z.__webglFramebuffer[pt],A,b,i.COLOR_ATTACHMENT0,lt,pt);else ft(z.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,lt,0);m(b)&&f(lt),e.unbindTexture()}A.depthBuffer&&Dt(A)}function qt(A){const b=A.textures;for(let z=0,Y=b.length;z<Y;z++){const K=b[z];if(m(K)){const j=x(A),Mt=n.get(K).__webglTexture;e.bindTexture(j,Mt),f(j),e.unbindTexture()}}}const pe=[],O=[];function Je(A){if(A.samples>0){if(Wt(A)===!1){const b=A.textures,z=A.width,Y=A.height;let K=i.COLOR_BUFFER_BIT;const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(A),lt=b.length>1;if(lt)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const jt=n.get(b[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,K,i.NEAREST),l===!0&&(pe.length=0,O.length=0,pe.push(i.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(pe.push(j),O.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const jt=n.get(b[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Vt(A){return Math.min(s.maxSamples,A.samples)}function Wt(A){const b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(A){const b=a.render.frame;c.get(A)!==b&&(c.set(A,b),A.update())}function le(A,b){const z=A.colorSpace,Y=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==is&&z!==qn&&(Yt.getTransfer(z)===te?(Y!==hn||K!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function St(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Gt,this.setupRenderTarget=de,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Wt}function jg(i,t){function e(n,s=qn){let r;const a=Yt.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.BYTE;if(n===xh)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ns)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===bh)return i.RGB;if(n===hn)return i.RGBA;if(n===Sh)return i.LUMINANCE;if(n===Eh)return i.LUMINANCE_ALPHA;if(n===ji)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===wh)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===Th)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===Mr||n===yr||n===br||n===Sr)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ao)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===vo||n===xo||n===Mo||n===yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===co)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Er||n===bo||n===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Er)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ah||n===Eo||n===wo||n===To)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Yg extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ue extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $g={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(h,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,g=.005;h.inputState.pinching&&d>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`;class Jg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Jn({vertexShader:Zg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qg extends _i{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,g=null;const _=new Jg,m=e.getContextAttributes();let f=null,x=null;const M=[],v=[],D=new et;let w=null;const T=new $e;T.viewport=new se;const P=new $e;P.viewport=new se;const S=[T,P],y=new Yg;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=M[q];return Q===void 0&&(Q=new Aa,M[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=M[q];return Q===void 0&&(Q=new Aa,M[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=M[q];return Q===void 0&&(Q=new Aa,M[q]=Q),Q.getHandSpace()};function F(q){const Q=v.indexOf(q.inputSource);if(Q===-1)return;const ft=M[Q];ft!==void 0&&(ft.update(q.inputSource,q.frame,h||a),ft.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let q=0;q<M.length;q++){const Q=v[q];Q!==null&&(v[q]=null,M[q].disconnect(Q))}C=null,I=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,x=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new pi(p.framebufferWidth,p.framebufferHeight,{format:hn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,ft=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?es:ji,ft=m.stencil?ts:fi);const At={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new pi(d.textureWidth,d.textureHeight,{format:hn,type:Un,depthTexture:new Gh(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(q){for(let Q=0;Q<q.removed.length;Q++){const ft=q.removed[Q],st=v.indexOf(ft);st>=0&&(v[st]=null,M[st].disconnect(ft))}for(let Q=0;Q<q.added.length;Q++){const ft=q.added[Q];let st=v.indexOf(ft);if(st===-1){for(let Dt=0;Dt<M.length;Dt++)if(Dt>=v.length){v.push(ft),st=Dt;break}else if(v[Dt]===null){v[Dt]=ft,st=Dt;break}if(st===-1)break}const At=M[st];At&&At.connect(ft)}}const B=new R,Z=new R;function G(q,Q,ft){B.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(ft.matrixWorld);const st=B.distanceTo(Z),At=Q.projectionMatrix.elements,Dt=ft.projectionMatrix.elements,Gt=At[14]/(At[10]-1),de=At[14]/(At[10]+1),qt=(At[9]+1)/At[5],pe=(At[9]-1)/At[5],O=(At[8]-1)/At[0],Je=(Dt[8]+1)/Dt[0],Vt=Gt*O,Wt=Gt*Je,wt=st/(-O+Je),le=wt*-O;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(le),q.translateZ(wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),At[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const St=Gt+wt,A=de+wt,b=Vt-le,z=Wt+(st-le),Y=qt*de/A*St,K=pe*de/A*St;q.projectionMatrix.makePerspective(b,z,Y,K,St,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function J(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,ft=q.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),y.near=P.near=T.near=Q,y.far=P.far=T.far=ft,(C!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,I=y.far),T.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,y.layers.mask=T.layers.mask|P.layers.mask;const st=q.parent,At=y.cameras;J(y,st);for(let Dt=0;Dt<At.length;Dt++)J(At[Dt],st);At.length===2?G(y,T,P):y.projectionMatrix.copy(T.projectionMatrix),it(q,y,st)};function it(q,Q,ft){ft===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(ft.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ro*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ut=null;function Rt(q,Q){if(c=Q.getViewerPose(h||a),g=Q,c!==null){const ft=c.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let st=!1;ft.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Dt=0;Dt<ft.length;Dt++){const Gt=ft[Dt];let de=null;if(p!==null)de=p.getViewport(Gt);else{const pe=u.getViewSubImage(d,Gt);de=pe.viewport,Dt===0&&(t.setRenderTargetTextures(x,pe.colorTexture,d.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(x))}let qt=S[Dt];qt===void 0&&(qt=new $e,qt.layers.enable(Dt),qt.viewport=new se,S[Dt]=qt),qt.matrix.fromArray(Gt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Gt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(de.x,de.y,de.width,de.height),Dt===0&&(y.matrix.copy(qt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(qt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){const Dt=u.getDepthInformation(ft[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,s.renderState)}}for(let ft=0;ft<M.length;ft++){const st=v[ft],At=M[ft];st!==null&&At!==void 0&&At.update(st,Q,h||a)}ut&&ut(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Bt=new zh;Bt.setAnimationLoop(Rt),this.setAnimationLoop=function(q){ut=q},this.dispose=function(){}}}const ri=new xn,t_=new re;function e_(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Fh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,M,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),c(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,M):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ne&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ne&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=t.get(f),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,ri.copy(v),ri.x*=-1,ri.y*=-1,ri.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(ri)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ne&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function h(x,M){let v=s[x.id];v===void 0&&(g(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",m));const D=M.program;n.updateUBOMapping(x,D);const w=t.render.frame;r[x.id]!==w&&(d(x),r[x.id]=w)}function c(x){const M=u();x.__bindingPointIndex=M;const v=i.createBuffer(),D=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,D,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=s[x.id],v=x.uniforms,D=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,T=v.length;w<T;w++){const P=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,y=P.length;S<y;S++){const C=P[S];if(p(C,w,S,D)===!0){const I=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let W=0;W<F.length;W++){const B=F[W],Z=_(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+k,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,M,v,D){const w=x.value,T=M+"_"+v;if(D[T]===void 0)return typeof w=="number"||typeof w=="boolean"?D[T]=w:D[T]=w.clone(),!0;{const P=D[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return D[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(x){const M=x.uniforms;let v=0;const D=16;for(let T=0,P=M.length;T<P;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,C=S.length;y<C;y++){const I=S[y],F=Array.isArray(I.value)?I.value:[I.value];for(let k=0,W=F.length;k<W;k++){const B=F[k],Z=_(B),G=v%D,J=G%Z.boundary,it=G+J;v+=J,it!==0&&D-it<Z.storage&&(v+=D-it),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=Z.storage}}}const w=v%D;return w>0&&(v+=D-w),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:h,dispose:f}}class i_{constructor(t={}){const{canvas:e=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=$n,this.toneMappingExposure=1;const v=this;let D=!1,w=0,T=0,P=null,S=-1,y=null;const C=new se,I=new se;let F=null;const k=new zt(0);let W=0,B=e.width,Z=e.height,G=1,J=null,it=null;const ut=new se(0,0,B,Z),Rt=new se(0,0,B,Z);let Bt=!1;const q=new Jo;let Q=!1,ft=!1;const st=new re,At=new re,Dt=new R,Gt=new se,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function pe(){return P===null?G:1}let O=n;function Je(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wo}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),O===null){const U="webgl2";if(O=Je(U,E),O===null)throw Je(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Vt,Wt,wt,le,St,A,b,z,Y,K,j,Mt,lt,pt,jt,tt,mt,Tt,Ct,gt,Xt,Ft,ae,L;function at(){Vt=new l0(O),Vt.init(),Ft=new jg(O,Vt),Wt=new n0(O,Vt,t,Ft),wt=new Wg(O,Vt),Wt.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),le=new u0(O),St=new Cg,A=new qg(O,Vt,wt,St,Wt,Ft,le),b=new s0(v),z=new o0(v),Y=new vf(O),ae=new t0(O,Y),K=new c0(O,Y,le,ae),j=new f0(O,K,Y,le),Ct=new d0(O,Wt,A),tt=new i0(St),Mt=new Rg(v,b,z,Vt,Wt,ae,tt),lt=new e_(v,St),pt=new Dg,jt=new Og(Vt),Tt=new Qm(v,b,z,wt,j,p,l),mt=new Hg(v,j,Wt),L=new n_(O,le,Wt,wt),gt=new e0(O,Vt,le),Xt=new h0(O,Vt,le),le.programs=Mt.programs,v.capabilities=Wt,v.extensions=Vt,v.properties=St,v.renderLists=pt,v.shadowMap=mt,v.state=wt,v.info=le}at();const X=new Qg(v,O);this.xr=X,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=Vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(B,Z,!1))},this.getSize=function(E){return E.set(B,Z)},this.setSize=function(E,U,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,Z=U,e.width=Math.floor(E*G),e.height=Math.floor(U*G),H===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(B*G,Z*G).floor()},this.setDrawingBufferSize=function(E,U,H){B=E,Z=U,G=H,e.width=Math.floor(E*H),e.height=Math.floor(U*H),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,U,H,V){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,U,H,V),wt.viewport(C.copy(ut).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Rt)},this.setScissor=function(E,U,H,V){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,U,H,V),wt.scissor(I.copy(Rt).multiplyScalar(G).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(E){wt.setScissorTest(Bt=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(E=!0,U=!0,H=!0){let V=0;if(E){let N=!1;if(P!==null){const nt=P.texture.format;N=nt===Zo||nt===$o||nt===Yo}if(N){const nt=P.texture.type,ht=nt===Un||nt===fi||nt===Us||nt===ts||nt===qo||nt===jo,_t=Tt.getClearColor(),vt=Tt.getClearAlpha(),Pt=_t.r,Ut=_t.g,xt=_t.b;ht?(g[0]=Pt,g[1]=Ut,g[2]=xt,g[3]=vt,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Pt,_[1]=Ut,_[2]=xt,_[3]=vt,O.clearBufferiv(O.COLOR,0,_))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT),H&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),pt.dispose(),jt.dispose(),St.dispose(),b.dispose(),z.dispose(),j.dispose(),ae.dispose(),L.dispose(),Mt.dispose(),X.dispose(),X.removeEventListener("sessionstart",gl),X.removeEventListener("sessionend",_l),Qn.stop()};function $(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=le.autoReset,U=mt.enabled,H=mt.autoUpdate,V=mt.needsUpdate,N=mt.type;at(),le.autoReset=E,mt.enabled=U,mt.autoUpdate=H,mt.needsUpdate=V,mt.type=N}function ct(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function It(E){const U=E.target;U.removeEventListener("dispose",It),fe(U)}function fe(E){Ae(E),St.remove(E)}function Ae(E){const U=St.get(E).programs;U!==void 0&&(U.forEach(function(H){Mt.releaseProgram(H)}),E.isShaderMaterial&&Mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,H,V,N,nt){U===null&&(U=de);const ht=N.isMesh&&N.matrixWorld.determinant()<0,_t=bu(E,U,H,V,N);wt.setMaterial(V,ht);let vt=H.index,Pt=1;if(V.wireframe===!0){if(vt=K.getWireframeAttribute(H),vt===void 0)return;Pt=2}const Ut=H.drawRange,xt=H.attributes.position;let Zt=Ut.start*Pt,oe=(Ut.start+Ut.count)*Pt;nt!==null&&(Zt=Math.max(Zt,nt.start*Pt),oe=Math.min(oe,(nt.start+nt.count)*Pt)),vt!==null?(Zt=Math.max(Zt,0),oe=Math.min(oe,vt.count)):xt!=null&&(Zt=Math.max(Zt,0),oe=Math.min(oe,xt.count));const ce=oe-Zt;if(ce<0||ce===1/0)return;ae.setup(N,V,_t,H,vt);let Oe,Kt=gt;if(vt!==null&&(Oe=Y.get(vt),Kt=Xt,Kt.setIndex(Oe)),N.isMesh)V.wireframe===!0?(wt.setLineWidth(V.wireframeLinewidth*pe()),Kt.setMode(O.LINES)):Kt.setMode(O.TRIANGLES);else if(N.isLine){let yt=V.linewidth;yt===void 0&&(yt=1),wt.setLineWidth(yt*pe()),N.isLineSegments?Kt.setMode(O.LINES):N.isLineLoop?Kt.setMode(O.LINE_LOOP):Kt.setMode(O.LINE_STRIP)}else N.isPoints?Kt.setMode(O.POINTS):N.isSprite&&Kt.setMode(O.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Kt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const yt=N._multiDrawStarts,yn=N._multiDrawCounts,Jt=N._multiDrawCount,rn=vt?Y.get(vt).bytesPerElement:1,Mi=St.get(V).currentProgram.getUniforms();for(let We=0;We<Jt;We++)Mi.setValue(O,"_gl_DrawID",We),Kt.render(yt[We]/rn,yn[We])}else if(N.isInstancedMesh)Kt.renderInstances(Zt,ce,N.count);else if(H.isInstancedBufferGeometry){const yt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,yn=Math.min(H.instanceCount,yt);Kt.renderInstances(Zt,ce,yn)}else Kt.render(Zt,ce)};function Qt(E,U,H){E.transparent===!0&&E.side===we&&E.forceSinglePass===!1?(E.side=Ne,E.needsUpdate=!0,Hs(E,U,H),E.side=Kn,E.needsUpdate=!0,Hs(E,U,H),E.side=we):Hs(E,U,H)}this.compile=function(E,U,H=null){H===null&&(H=E),f=jt.get(H),f.init(U),M.push(f),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),E!==H&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();const V=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const nt=N.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){const _t=nt[ht];Qt(_t,H,N),V.add(_t)}else Qt(nt,H,N),V.add(nt)}),M.pop(),f=null,V},this.compileAsync=function(E,U,H=null){const V=this.compile(E,U,H);return new Promise(N=>{function nt(){if(V.forEach(function(ht){St.get(ht).currentProgram.isReady()&&V.delete(ht)}),V.size===0){N(E);return}setTimeout(nt,10)}Vt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let sn=null;function Mn(E){sn&&sn(E)}function gl(){Qn.stop()}function _l(){Qn.start()}const Qn=new zh;Qn.setAnimationLoop(Mn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(E){sn=E,X.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},X.addEventListener("sessionstart",gl),X.addEventListener("sessionend",_l),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,U,P),f=jt.get(E,M.length),f.init(U),M.push(f),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(At),ft=this.localClippingEnabled,Q=tt.init(this.clippingPlanes,ft),m=pt.get(E,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){const nt=v.xr.getDepthSensingMesh();nt!==null&&Kr(nt,U,-1/0,v.sortObjects)}Kr(E,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(J,it),qt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,qt&&Tt.addToRenderList(m,E),this.info.render.frame++,Q===!0&&tt.beginShadows();const H=f.state.shadowsArray;mt.render(H,E,U),Q===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(f.setupLights(),U.isArrayCamera){const nt=U.cameras;if(N.length>0)for(let ht=0,_t=nt.length;ht<_t;ht++){const vt=nt[ht];xl(V,N,E,vt)}qt&&Tt.render(E);for(let ht=0,_t=nt.length;ht<_t;ht++){const vt=nt[ht];vl(m,E,vt,vt.viewport)}}else N.length>0&&xl(V,N,E,U),qt&&Tt.render(E),vl(m,E,U);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(v,E,U),ae.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],Q===!0&&tt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Kr(E,U,H,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){V&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);const ht=j.update(E),_t=E.material;_t.visible&&m.push(E,ht,_t,H,Gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const ht=j.update(E),_t=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Gt.copy(ht.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(_t)){const vt=ht.groups;for(let Pt=0,Ut=vt.length;Pt<Ut;Pt++){const xt=vt[Pt],Zt=_t[xt.materialIndex];Zt&&Zt.visible&&m.push(E,ht,Zt,H,Gt.z,xt)}}else _t.visible&&m.push(E,ht,_t,H,Gt.z,null)}}const nt=E.children;for(let ht=0,_t=nt.length;ht<_t;ht++)Kr(nt[ht],U,H,V)}function vl(E,U,H,V){const N=E.opaque,nt=E.transmissive,ht=E.transparent;f.setupLightsView(H),Q===!0&&tt.setGlobalState(v.clippingPlanes,H),V&&wt.viewport(C.copy(V)),N.length>0&&Gs(N,U,H),nt.length>0&&Gs(nt,U,H),ht.length>0&&Gs(ht,U,H),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function xl(E,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new pi(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Ns:Un,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const nt=f.state.transmissionRenderTarget[V.id],ht=V.viewport||C;nt.setSize(ht.z,ht.w);const _t=v.getRenderTarget();v.setRenderTarget(nt),v.getClearColor(k),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),qt&&Tt.render(H);const vt=v.toneMapping;v.toneMapping=$n;const Pt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),Q===!0&&tt.setGlobalState(v.clippingPlanes,V),Gs(E,H,V),A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let xt=0,Zt=U.length;xt<Zt;xt++){const oe=U[xt],ce=oe.object,Oe=oe.geometry,Kt=oe.material,yt=oe.group;if(Kt.side===we&&ce.layers.test(V.layers)){const yn=Kt.side;Kt.side=Ne,Kt.needsUpdate=!0,Ml(ce,H,V,Oe,Kt,yt),Kt.side=yn,Kt.needsUpdate=!0,Ut=!0}}Ut===!0&&(A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt))}v.setRenderTarget(_t),v.setClearColor(k,W),Pt!==void 0&&(V.viewport=Pt),v.toneMapping=vt}function Gs(E,U,H){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,nt=E.length;N<nt;N++){const ht=E[N],_t=ht.object,vt=ht.geometry,Pt=V===null?ht.material:V,Ut=ht.group;_t.layers.test(H.layers)&&Ml(_t,U,H,vt,Pt,Ut)}}function Ml(E,U,H,V,N,nt){E.onBeforeRender(v,U,H,V,N,nt),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(v,U,H,V,E,nt),N.transparent===!0&&N.side===we&&N.forceSinglePass===!1?(N.side=Ne,N.needsUpdate=!0,v.renderBufferDirect(H,U,V,N,E,nt),N.side=Kn,N.needsUpdate=!0,v.renderBufferDirect(H,U,V,N,E,nt),N.side=we):v.renderBufferDirect(H,U,V,N,E,nt),E.onAfterRender(v,U,H,V,N,nt)}function Hs(E,U,H){U.isScene!==!0&&(U=de);const V=St.get(E),N=f.state.lights,nt=f.state.shadowsArray,ht=N.state.version,_t=Mt.getParameters(E,N.state,nt,U,H),vt=Mt.getProgramCacheKey(_t);let Pt=V.programs;V.environment=E.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(E.isMeshStandardMaterial?z:b).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",It),Pt=new Map,V.programs=Pt);let Ut=Pt.get(vt);if(Ut!==void 0){if(V.currentProgram===Ut&&V.lightsStateVersion===ht)return bl(E,_t),Ut}else _t.uniforms=Mt.getUniforms(E),E.onBeforeCompile(_t,v),Ut=Mt.acquireProgram(_t,vt),Pt.set(vt,Ut),V.uniforms=_t.uniforms;const xt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(xt.clippingPlanes=tt.uniform),bl(E,_t),V.needsLights=Eu(E),V.lightsStateVersion=ht,V.needsLights&&(xt.ambientLightColor.value=N.state.ambient,xt.lightProbe.value=N.state.probe,xt.directionalLights.value=N.state.directional,xt.directionalLightShadows.value=N.state.directionalShadow,xt.spotLights.value=N.state.spot,xt.spotLightShadows.value=N.state.spotShadow,xt.rectAreaLights.value=N.state.rectArea,xt.ltc_1.value=N.state.rectAreaLTC1,xt.ltc_2.value=N.state.rectAreaLTC2,xt.pointLights.value=N.state.point,xt.pointLightShadows.value=N.state.pointShadow,xt.hemisphereLights.value=N.state.hemi,xt.directionalShadowMap.value=N.state.directionalShadowMap,xt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,xt.spotShadowMap.value=N.state.spotShadowMap,xt.spotLightMatrix.value=N.state.spotLightMatrix,xt.spotLightMap.value=N.state.spotLightMap,xt.pointShadowMap.value=N.state.pointShadowMap,xt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ut,V.uniformsList=null,Ut}function yl(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Tr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function bl(E,U){const H=St.get(E);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function bu(E,U,H,V,N){U.isScene!==!0&&(U=de),A.resetTextureUnits();const nt=U.fog,ht=V.isMeshStandardMaterial?U.environment:null,_t=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:is,vt=(V.isMeshStandardMaterial?z:b).get(V.envMap||ht),Pt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ut=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),xt=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,oe=!!H.morphAttributes.color;let ce=$n;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ce=v.toneMapping);const Oe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Kt=Oe!==void 0?Oe.length:0,yt=St.get(V),yn=f.state.lights;if(Q===!0&&(ft===!0||E!==y)){const Qe=E===y&&V.id===S;tt.setState(V,E,Qe)}let Jt=!1;V.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==yn.state.version||yt.outputColorSpace!==_t||N.isBatchedMesh&&yt.batching===!1||!N.isBatchedMesh&&yt.batching===!0||N.isBatchedMesh&&yt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&yt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&yt.instancing===!1||!N.isInstancedMesh&&yt.instancing===!0||N.isSkinnedMesh&&yt.skinning===!1||!N.isSkinnedMesh&&yt.skinning===!0||N.isInstancedMesh&&yt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&yt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&yt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&yt.instancingMorph===!1&&N.morphTexture!==null||yt.envMap!==vt||V.fog===!0&&yt.fog!==nt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==tt.numPlanes||yt.numIntersection!==tt.numIntersection)||yt.vertexAlphas!==Pt||yt.vertexTangents!==Ut||yt.morphTargets!==xt||yt.morphNormals!==Zt||yt.morphColors!==oe||yt.toneMapping!==ce||yt.morphTargetsCount!==Kt)&&(Jt=!0):(Jt=!0,yt.__version=V.version);let rn=yt.currentProgram;Jt===!0&&(rn=Hs(V,U,N));let Mi=!1,We=!1,os=!1;const he=rn.getUniforms(),fn=yt.uniforms;if(wt.useProgram(rn.program)&&(Mi=!0,We=!0,os=!0),V.id!==S&&(S=V.id,We=!0),Mi||y!==E){wt.buffers.depth.getReversed()?(st.copy(E.projectionMatrix),qd(st),jd(st),he.setValue(O,"projectionMatrix",st)):he.setValue(O,"projectionMatrix",E.projectionMatrix),he.setValue(O,"viewMatrix",E.matrixWorldInverse);const kn=he.map.cameraPosition;kn!==void 0&&kn.setValue(O,Dt.setFromMatrixPosition(E.matrixWorld)),Wt.logarithmicDepthBuffer&&he.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&he.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,We=!0,os=!0)}if(N.isSkinnedMesh){he.setOptional(O,N,"bindMatrix"),he.setOptional(O,N,"bindMatrixInverse");const Qe=N.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),he.setValue(O,"boneTexture",Qe.boneTexture,A))}N.isBatchedMesh&&(he.setOptional(O,N,"batchingTexture"),he.setValue(O,"batchingTexture",N._matricesTexture,A),he.setOptional(O,N,"batchingIdTexture"),he.setValue(O,"batchingIdTexture",N._indirectTexture,A),he.setOptional(O,N,"batchingColorTexture"),N._colorsTexture!==null&&he.setValue(O,"batchingColorTexture",N._colorsTexture,A));const ls=H.morphAttributes;if((ls.position!==void 0||ls.normal!==void 0||ls.color!==void 0)&&Ct.update(N,H,rn),(We||yt.receiveShadow!==N.receiveShadow)&&(yt.receiveShadow=N.receiveShadow,he.setValue(O,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(fn.envMap.value=vt,fn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),We&&(he.setValue(O,"toneMappingExposure",v.toneMappingExposure),yt.needsLights&&Su(fn,os),nt&&V.fog===!0&&lt.refreshFogUniforms(fn,nt),lt.refreshMaterialUniforms(fn,V,G,Z,f.state.transmissionRenderTarget[E.id]),Tr.upload(O,yl(yt),fn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Tr.upload(O,yl(yt),fn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&he.setValue(O,"center",N.center),he.setValue(O,"modelViewMatrix",N.modelViewMatrix),he.setValue(O,"normalMatrix",N.normalMatrix),he.setValue(O,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Qe=V.uniformsGroups;for(let kn=0,zn=Qe.length;kn<zn;kn++){const Sl=Qe[kn];L.update(Sl,rn),L.bind(Sl,rn)}}return rn}function Su(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Eu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,U,H){St.get(E.texture).__webglTexture=U,St.get(E.depthTexture).__webglTexture=H;const V=St.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const H=St.get(E);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,H=0){P=E,w=U,T=H;let V=!0,N=null,nt=!1,ht=!1;if(E){const vt=St.get(E);if(vt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(O.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(vt.__hasExternalTextures)A.rebindTextures(E,St.get(E.texture).__webglTexture,St.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const xt=E.depthTexture;if(vt.__boundDepthTexture!==xt){if(xt!==null&&St.has(xt)&&(E.width!==xt.image.width||E.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ht=!0);const Ut=St.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?N=Ut[U][H]:N=Ut[U],nt=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?N=St.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[H]:N=Ut,C.copy(E.viewport),I.copy(E.scissor),F=E.scissorTest}else C.copy(ut).multiplyScalar(G).floor(),I.copy(Rt).multiplyScalar(G).floor(),F=Bt;if(wt.bindFramebuffer(O.FRAMEBUFFER,N)&&V&&wt.drawBuffers(E,N),wt.viewport(C),wt.scissor(I),wt.setScissorTest(F),nt){const vt=St.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,H)}else if(ht){const vt=St.get(E.texture),Pt=U||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,H||0,Pt)}S=-1},this.readRenderTargetPixels=function(E,U,H,V,N,nt,ht){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){wt.bindFramebuffer(O.FRAMEBUFFER,_t);try{const vt=E.texture,Pt=vt.format,Ut=vt.type;if(!Wt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&H>=0&&H<=E.height-N&&O.readPixels(U,H,V,N,Ft.convert(Pt),Ft.convert(Ut),nt)}finally{const vt=P!==null?St.get(P).__webglFramebuffer:null;wt.bindFramebuffer(O.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(E,U,H,V,N,nt,ht){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){const vt=E.texture,Pt=vt.format,Ut=vt.type;if(!Wt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-V&&H>=0&&H<=E.height-N){wt.bindFramebuffer(O.FRAMEBUFFER,_t);const xt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.bufferData(O.PIXEL_PACK_BUFFER,nt.byteLength,O.STREAM_READ),O.readPixels(U,H,V,N,Ft.convert(Pt),Ft.convert(Ut),0);const Zt=P!==null?St.get(P).__webglFramebuffer:null;wt.bindFramebuffer(O.FRAMEBUFFER,Zt);const oe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xd(O,oe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,nt),O.deleteBuffer(xt),O.deleteSync(oe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,H=0){E.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const V=Math.pow(2,-H),N=Math.floor(E.image.width*V),nt=Math.floor(E.image.height*V),ht=U!==null?U.x:0,_t=U!==null?U.y:0;A.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,ht,_t,N,nt),wt.unbindTexture()},this.copyTextureToTexture=function(E,U,H=null,V=null,N=0){E.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,H=null);let nt,ht,_t,vt,Pt,Ut,xt,Zt,oe;const ce=E.isCompressedTexture?E.mipmaps[N]:E.image;H!==null?(nt=H.max.x-H.min.x,ht=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,vt=H.min.x,Pt=H.min.y,Ut=H.isBox3?H.min.z:0):(nt=ce.width,ht=ce.height,_t=ce.depth||1,vt=0,Pt=0,Ut=0),V!==null?(xt=V.x,Zt=V.y,oe=V.z):(xt=0,Zt=0,oe=0);const Oe=Ft.convert(U.format),Kt=Ft.convert(U.type);let yt;U.isData3DTexture?(A.setTexture3D(U,0),yt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),yt=O.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),yt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const yn=O.getParameter(O.UNPACK_ROW_LENGTH),Jt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),rn=O.getParameter(O.UNPACK_SKIP_PIXELS),Mi=O.getParameter(O.UNPACK_SKIP_ROWS),We=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ce.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ce.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,vt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Pt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ut);const os=E.isDataArrayTexture||E.isData3DTexture,he=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const fn=St.get(E),ls=St.get(U),Qe=St.get(fn.__renderTarget),kn=St.get(ls.__renderTarget);wt.bindFramebuffer(O.READ_FRAMEBUFFER,Qe.__webglFramebuffer),wt.bindFramebuffer(O.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let zn=0;zn<_t;zn++)os&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(E).__webglTexture,N,Ut+zn),E.isDepthTexture?(he&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(U).__webglTexture,N,oe+zn),O.blitFramebuffer(vt,Pt,nt,ht,xt,Zt,nt,ht,O.DEPTH_BUFFER_BIT,O.NEAREST)):he?O.copyTexSubImage3D(yt,N,xt,Zt,oe+zn,vt,Pt,nt,ht):O.copyTexSubImage2D(yt,N,xt,Zt,oe+zn,vt,Pt,nt,ht);wt.bindFramebuffer(O.READ_FRAMEBUFFER,null),wt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else he?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(yt,N,xt,Zt,oe,nt,ht,_t,Oe,Kt,ce.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(yt,N,xt,Zt,oe,nt,ht,_t,Oe,ce.data):O.texSubImage3D(yt,N,xt,Zt,oe,nt,ht,_t,Oe,Kt,ce):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,N,xt,Zt,nt,ht,Oe,Kt,ce.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,N,xt,Zt,ce.width,ce.height,Oe,ce.data):O.texSubImage2D(O.TEXTURE_2D,N,xt,Zt,nt,ht,Oe,Kt,ce);O.pixelStorei(O.UNPACK_ROW_LENGTH,yn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Jt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,rn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Mi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,We),N===0&&U.generateMipmaps&&O.generateMipmap(yt),wt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,H=null,V=null,N=0){return E.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,H,V,N)},this.initRenderTarget=function(E){St.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){w=0,T=0,P=null,wt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class qh extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class s_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ao,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Le=new R;class Ir{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ir(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Do extends vi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ni;const fs=new R,Fi=new R,Oi=new R,ki=new et,ps=new et,jh=new re,ur=new R,ms=new R,dr=new R,Ic=new et,Ra=new et,Uc=new et;class Nc extends xe{constructor(t=new Do){if(super(),this.isSprite=!0,this.type="Sprite",Ni===void 0){Ni=new ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new s_(e,5);Ni.setIndex([0,1,2,0,2,3]),Ni.setAttribute("position",new Ir(n,3,0,!1)),Ni.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=Ni,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fi.setFromMatrixScale(this.matrixWorld),jh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Oi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fi.multiplyScalar(-Oi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;fr(ur.set(-.5,-.5,0),Oi,a,Fi,s,r),fr(ms.set(.5,-.5,0),Oi,a,Fi,s,r),fr(dr.set(.5,.5,0),Oi,a,Fi,s,r),Ic.set(0,0),Ra.set(1,0),Uc.set(1,1);let o=t.ray.intersectTriangle(ur,ms,dr,!1,fs);if(o===null&&(fr(ms.set(-.5,.5,0),Oi,a,Fi,s,r),Ra.set(0,1),o=t.ray.intersectTriangle(ur,dr,ms,!1,fs),o===null))return;const l=t.ray.origin.distanceTo(fs);l<t.near||l>t.far||e.push({distance:l,point:fs.clone(),uv:nn.getInterpolation(fs,ur,ms,dr,Ic,Ra,Uc,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fr(i,t,e,n,s,r){ki.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ps.x=r*ki.x-s*ki.y,ps.y=s*ki.x+r*ki.y):ps.copy(ki),i.copy(t),i.x+=ps.x,i.y+=ps.y,i.applyMatrix4(jh)}class tl extends vi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ur=new R,Nr=new R,Fc=new re,gs=new Xr,pr=new Wr,Ca=new R,Oc=new R;class Ar extends xe{constructor(t=new ue,e=new tl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ur.fromBufferAttribute(e,s-1),Nr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ur.distanceTo(Nr);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(s),pr.radius+=r,t.ray.intersectsSphere(pr)===!1)return;Fc.copy(s).invert(),gs.copy(t.ray).applyMatrix4(Fc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=h){const f=c.getX(_),x=c.getX(_+1),M=mr(this,t,gs,l,f,x);M&&e.push(M)}if(this.isLineLoop){const _=c.getX(g-1),m=c.getX(p),f=mr(this,t,gs,l,_,m);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=h){const f=mr(this,t,gs,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=mr(this,t,gs,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function mr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Ur.fromBufferAttribute(a,s),Nr.fromBufferAttribute(a,r),e.distanceSqToSegment(Ur,Nr,Ca,Oc)>n)return;Ca.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ca);if(!(l<t.near||l>t.far))return{distance:l,point:Oc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const kc=new R,zc=new R;class r_ extends Ar{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)kc.fromBufferAttribute(e,s),zc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kc.distanceTo(zc);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yh extends Fe{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const c=n[s],d=n[s+1]-c,p=(a-c)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,s=[],r=[],a=[],o=new R,l=new re;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ve(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ve(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class $h extends On{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*c-p*u+this.aX,h=d*u+p*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class a_ extends $h{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function el(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,p*=c,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const gr=new R,Pa=new el,Da=new el,La=new el;class Zh extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(gr.subVectors(s[0],s[1]).add(s[0]),h=gr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=gr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Pa.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,_,m),Da.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,_,m),La.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,_,m)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Da.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),La.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Pa.calc(l),Da.calc(l),La.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function o_(i,t){const e=1-i;return e*e*t}function l_(i,t){return 2*(1-i)*i*t}function c_(i,t){return i*i*t}function Ts(i,t,e,n){return o_(i,t)+l_(i,e)+c_(i,n)}function h_(i,t){const e=1-i;return e*e*e*t}function u_(i,t){const e=1-i;return 3*e*e*i*t}function d_(i,t){return 3*(1-i)*i*i*t}function f_(i,t){return i*i*i*t}function As(i,t,e,n,s){return h_(i,t)+u_(i,e)+d_(i,n)+f_(i,s)}class p_ extends On{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(As(t,s.x,r.x,a.x,o.x),As(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class m_ extends On{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(As(t,s.x,r.x,a.x,o.x),As(t,s.y,r.y,a.y,o.y),As(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class g_ extends On{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class __ extends On{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class v_ extends On{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ts(t,s.x,r.x,a.x),Ts(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends On{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ts(t,s.x,r.x,a.x),Ts(t,s.y,r.y,a.y),Ts(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class x_ extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Bc(o,l.x,h.x,c.x,u.x),Bc(o,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new et().fromArray(s))}return this}}var M_=Object.freeze({__proto__:null,ArcCurve:a_,CatmullRomCurve3:Zh,CubicBezierCurve:p_,CubicBezierCurve3:m_,EllipseCurve:$h,LineCurve:g_,LineCurve3:__,QuadraticBezierCurve:v_,QuadraticBezierCurve3:Kh,SplineCurve:x_});class Fr extends ue{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],h=[],c=1/e,u=new R,d=new et,p=new R,g=new R,_=new R;let m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let x=0;x<=e;x++){const M=n+x*c*s,v=Math.sin(M),D=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*D,a.push(u.x,u.y,u.z),d.x=x/e,d.y=w/(t.length-1),o.push(d.x,d.y);const T=l[3*w+0]*v,P=l[3*w+1],S=l[3*w+0]*D;h.push(T,P,S)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,D=v,w=v+t.length,T=v+t.length+1,P=v+1;r.push(D,w,P),r.push(T,P,w)}this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("uv",new Ht(o,2)),this.setAttribute("normal",new Ht(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.points,t.segments,t.phiStart,t.phiLength)}}class nl extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],h=new R,c=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ye extends ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(p,2));function x(){const v=new R,D=new R;let w=0;const T=(e-t)/n;for(let P=0;P<=r;P++){const S=[],y=P/r,C=y*(e-t)+t;for(let I=0;I<=s;I++){const F=I/s,k=F*l+o,W=Math.sin(k),B=Math.cos(k);D.x=C*W,D.y=-y*n+m,D.z=C*B,u.push(D.x,D.y,D.z),v.set(W,T,B).normalize(),d.push(v.x,v.y,v.z),p.push(F,1-y),S.push(g++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){const y=_[S][P],C=_[S+1][P],I=_[S+1][P+1],F=_[S][P+1];(t>0||S!==0)&&(c.push(y,C,F),w+=3),(e>0||S!==r-1)&&(c.push(C,I,F),w+=3)}h.addGroup(f,w,0),f+=w}function M(v){const D=g,w=new et,T=new R;let P=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;const C=g;for(let I=0;I<=s;I++){const k=I/s*l+o,W=Math.cos(k),B=Math.sin(k);T.x=S*B,T.y=m*y,T.z=S*W,u.push(T.x,T.y,T.z),d.push(0,y,0),w.x=W*.5+.5,w.y=B*.5*y+.5,p.push(w.x,w.y),g++}for(let I=0;I<s;I++){const F=D+I,k=C+I;v===!0?c.push(k,k+1,F):c.push(k+1,k,F),P+=3}h.addGroup(f,P,v===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class il extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new R,v=new R,D=new R;for(let w=0;w<e.length;w+=3)p(e[w+0],M),p(e[w+1],v),p(e[w+2],D),l(M,v,D,x)}function l(x,M,v,D){const w=D+1,T=[];for(let P=0;P<=w;P++){T[P]=[];const S=x.clone().lerp(v,P/w),y=M.clone().lerp(v,P/w),C=w-P;for(let I=0;I<=C;I++)I===0&&P===w?T[P][I]=S:T[P][I]=S.clone().lerp(y,I/C)}for(let P=0;P<w;P++)for(let S=0;S<2*(w-P)-1;S++){const y=Math.floor(S/2);S%2===0?(d(T[P][y+1]),d(T[P+1][y]),d(T[P][y])):(d(T[P][y+1]),d(T[P+1][y+1]),d(T[P+1][y]))}}function h(x){const M=new R;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function c(){const x=new R;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=m(x)/2/Math.PI+.5,D=f(x)/Math.PI+.5;a.push(v,1-D)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const M=a[x+0],v=a[x+2],D=a[x+4],w=Math.max(M,v,D),T=Math.min(M,v,D);w>.9&&T<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),D<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const x=new R,M=new R,v=new R,D=new R,w=new et,T=new et,P=new et;for(let S=0,y=0;S<r.length;S+=9,y+=6){x.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),D.copy(x).add(M).add(v).divideScalar(3);const C=m(D);_(w,y+0,x,C),_(T,y+2,M,C),_(P,y+4,v,C)}}function _(x,M,v,D){D<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=D/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.vertices,t.indices,t.radius,t.details)}}class sl extends il{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sl(t.radius,t.detail)}}class rl extends ue{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],h=[],c=[];let u=t;const d=(e-t)/s,p=new R,g=new et;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,c.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let f=0;f<n;f++){const x=f+m,M=x,v=x+n+1,D=x+n+2,w=x+1;o.push(M,v,w),o.push(v,D,w)}}this.setIndex(o),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Rs extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],u=new R,d=new R,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const x=[],M=f/n;let v=0;f===0&&a===0?v=.5/e:f===n&&l===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){const w=D/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-M),x.push(h++)}c.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){const M=c[f][x+1],v=c[f][x],D=c[f+1][x],w=c[f+1][x+1];(f!==0||a>0)&&p.push(M,v,w),(f!==n-1||l<Math.PI)&&p.push(v,D,w)}this.setIndex(p),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Or extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],h=[],c=new R,u=new R,d=new R;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/s),h.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,x=(s+1)*p+g;a.push(_,m,x),a.push(m,f,x)}this.setIndex(a),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Or(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class al extends ue{constructor(t=new Kh(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,l=new R,h=new et;let c=new R;const u=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(p,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),x(),f()}function m(M){c=t.getPointAt(M/e,c);const v=a.normals[M],D=a.binormals[M];for(let w=0;w<=s;w++){const T=w/s*Math.PI*2,P=Math.sin(T),S=-Math.cos(T);l.x=S*v.x+P*D.x,l.y=S*v.y+P*D.y,l.z=S*v.z+P*D.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){const D=(s+1)*(M-1)+(v-1),w=(s+1)*M+(v-1),T=(s+1)*M+v,P=(s+1)*(M-1)+v;g.push(D,w,P),g.push(w,T,P)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)h.x=M/e,h.y=v/s,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new al(new M_[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ui extends vi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ss extends ui{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ia extends tl{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class ol extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class y_ extends ol{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ua=new re,Gc=new R,Hc=new R;class Jh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jo,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),Hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hc),e.updateMatrixWorld(),Ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vc=new re,_s=new R,Na=new R;class b_ extends Jh{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),Na.copy(n.position),Na.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Na),n.updateMatrixWorld(),s.makeTranslation(-_s.x,-_s.y,-_s.z),Vc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc)}}class S_ extends ol{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new b_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class E_ extends Jh{constructor(){super(new Bh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wc extends ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new E_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Xc=new re;class w_{constructor(t,e,n=0,s=1/0){this.ray=new Xr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(t,e=!0,n=[]){return Lo(t,this,n,e),n.sort(qc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lo(t[s],this,n,e);return n.sort(qc),n}}function qc(i,t){return i.distance-t.distance}function Lo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Lo(r[a],t,e,!0)}}class jc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class T_ extends _i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);const Yc={type:"change"},ll={type:"start"},Qh={type:"end"},_r=new Xr,$c=new cn,A_=Math.cos(70*Vd.DEG2RAD),_e=new R,ke=2*Math.PI,ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fa=1e-6;class R_ extends T_{constructor(t,e=null){super(t,e),this.state=ne.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Nn,this._lastTargetPosition=new R,this._quat=new Nn().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jc,this._sphericalDelta=new jc,this._scale=1,this._panOffset=new R,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new R,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=P_.bind(this),this._onPointerDown=C_.bind(this),this._onPointerUp=D_.bind(this),this._onContextMenu=k_.bind(this),this._onMouseWheel=U_.bind(this),this._onKeyDown=N_.bind(this),this._onTouchStart=F_.bind(this),this._onTouchMove=O_.bind(this),this._onMouseDown=L_.bind(this),this._onMouseMove=I_.bind(this),this._interceptControlDown=z_.bind(this),this._interceptControlUp=B_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yc),this.update(),this.state=ne.NONE}update(t=null){const e=this.object.position;_e.copy(e).sub(this.target),_e.applyQuaternion(this._quat),this._spherical.setFromVector3(_e),this.autoRotate&&this.state===ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ke:n>Math.PI&&(n-=ke),s<-Math.PI?s+=ke:s>Math.PI&&(s-=ke),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(_e.setFromSpherical(this._spherical),_e.applyQuaternion(this._quatInverse),e.copy(this.target).add(_e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=_e.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const h=new R(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=_e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(_r.origin.copy(this.object.position),_r.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_r.direction))<A_?this.object.lookAt(this.target):($c.setFromNormalAndCoplanarPoint(this.object.up,this.target),_r.intersectPlane($c,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fa||this._lastTargetPosition.distanceToSquared(this.target)>Fa?(this.dispatchEvent(Yc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ke/60*this.autoRotateSpeed*t:ke/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){_e.setFromMatrixColumn(e,0),_e.multiplyScalar(-t),this._panOffset.add(_e)}_panUp(t,e){this.screenSpacePanning===!0?_e.setFromMatrixColumn(e,1):(_e.setFromMatrixColumn(e,0),_e.crossVectors(this.object.up,_e)),_e.multiplyScalar(t),this._panOffset.add(_e)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;_e.copy(s).sub(this.target);let r=_e.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function C_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function P_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function D_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qh),this.state=ne.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function L_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ne.DOLLY;break;case Xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}break;case Xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(ll)}function I_(i){switch(this.state){case ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function U_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ne.NONE||(i.preventDefault(),this.dispatchEvent(ll),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Qh))}function N_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function F_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ne.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ne.TOUCH_PAN;break;default:this.state=ne.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ne.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ne.TOUCH_DOLLY_ROTATE;break;default:this.state=ne.NONE}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(ll)}function O_(i){switch(this._trackPointer(i),this.state){case ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ne.NONE}}function k_(i){this.enabled!==!1&&i.preventDefault()}function z_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function B_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class G_ extends qh{constructor(){super();const t=new He;t.deleteAttribute("uv");const e=new ui({side:Ne}),n=new ui,s=new S_(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Et(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Et(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Et(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Et(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const h=new Et(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const c=new Et(t,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const u=new Et(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new Et(t,zi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new Et(t,zi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new Et(t,zi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Et(t,zi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new Et(t,zi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new Et(t,zi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function zi(i){const t=new $i;return t.color.setScalar(i),t}const vs=new R;function en(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vs.copy(t),vs[n]=0,vs.normalize();const h=.5*a/(a+o),c=1-vs.angleTo(i)/l;return Math.sign(vs[e])===1?c*h:o/(a+o)+h+h*(1-c)}class H_ extends He{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new R,l=new R,h=new R(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=c.length/6,g=new R,_=.5/s;for(let m=0,f=0;m<c.length;m+=3,f+=2)switch(o.fromArray(c,m),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),c[m+0]=h.x*Math.sign(o.x)+l.x*r,c[m+1]=h.y*Math.sign(o.y)+l.y*r,c[m+2]=h.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=en(g,l,"z","y",r,n),d[f+1]=1-en(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[f+0]=1-en(g,l,"z","y",r,n),d[f+1]=1-en(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[f+0]=1-en(g,l,"x","z",r,t),d[f+1]=en(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[f+0]=1-en(g,l,"x","z",r,t),d[f+1]=1-en(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[f+0]=1-en(g,l,"x","y",r,t),d[f+1]=1-en(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[f+0]=en(g,l,"x","y",r,t),d[f+1]=1-en(g,l,"y","x",r,e);break}}}const je={move:16053492,drop:16751426,height:16762977,obsHeight:8248458,obsSize:6080767,obsAngle:15043839,drag:6080767},Ee=(i,t,e)=>Math.min(e,Math.max(t,i)),Be=i=>Math.round(i*1e3)/1e3,vr=i=>i*180/Math.PI;function Oa(i,t,e,n){const s=t[0]-e,r=t[2]-n;return{id:"obsMove",pos:t,kind:"plane",color:je.move,glyph:"move",label:`Move ${i.toLowerCase()}`,tip:`${i} — drag to move it (independent of the drop point)`,apply:(a,o,l)=>({obsX:Be(Ee(a-s,-.8,.8)),obsZ:Be(Ee(l-r,-.8,.8))})}}function V_(i,t){const e=[],n=i.size/100;e.push({id:"drop",pos:[i.dropX,.002,i.dropZ],kind:"plane",color:je.drop,glyph:"target",label:"Drop point",tip:"Drop point — drag to move where objects are released",apply:(r,a,o)=>({dropX:Be(Ee(r,-.6,.6)),dropZ:Be(Ee(o,-.6,.6))})}),e.push({id:"object",pos:[i.dropX+n/2+.03,i.height+n/2,i.dropZ],kind:"plane",stem:[i.dropX,i.height+n/2,i.dropZ],color:je.drop,glyph:"move",label:"Move object (Shift: height)",tip:"Object — drag to move it over the surface · Shift-drag for height",apply:(r,a,o)=>({dropX:Be(Ee(r-n/2-.03,-.6,.6)),dropZ:Be(Ee(o,-.6,.6))})});const s=n/2+.035;e.push({id:"height",pos:[i.dropX,i.height+n/2+s,i.dropZ],kind:"vertical",color:je.height,glyph:"updown",label:"Drop height",tip:"Drop height — drag up / down",apply:(r,a)=>({height:Be(Ee(a-n/2-s,.005,3))})});for(const r of t)if(r.type==="funnel"){const a=Math.PI*.8,o=Math.PI*.05;e.push(Oa("Funnel",[r.cx+r.rt*Math.cos(-Math.PI/2),r.y1,r.cz+r.rt*Math.sin(-Math.PI/2)],r.cx,r.cz)),e.push({id:"obsHeight",pos:[r.cx+r.rt*Math.cos(a),r.y1,r.cz+r.rt*Math.sin(a)],kind:"vertical",color:je.obsHeight,glyph:"updown",label:"Funnel height",tip:"Funnel height — drag up / down",apply:(u,d)=>({obsHeight:Be(Ee(d,.05,.8))})}),e.push({id:"obsSize",pos:[r.cx+r.rt*Math.cos(o),r.y1,r.cz+r.rt*Math.sin(o)],kind:"plane",color:je.obsSize,glyph:"resize",label:"Funnel width",tip:"Funnel width — drag in / out",apply:(u,d,p)=>({obsSize:Be(Ee(Math.hypot(u-r.cx,p-r.cz),.03,.3))})});const l=r.rb,h=r.rt,c=r.y1;e.push({id:"obsAngle",pos:[r.cx,r.y0,r.cz+l],kind:"vertical",color:je.obsAngle,glyph:"angle",label:"Funnel steepness",tip:"Funnel steepness — drag the spout up / down",apply:(u,d)=>({obsAngle:Math.round(Ee(vr(Math.atan2(Math.max(.001,c-d),Math.max(.001,h-l))),10,70))})})}else if(r.type==="ramp"){const a=g=>[0,1,2].map(_=>r.c[_]+g*r.u[_]*r.L/2+r.n[_]*r.t/2),o=a(-1),l=a(1),h=r.L,c=Math.asin(Ee(-r.u[1],0,1)),u=i.obsX,d=i.obsZ,p=[r.c[0]+r.n[0]*r.t/2,r.c[1]+r.n[1]*r.t/2,r.c[2]+r.n[2]*r.t/2];e.push(Oa("Ramp",p,u,d)),e.push({id:"obsAngle",pos:o,kind:"vertical",color:je.obsAngle,glyph:"angle",label:"Ramp slope",tip:"Ramp slope — drag the top end up / down",apply:(g,_)=>({obsAngle:Math.round(vr(Math.asin(Ee((_-.012)/h,Math.sin(4*Math.PI/180),Math.sin(60*Math.PI/180)))))})}),e.push({id:"obsSize",pos:l,kind:"plane",color:je.obsSize,glyph:"resize",label:"Ramp length / direction",tip:"Ramp length and direction — drag the low end around",apply:(g,_,m)=>({obsSize:Be(Ee(Math.hypot(g-u,m-d)/Math.max(.1,Math.cos(c))/2.5,.03,.3)),obsDir:Math.round(vr(Math.atan2(m-d,g-u)))})})}else if(r.type==="pegs"&&r.pegs.length){const a=Math.max(...r.pegs.map(h=>h[1])),o=Math.max(...r.pegs.map(h=>h[0])),l=r.z0+r.len;e.push(Oa("Peg field",[i.obsX,a/2,l],i.obsX,i.obsZ)),e.push({id:"obsHeight",pos:[i.obsX,a,l],kind:"vertical",color:je.obsHeight,glyph:"updown",label:"Peg field height",tip:"Peg field height — drag up / down",apply:(h,c)=>({obsHeight:Be(Ee(c,.05,.8))})}),e.push({id:"obsSize",pos:[o,a,l],kind:"plane",color:je.obsSize,glyph:"resize",label:"Peg field width",tip:"Peg field width — drag sideways",apply:h=>({obsSize:Be(Ee(Math.abs(h-i.obsX),.03,.3))})})}else if(r.type==="wallsRound"||r.type==="wallsRect"){const a=r.type==="wallsRound"?r.r:r.hz;e.push({id:"wallHeight",pos:[0,r.h,a],kind:"vertical",color:je.obsHeight,glyph:"updown",label:"Wall height",tip:"Tray wall height — drag up / down",apply:(o,l)=>({wallHeight:Be(Ee(l,.01,.2))})})}if(i.drag){const r=i.dragDir*Math.PI/180;e.push({id:"drag",pos:[i.dropX+Math.cos(r)*i.dragLength,.003,i.dropZ+Math.sin(r)*i.dragLength],kind:"plane",color:je.drag,glyph:"scrape",label:"Scrape path",tip:"Scrape path end — drag to set direction and distance",apply:(a,o,l)=>{const h=a-i.dropX,c=l-i.dropZ;return{dragLength:Be(Ee(Math.hypot(h,c),.01,1)),dragDir:Math.round(vr(Math.atan2(c,h)))}}})}return e}const Io="#0b0d10",Zc=new Map,Kc=new Map,tu=i=>"#"+i.toString(16).padStart(6,"0");function Uo(i,t,e,n,s){i.beginPath(),i.moveTo(t+Math.cos(n)*s,e+Math.sin(n)*s),i.lineTo(t+Math.cos(n+2.4)*s,e+Math.sin(n+2.4)*s),i.lineTo(t+Math.cos(n-2.4)*s,e+Math.sin(n-2.4)*s),i.closePath(),i.fill()}function xr(i,t,e,n,s,r){const a=Math.atan2(s-e,n-t),o=r*.55;i.beginPath(),i.moveTo(t+Math.cos(a)*o,e+Math.sin(a)*o),i.lineTo(n-Math.cos(a)*o,s-Math.sin(a)*o),i.stroke(),Uo(i,n,s,a,r),Uo(i,t,e,a+Math.PI,r)}function W_(i,t,e){i.strokeStyle=Io,i.fillStyle=Io,i.lineWidth=7,i.lineCap="round";const n=30,s=13;switch(t){case"move":xr(i,e-n,e,e+n,e,s),xr(i,e,e-n,e,e+n,s);break;case"updown":xr(i,e,e-n-2,e,e+n+2,s+1);break;case"resize":xr(i,e-n*.78,e+n*.78,e+n*.78,e-n*.78,s);break;case"angle":{i.beginPath(),i.moveTo(e-n,e+n*.6),i.lineTo(e+n,e+n*.6),i.moveTo(e-n,e+n*.6),i.lineTo(e+n*.55,e-n*.85),i.stroke(),i.beginPath(),i.arc(e-n,e+n*.6,n*1.15,-.72,-.05),i.stroke();break}case"target":i.beginPath(),i.arc(e,e,n*.62,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(e,e,7,0,Math.PI*2),i.fill();for(let r=0;r<4;r++){const a=r*Math.PI/2;i.beginPath(),i.moveTo(e+Math.cos(a)*n*.85,e+Math.sin(a)*n*.85),i.lineTo(e+Math.cos(a)*n*1.2,e+Math.sin(a)*n*1.2),i.stroke()}break;case"scrape":i.beginPath(),i.moveTo(e-n,e),i.lineTo(e+n*.5,e),i.stroke(),Uo(i,e+n*.75,e,0,s+3),i.lineWidth=5;for(const r of[-16,16])i.beginPath(),i.moveTo(e-n*.9,e+r),i.lineTo(e+n*.1,e+r),i.stroke();break}}function Jc(i,t,e){const n=`${i}:${t}:${e}`;let s=Zc.get(n);if(s)return s;const r=128,a=r/2,o=document.createElement("canvas");o.width=o.height=r;const l=o.getContext("2d"),h=l.createRadialGradient(a,a,40,a,a,64);return h.addColorStop(0,"rgba(0,0,0,0.55)"),h.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=h,l.fillRect(0,0,r,r),l.beginPath(),l.arc(a,a,50,0,Math.PI*2),l.fillStyle=e?"#ffffff":"#f4f4f4",l.fill(),l.beginPath(),l.arc(a,a,45,0,Math.PI*2),l.fillStyle=Io,l.fill(),l.beginPath(),l.arc(a,a,41,0,Math.PI*2),l.fillStyle=e?"#"+new zt(t).lerp(new zt(16777215),.45).getHexString():tu(t),l.fill(),W_(l,i,a),s=new Yh(o),s.colorSpace=Ge,s.anisotropy=4,Zc.set(n,s),s}function X_(i,t){const e=`${i}:${t}`;let n=Kc.get(e);if(n)return n;const s='600 30px system-ui, -apple-system, "Segoe UI", sans-serif',r=document.createElement("canvas");let a=r.getContext("2d");a.font=s;const o=Math.ceil(a.measureText(i).width)+44,l=52;r.width=o,r.height=l,a=r.getContext("2d"),a.fillStyle="rgba(11,13,16,0.88)",a.beginPath(),a.roundRect(1,1,o-2,l-2,12),a.fill(),a.fillStyle=tu(t),a.fillRect(12,14,5,l-28),a.font=s,a.fillStyle="#f4f4f4",a.textBaseline="middle",a.fillText(i,28,l/2+1);const h=new Yh(r);return h.colorSpace=Ge,n={tex:h,aspect:o/l},Kc.set(e,n),n}const Qc={steel:{color:13225684,metalness:1,roughness:.18},aluminium:{color:14672872,metalness:1,roughness:.32},brass:{color:14198862,metalness:1,roughness:.25},glass:{color:15267583,metalness:0,roughness:.02,transmission:.95,thickness:.02,ior:1.5},ceramic:{color:15986662,metalness:0,roughness:.15,clearcoat:1},granite:{color:9078144,metalness:0,roughness:.75},ice:{color:13955327,metalness:0,roughness:.08,transmission:.85,thickness:.03,ior:1.31},rosewood:{color:4856334,metalness:0,roughness:.42,clearcoat:.35,clearcoatRoughness:.3},maple:{color:14267004,metalness:0,roughness:.5,clearcoat:.4},pine:{color:13146719,metalness:0,roughness:.6},plastic:{color:14831662,metalness:0,roughness:.35},celluloid:{color:16250351,metalness:0,roughness:.3},rubber:{color:2827297,metalness:0,roughness:.92},felt:{color:2054714,metalness:0,roughness:1},concrete:{color:9408914,metalness:0,roughness:.95},mylar:{color:13617594,metalness:0,roughness:.6},calfskin:{color:14271642,metalness:0,roughness:.7}};function Se(i){return new Ss({...Qc[i]??Qc.steel})}class Vi{constructor(t){this.host=t,this.renderer=new i_({antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ph,this.renderer.toneMapping=gh,this.renderer.toneMappingExposure=1,t.appendChild(this.renderer.domElement),this.camera=new $e(38,1,.005,50),this.camera.position.set(.55,.5,.75),this.controls=new R_(this.camera,this.renderer.domElement),this.controls.target.set(0,.03,0),this.controls.enableDamping=!0,this.controls.maxPolarAngle=Math.PI*.495;const e=new Co(this.renderer);this.scene.environment=e.fromScene(new G_,.04).texture,this.scene.background=null;const n=new Wc(16773600,2.2);n.position.set(1.2,2.4,.8),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=n.shadow.camera;s.left=-1.2,s.right=1.2,s.top=1.2,s.bottom=-1.2,s.near=.5,s.far=6,n.shadow.bias=-4e-4,this.scene.add(n);const r=new Wc(8961023,.6);r.position.set(-1.5,1,-1.2),this.scene.add(r),this.scene.add(new y_(8952234,2234898,.35)),this.world.add(this.surfGroup,this.bodyGroup,this.ghost,this.obsGroup,this.handGroup,this.micGroup,this.micResGroup),this.scene.add(this.world),this.marker=new Ue;const a=new Et(new rl(.008,.011,40),new $i({color:16751426,side:we,transparent:!0,opacity:.9,depthTest:!1}));a.rotation.x=-Math.PI/2,a.renderOrder=10,this.marker.add(a),this.world.add(this.marker),this.world.add(this.handleGroup),new ResizeObserver(()=>this.resize()).observe(t),this.resize();let l=null;const h=this.renderer.domElement;t.addEventListener("pointerdown",c=>{if(!(c.target!==h||c.button!==0)){if(this.startDrag(c)){c.stopPropagation(),c.preventDefault(),h.setPointerCapture(c.pointerId);return}l={x:c.clientX,y:c.clientY}}},!0),h.addEventListener("pointermove",c=>{if(this.dragging){this.moveDrag(c);return}c.buttons===0&&this.hover(c)}),h.addEventListener("pointerup",c=>{if(this.dragging){this.endDrag(),h.releasePointerCapture(c.pointerId);return}l&&Math.hypot(c.clientX-l.x,c.clientY-l.y)<4&&this.pick(c),l=null}),h.addEventListener("pointercancel",()=>{this.dragging&&this.endDrag()}),h.addEventListener("pointerleave",()=>{this.dragging||this.setHover(null)})}renderer;scene=new qh;camera;controls;surfGroup=new Ue;bodyGroup=new Ue;ghost=new Ue;obsGroup=new Ue;handGroup=new Ue;micGroup=new Ue;micResGroup=new Ue;world=new Ue;hand=null;surfMesh=null;surfRest=null;bodies=[];result=null;visScale=1;autoScale=1;visGain=1;raycaster=new w_;pickPlane=new cn(new R(0,1,0),0);onPick=null;marker;q0=new Nn;q1=new Nn;lastDecorKey="";handleGroup=new Ue;handleMeshes=[];handleStems=null;handleLabel=null;obsDecor=[];params=null;dragging=null;hoverId=null;handlesVisible=!0;onEdit=null;onHover=null;ndc(t){const e=this.renderer.domElement.getBoundingClientRect();return new et((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1)}localRay(t){return this.raycaster.setFromCamera(this.ndc(t),this.camera),this.raycaster.ray.clone().applyMatrix4(this.world.matrixWorld.clone().invert())}hitHandle(t){if(!this.handleGroup.visible||!this.handleMeshes.length)return null;this.raycaster.setFromCamera(this.ndc(t),this.camera);const e=this.raycaster.intersectObjects(this.handleMeshes.map(s=>s.mesh),!1);if(e.length)return this.handleMeshes.find(s=>s.mesh===e[0].object)??null;const n=this.ghost.children[0];return this.ghost.visible&&n&&this.raycaster.intersectObject(n,!1).length?this.handleMeshes.find(s=>s.spec.id==="object")??null:null}hover(t){this.setHover(this.hitHandle(t)?.spec.id??null)}setHover(t){if(t===this.hoverId)return;this.hoverId=t,this.renderer.domElement.style.cursor=t?"grab":"",this.paintHandles();const e=this.handleMeshes.find(n=>n.spec.id===t);this.onHover?.(e?e.spec.tip:null)}startDrag(t){let e=this.hitHandle(t);if(!e)return!1;t.shiftKey&&e.spec.id==="object"&&(e=this.handleMeshes.find(a=>a.spec.id==="height")??e);const n=new R(...e.spec.pos);let s;if(e.spec.kind==="plane")s=new cn(new R(0,1,0),-n.y);else{const a=this.world.worldToLocal(this.camera.position.clone()),o=new R(a.x-n.x,0,a.z-n.z);o.lengthSq()<1e-10&&o.set(0,0,1),s=new cn().setFromNormalAndCoplanarPoint(o.normalize(),n)}const r=new R;return this.localRay(t).intersectPlane(s,r)?(this.dragging={id:e.spec.id,plane:s,offset:n.clone().sub(r)},this.controls.enabled=!1,this.renderer.domElement.style.cursor="grabbing",this.hoverId=e.spec.id,this.paintHandles(),this.onHover?.(e.spec.tip),!0):!1}moveDrag(t){const e=this.dragging,n=new R;if(!this.localRay(t).intersectPlane(e.plane,n))return;n.add(e.offset);const s=this.handleMeshes.find(r=>r.spec.id===e.id)?.spec;s&&this.onEdit?.(s.apply(n.x,n.y,n.z),!1)}endDrag(){this.dragging=null,this.controls.enabled=!0,this.renderer.domElement.style.cursor=this.hoverId?"grab":"",this.onEdit?.({},!0)}get isDragging(){return!!this.dragging}setHandlesVisible(t){this.handlesVisible=t,this.handleGroup.visible=t,t||this.setHover(null)}rebuildHandles(){this.handleGroup.clear();for(const s of this.handleMeshes)s.mesh.material.dispose();if(this.handleMeshes=[],this.handleStems&&(this.handleStems.geometry.dispose(),this.handleStems.material.dispose(),this.handleStems=null),this.handleLabel&&(this.handleLabel.material.dispose(),this.handleLabel=null),!this.params)return;const t=[],e=[],n=new zt;for(const s of V_(this.params,this.obsDecor)){const r=new Do({map:Jc(s.glyph,s.color,!1),depthTest:!1,depthWrite:!1,transparent:!0}),a=new Nc(r);if(a.position.set(...s.pos),a.renderOrder=20,this.handleGroup.add(a),this.handleMeshes.push({mesh:a,spec:s}),s.stem&&s.stem[1]>.012){const[o,l,h]=s.stem;n.set(s.color),t.push(o,l,h,o,0,h),e.push(n.r,n.g,n.b,n.r,n.g,n.b)}}if(t.length){const s=new ue;s.setAttribute("position",new Ht(t,3)),s.setAttribute("color",new Ht(e,3));const r=new r_(s,new Ia({vertexColors:!0,dashSize:.008,gapSize:.006,transparent:!0,opacity:.75,depthTest:!1}));r.computeLineDistances(),r.renderOrder=18,r.raycast=()=>{},this.handleStems=r,this.handleGroup.add(r)}this.paintHandles()}paintHandles(){let t=null;for(const e of this.handleMeshes){const n=e.spec.id===this.hoverId||e.spec.id===this.dragging?.id;n&&(t=e);const s=Jc(e.spec.glyph,e.spec.color,n);e.mesh.material.map!==s&&(e.mesh.material.map=s,e.mesh.material.needsUpdate=!0),e.mesh.userData.boost=n?1.3:1,e.mesh.renderOrder=n?22:20}if(this.handleLabel&&(this.handleGroup.remove(this.handleLabel),this.handleLabel.material.dispose(),this.handleLabel=null),t){const{tex:e,aspect:n}=X_(t.spec.label,t.spec.color),s=new Nc(new Do({map:e,depthTest:!1,depthWrite:!1,transparent:!0}));s.center.set(-.18/n-.02,.5),s.position.copy(t.mesh.position),s.userData.aspect=n,s.renderOrder=23,s.raycast=()=>{},this.handleLabel=s,this.handleGroup.add(s)}}sizeHandles(){const t=new R;let e=0;for(const{mesh:n}of this.handleMeshes){n.getWorldPosition(t);const s=this.camera.position.distanceTo(t);n.scale.setScalar(s*.042*(n.userData.boost??1)),this.handleLabel&&n.position.equals(this.handleLabel.position)&&(e=s)}if(this.handleLabel){e||(e=this.camera.position.distanceTo(this.handleLabel.getWorldPosition(t)));const n=e*.026;this.handleLabel.scale.set(n*this.handleLabel.userData.aspect,n,1),this.handleLabel.center.x=-(e*.042*.65)/(n*this.handleLabel.userData.aspect)}}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}pick(t){const e=this.renderer.domElement.getBoundingClientRect(),n=new et((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1);this.raycaster.setFromCamera(n,this.camera);const s=this.world.matrixWorld.clone().invert(),r=this.raycaster.ray.clone().applyMatrix4(s),a=new R;r.intersectPlane(this.pickPlane,a)&&this.onPick?.(a.x,a.z)}buildScenery(t,e){const n=JSON.stringify(e??{s:t.surface});if(n===this.lastDecorKey&&this.surfMesh)return;this.lastDecorKey=n,this.surfGroup.clear(),this.surfMesh=null;const s=e?.groundY??-.3,r=new Et(new nl(4,64),new ui({color:1382170,roughness:.95}));if(r.rotation.x=-Math.PI/2,r.position.y=s,r.receiveShadow=!0,this.surfGroup.add(r),!!e){if(e.type==="membrane"){const a=e.radius,o=e.depth??Math.min(.45,a*1.3),l=new Et(new Ye(a+.004,a+.004,o,96,1,!0),new Ss({color:8003354,roughness:.25,clearcoat:1,side:we}));if(l.position.y=-o/2-.001,l.castShadow=!0,l.receiveShadow=!0,this.surfGroup.add(l),e.hoop){const h=new Et(new Or(a+.009,.0065,16,128),Se("steel"));h.rotation.x=Math.PI/2,h.position.y=.004,h.castShadow=!0,this.surfGroup.add(h);const c=10;for(let u=0;u<c;u++){const d=u/c*Math.PI*2,p=new Et(new He(.012,.05,.016),Se("steel"));p.position.set((a+.012)*Math.cos(d),-.04,(a+.012)*Math.sin(d)),p.rotation.y=-d,this.surfGroup.add(p)}}for(let h=0;h<3;h++){const c=h/3*Math.PI*2+.5,u=-s-o;if(u>.01){const d=new Et(new Ye(.006,.006,u,12),Se("steel"));d.position.set((a+.015)*Math.cos(c),-o-u/2,(a+.015)*Math.sin(c)),this.surfGroup.add(d)}}}else if(e.type==="plate"){const a=new Et(new He(e.w,Math.max(e.thick,.002),e.d),Se(e.material));a.position.y=-Math.max(e.thick,.002)/2-5e-4,a.receiveShadow=!0,this.surfGroup.add(a)}else if(e.type==="bars"){const a=e.bars;if(a.length){const o=a[0].x-a[0].width,l=a[a.length-1].x+a[0].width;if(a[0].tongue){const c=Math.max(...a.map(p=>p.len)),u=new Et(new He(l-o+.04,a[0].thick,.05),Se(e.material));u.position.set((o+l)/2,-a[0].thick/2,-c/2-.025+.001),u.castShadow=!0,u.receiveShadow=!0,this.surfGroup.add(u);const d=new Et(new He(l-o+.04,-s-.01,c+.06),new Ss({color:2303531,metalness:.6,roughness:.4}));d.position.set((o+l)/2,(s-.01)/2-.006,-.02),this.surfGroup.add(d)}else{for(const c of[-1,1]){const u=a.map(g=>new R(g.x,-g.thick-.012,c*g.len*.276)),d=new Zh(u.length>1?u:[u[0].clone().add(new R(-.05,0,0)),u[0].clone().add(new R(.05,0,0))]),p=new Et(new al(d,Math.max(8,a.length*6),.008,8,!1),Se("maple"));p.castShadow=!0,this.surfGroup.add(p)}if(e.resonators)for(const c of a){const u=Math.min(c.tubeLen,-s-.04),d=new Et(new Ye(c.width*.4,c.width*.4,u,32,1,!0),new Ss({color:13146949,metalness:1,roughness:.3,side:we}));d.position.set(c.x,-c.thick-.03-u/2,0),d.castShadow=!0,this.surfGroup.add(d)}}}}}}setPreview(t,e,n,s=[],r=[0,0]){this.result=null,this.setTilt(r),this.buildObstacles(s),this.handGroup.clear(),this.hand=null,this.lastDecorKey="",this.buildScenery(t,n);const a=new ue;a.setAttribute("position",new Te(new Float32Array(e.positions),3)),a.setIndex(new Te(e.indices,1)),a.computeVertexNormals();const o=t.surface==="membrane"?t.memMaterial:t.surface==="plate"?t.plateMaterial:t.barMaterial,l=Se(o);t.surface==="membrane"&&(l.side=we),t.surface==="bars"&&(l.flatShading=!0),this.surfMesh=new Et(a,l),this.surfMesh.receiveShadow=!0,this.surfMesh.castShadow=t.surface==="bars",t.surface==="plate"&&(this.surfMesh.position.y=2e-4),this.surfRest=null,this.surfGroup.add(this.surfMesh),this.bodyGroup.clear(),this.bodies=[]}get hasResult(){return!!this.result}setResult(t,e){this.result=t,this.buildScenery(e,t.decor);const n=t.surfMesh;this.surfMesh&&(this.surfGroup.remove(this.surfMesh),this.surfMesh.geometry.dispose());const s=new ue;s.setAttribute("position",new Te(new Float32Array(n.positions),3)),s.setIndex(new Te(n.indices,1)),s.computeVertexNormals(),this.surfRest=n.positions;const r=e.surface==="membrane"?e.memMaterial:e.surface==="plate"?e.plateMaterial:e.barMaterial,a=Se(r);e.surface==="membrane"&&(a.side=we),e.surface==="bars"&&(a.flatShading=!0),this.surfMesh=new Et(s,a),this.surfMesh.receiveShadow=!0,this.surfMesh.castShadow=e.surface==="bars",e.surface==="plate"&&(this.surfMesh.position.y=2e-4),this.surfGroup.add(this.surfMesh);const o=n.visModes.length;let l=0;if(o>0){const d=n.positions.length/3,p=Math.max(1,Math.floor(t.frameCount/300)),g=Math.max(1,Math.floor(d/400));for(let _=0;_<t.frameCount;_+=p)for(let m=0;m<d;m+=g){let f=0;for(let x=0;x<o;x++)f+=n.phi[m*o+x]*t.surfFrames[_*o+x];l=Math.max(l,Math.abs(f))}}const h=e.surface==="membrane"?.012:.006;this.autoScale=l>0?Math.max(1,h/l):1,this.bodyGroup.clear(),this.bodies=[];const c=t.objects.map(d=>this.bodyGeometry(d,d.mesh)),u=t.objects.map(d=>Se(d.material));for(let d=0;d<t.nBodies;d++){const p=t.bodySlot[d]??0,g=new Et(c[p],u[p]);g.castShadow=!0,g.receiveShadow=!0,this.bodies.push(g),this.bodyGroup.add(g)}this.setTilt(t.tilt),this.buildObstacles(t.obstacles),this.micResGroup.clear();for(const d of t.mics??[]){if(d.kind!=="contact"||d.target==="surface")continue;const p=Vi.piezo(d.slot),g=new R(...d.pos);d.body!==void 0&&this.bodies[d.body]?(p.position.copy(g),p.quaternion.setFromUnitVectors(new R(0,1,0),g.lengthSq()>0?g.clone().normalize():new R(0,1,0)),this.bodies[d.body].add(p)):d.target==="obstacle"&&(p.position.copy(g),this.micResGroup.add(p))}if(this.handGroup.clear(),this.hand=null,t.handFrames){this.hand=new Et(new Rs(.006,16,12),new $i({color:6080767,transparent:!0,opacity:.85})),this.handGroup.add(this.hand);const d=[];for(let p=0;p<t.frameCount;p+=10)t.handFrames[p*4+3]>0&&d.push(new R(t.handFrames[p*4],.003,t.handFrames[p*4+2]));d.length>1&&this.handGroup.add(new Ar(new ue().setFromPoints(d),new tl({color:6080767,transparent:!0,opacity:.6})))}this.showTime(0)}bodyGeometry(t,e){const n=t.size/100;switch(t.shape){case"sphere":case"shell":return new Rs(n/2,48,32);case"cube":return new H_(n,n,n,4,Math.min(t.edgeRadius/1e3,n*.45));case"cylinder":case"disc":return new Ye(n/2,n/2,Math.max(n*t.aspect,5e-4),64);case"rod":{const s=n/Math.max(t.aspect,1)/2;return new Ye(s,s,n,32)}case"tube":{const s=n/Math.max(t.aspect,1)/2,r=Math.max(s-t.wall/1e3,s*.1),a=n/2,o=[new et(r,-a),new et(s,-a),new et(s,a),new et(r,a),new et(r,-a)];return new Fr(o,48)}default:{const s=new ue;if(e)s.setAttribute("position",new Te(new Float32Array(e.positions),3)),s.setIndex(new Te(new Uint32Array(e.indices),1)),s.computeVertexNormals();else return new sl(n/2,1);return s}}}setTilt(t){const e=t[0]*Math.PI/180,n=t[1]*Math.PI/180,s=new R(Math.sin(e)*Math.cos(n),-Math.cos(e),Math.sin(e)*Math.sin(n)).normalize();this.world.quaternion.setFromUnitVectors(s,new R(0,-1,0))}setObstacles(t){this.buildObstacles(t)}buildObstacles(t){this.obsGroup.clear(),this.obsDecor=t,this.params&&this.rebuildHandles();for(const e of t)if(e.type==="funnel"){const n=e.y1-e.y0,s=Se(e.material);s.side=we;const r=new Et(new Ye(e.rt,e.rb,n,72,1,!0),s);r.position.set(e.cx,(e.y0+e.y1)/2,e.cz),r.castShadow=!0,r.receiveShadow=!0,this.obsGroup.add(r);const a=new Et(new Or(e.rt,.002,8,72),Se(e.material));a.rotation.x=Math.PI/2,a.position.set(e.cx,e.y1,e.cz),this.obsGroup.add(a);for(let o=0;o<3;o++){const l=o/3*Math.PI*2+.3,h=e.y1,c=new Et(new Ye(.0015,.0015,h,6),Se("steel"));c.position.set(e.cx+(e.rt+.004)*Math.cos(l),h/2-0,e.cz+(e.rt+.004)*Math.sin(l)),this.obsGroup.add(c)}}else if(e.type==="ramp"){const n=new Et(new He(e.L,e.t,e.W),Se(e.material)),s=new R(...e.u),r=new R(...e.n),a=new re().makeBasis(s,r,new R().crossVectors(s,r));n.quaternion.setFromRotationMatrix(a),n.position.set(...e.c),n.castShadow=!0,n.receiveShadow=!0,this.obsGroup.add(n)}else if(e.type==="pegs"){const n=Se(e.material),s=new Ye(e.r,e.r,e.len,16);for(const[l,h]of e.pegs){const c=new Et(s,n);c.rotation.x=Math.PI/2,c.position.set(l,h,e.z0+e.len/2),c.castShadow=!0,this.obsGroup.add(c)}const r=e.pegs.map(l=>l[0]),a=Math.max(...e.pegs.map(l=>l[1])),o=new Et(new He(Math.max(...r)-Math.min(...r)+.04,a+.02,.004),new Ss({color:11065599,transparent:!0,opacity:.12,roughness:.1,transmission:.6}));o.position.set((Math.max(...r)+Math.min(...r))/2,(a+.02)/2,e.z0-.003),this.obsGroup.add(o)}else if(e.type==="wallsRound"){const n=Se("maple");n.side=we;const s=new Et(new Ye(e.r+e.t/2,e.r+e.t/2,e.h+.02,96,1,!0),n);s.position.y=e.h/2-.01,s.receiveShadow=!0,this.obsGroup.add(s)}else if(e.type==="wallsRect"){const n=Se("maple"),s=e.h+.02;for(const[r,a,o,l]of[[e.t,2*e.hz+2*e.t,e.hx+e.t/2,0],[e.t,2*e.hz+2*e.t,-e.hx-e.t/2,0],[2*e.hx,e.t,0,e.hz+e.t/2],[2*e.hx,e.t,0,-e.hz-e.t/2]]){const h=new Et(new He(r,s,a),n);h.position.set(o,e.h/2-.01,l),h.castShadow=!0,h.receiveShadow=!0,this.obsGroup.add(h)}}}showGhost(t){this.ghost.clear();const e=this.bodyGeometry(t,this.result?.objects?.[0]?.mesh??null),n=Se(t.objMaterial);n.transparent=!0,n.opacity=.35,n.depthWrite=!1;const s=new Et(e,n),r=t.size/100;s.position.set(t.dropX,t.height+r/2,t.dropZ),s.rotation.z=t.tilt*Math.PI/180,this.ghost.add(s);const a=new ue().setFromPoints([new R(t.dropX,0,t.dropZ),new R(t.dropX,t.height,t.dropZ)]),o=new Ar(a,new Ia({color:16751426,dashSize:.01,gapSize:.008,transparent:!0,opacity:.6}));o.computeLineDistances(),this.ghost.add(o),this.marker.position.set(t.dropX,.002,t.dropZ),this.params={...t},this.rebuildHandles()}setGhostVisible(t){this.ghost.visible=t}static MIC_COLORS=[7328767,16743129,10354543,16765807];static piezo(t){const e=new Et(new Ye(.006,.006,.0015,24),new ui({color:Vi.MIC_COLORS[t%4],metalness:.6,roughness:.35}));return e.renderOrder=5,e}showMics(t){this.micGroup.clear(),(t.mics??[]).forEach((e,n)=>{if(!e.on)return;const s=Vi.MIC_COLORS[n%4];if(e.kind==="contact"){if(e.target!=="surface")return;const _=Vi.piezo(n),m=Math.max(.5,e.disc)/2e3;_.scale.set(m/.006,1,m/.006),_.position.set(e.x,.0012,e.z),this.micGroup.add(_);return}const r=new R(...Nu(e,t)),a=new Ue,o=new ui({color:2830134,metalness:.8,roughness:.3}),l=new $i({color:s}),h=e.pattern==="shotgun"?Math.max(.05,e.tube/100):.03,c=new Et(new Ye(.006,.006,h,20),o);c.position.y=-h/2,a.add(c);const u=new Et(new Rs(.0065,20,12),l);if(a.add(u),e.pattern==="parabolic"){const _=Math.max(.1,e.dish/200),m=_*.6,f=[];for(let M=0;M<=16;M++){const v=M/16*_;f.push(new et(v,v*v/(4*m)-m))}const x=new Et(new Fr(f,40),new ui({color:s,metalness:.2,roughness:.5,side:we,transparent:!0,opacity:.55}));a.add(x)}a.quaternion.setFromUnitVectors(new R(0,1,0),r),a.position.set(e.x,e.y,e.z),this.micGroup.add(a);const d=Math.min(Math.hypot(e.x-t.dropX,e.y,e.z-t.dropZ),3),p=new ue().setFromPoints([new R(e.x,e.y,e.z),new R(e.x,e.y,e.z).addScaledVector(r,d)]),g=new Ar(p,new Ia({color:s,dashSize:.012,gapSize:.01,transparent:!0,opacity:.55}));g.computeLineDistances(),this.micGroup.add(g)})}showTime(t){const e=this.result;if(!e||!e.frameCount)return;const n=Math.min(Math.max(t*e.frameRate,0),e.frameCount-1),s=Math.floor(n),r=Math.min(s+1,e.frameCount-1),a=n-s,o=e.nBodies;for(let l=0;l<o;l++){const h=(s*o+l)*7,c=(r*o+l)*7,u=e.bodyFrames,d=this.bodies[l];d.visible=t>=e.dropTimes[l]-1e-4||!0,d.position.set(u[h]+(u[c]-u[h])*a,u[h+1]+(u[c+1]-u[h+1])*a,u[h+2]+(u[c+2]-u[h+2])*a),this.q0.set(u[h+3],u[h+4],u[h+5],u[h+6]),this.q1.set(u[c+3],u[c+4],u[c+5],u[c+6]),d.quaternion.slerpQuaternions(this.q0,this.q1,a)}if(this.hand&&e.handFrames){const l=e.handFrames,h=s*4;this.hand.position.set(l[h],l[h+1],l[h+2]),this.hand.visible=l[h+3]>0}if(this.surfMesh&&this.surfRest){const l=e.surfMesh,h=l.visModes.length,c=this.surfMesh.geometry.getAttribute("position"),u=c.array,d=u.length/3,p=e.surfFrames,g=s*h,_=r*h,m=this.autoScale*this.visGain,f=new Float32Array(h);for(let v=0;v<h;v++)f[v]=(p[g+v]+(p[_+v]-p[g+v])*a)*m;const x=l.phi,M=this.surfRest;for(let v=0;v<d;v++){let D=0;const w=v*h;for(let T=0;T<h;T++)D+=x[w+T]*f[T];u[v*3+1]=M[v*3+1]+D}c.needsUpdate=!0,this.surfMesh.geometry.computeVertexNormals()}this.visScale=this.autoScale*this.visGain}frameCamera(t){let e=.4;t.surface==="membrane"?e=t.memDiameter/100:t.surface==="plate"?e=Math.min(Math.max(t.plateW,t.plateD),1.6):e=Math.max(.3,Math.min(1.4,t.barCount*(t.barWidth+t.barGap)/1e3));const n=Math.min(1.5,Math.max(t.height+t.size/100,t.obstacle==="none"?0:t.obsHeight)),s=.02+n*.45,r=Math.max(e*1.15+.25,n*1.6+.2);this.camera.position.set(r*.55,s+r*.55,r*.85),this.controls.target.set(0,s,0)}render(){this.controls.update(),this.handleGroup.visible&&this.sizeHandles(),this.renderer.render(this.scene,this.camera)}get scaleInfo(){return this.visScale}}const q_="/object-synth/assets/drive-BEYrp52N.js",j_="/object-synth/assets/granular-Sb4c45Dq.js",Y_="/object-synth/assets/limiter-xQOt3Paa.js",$_="/object-synth/assets/recorder-DmER26zP.js",Z_="/object-synth/assets/tape-IO5f-yvG.js",Wi=95;let ka=null;function K_(){if(ka)return ka;const i=new Float32Array(Wi),t=Wi-1,e=.23;let n=0;for(let s=0;s<Wi;s++){const r=s-t/2,a=r===0?2*e:Math.sin(2*Math.PI*e*r)/(Math.PI*r),o=.35875-.48829*Math.cos(2*Math.PI*s/t)+.14128*Math.cos(4*Math.PI*s/t)-.01168*Math.cos(6*Math.PI*s/t);i[s]=a*o,n+=i[s]}for(let s=0;s<Wi;s++)i[s]/=n;return ka=i,i}function th(i){const t=K_(),e=(Wi-1)/2,n=Math.floor(i.length/2),s=new Float32Array(n);for(let r=0;r<n;r++){const a=2*r;let o=0;const l=Math.max(0,e-a),h=Math.min(Wi,i.length+e-a);for(let c=l;c<h;c++)o+=t[c]*i[a+c-e];s[r]=o}return s}function J_(i,t,e,n){const s=[{L:i,R:t,rate:e}];let r=s[0];for(;r.rate/2>=n/4-1&&r.L.length>256;)r={L:th(r.L),R:th(r.R),rate:r.rate/2},s.push(r);return s}function Cs(i,t){const e=i.length,n=i[0].length,s=4,r=new ArrayBuffer(44+n*e*s),a=new DataView(r),o=(h,c)=>{for(let u=0;u<c.length;u++)a.setUint8(h+u,c.charCodeAt(u))};o(0,"RIFF"),a.setUint32(4,36+n*e*s,!0),o(8,"WAVE"),o(12,"fmt "),a.setUint32(16,16,!0),a.setUint16(20,3,!0),a.setUint16(22,e,!0),a.setUint32(24,t,!0),a.setUint32(28,t*e*s,!0),a.setUint16(32,e*s,!0),a.setUint16(34,32,!0),o(36,"data"),a.setUint32(40,n*e*s,!0);const l=new Float32Array(r,44);for(let h=0;h<n;h++)for(let c=0;c<e;c++)l[h*e+c]=i[c][h];return new Blob([r],{type:"audio/wav"})}function Ps(i,t){const e=document.createElement("a");e.href=URL.createObjectURL(i),e.download=t,document.body.appendChild(e),e.click(),setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},2e3)}const eu={plSpeed:1,plStretch:1,plWindow:.25,plReverse:!1,plLoop:!1,plGain:1,grOn:!1,grSource:"take",grGain:.8,grScan:.05,grPosition:.1,grSize:220,grDensity:28,grPitch:-12,grPitchRand:0,grQuant:"off",grPosRand:.03,grSpread:.7,grReverse:.15,grShape:.8,eqOn:!0,eqPos:"pre",eqLowCut:20,eqHighCut:2e4,eqBand:"off",eqFreq:1200,eqQ:4,eqGain:0,drOn:!1,drType:"soft",drDrive:12,drBias:0,drTone:2e4,drMix:1,drOut:0,revOn:!0,revDecay:3,revDamp:.6,revPre:15,revLowCut:150,revMix:.2,limOn:!0,limGain:0,limCeil:-.3,limRelease:120,master:.8},No=20,Fo=2e4,Q_=[["soft","Saturation (tape)"],["tube","Tube (asymmetric)"],["fuzz","Fuzz (hard clip)"],["fold","Wavefolder"],["rectify","Rectifier (octave fuzz)"]],tv={grOn:!1,eqOn:!0,eqPos:"pre",eqLowCut:20,eqHighCut:2e4,eqBand:"off",eqFreq:1200,eqQ:4,eqGain:0,drOn:!1,drType:"soft",drDrive:12,drBias:0,drTone:2e4,drMix:1,drOut:0,revOn:!0,revDecay:3,revDamp:.6,revPre:15,revLowCut:150,revMix:.2,limOn:!0,limGain:0,limCeil:-.3,limRelease:120},eh={"Clean (short room)":{revDecay:.8,revMix:.15},"Dry + limited (for export)":{revOn:!1,limGain:6},"Tape warmth":{drOn:!0,drType:"soft",drDrive:9,drTone:14e3,revDecay:1.2,revMix:.15},"Tube grit":{drOn:!0,drType:"tube",drDrive:22,drBias:.15,drTone:9e3,eqLowCut:60,revDecay:1.5,revMix:.15},"Fuzz wall":{drOn:!0,drType:"fuzz",drDrive:36,drTone:6e3,eqPos:"post",eqLowCut:50,eqBand:"bell",eqFreq:3200,eqQ:1.4,eqGain:-6,revDecay:2,revMix:.12},"Sputter fuzz (gated)":{drOn:!0,drType:"fuzz",drDrive:30,drBias:.7,drTone:7e3,revDecay:1,revMix:.1},"Wavefold metal":{drOn:!0,drType:"fold",drDrive:18,drBias:.1,drTone:12e3,eqPos:"post",eqHighCut:11e3,revDecay:2.5,revMix:.2},"Deep fold (harsh, tamed)":{drOn:!0,drType:"fold",drDrive:32,drBias:.3,drTone:8e3,eqPos:"post",eqLowCut:40,eqHighCut:7e3,eqBand:"bell",eqFreq:2800,eqQ:2,eqGain:-8,limGain:4,revMix:.12},"Octave fuzz (rectifier)":{drOn:!0,drType:"rectify",drDrive:20,drTone:9e3,eqLowCut:80,revDecay:1.5,revMix:.15},"Isolated band (high Q)":{eqBand:"isolate",eqFreq:1800,eqQ:18,limGain:12,revDecay:2,revMix:.2},"Isolated band → fold":{eqBand:"isolate",eqFreq:900,eqQ:12,drOn:!0,drType:"fold",drDrive:26,drTone:1e4,limGain:3,revDecay:3,revMix:.25},"Telephone grit":{eqLowCut:450,eqHighCut:3200,drOn:!0,drType:"tube",drDrive:26,drBias:.3,revOn:!1},"Tamed highs":{eqHighCut:9e3,eqBand:"bell",eqFreq:3500,eqQ:1.2,eqGain:-5,revDecay:1.5,revMix:.15},"Big hall":{eqLowCut:30,revDecay:7,revDamp:.5,revPre:35,revLowCut:200,revMix:.4},"Endless space":{revDecay:22,revDamp:.4,revPre:60,revLowCut:250,revMix:.55},"Frozen choir (granular fifths)":{grOn:!0,grScan:0,grSize:420,grDensity:30,grPitch:-12,grPitchRand:19,grQuant:"fifths",grPosRand:.08,grSpread:.9,grReverse:.3,grShape:1,revDecay:14,revDamp:.6,revMix:.55},"Ultrasonic slowdown drone":{grOn:!0,grScan:.01,grSize:600,grDensity:20,grPitch:-36,grPitchRand:.5,grQuant:"off",grPosRand:.02,grSpread:.8,grReverse:.5,grShape:1,drOn:!0,drType:"soft",drDrive:10,revDecay:18,revDamp:.8,revMix:.55},"Glitch swarm (granular + fuzz)":{grOn:!0,grScan:.2,grSize:18,grDensity:140,grPitch:0,grPitchRand:24,grQuant:"octaves",grPosRand:.4,grSpread:1,grReverse:.5,grShape:.1,drOn:!0,drType:"fuzz",drDrive:24,drMix:.6,drTone:8e3,revDecay:1.5,revMix:.2}},nh=i=>i.map(t=>({L:t.L.slice(),R:t.R.slice(),rate:t.rate}));class ev{ctx;srcBus;playerGain;eqIn;eqOut;lc=[];hc=[];band=[];eqPos="";driveIn;driveOut;drive;revIn;revDry;revWet;conv;revHp;masterGain;limiter;recorder;granular;granGain;analyser;sources={};tape;tapeLoaded="";playId=0;playing=null;tapePos=null;grHead=0;peak=0;gr=1;recChunks=[];recResolve=null;recording=!1;irTimer=0;lastIR="";onPlayerEnded=null;async init(){if(this.ctx)return;this.ctx=new AudioContext({latencyHint:"interactive",sampleRate:48e3});const t=this.ctx;for(const r of["granular","recorder","tape","drive","limiter"])await t.audioWorklet.addModule(new URL(Object.assign({"./worklets/drive.js":q_,"./worklets/granular.js":j_,"./worklets/limiter.js":Y_,"./worklets/recorder.js":$_,"./worklets/tape.js":Z_})[`./worklets/${r}.js`],import.meta.url));const e={outputChannelCount:[2],channelCount:2,channelCountMode:"explicit"};this.srcBus=t.createGain(),this.playerGain=t.createGain(),this.playerGain.connect(this.srcBus),this.tape=new AudioWorkletNode(t,"tape",{numberOfInputs:0,outputChannelCount:[2]}),this.tape.connect(this.playerGain),this.tape.port.onmessage=r=>{const a=r.data;!this.playing||a.id!==this.playing.id||(a.type==="pos"?this.tapePos={pos:a.pos,t:a.t,speed:a.speed}:a.type==="ended"&&(this.playing=null,this.tapePos=null,this.onPlayerEnded?.()))},this.granular=new AudioWorkletNode(t,"granular",{numberOfInputs:0,outputChannelCount:[2]}),this.granGain=t.createGain(),this.granular.connect(this.granGain),this.granGain.connect(this.srcBus),this.granular.port.onmessage=r=>{r.data.type==="head"&&(this.grHead=r.data.abs)},this.eqIn=t.createGain(),this.eqOut=t.createGain();const n=(r,a)=>{const o=t.createBiquadFilter();return o.type=r,o.Q.value=a,o};this.lc=[n("highpass",.5412),n("highpass",1.3066)],this.hc=[n("lowpass",.5412),n("lowpass",1.3066)],this.band=[n("peaking",1),n("peaking",1)],[this.eqIn,...this.lc,...this.hc,...this.band,this.eqOut].reduce((r,a)=>(r.connect(a),a)),this.driveIn=t.createGain(),this.drive=new AudioWorkletNode(t,"drive",{numberOfInputs:1,numberOfOutputs:1,...e}),this.driveOut=n("lowpass",.7071),this.driveIn.connect(this.drive),this.drive.connect(this.driveOut),this.revIn=t.createGain(),this.revDry=t.createGain(),this.revWet=t.createGain(),this.conv=t.createConvolver(),this.revHp=n("highpass",.7071);const s=t.createGain();this.revIn.connect(this.revDry),this.revDry.connect(s),this.revIn.connect(this.conv),this.conv.connect(this.revHp),this.revHp.connect(this.revWet),this.revWet.connect(s),this.limiter=new AudioWorkletNode(t,"limiter",{numberOfInputs:1,numberOfOutputs:1,...e}),this.limiter.port.onmessage=r=>{r.data.type==="gr"&&(this.gr=r.data.v)},s.connect(this.limiter),this.recorder=new AudioWorkletNode(t,"recorder",{numberOfInputs:1,numberOfOutputs:1,...e}),this.limiter.connect(this.recorder),this.analyser=t.createAnalyser(),this.analyser.fftSize=2048,this.masterGain=t.createGain(),this.recorder.connect(this.analyser),this.analyser.connect(this.masterGain),this.masterGain.connect(t.destination),this.recorder.port.onmessage=r=>{const a=r.data;if(a.type==="peak")this.peak=a.v;else if(a.type==="chunk")this.recChunks.push({L:a.L,R:a.R});else if(a.type==="done"&&this.recResolve){const o=this.recChunks.reduce((u,d)=>u+d.L.length,0),l=new Float32Array(o),h=new Float32Array(o);let c=0;for(const u of this.recChunks)l.set(u.L,c),h.set(u.R,c),c+=u.L.length;this.recResolve(Cs([l,h],this.ctx.sampleRate)),this.recResolve=null,this.recChunks=[]}},this.route("pre")}route(t){if(t===this.eqPos)return;this.eqPos=t;for(const a of[this.srcBus,this.eqOut,this.driveOut])a.disconnect();const[e,n,s,r]=t==="post"?[this.driveIn,this.driveOut,this.eqIn,this.eqOut]:[this.eqIn,this.eqOut,this.driveIn,this.driveOut];this.srcBus.connect(e),n.connect(s),r.connect(this.revIn)}async resume(){this.ctx.state!=="running"&&await this.ctx.resume()}setSource(t,e,n,s){this.sources[t]={L:e,R:n,rate:s,mips:J_(e,n,s,this.ctx.sampleRate),ver:++this.srcVer}}srcVer=0;feedGranular(t){const e=this.sources[t];e&&this.granular.port.postMessage({type:"buffer",levels:nh(e.mips)})}setGranular(t){this.granular?.port.postMessage({type:"params",params:t})}play(t,e){this.stop();const n=this.sources[t];if(!n)return 0;const s=t+":"+n.ver;this.tapeLoaded!==s&&(this.tape.port.postMessage({type:"levels",levels:nh(n.mips)}),this.tapeLoaded=s);let[r,a]=e.region;a-r<.001&&(r=0,a=1),this.playerGain.gain.value=e.gain??1;const o=++this.playId;return this.playing={id:o,which:t,dur:n.L.length/n.rate},this.tapePos={pos:(e.reverse?a:r)*this.playing.dur,t:this.ctx.currentTime,speed:e.reverse?-e.speed:e.speed},this.tape.port.postMessage({type:"play",id:o,speed:e.speed,loop:e.loop,reverse:e.reverse,region:[r,a]}),this.ctx.currentTime}stop(){this.playing&&this.tape.port.postMessage({type:"stop"}),this.playing=null,this.tapePos=null}isPlaying(){return!!this.playing}playerTime(){const t=this.playing,e=this.tapePos;if(!t||!e)return null;const n=Math.min(.05,Math.max(0,this.ctx.currentTime-e.t));return{t:Math.min(t.dur,Math.max(0,e.pos+n*e.speed)),which:t.which}}setPlayerSpeed(t){this.playing&&this.tape.port.postMessage({type:"speed",speed:t})}applyFx(t,e){if(!this.ctx)return;const n=this.ctx.currentTime,s=.03,r=!e,a=(o,l)=>o.setTargetAtTime(l,n,s);if(r||e.startsWith("eq")){this.route(t.eqPos);const o=t.eqOn&&t.eqLowCut>No,l=t.eqOn&&t.eqHighCut<Fo;for(const d of this.lc)d.type=o?"highpass":"peaking",d.gain.value=0,a(d.frequency,Math.max(10,t.eqLowCut));for(const d of this.hc)d.type=l?"lowpass":"peaking",d.gain.value=0,a(d.frequency,Math.min(22e3,t.eqHighCut));const h=t.eqOn?t.eqBand:"off",[c,u]=this.band;c.type=h==="isolate"?"bandpass":h==="notch"?"notch":"peaking",u.type=h==="isolate"?"bandpass":"peaking",a(c.frequency,t.eqFreq),a(u.frequency,t.eqFreq),a(c.Q,t.eqQ),a(u.Q,t.eqQ),a(c.gain,h==="bell"?t.eqGain:0),u.gain.value=0}if((r||e.startsWith("dr"))&&(this.drive.port.postMessage({on:t.drOn,type:t.drType,drive:t.drDrive,bias:t.drBias,mix:t.drMix,out:t.drOut}),a(this.driveOut.frequency,t.drOn?Math.min(t.drTone,22e3):22e3)),r||e.startsWith("rev")){a(this.revWet.gain,t.revOn?t.revMix:0),a(this.revDry.gain,t.revOn?1-t.revMix*.5:1),a(this.revHp.frequency,t.revLowCut);const o=`${t.revDecay}|${t.revDamp}|${t.revPre}`;o!==this.lastIR&&(this.lastIR=o,clearTimeout(this.irTimer),this.irTimer=window.setTimeout(()=>this.conv.buffer=this.makeIR(t.revDecay,t.revDamp,t.revPre),120))}(r||e.startsWith("lim"))&&this.limiter.port.postMessage({on:t.limOn,gain:t.limGain,ceiling:t.limCeil,release:t.limRelease}),(r||e==="master")&&a(this.masterGain.gain,t.master),(r||e.startsWith("gr"))&&(a(this.granGain.gain,t.grOn?1:0),this.setGranular({on:t.grOn,gain:t.grGain,scan:t.grScan,sizeMs:t.grSize,density:t.grDensity,pitch:t.grPitch,pitchRand:t.grPitchRand,quant:t.grQuant,posRand:t.grPosRand,spread:t.grSpread,reverse:t.grReverse,shape:t.grShape,...e==="grPosition"?{position:t.grPosition}:{}})),(r||e==="plGain")&&a(this.playerGain.gain,t.plGain)}renderTape(t,e,n,s,r){const a=this.sources[t];if(!a)return null;const o=a.mips,l=o[0].rate,h=o[0].L.length;let[c,u]=e;u-c<.001&&(c=0,u=1);const d=Math.floor(c*h),p=Math.min(h-1,Math.ceil(u*h));let g=0;for(;g<o.length-1&&n*o[g].rate/r>1.0001;)g++;const _=o[g],m=_.rate/l,f=_.L.length,x=n*l/r,M=Math.max(1,Math.floor((p-d)/x)),v=new Float32Array(M),D=new Float32Array(M),w=(T,P,S,y,C)=>{const I=.5*(S-T),F=T-2.5*P+2*S-.5*y;return(((.5*(y-T)+1.5*(P-S))*C+F)*C+I)*C+P};for(let T=0;T<M;T++){const P=(d+T*x)*m,S=Math.floor(P),y=P-S,C=Math.max(S-1,0),I=Math.min(S,f-1),F=Math.min(S+1,f-1),k=Math.min(S+2,f-1);v[T]=w(_.L[C],_.L[I],_.L[F],_.L[k],y),D[T]=w(_.R[C],_.R[I],_.R[F],_.R[k],y)}return s&&(v.reverse(),D.reverse()),[v,D]}makeIR(t,e,n){const s=this.ctx.sampleRate,r=Math.round(n/1e3*s),a=r+Math.round(Math.min(t*1.3,30)*s),o=this.ctx.createBuffer(2,a,s);for(let l=0;l<2;l++){const h=o.getChannelData(l);let c=0,u=1234+l*777;for(let d=r;d<a;d++){const p=(d-r)/s;u=u*1664525+1013904223>>>0;const g=u/2147483648-1,_=Math.exp(-6.9078*p/t),m=16e3*Math.exp(-p*e*6/t)+300,f=Math.exp(-2*Math.PI*m/s);c=(1-f)*g+f*c;const x=p<.08?1+2*Math.exp(-p*60)*(g>.7?1:0):1;h[d]=c*_*x}}return o}startRecording(){this.recChunks=[],this.recording=!0,this.recorder.port.postMessage("start")}stopRecording(){return this.recording=!1,new Promise(t=>{this.recResolve=t,this.recorder.port.postMessage("stop")})}}function ih(i,t){let e=i;if(t<1){const r=.45*t,a=Math.exp(-2*Math.PI*r);e=new Float32Array(i);for(let o=0;o<2;o++){let l=0;for(let h=0;h<e.length;h++)l=(1-a)*e[h]+a*l,e[h]=l;l=0;for(let h=e.length-1;h>=0;h--)l=(1-a)*e[h]+a*l,e[h]=l}}const n=Math.max(1,Math.floor(e.length*t)),s=new Float32Array(n);for(let r=0;r<n;r++){const a=r/t,o=Math.floor(a),l=a-o,h=e[o]??0,c=e[o+1]??0;s[r]=h+(c-h)*l}return s}function nu(i,t){try{const e=localStorage.getItem(i);if(e)return{...t,...JSON.parse(e)}}catch{}return{...t}}function Os(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}const ot=nu("os.params.v1",Tu);ot.mics=wu(ot.mics);try{const i=JSON.parse(localStorage.getItem("os.params.v1")??"{}");i.obstacle&&i.obsX===void 0&&(ot.obsX=ot.dropX,ot.obsZ=ot.dropZ,ot.obsDir=iu(ot.dropX,ot.dropZ))}catch{}function iu(i,t){return Math.hypot(i,t)<.02?0:Math.round(Math.atan2(-t,-i)*180/Math.PI)}function su(i){return i.obstacle&&i.obstacle!=="none"&&ot.obstacle==="none"?{obsX:ot.dropX,obsZ:ot.dropZ,obsDir:iu(ot.dropX,ot.dropZ),...i}:i}const bt=nu("os.fx.v1",eu);for(const i of Object.keys(bt))i in eu||delete bt[i];const kt=new ev,Lt=i=>document.getElementById(i),$t=new Vi(Lt("viewport")),dn=new ed(Lt("wave"));let jn=null,ru=null,ie=null,Cn=null,me=48e3,Es=[],Ve=null,au=0,kr=!1,zr=Br(),Oo=Br();function Br(){const i=new Worker(new URL("/object-synth/assets/sim.worker-Po-f_JaF.js",import.meta.url),{type:"module"});return i.onmessage=iv,i}function De(i,t){Lt("progBar").style.width=`${Math.round(i*100)}%`,Lt("progText").textContent=t}let Pe=null,nv=0,Ds=null;function iv(i){const t=i.data;if(t.type==="progress"){if(t.info==="stretching"){De(t.f,`stretching ${Math.round(t.f*100)}%`);return}if(!Pe||t.id!==Pe.id)return;t.tag==="full"&&(Pe.previewDone||!Pe.preview)?De(t.f,`${Pe.preview?"full quality":"simulating"} ${Math.round(t.f*100)}%`):t.tag==="preview"&&!Pe.previewDone&&De(t.f,`preview ${Math.round(t.f*100)}%`)}else if(t.type==="result"){if(!Pe||t.id!==Pe.id)return;sv(t.result,t.tag==="preview")}else if(t.type==="stretched")av(t);else if(t.type==="error"){if(t.tag==="preview"){console.warn("preview failed:",t.message);return}cl(),Pe=null,De(0,"error: "+t.message),console.error(t.message)}}function cl(){kr=!1,Lt("btnDrop").disabled=!1,Lt("btnCancel").hidden=!0}async function ou(){if(Pe&&cu(!0),kr)return;await rs(),kr=!0,Lt("btnDrop").disabled=!0,Lt("btnCancel").hidden=!1,De(0,"building model…");const i={...ot},t=Lt("quickPreview").checked,e={...i,sampleRate:48e3,maxModes:Math.min(i.maxModes,160),fmax:Math.min(i.fmax,16e3),quality:Math.min(i.quality,.5)},n=t&&(i.sampleRate>48e3||i.maxModes>160||i.fmax>16e3),s=Lt("takeMode").value;Pe={id:++nv,mode:s,params:i,preview:n,previewDone:!1,start:performance.now(),base:ie&&s!=="replace"?{L:ie,R:Cn,rate:me,marks:Es.slice()}:null},Ds=null,zr.postMessage({type:"simulate",params:i,id:Pe.id,tag:"full"}),n&&Oo.postMessage({type:"simulate",params:e,id:Pe.id,tag:"preview"})}function sv(i,t){const e=Pe;if(t)e.previewDone=!0,Lt("btnDrop").disabled=!1,kr=!1;else if(cl(),Pe=null,e.preview&&Fn&&kt.isPlaying()){Ds=i,Rr=e,De(1,"full quality ready (applies after replay)");return}lu(i,e,t)}let Rr=null;function rv(){if(Ds&&Rr){const i=Ds,t=Rr;Ds=null,Rr=null,lu(i,t,!1)}}function lu(i,t,e){jn=i,ru=t.params,$t.setResult(i,t.params),$t.setGhostVisible(!1),kt.setSource("sim",i.left,i.right,i.sampleRate);const n=t.base;if(!n)ie=i.left,Cn=i.right,me=i.sampleRate,Es=i.dropTimes.slice();else{me=n.rate;let l=i.left,h=i.right;if(i.sampleRate!==me){const c=me/i.sampleRate;l=ih(l,c),h=ih(h,c)}if(t.mode==="append"){const c=n.L.length,u=new Float32Array(c+l.length),d=new Float32Array(c+l.length);u.set(n.L),u.set(l,c),d.set(n.R),d.set(h,c),Es=n.marks.concat(i.dropTimes.map(p=>p+c/me)),ie=u,Cn=d}else{const c=Math.max(n.L.length,l.length),u=new Float32Array(c),d=new Float32Array(c);u.set(n.L),d.set(n.R);for(let g=0;g<l.length;g++)u[g]+=l[g],d[g]+=h[g];let p=0;for(let g=0;g<c;g++)p=Math.max(p,Math.abs(u[g]),Math.abs(d[g]));if(p>.95){const g=.89/p;for(let _=0;_<c;_++)u[_]*=g,d[_]*=g}Es=n.marks.concat(i.dropTimes),ie=u,Cn=d}}kt.setSource("take",ie,Cn,me),au++,dn.setAudio(ie,Cn,me,Es),bt.grSource==="take"&&kt.feedGranular("take"),as();const s=i.stats,r=s.wallSeconds,a=i.left.length/i.sampleRate;Lt("takeInfo").textContent=`${(ie.length/me).toFixed(2)} s · ${me/1e3} kHz · 32-bit float${e?" · PREVIEW":""}`;const o=(s.bodyHits?` · ${s.bodyHits} object hits`:"")+(s.obsHits?` · ${s.obsHits} obstacle hits`:"");Lt("stats").innerHTML=`${s.modes} surface modes (lowest ${s.lowestHz.toFixed(1)} Hz) · ${s.contacts} impacts${o}<br>object modes: ${s.objectModes.slice(0,5).map(l=>l>=1e3?(l/1e3).toFixed(1)+"k":l).join(", ")}${s.objectModes.length>5?"…":""} · max ${s.maxSubsteps} substeps<br>${a.toFixed(2)} s ${e?"previewed":"simulated"} in ${r.toFixed(1)} s (${(a/r).toFixed(2)}× realtime)`,e?De(0,"preview ready · rendering full quality…"):De(1,`done · ${a.toFixed(2)} s`),Lt("autoPlay").checked&&(e||!t.preview)&&hl()}function cu(i=!1){zr.terminate(),zr=Br(),Oo.terminate(),Oo=Br(),Pe=null,vn&&(vn=null,Ke.refreshAll()),cl(),i||De(0,"cancelled")}async function rs(){kt.ctx||(await kt.init(),kt.applyFx(bt),kt.onPlayerEnded=()=>{Fn=!1,$r(),rv()}),await kt.resume()}let Fn=!1;async function hl(){if(!jn)return;await rs(),$t.hasResult||$t.setResult(jn,ru),$t.setGhostVisible(!1);const i=parseFloat(Lt("replaySpeed").value);kt.play("sim",{speed:i,loop:!1,reverse:!1,region:[0,1],gain:1}),Fn=!0,$r()}function as(){const[i,t]=dn.region;bt.grSource==="take"?kt.setGranular({regionStart:i,regionEnd:t<i+.001?1:t}):kt.setGranular({regionStart:0,regionEnd:1}),Zr(),Ke.refreshVisibility()}const mi=()=>bt.plStretch>1.01,Yr=()=>{const[i,t]=dn.region;return t-i<.001?[0,1]:[i,t]},hu=()=>[au,...Yr().map(i=>i.toFixed(5)),bt.plSpeed,bt.plStretch,bt.plWindow].join("|"),ks=()=>!Ve||Ve.key!==hu();async function uu(){if(await rs(),!ie){De(0,"no take yet");return}if(mi()){if(ks()){du(!0);return}kt.play("stretched",{speed:1,loop:bt.plLoop,reverse:bt.plReverse,region:[0,1],gain:bt.plGain})}else kt.play("take",{speed:bt.plSpeed,loop:bt.plLoop,reverse:bt.plReverse,region:dn.region,gain:bt.plGain});Fn=!1,$r()}function ul(){vn&&(vn.play=!1),kt.stop(),Fn=!1,$r()}function $r(){const i=document.getElementById("btnPlay");i&&i.classList.toggle("on",kt.isPlaying()&&!Fn),Lt("btnReplay").classList.toggle("on",Fn)}let vn=null;async function du(i){if(!ie){De(0,"no take to stretch");return}await rs();const t=hu();if(vn){vn.play||=i;return}const e=Yr(),n=Math.floor(e[0]*ie.length),s=Math.max(n+1,Math.floor(e[1]*ie.length));vn={key:t,play:i,speed:bt.plSpeed,region:e,factor:bt.plStretch},De(0,"stretching…"),Ke.refreshAll(),zr.postMessage({type:"stretch",L:ie.slice(n,s),R:Cn.slice(n,s),rate:me,outRate:kt.ctx.sampleRate,tape:bt.plSpeed,stretch:bt.plStretch,windowSec:bt.plWindow,maxSeconds:600,seed:Math.floor(Math.random()*1e9)})}function av(i){const t=vn;if(!t)return;vn=null,Ve={L:i.L,R:i.R,rate:i.rate,key:t.key,speed:t.speed,region:t.region,factor:i.stretch},kt.setSource("stretched",i.L,i.R,i.rate),bt.grSource==="stretched"&&(kt.feedGranular("stretched"),as());const e=i.L.length/i.rate;De(1,`stretched ×${i.stretch.toFixed(1)} → ${e.toFixed(1)} s`),Ke.refreshAll(),Zr(),ks()?du(t.play):t.play&&uu()}async function ov(){if(await rs(),!ie)return;const i=`${bt.plSpeed===1?"":`-x${+bt.plSpeed.toFixed(3)}`}${bt.plReverse?"-rev":""}`;if(mi()){if(ks()||!Ve){De(0,"render the stretch first (Play)");return}let{L:a,R:o}=Ve;bt.plReverse&&(a=a.slice().reverse(),o=o.slice().reverse()),Ps(Cs([a,o],Ve.rate),`stretch-x${Math.round(Ve.factor)}${i}-${Date.now()}.wav`);return}const[t,e]=Yr();if(bt.plSpeed===1&&!bt.plReverse){const a=Math.floor(t*ie.length),o=Math.floor(e*ie.length);Ps(Cs([ie.slice(a,o),Cn.slice(a,o)],me),`take-${me/1e3}k-${Date.now()}.wav`);return}const n=Math.min(192e3,Math.max(48e3,me*bt.plSpeed)),s=[48e3,96e3,192e3].find(a=>a>=n-1)??192e3,r=kt.renderTape("take",[t,e],bt.plSpeed,bt.plReverse,s);r&&Ps(Cs(r,s),`take${i}-${s/1e3}k-${Date.now()}.wav`)}const ze=i=>i.surface==="membrane",Bi=i=>i.surface==="plate",pn=i=>i.surface==="bars",lv=i=>["cylinder","disc","rod","tube"].includes(i.shape),Zi=i=>i.map(t=>[t,Is[t].name]);let sh=0;const cv=new Set(["surface","memDiameter","memTension","memMaterial","memThickness","memAir","memHoop","memShell","memDepth","memBottom","snares","plateW","plateD","plateThickness","plateMaterial","barCount","barScale","barRoot","barNotes","barMaterial","barTuning","barThickness","barWidth","barGap","resonators","resTune","maxModes","fmax","sampleRate","decay","hfDamp","memGlide","resQ","resMix","obstacle","obsX","obsZ","obsDir","obsHeight","obsSize","obsAngle","obsMaterial","walls","wallHeight","tiltAngle","tiltDir","dropX","dropZ","size","bSize","cSize","bOn","cOn","drag","dragDir","dragLength"]);function zs(i){Os("os.params.v1",ot),Bs(),cv.has(i)&&dl(["surface","memDiameter","plateW","plateD","barCount","barWidth","barGap"].includes(i)),$t.showGhost(ot),$t.showMics(ot),$t.setGhostVisible(!0)}function fu(i){const t=Math.max(ot.size,ot.bOn?ot.bSize:0,ot.cOn?ot.cSize:0)/100;let e;if(i.kind==="membrane")e={kind:"round",r:ot.memDiameter/200+(ot.memHoop?.02:.004)};else if(i.kind==="plate")e={kind:"rect",hx:ot.plateW/2,hz:ot.plateD/2};else{const n=i;e={kind:"rect",hx:Math.max(...n.bars.map(s=>Math.abs(s.x)))+n.width/2+.01,hz:Math.max(...n.bars.map(s=>s.len))/2+.01}}return Gu(ot,{surfTop:0,extent:e,maxObjD:t,fmax:2e4}).map(n=>n.decor)}let ko=null;function dl(i=!1){clearTimeout(sh),sh=window.setTimeout(()=>{try{const t={...ot,maxModes:Math.min(ot.maxModes,160),fmax:Math.min(ot.fmax,8e3),snares:!1},e=Qu(t);ko=e,$t.setPreview(ot,e.visual(),e.decor(),fu(e),[ot.tiltAngle,ot.tiltDir]),i&&$t.frameCamera(ot),$t.showGhost(ot)}catch(t){console.warn(t)}},180)}function xi(i){Object.assign(ot,i),Ze.refreshAll(),Bs(),Os("os.params.v1",ot),dl(!0),$t.showGhost(ot),$t.showMics(ot),$t.setGhostVisible(!0)}function hv(i,t){const e={shape:"Shape",size:"Size",aspect:"Aspect",wall:"Wall",edgeRadius:"EdgeRadius",roughness:"Roughness",objMaterial:"Material"},n={[i+"On"]:!0};for(const[s,r]of Object.entries(t))e[s]&&(n[i+e[s]]=r);xi(n)}const pu=[["sphere","Sphere (solid)"],["shell","Hollow sphere"],["cube","Cube"],["cylinder","Cylinder / puck"],["disc","Disc / coin"],["rod","Rod"],["tube","Tube"],["rock","Rock (irregular)"]],Ze=new Gr(Lt("left"),ot,zs),mu=Object.keys(Go);Ze.addSection({title:"Scene",controls:[{type:"preset",label:"Scene",options:Object.keys(wl),onPick:i=>{const{rig:t,...e}=wl[i];xi({...Au,...e}),t&&Bo[t]&&_u(t)}},{type:"note",text:"A scene sets the surface, objects, drop and obstacles together; the later ones also pick a microphone rig. Clear keeps the surface and object A and removes everything else."}]});Ze.addSection({title:"Object A",controls:[{type:"preset",label:"Object",options:mu,onPick:i=>xi(Go[i])},{key:"shape",label:"Shape",type:"select",options:pu},{key:"objMaterial",label:"Material",type:"select",options:Zi(hh)},{key:"size",label:"Size",type:"range",min:.3,max:40,log:!0,unit:"cm",digits:2},{key:"aspect",label:"Aspect (L/⌀)",type:"range",min:.03,max:40,log:!0,digits:2,show:lv},{key:"wall",label:"Wall",type:"range",min:.1,max:10,log:!0,unit:"mm",show:i=>i.shape==="shell"||i.shape==="tube"},{key:"edgeRadius",label:"Edge radius",type:"range",min:.1,max:10,log:!0,unit:"mm",show:i=>i.shape!=="sphere"&&i.shape!=="shell"},{key:"roughness",label:"Irregularity",type:"range",min:0,max:1,show:i=>i.shape==="rock"},{key:"objRing",label:"Object ring",type:"range",min:-40,max:20,step:.5,unit:"dB",digits:1},{key:"click",label:"Impact click",type:"range",min:-40,max:20,step:.5,unit:"dB",digits:1},{key:"objFem",label:"Vibration analysis",type:"toggle"},{type:"note",text:i=>{const t=Is[i.objMaterial];return(t?`${t.name}: E ${(t.E/1e9).toFixed(t.E<1e9?3:0)} GPa, ρ ${t.rho} kg/m³, restitution ${t.e}. `:"")+(["cube","rock","cylinder"].includes(i.shape)&&i.objFem?"Tones from a voxel FEM analysis of the actual shape.":"")}}]});for(const i of["b","c"]){const t=i.toUpperCase(),e=s=>!!s[i+"On"],n=s=>s[i+"Shape"];Ze.addSection({title:`Object ${t}`,enableKey:`${i}On`,closed:!e(ot),controls:[{type:"preset",label:"Object",options:mu,onPick:s=>hv(i,Go[s])},{key:`${i}Shape`,label:"Shape",type:"select",options:pu},{key:`${i}Material`,label:"Material",type:"select",options:Zi(hh)},{key:`${i}Size`,label:"Size",type:"range",min:.3,max:40,log:!0,unit:"cm",digits:2},{key:`${i}Aspect`,label:"Aspect (L/⌀)",type:"range",min:.03,max:40,log:!0,digits:2,show:s=>["cylinder","disc","rod","tube"].includes(n(s))},{key:`${i}Wall`,label:"Wall",type:"range",min:.1,max:10,log:!0,unit:"mm",show:s=>n(s)==="shell"||n(s)==="tube"},{key:`${i}EdgeRadius`,label:"Edge radius",type:"range",min:.1,max:10,log:!0,unit:"mm",show:s=>n(s)!=="sphere"&&n(s)!=="shell"},{key:`${i}Roughness`,label:"Irregularity",type:"range",min:0,max:1,show:s=>n(s)==="rock"}]})}Ze.addSection({title:"Drop",controls:[{type:"preset",label:"Release",options:Object.keys(Al),onPick:i=>xi(Al[i])},{key:"count",label:"Count (A)",type:"range",min:1,max:24,step:1},{key:"bCount",label:"Count (B)",type:"range",min:1,max:24,step:1,show:i=>i.bOn},{key:"cCount",label:"Count (C)",type:"range",min:1,max:24,step:1,show:i=>i.cOn},{key:"height",label:"Height",type:"range",min:.005,max:3,log:!0,unit:"m",digits:3},{key:"dropX",label:"Position X",type:"range",min:-.6,max:.6,step:.001,unit:"m",digits:3},{key:"dropZ",label:"Position Z",type:"range",min:-.6,max:.6,step:.001,unit:"m",digits:3},{key:"randomOrient",label:"Random orient.",type:"toggle"},{key:"tilt",label:"Tilt",type:"range",min:0,max:90,step:.5,unit:"°",digits:1,show:i=>!i.randomOrient},{key:"spin",label:"Spin",type:"range",min:0,max:60,unit:"rad/s",digits:1},{key:"toss",label:"Toss speed",type:"range",min:0,max:3,unit:"m/s",digits:2},{key:"tossDir",label:"Toss direction",type:"range",min:-180,max:180,step:1,unit:"°",show:i=>i.toss>0},{key:"interval",label:"Interval",type:"range",min:.02,max:3,log:!0,unit:"s"},{key:"scatter",label:"Scatter",type:"range",min:0,max:.4,unit:"m",digits:3},{key:"seed",label:"Seed",type:"range",min:1,max:999,step:1},{type:"buttons",buttons:[{label:"🎲 New seed",onClick:()=>{ot.seed=1+Math.floor(Math.random()*998),Ze.refreshAll(),zs("seed")}}]}]});Ze.addSection({title:"Collisions & obstacles",closed:ot.obstacle==="none"&&!ot.walls,controls:[{type:"preset",label:"Obstacles",options:Object.keys(Tl),onPick:i=>xi(su(Tl[i]))},{key:"collide",label:"Objects collide",type:"toggle"},{key:"obstacle",label:"Obstacle",type:"select",options:[["none","None"],["funnel","Funnel"],["ramp","Ramp"],["pegs","Peg field"]]},{key:"obsX",label:"Position X",type:"range",min:-.8,max:.8,step:.001,unit:"m",digits:3,show:i=>i.obstacle!=="none"},{key:"obsZ",label:"Position Z",type:"range",min:-.8,max:.8,step:.001,unit:"m",digits:3,show:i=>i.obstacle!=="none"},{key:"obsDir",label:"Downhill dir.",type:"range",min:-180,max:180,step:1,unit:"°",show:i=>i.obstacle==="ramp"},{key:"obsMaterial",label:"Material",type:"select",options:Zi(["steel","brass","aluminium","glass","maple","plastic"]),show:i=>i.obstacle!=="none"},{key:"obsHeight",label:"Height",type:"range",min:.05,max:.8,unit:"m",digits:3,show:i=>i.obstacle==="funnel"||i.obstacle==="pegs"},{key:"obsSize",label:"Size",type:"range",min:.03,max:.3,unit:"m",digits:3,show:i=>i.obstacle!=="none"},{key:"obsAngle",label:"Angle",type:"range",min:4,max:70,unit:"°",show:i=>i.obstacle==="funnel"||i.obstacle==="ramp"},{key:"obsRing",label:"Obstacle ring",type:"range",min:-40,max:12,unit:"dB",digits:1,show:i=>i.obstacle!=="none"},{key:"walls",label:"Tray walls",type:"toggle"},{key:"wallHeight",label:"Wall height",type:"range",min:.01,max:.2,unit:"m",digits:3,show:i=>i.walls},{type:"note",text:i=>(i.obstacle==="funnel"?"Objects dropped into the funnel rattle down it and meet at the opening.":i.obstacle==="ramp"?"Position is the ramp's top end; it runs downhill along its direction.":i.obstacle==="pegs"?"Objects bounce down through the pegs (a Galton board) and scatter.":"")+(i.obstacle!=="none"?" Drag the white handle in the 3D view to move it; the drop point moves separately.":"")}]});Ze.addSection({title:"Surface",controls:[{type:"preset",label:"Surface",options:Object.keys(El),onPick:i=>xi(El[i])},{key:"surface",label:"Type",type:"select",options:[["membrane","Membrane (drum skin)"],["plate","Plate / floor"],["bars","Bars / tongues"]]},{key:"memMaterial",label:"Skin",type:"select",options:Zi(zu),show:ze},{key:"memDiameter",label:"Diameter",type:"range",min:10,max:100,unit:"cm",digits:1,show:ze},{key:"memTension",label:"Tension",type:"range",min:100,max:2e4,log:!0,unit:"N/m",show:ze},{key:"memThickness",label:"Thickness",type:"range",min:.05,max:1,log:!0,unit:"mm",show:ze},{key:"memAir",label:"Air loading",type:"range",min:0,max:3,show:ze},{key:"memGlide",label:"Pitch glide",type:"range",min:0,max:5,show:ze},{key:"memHoop",label:"Rim / hoop",type:"toggle",show:ze},{key:"memShell",label:"Closed shell",type:"toggle",show:ze},{key:"memDepth",label:"Shell depth",type:"range",min:5,max:80,unit:"cm",show:i=>ze(i)&&i.memShell},{key:"memBottom",label:"Bottom head",type:"toggle",show:i=>ze(i)&&i.memShell},{key:"memBottomTension",label:"Bottom tension",type:"range",min:200,max:2e4,log:!0,unit:"N/m",show:i=>ze(i)&&i.memShell&&i.memBottom},{key:"snares",label:"Snares",type:"toggle",show:i=>ze(i)&&i.memShell&&i.memBottom},{key:"snareTension",label:"Snare tension",type:"range",min:.3,max:15,log:!0,unit:"N",show:i=>ze(i)&&i.memShell&&i.memBottom&&i.snares},{type:"note",text:i=>{const t=Is[i.memMaterial].rho*i.memThickness/1e3,e=Math.sqrt(i.memTension/t);return`wave speed ${e.toFixed(0)} m/s · ideal (0,1) mode ${(2.405*e/(2*Math.PI*i.memDiameter/200)).toFixed(1)} Hz before air loading`+(i.memShell&&i.memBottom?" · the enclosed air couples both heads":"")},show:ze},{key:"plateMaterial",label:"Material",type:"select",options:Zi(ku),show:Bi},{key:"plateW",label:"Width",type:"range",min:.1,max:4,log:!0,unit:"m",show:Bi},{key:"plateD",label:"Depth",type:"range",min:.1,max:4,log:!0,unit:"m",show:Bi},{key:"plateThickness",label:"Thickness",type:"range",min:.3,max:200,log:!0,unit:"mm",show:Bi},{key:"plateNonlin",label:"Stretching (bloom)",type:"range",min:0,max:5,show:Bi},{key:"plateCurve",label:"Curvature (gong)",type:"range",min:0,max:10,show:Bi},{key:"barTuning",label:"Bar type",type:"select",options:[["marimba","Marimba (1:4:10)"],["xylophone","Xylophone (1:3)"],["uniform","Untuned bar (1:2.76:5.4)"],["tongue","Tongue / kalimba (clamped)"]],show:pn},{key:"barMaterial",label:"Material",type:"select",options:Zi(Ou),show:pn},{key:"barCount",label:"Bars",type:"range",min:1,max:36,step:1,show:pn},{key:"barScale",label:"Scale",type:"select",options:Object.keys(za),show:pn},{key:"barRoot",label:"Root note",type:"range",min:24,max:96,step:1,fmt:oh,show:pn},{key:"barNotes",label:"Notes (MIDI)",type:"text",show:i=>i.surface==="bars"&&i.barScale==="custom"},{key:"barThickness",label:"Thickness",type:"range",min:1,max:40,unit:"mm",show:pn},{key:"barWidth",label:"Width",type:"range",min:10,max:90,unit:"mm",step:1,show:pn},{key:"barGap",label:"Gap",type:"range",min:1,max:40,unit:"mm",step:1,show:pn},{key:"resonators",label:"Resonators",type:"toggle",show:pn},{key:"resTune",label:"Res. tuning",type:"range",min:-200,max:200,step:1,unit:"¢",show:i=>i.surface==="bars"&&i.resonators},{key:"resQ",label:"Res. Q",type:"range",min:3,max:300,log:!0,show:i=>i.surface==="bars"&&i.resonators},{key:"resMix",label:"Res. level",type:"range",min:0,max:3,show:i=>i.surface==="bars"&&i.resonators},{type:"note",text:i=>"Notes: "+lh(i).slice(0,i.barCount).map(oh).join(" "),show:pn},{key:"decay",label:"Decay (T60)",type:"range",min:.05,max:20,log:!0,unit:"s"},{key:"hfDamp",label:"HF damping",type:"range",min:0,max:2}]});const uv=[["omni","Omni"],["cardioid","Cardioid"],["supercardioid","Supercardioid"],["hypercardioid","Hypercardioid"],["figure8","Figure-8"],["shotgun","Shotgun (interference tube)"],["parabolic","Parabolic dish"]],An=i=>i.kind!=="contact",xs=i=>i.kind==="contact",rh=i=>20*Math.log10(i);let di=null;const fl=[],gu={micPreset:"—"};function _u(i){const t=Bo[i];t&&(t.forEach((e,n)=>{Object.keys(e).some(s=>s!=="on")?Object.assign(ot.mics[n],Ms,e):Object.assign(ot.mics[n],e)}),gu.micPreset=i,vu.refreshAll(),fl.forEach(e=>e.refreshAll()),pl())}const vu=new Gr(Lt("left"),gu,(i,t)=>_u(t));vu.addSection({title:"Microphones",closed:!1,controls:[{key:"micPreset",label:"Rig",type:"select",options:["—",...Object.keys(Bo)]},{type:"note",text:"Up to four mics, mixed to stereo. Air mics hear the surface (Rayleigh integral), the objects and obstacles with real distance, delay and polar pattern; contact mics read vibration. Turn the gain up for quiet or distant sources: the preamp hisses and saturates like a real one."}]});function pl(){Os("os.params.v1",ot),$t.showMics(ot)}ot.mics.forEach((i,t)=>{const e=new Gr(Lt("left"),i,()=>pl());fl.push(e);const n=s=>{di=di===t?null:t,s.textContent=di===t?"… click the surface":"📍 Place on surface",De(0,di===t?`click the surface to place mic ${t+1}`:"")};e.addSection({title:`Mic ${t+1}`,enableKey:"on",closed:!i.on,controls:[{key:"kind",label:"Type",type:"select",options:[["air","Air microphone"],["contact","Contact mic (piezo)"]]},{key:"pattern",label:"Pattern",type:"select",options:uv,show:An},{key:"tube",label:"Tube length",type:"range",min:10,max:80,unit:"cm",show:s=>An(s)&&s.pattern==="shotgun"},{key:"dish",label:"Dish ⌀",type:"range",min:20,max:120,unit:"cm",show:s=>An(s)&&s.pattern==="parabolic"},{key:"x",label:"Position X",type:"range",min:-2,max:2,step:.001,unit:"m",digits:3},{key:"y",label:"Height",type:"range",min:-1,max:3,step:.001,unit:"m",digits:3,show:An},{key:"z",label:"Position Z",type:"range",min:-2,max:8,step:.001,unit:"m",digits:3},{key:"aim",label:"Aim at",type:"select",options:[["drop","Drop point"],["centre","Surface centre"],["manual","Manual"]],show:An},{key:"az",label:"Azimuth",type:"range",min:-180,max:180,step:1,unit:"°",show:s=>An(s)&&s.aim==="manual"},{key:"el",label:"Elevation",type:"range",min:-90,max:90,step:1,unit:"°",show:s=>An(s)&&s.aim==="manual"},{key:"target",label:"Mounted on",type:"select",options:[["surface","Surface"],["obstacle","Obstacle"],["a","Object A"],["b","Object B"],["c","Object C"]],show:xs},{key:"body",label:"Which object",type:"range",min:1,max:24,step:1,show:s=>xs(s)&&["a","b","c"].includes(s.target)},{key:"disc",label:"Piezo ⌀",type:"range",min:3,max:50,unit:"mm",show:xs},{type:"buttons",buttons:[{label:"📍 Place on surface",onClick:n}],show:s=>An(s)||s.target==="surface"},{key:"gain",label:"Preamp gain",type:"range",min:-20,max:100,step:.5,unit:"dB",digits:1},{key:"noise",label:"Self-noise",type:"range",min:-10,max:60,step:.5,unit:"dB SPL",digits:1,show:An},{key:"noise",label:"Noise floor",type:"range",min:-40,max:40,step:.5,unit:"dB re 1 mm/s²",digits:1,show:xs},{key:"hpf",label:"Low cut",type:"range",min:0,max:1e3,step:1,unit:"Hz"},{key:"clip",label:"Preamp saturates",type:"toggle"},{key:"pan",label:"Pan",type:"range",min:-1,max:1,step:.01},{key:"level",label:"Fader",type:"range",min:-40,max:12,step:.5,unit:"dB",digits:1},{type:"note",text:s=>{if(xs(s)){const l=Uu*Math.pow(10,-s.gain/20);return`0 dBFS = ${l>=100?l.toFixed(0):l.toPrecision(2)} m/s² (${(l/9.81).toPrecision(2)} g) · noise at ${rh(.001*Math.pow(10,s.noise/20)/l).toFixed(0)} dBFS · senses acceleration normal to the mount`+(["a","b","c"].includes(s.target)?", including the jolt of every impact":"")}const r=rh(Iu*Math.pow(10,-s.gain/20)/2e-5),a=Math.hypot(s.x-ot.dropX,s.y,s.z-ot.dropZ),o=s.pattern==="shotgun"?` · narrows above ${(343/(2*s.tube/100)).toFixed(0)} Hz`:s.pattern==="parabolic"?` · beam narrows and gain rises above ${(343/(s.dish/100)).toFixed(0)} Hz (up to +30 dB)`:"";return`0 dBFS = ${r.toFixed(0)} dB SPL · self-noise at ${(s.noise-r).toFixed(0)} dBFS · ${a.toFixed(2)} m from the drop (${(a/.343).toFixed(1)} ms)${o}`}}]})});Ze.addSection({title:"Friction & scraping",closed:!ot.drag&&!ot.tiltAngle,controls:[{key:"surfTexture",label:"Surface rough.",type:"range",min:0,max:20,unit:"µm",digits:2},{key:"objTexture",label:"Object rough.",type:"range",min:0,max:20,unit:"µm",digits:2},{key:"grain",label:"Grain size",type:"range",min:.05,max:5,log:!0,unit:"mm",digits:2},{key:"squeak",label:"Squeak (stick-slip)",type:"range",min:0,max:2},{key:"frictionDrive",label:"Friction drive",type:"range",min:0,max:1,show:i=>i.surface!=="membrane"},{key:"tiltAngle",label:"Surface tilt",type:"range",min:0,max:30,unit:"°",digits:1},{key:"tiltDir",label:"Downhill dir.",type:"range",min:-180,max:180,step:1,unit:"°",show:i=>i.tiltAngle>0},{key:"drag",label:"Drag object A",type:"toggle"},{key:"dragSpeed",label:"Drag speed",type:"range",min:.005,max:1.5,log:!0,unit:"m/s",digits:3,show:i=>i.drag},{key:"dragPressure",label:"Pressure",type:"range",min:0,max:30,unit:"N",show:i=>i.drag},{key:"dragLength",label:"Distance",type:"range",min:.01,max:1,unit:"m",digits:3,show:i=>i.drag},{key:"dragDir",label:"Direction",type:"range",min:-180,max:180,step:1,unit:"°",show:i=>i.drag},{key:"dragStart",label:"Start",type:"range",min:0,max:3,unit:"s",show:i=>i.drag},{type:"note",text:"Sliding or rolling over microscopic bumps makes scraping and rolling noise: the pitch follows speed ÷ grain size, and bumps smaller than the contact patch are smoothed out. Squeak adds static friction for stick-slip."}]});Ze.addSection({title:"World & simulation",controls:[{type:"preset",label:"Gravity",options:Object.keys(Rl),onPick:i=>xi({gravity:Rl[i]})},{key:"gravity",label:"Gravity",type:"range",min:.1,max:40,log:!0,unit:"m/s²"},{key:"airDrag",label:"Air drag",type:"range",min:0,max:20},{key:"sampleRate",label:"Sample rate",type:"select",options:[["48000","48 kHz"],["96000","96 kHz"],["192000","192 kHz"],["384000","384 kHz"]]},{key:"fmax",label:"Highest mode",type:"range",min:2e3,max:16e4,log:!0,unit:"Hz"},{key:"maxModes",label:"Mode budget",type:"range",min:32,max:2e3,step:1,log:!0},{key:"quality",label:"Contact res.",type:"range",min:.5,max:8,log:!0,digits:2},{key:"duration",label:"Max duration",type:"range",min:.5,max:30,unit:"s",digits:1},{type:"note",text:i=>`Rendered at ${i.sampleRate/1e3} kHz / 32-bit float. Modes up to ${Math.round(Math.min(i.fmax,.45*i.sampleRate)/1e3)} kHz are simulated; content above 20 kHz becomes audible when slowed ×${Math.max(1,Math.round(Math.min(i.fmax,.45*i.sampleRate)/2e4))}+.`}]});const Ke=new Gr(Lt("right"),bt,i=>{if(Os("os.fx.v1",bt),!!kt.ctx){if(i==="grSource"&&(kt.feedGranular(bt.grSource),as()),i==="plSpeed"&&kt.isPlaying()&&!Fn){const t=kt.playerTime();kt.setPlayerSpeed(t?.which==="stretched"&&Ve?bt.plSpeed/Ve.speed:bt.plSpeed)}(i==="plStretch"||i==="plSpeed"||i==="plWindow")&&Zr(),kt.applyFx(bt,i)}});Ke.addSection({title:"Sound presets",cls:"sect-audio",controls:[{type:"preset",label:"Effects",options:Object.keys(eh),onPick:i=>dv(eh[i])},{type:"note",text:"Sets granular, EQ, drive, reverb and limiter together. The player (speed, stretch) is kept."}]});function dv(i){const t=bt.grSource;Object.assign(bt,tv,i),Ke.refreshAll(),Os("os.fx.v1",bt),kt.ctx&&(bt.grSource!==t&&(kt.feedGranular(bt.grSource),as()),kt.applyFx(bt))}const xu=i=>i<1?`1/${(1/i).toFixed(i<.1?0:1)}×`:`${i.toFixed(2)}×`;function fv(){if(!ie)return"Plays the take selection (or all of it). Slowing a 192 kHz take by ¼ pitches 20–80 kHz content into the audible range.";const[i,t]=Yr(),e=(t-i)*ie.length/me,n=mi()?e/bt.plSpeed*bt.plStretch:e/bt.plSpeed;let s=`Selection ${e.toFixed(2)} s → ${n.toFixed(1)} s at ${xu(bt.plSpeed)}`;return mi()&&(vn?s+=" · rendering stretch…":ks()?Ve?s+=" · settings changed: Play re-renders the stretch (until then speed changes are live, lower resolution)":s+=" · Play renders the stretch first":s+=" · stretch ready"),s+". Speed is tape-style: pitch and time move together. Stretch lengthens time at the same pitch (PaulStretch, from the source at its native rate)."}function Zr(){const i=document.getElementById("btnPlay");i&&(i.textContent=mi()&&ks()?"▶ Render & play":"▶ Play")}Ke.addSection({title:"Player",badge:"varispeed + stretch",cls:"sect-audio",controls:[{key:"plSpeed",label:"Speed (pitch)",type:"range",min:1/64,max:4,log:!0,fmt:xu},{key:"plStretch",label:"Stretch",type:"range",min:1,max:400,log:!0,fmt:i=>i<=1.01?"off":`×${i.toFixed(i<10?1:0)}`},{key:"plWindow",label:"Stretch window",type:"range",min:.02,max:3,log:!0,unit:"s",digits:3,show:()=>mi()},{key:"plReverse",label:"Reverse",type:"toggle"},{key:"plLoop",label:"Loop",type:"toggle"},{key:"plGain",label:"Level",type:"range",min:0,max:2},{type:"buttons",buttons:[{label:"▶ Play",id:"btnPlay",onClick:uu},{label:"■ Stop",onClick:ul},{label:"Export (dry)",onClick:ov}]},{type:"note",text:fv},{type:"note",text:"Window: short keeps the grain and rhythm of impacts, long smears into a drone.",show:()=>mi()}]});Ke.addSection({title:"Granular",enableKey:"grOn",badge:"stretch / freeze",cls:"sect-audio",closed:!bt.grOn,controls:[{key:"grSource",label:"Source",type:"select",options:[["take","Take (selection)"],["stretched","Player stretch"]]},{key:"grScan",label:"Scan speed",type:"range",min:-1,max:1,step:.001,digits:3,fmt:i=>Math.abs(i)<.001?"freeze":`${i.toFixed(3)} (×${(1/Math.abs(i)).toFixed(0)})`},{key:"grPosition",label:"Position",type:"range",min:0,max:1,step:.001,digits:3},{key:"grSize",label:"Grain size",type:"range",min:5,max:2e3,log:!0,unit:"ms",step:1},{key:"grDensity",label:"Density",type:"range",min:1,max:300,log:!0,unit:"/s"},{key:"grPitch",label:"Pitch",type:"range",min:-48,max:24,step:.1,unit:"st",digits:1},{key:"grPitchRand",label:"Pitch random",type:"range",min:0,max:24,unit:"st",digits:1},{key:"grQuant",label:"Pitch quantize",type:"select",options:["off","semitones","octaves","fifths"]},{key:"grPosRand",label:"Position jitter",type:"range",min:0,max:2,log:!1,unit:"s",digits:3},{key:"grSpread",label:"Stereo spread",type:"range",min:0,max:1},{key:"grReverse",label:"Reverse prob.",type:"range",min:0,max:1},{key:"grShape",label:"Envelope",type:"range",min:.02,max:1},{key:"grGain",label:"Level",type:"range",min:0,max:2}]});const Ls=i=>i>=1e3?`${(i/1e3).toFixed(i>=1e4?1:2)} kHz`:`${i.toFixed(0)} Hz`,ah=i=>i.eqBand!=="off";Ke.addSection({title:"EQ / filter",enableKey:"eqOn",cls:"sect-audio",controls:[{key:"eqPos",label:"Position",type:"select",options:[["pre","Before drive"],["post","After drive"]]},{key:"eqLowCut",label:"Low cut",type:"range",min:No,max:2e3,log:!0,fmt:i=>i<=No?"off":Ls(i)},{key:"eqHighCut",label:"High cut",type:"range",min:500,max:Fo,log:!0,fmt:i=>i>=Fo?"off":Ls(i)},{key:"eqBand",label:"Band",type:"select",options:[["off","Off"],["bell","Bell (boost / cut)"],["isolate","Isolate (steep band-pass)"],["notch","Notch"]]},{key:"eqFreq",label:"Frequency",type:"range",min:20,max:2e4,log:!0,fmt:Ls,show:ah},{key:"eqQ",label:"Q",type:"range",min:.3,max:60,log:!0,digits:1,show:ah},{key:"eqGain",label:"Gain",type:"range",min:-24,max:24,step:.5,unit:"dB",digits:1,show:i=>i.eqBand==="bell"},{type:"note",text:"Before the drive the EQ shapes what gets distorted; after it, it tames the result."},{type:"note",text:"Cuts are 24 dB/oct. Isolate keeps only a narrow band (two band-passes in series); push Q up to single out one partial, and use the limiter gain to bring the level back.",show:i=>i.eqBand==="isolate"}]});Ke.addSection({title:"Drive",enableKey:"drOn",badge:"saturation → fuzz → fold",cls:"sect-audio",closed:!bt.drOn,controls:[{key:"drType",label:"Character",type:"select",options:Q_},{key:"drDrive",label:"Drive",type:"range",min:0,max:48,step:.5,unit:"dB",digits:1},{key:"drBias",label:"Bias (asym.)",type:"range",min:-1,max:1,step:.01},{key:"drTone",label:"Tone",type:"range",min:800,max:2e4,log:!0,fmt:i=>i>=2e4?"open":Ls(i)},{key:"drMix",label:"Mix",type:"range",min:0,max:1,fmt:i=>`${Math.round(i*100)}% wet`},{key:"drOut",label:"Output",type:"range",min:-24,max:12,step:.5,unit:"dB",digits:1},{type:"note",text:i=>({soft:"Smooth odd-harmonic saturation; a few dB thickens, 30+ dB squashes the transients flat.",tube:"Asymmetric clipping adds even harmonics. Bias pushes it further off-centre.",fuzz:"Hard clipping at high gain. Bias makes it sputter: quiet tails gate on and off.",fold:"Peaks past full scale fold back: each extra fold adds a new set of bright partials. Bias makes the folding uneven.",rectify:"Full-wave rectified: the fundamental jumps an octave up, with a gritty edge."})[i.drType]+" 4× oversampled; the output level is roughly compensated for the drive."}]});Ke.addSection({title:"Reverb",enableKey:"revOn",cls:"sect-audio",controls:[{key:"revDecay",label:"Decay",type:"range",min:.2,max:30,log:!0,unit:"s"},{key:"revDamp",label:"Damping",type:"range",min:0,max:2},{key:"revPre",label:"Pre-delay",type:"range",min:0,max:250,unit:"ms",step:1},{key:"revLowCut",label:"Low cut",type:"range",min:20,max:1e3,log:!0,fmt:Ls},{key:"revMix",label:"Mix",type:"range",min:0,max:1}]});Ke.addSection({title:"Limiter",enableKey:"limOn",badge:"lookahead brickwall",cls:"sect-audio",controls:[{key:"limGain",label:"Input gain",type:"range",min:0,max:30,step:.5,unit:"dB",digits:1},{key:"limCeil",label:"Ceiling",type:"range",min:-12,max:0,step:.1,unit:"dB",digits:1},{key:"limRelease",label:"Release",type:"range",min:5,max:1e3,log:!0,unit:"ms",step:1},{type:"note",text:"Peaks never pass the ceiling (2 ms lookahead). More input gain brings up tails and quiet detail; short release pumps, long release stays smooth."}]});document.querySelector("#right .section:last-child .sb").insertAdjacentHTML("beforeend",'<div class="meter gr"><div id="grBar"></div></div><div class="recinfo" id="grInfo">gain reduction</div>');Ke.addSection({title:"Monitor & record",cls:"sect-audio",controls:[{key:"master",label:"Monitor volume",type:"range",min:0,max:1.5},{type:"buttons",buttons:[{label:"● Record output",id:"btnRec",cls:"rec",onClick:i=>pv(i)}]},{type:"note",text:"Records everything after the limiter as a 32-bit float WAV. Monitor volume only changes what you hear. Export (dry) in the Player saves the player output without effects."}]});document.querySelector("#right .section:last-child .sb").insertAdjacentHTML("beforeend",'<div class="meter"><div id="meterBar"></div></div><div class="recinfo" id="recInfo"></div>');Zr();let Mu=0;async function pv(i){if(await rs(),!kt.recording)kt.startRecording(),Mu=performance.now(),i.classList.add("active"),i.textContent="■ Stop recording";else{i.classList.remove("active"),i.textContent="● Record output";const t=await kt.stopRecording();Ps(t,`object-synth-${new Date().toISOString().replace(/[:.]/g,"-")}.wav`),Lt("recInfo").textContent=""}}function oh(i){const t=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],e=Math.round(i),n=Math.round((i-e)*100);return`${t[(e%12+12)%12]}${Math.floor(e/12)-1}${n?(n>0?"+":"")+n+"¢":""}`}Lt("btnDrop").addEventListener("click",ou);Lt("btnCancel").addEventListener("click",()=>cu());Lt("btnReplay").addEventListener("click",()=>Fn?ul():hl());Lt("visGain").addEventListener("input",i=>{$t.visGain=Math.pow(10,+i.target.value-1)});Lt("btnSelAll").addEventListener("click",()=>{dn.region=[0,1],dn.draw(),as()});Lt("btnExportTake").addEventListener("click",()=>{ie&&Ps(Cs([ie,Cn],me),`take-${me/1e3}k-${Date.now()}.wav`)});document.querySelectorAll("#viewMode button").forEach(i=>i.addEventListener("click",()=>{document.querySelectorAll("#viewMode button").forEach(t=>t.classList.remove("on")),i.classList.add("on"),dn.setMode(i.dataset.v)}));dn.onRegion=()=>as();$t.onPick=(i,t)=>{if(di!==null){const e=ot.mics[di];e.x=Math.round(i*1e3)/1e3,e.z=Math.round(t*1e3)/1e3,di=null,fl.forEach(n=>n.refreshAll()),document.querySelectorAll("#left button").forEach(n=>{n.textContent==="… click the surface"&&(n.textContent="📍 Place on surface")}),De(0,""),pl();return}ot.dropX=Math.round(i*1e3)/1e3,ot.dropZ=Math.round(t*1e3)/1e3,Ze.refreshAll(),zs("dropX")};const mv=Lt("viewHint").textContent??"";$t.onHover=i=>{Lt("viewHint").textContent=i??mv};$t.onEdit=(i,t)=>{if(Object.assign(ot,i),Ze.refreshAll(),t){zs("dropX");return}if(ko)try{$t.setObstacles(fu(ko))}catch(e){console.warn(e)}$t.showGhost(ot),$t.setGhostVisible(!0)};function ml(i){Object.assign(ot,i),Ze.refreshAll(),zs(Object.keys(i)[0])}function Bs(){document.querySelectorAll("#toolObstacle button").forEach(i=>i.classList.toggle("on",i.dataset.v===ot.obstacle)),Lt("toolWalls").classList.toggle("on",ot.walls),Lt("toolScrape").classList.toggle("on",ot.drag),Lt("toolHandles").classList.toggle("on",$t.handlesVisible)}document.querySelectorAll("#toolObstacle button").forEach(i=>i.addEventListener("click",()=>{const t=i.dataset.v,e=su({obstacle:t});(t==="funnel"||t==="pegs")&&ot.height<ot.obsHeight+.05&&(e.height=Math.round((ot.obsHeight+.1)*1e3)/1e3),ml(e)}));Lt("toolWalls").addEventListener("click",()=>ml({walls:!ot.walls}));Lt("toolScrape").addEventListener("click",()=>ml({drag:!ot.drag}));Lt("toolHandles").addEventListener("click",()=>{$t.setHandlesVisible(!$t.handlesVisible),Bs()});Lt("toolFrame").addEventListener("click",()=>$t.frameCamera(ot));Bs();window.addEventListener("keydown",i=>{const t=i.target.tagName;t==="INPUT"&&i.target.type==="text"||t!=="SELECT"&&(i.code==="Space"?(i.preventDefault(),ou()):i.key==="r"||i.key==="R"?hl():i.key==="Escape"?ul():(i.key==="h"||i.key==="H")&&($t.setHandlesVisible(!$t.handlesVisible),Bs()))});function yu(){requestAnimationFrame(yu);const i=kt.ctx?kt.playerTime():null;i&&i.which==="sim"&&jn&&($t.showTime(i.t),Lt("timeReadout").textContent=`${i.t.toFixed(3)} s`);const t=[];if(i&&i.which==="take"&&ie&&t.push({pos:i.t/(ie.length/me),color:"#ffffff"}),i&&i.which==="stretched"&&Ve&&ie){const[n,s]=Ve.region;t.push({pos:n+(s-n)*Math.min(1,i.t/(Ve.L.length/Ve.rate)),color:"#ffd479"})}if(i&&i.which==="sim"&&ie&&jn){const n=(ie.length-jn.left.length*(me/jn.sampleRate))/me,s=Lt("takeMode").value==="append";t.push({pos:((s?n:0)+i.t)/(ie.length/me),color:"#ffffff"})}if(bt.grOn&&bt.grSource==="take"&&ie&&t.push({pos:kt.grHead,color:"#5cc8ff"}),JSON.stringify(t)!==JSON.stringify(dn.heads)&&(dn.heads=t,dn.draw()),kt.ctx){const n=kt.peak;Lt("meterBar").style.width=`${Math.min(100,Math.max(0,(20*Math.log10(n+1e-6)+60)/60*100))}%`;const s=-20*Math.log10(Math.max(1e-6,kt.gr));Lt("grBar").style.width=`${Math.min(100,s/24*100)}%`,Lt("grInfo").textContent=bt.limOn?`gain reduction ${s.toFixed(1)} dB`:"limiter off",kt.recording&&(Lt("recInfo").textContent=`recording ${((performance.now()-Mu)/1e3).toFixed(1)} s`)}$t.render()}dl(!0);$t.showGhost(ot);$t.showMics(ot);requestAnimationFrame(yu);window.__os={scene:$t,engine:kt,get result(){return jn},params:ot};
