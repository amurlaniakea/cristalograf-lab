/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
export const BRAVAIS = {
  aP:{system:'triclinic',centering:'P',name:'Triclinic primitive'},
  mP:{system:'monoclinic',centering:'P',name:'Monoclinic primitive'},
  mC:{system:'monoclinic',centering:'C',name:'Monoclinic C-centred'},
  oP:{system:'orthorhombic',centering:'P',name:'Orthorhombic primitive'},
  oC:{system:'orthorhombic',centering:'C',name:'Orthorhombic C-centred'},
  oI:{system:'orthorhombic',centering:'I',name:'Orthorhombic body-centred'},
  oF:{system:'orthorhombic',centering:'F',name:'Orthorhombic face-centred'},
  tP:{system:'tetragonal',centering:'P',name:'Tetragonal primitive'},
  tI:{system:'tetragonal',centering:'I',name:'Tetragonal body-centred'},
  hP:{system:'hexagonal',centering:'P',name:'Hexagonal primitive'},
  hR:{system:'trigonal',centering:'R',name:'Rhombohedral (hexagonal axes)'},
  cP:{system:'cubic',centering:'P',name:'Cubic primitive'},
  cI:{system:'cubic',centering:'I',name:'Cubic body-centred'},
  cF:{system:'cubic',centering:'F',name:'Cubic face-centred'}
};

export const DEFAULTS = {
  aP:{a:1,b:1.2,c:1.4,alpha:75,beta:80,gamma:70},
  mP:{a:1,b:1.2,c:1.4,alpha:90,beta:105,gamma:90},
  mC:{a:1,b:1.2,c:1.4,alpha:90,beta:105,gamma:90},
  oP:{a:1,b:1.2,c:1.4,alpha:90,beta:90,gamma:90},
  oC:{a:1,b:1.2,c:1.4,alpha:90,beta:90,gamma:90},
  oI:{a:1,b:1.2,c:1.4,alpha:90,beta:90,gamma:90},
  oF:{a:1,b:1.2,c:1.4,alpha:90,beta:90,gamma:90},
  tP:{a:1,b:1,c:1.4,alpha:90,beta:90,gamma:90},
  tI:{a:1,b:1,c:1.4,alpha:90,beta:90,gamma:90},
  hP:{a:1,b:1,c:1.632993161855452,alpha:90,beta:90,gamma:120},
  hR:{a:1,b:1,c:1.7,alpha:90,beta:90,gamma:120},
  cP:{a:1,b:1,c:1,alpha:90,beta:90,gamma:90},
  cI:{a:1,b:1,c:1,alpha:90,beta:90,gamma:90},
  cF:{a:1,b:1,c:1,alpha:90,beta:90,gamma:90}
};

export function centeringPositions(code){
  const centering=BRAVAIS[code]?.centering;
  if(!centering) throw new RangeError(`Unknown Bravais type: ${code}`);
  const base=[[0,0,0]];
  if(centering==='I') base.push([.5,.5,.5]);
  if(centering==='F') base.push([.5,.5,0],[.5,0,.5],[0,.5,.5]);
  if(centering==='C') base.push([.5,.5,0]);
  if(centering==='R') base.push([2/3,1/3,1/3],[1/3,2/3,2/3]);
  return base;
}

export function defaultParameters(code){
  if(!DEFAULTS[code]) throw new RangeError(`Unknown Bravais type: ${code}`);
  return {...DEFAULTS[code]};
}

export function latticeVectors(p){
  const {a,b,c,alpha,beta,gamma}=p;
  for(const [key,value] of Object.entries(p)) if(!Number.isFinite(value)) throw new TypeError(`${key} must be finite`);
  if(a<=0||b<=0||c<=0) throw new RangeError('Cell lengths must be positive');
  const rad=Math.PI/180, A=alpha*rad, B=beta*rad, G=gamma*rad;
  const sg=Math.sin(G);
  if(Math.abs(sg)<1e-8) throw new RangeError('gamma makes the cell degenerate');
  const ax=[a,0,0];
  const bx=[b*Math.cos(G),b*sg,0];
  const cx=c*Math.cos(B);
  const cy=c*(Math.cos(A)-Math.cos(B)*Math.cos(G))/sg;
  const cz2=c*c-cx*cx-cy*cy;
  if(cz2<=1e-12) throw new RangeError('Metric parameters do not define a positive-volume cell');
  return [ax,bx,[cx,cy,Math.sqrt(cz2)]];
}

export function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
export function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
export function norm(v){return Math.sqrt(dot(v,v));}
export function fractionalToCartesian(f,vectors){return [0,1,2].map(i=>f[0]*vectors[0][i]+f[1]*vectors[1][i]+f[2]*vectors[2][i]);}
export function cellVolume(p){const v=latticeVectors(p);return Math.abs(dot(v[0],cross(v[1],v[2])));}

export function neighbourShell(code,p){
  const vectors=latticeVectors(p), positions=centeringPositions(code), distances=[];
  for(let i=-2;i<=2;i++) for(let j=-2;j<=2;j++) for(let k=-2;k<=2;k++) for(const q of positions){
    const f=[i+q[0],j+q[1],k+q[2]];
    if(Math.abs(f[0])+Math.abs(f[1])+Math.abs(f[2])<1e-10) continue;
    distances.push(norm(fractionalToCartesian(f,vectors)));
  }
  distances.sort((a,b)=>a-b);
  const nearest=distances[0], coordination=distances.filter(d=>Math.abs(d-nearest)<=Math.max(1e-8,nearest*1e-6)).length;
  return {nearest,coordination};
}

export function calculateMetrics(code,p){
  const volume=cellVolume(p), points=centeringPositions(code).length, shell=neighbourShell(code,p);
  const radius=shell.nearest/2;
  const apf=points*(4*Math.PI*radius**3/3)/volume;
  return {volume,points,coordination:shell.coordination,nearest:shell.nearest,radius,apf};
}

export function calculateHcpMetrics(p){
  const basis=[{position:[1/3,2/3,1/4],element:'Mg'},{position:[2/3,1/3,3/4],element:'Mg'}];
  return crystalMetrics('hP',p,basis);
}

export function atomPositions(code,n=1){
  if(!Number.isInteger(n)||n<1||n>3) throw new RangeError('Supercell size must be an integer from 1 to 3');
  const sites=centeringPositions(code),out=[];
  for(let i=0;i<n;i++) for(let j=0;j<n;j++) for(let k=0;k<n;k++) for(const q of sites) out.push([i+q[0],j+q[1],k+q[2]]);
  return out;
}



/* Expand a Bravais lattice by a crystallographic basis (motif).
 * Basis positions are fractional coordinates in the conventional cell.
 * Species metadata is retained for educational colour coding. */
function expandedBasisSites(code,basis){
  if(!Array.isArray(basis)||basis.length===0) throw new TypeError('A crystal basis must contain at least one site');
  const centres=centeringPositions(code),normalised=basis.map((site,index)=>{
    const position=site.position;
    if(!Array.isArray(position)||position.length!==3||!position.every(Number.isFinite)||position.some(x=>x<0||x>=1)) throw new RangeError(`Invalid fractional basis position at index ${index}`);
    if(typeof site.element!=='string'||!site.element.trim()) throw new TypeError(`Missing element label at basis index ${index}`);
    const radiusScale=site.radiusScale??1;
    if(!Number.isFinite(radiusScale)||radiusScale<=0) throw new RangeError(`Invalid radius scale at basis index ${index}`);
    return {...site,position:[...position],radiusScale};
  });
  const sites=[];
  for(const centre of centres) for(const site of normalised){
    const position=centre.map((value,axis)=>{const sum=value+site.position[axis];return ((sum%1)+1)%1;});
    const existing=sites.find(candidate=>candidate.position.every((value,axis)=>Math.abs(value-position[axis])<1e-8));
    if(existing){
      if(existing.element!==site.element) throw new RangeError('Different species cannot occupy the same crystallographic site');
      continue;
    }
    sites.push({...site,position});
  }
  return sites;
}

export function crystalPositions(code,n=1,basis=[{position:[0,0,0],element:'X',color:'#62bfcf'}]){
  if(!Number.isInteger(n)||n<1||n>3) throw new RangeError('Supercell size must be an integer from 1 to 3');
  const sites=expandedBasisSites(code,basis),out=[];
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(const site of sites){
    out.push({f:[i+site.position[0],j+site.position[1],k+site.position[2]],element:site.element,color:site.color||'#62bfcf',radiusScale:site.radiusScale});
  }
  return out;
}

/* Nearest shell for a basis-bearing structure, measured from the first basis
 * site. A 1% tolerance groups nominal HCP neighbours when experimental c/a
 * slightly splits their distances. */
export function crystalMetrics(code,p,basis){
  const vectors=latticeVectors(p),sites=expandedBasisSites(code,basis),origin=sites[0].position,distances=[];
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)for(const site of sites){
    const f=[i+site.position[0]-origin[0],j+site.position[1]-origin[1],k+site.position[2]-origin[2]];
    const distance=norm(fractionalToCartesian(f,vectors));
    if(distance>1e-8)distances.push(distance);
  }
  distances.sort((a,b)=>a-b);
  if(!distances.length) throw new RangeError('No neighbouring sites were generated');
  const nearest=distances[0],coordination=distances.filter(distance=>distance<=nearest*1.01).length;
  const volume=cellVolume(p),points=sites.length,radius=nearest/2;
  const singleSpecies=new Set(sites.map(site=>site.element)).size===1;
  const apf=singleSpecies?points*(4*Math.PI*radius**3/3)/volume:null;
  return {volume,points,coordination,nearest,radius,apf};
}

export function millerPlane(h,k,l){
  if(![h,k,l].every(Number.isInteger)) throw new TypeError('Miller indices must be integers');
  if(h===0&&k===0&&l===0) throw new RangeError('(000) does not define a plane');
  const low=Math.min(0,h)+Math.min(0,k)+Math.min(0,l);
  const high=Math.max(0,h)+Math.max(0,k)+Math.max(0,l);
  const c=(low+high)/2;
  const corners=[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1],[1,1,1]];
  const edges=[[0,1],[0,2],[0,3],[1,4],[1,5],[2,4],[2,6],[3,5],[3,6],[4,7],[5,7],[6,7]];
  const value=p=>h*p[0]+k*p[1]+l*p[2]-c, pts=[];
  for(const [ia,ib] of edges){
    const a=corners[ia],b=corners[ib],fa=value(a),fb=value(b);
    if(Math.abs(fa)<1e-10) pts.push(a);
    if(fa*fb<0){const t=fa/(fa-fb);pts.push(a.map((x,i)=>x+t*(b[i]-x)));}
  }
  const unique=[];
  for(const p of pts) if(!unique.some(q=>norm(p.map((x,i)=>x-q[i]))<1e-7)) unique.push(p);
  if(unique.length<3) return {constant:c,vertices:[]};
  const centre=[0,1,2].map(i=>unique.reduce((s,p)=>s+p[i],0)/unique.length);
  const normal=[h,k,l],nn=norm(normal),n=normal.map(x=>x/nn);
  const helper=Math.abs(n[0])<.8?[1,0,0]:[0,1,0];
  const u=cross(n,helper),ul=norm(u),un=u.map(x=>x/ul),v=cross(n,un);
  unique.sort((a,b)=>Math.atan2(dot(a.map((x,i)=>x-centre[i]),v),dot(a.map((x,i)=>x-centre[i]),un))-Math.atan2(dot(b.map((x,i)=>x-centre[i]),v),dot(b.map((x,i)=>x-centre[i]),un)));
  return {constant:c,vertices:unique};
}
