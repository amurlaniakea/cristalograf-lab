/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
import {MATERIALS} from './materials.js';

export const CU_KA1_ANGSTROM = 1.540598;
const TAU = 2 * Math.PI;
const ELECTRON_COUNTS = {Cu:29, Fe:26, Mg:12, Si:14, Na:10, Cl:18};
const CENTRING = {
  cP:[[0,0,0]],
  cI:[[0,0,0],[.5,.5,.5]],
  cF:[[0,0,0],[0,.5,.5],[.5,0,.5],[.5,.5,0]],
  hP:[[0,0,0]]
};

function assertMiller(h,k,l){
  if (![h,k,l].every(Number.isInteger) || (h===0&&k===0&&l===0)) {
    throw new RangeError('Miller indices must be integers and not all zero.');
  }
}

export function interplanarSpacing(material,h,k,l){
  if(!material?.parameters) throw new TypeError('A material with cell parameters is required.');
  assertMiller(h,k,l);
  const {a,c}=material.parameters;
  let inverseD2;
  if(material.bravais==='hP'){
    inverseD2=(4/3)*(h*h+h*k+k*k)/(a*a)+(l*l)/(c*c);
  }else if(['cP','cI','cF'].includes(material.bravais)){
    inverseD2=(h*h+k*k+l*l)/(a*a);
  }else{
    throw new RangeError(`Unsupported Bravais lattice for this XRD model: ${material.bravais}`);
  }
  if(!Number.isFinite(inverseD2)||!(inverseD2>0)) throw new RangeError('Invalid interplanar spacing.');
  return 1/Math.sqrt(inverseD2);
}

export function braggTwoTheta(d,wavelength=CU_KA1_ANGSTROM,order=1){
  if(!(d>0)||!(wavelength>0)||!(order>0)||!Number.isFinite(d+wavelength+order)){
    throw new RangeError('d, wavelength and diffraction order must be positive finite values.');
  }
  const ratio=order*wavelength/(2*d);
  if(ratio>1) return null;
  return 2*Math.asin(Math.min(1,ratio))*180/Math.PI;
}

function electronCount(element){
  const value=ELECTRON_COUNTS[element];
  if(!value) throw new RangeError(`No zero-angle electron-count approximation for ${element}.`);
  return value;
}

function wrap(value){return ((value%1)+1)%1;}

export function structureFactorSquared(material,h,k,l){
  if(!material?.basis?.length) throw new TypeError('Material atomic basis is required.');
  assertMiller(h,k,l);
  const centres=CENTRING[material.bravais];
  if(!centres) throw new RangeError(`Unsupported Bravais lattice: ${material.bravais}`);
  let real=0,imaginary=0;
  for(const centre of centres){
    for(const atom of material.basis){
      const [x,y,z]=atom.position.map((value,index)=>wrap(value+centre[index]));
      const phase=TAU*(h*x+k*y+l*z);
      const weight=electronCount(atom.element);
      real+=weight*Math.cos(phase);
      imaginary+=weight*Math.sin(phase);
    }
  }
  return real*real+imaginary*imaginary;
}

function canonicalHcp(h,k,l){
  const transforms=[];
  let pair=[h,k];
  for(let turn=0;turn<6;turn++){
    transforms.push(pair,[pair[1],pair[0]]);
    pair=[-pair[1],pair[0]+pair[1]];
  }
  const wedge=transforms.filter(([x,y])=>x>=y&&y>=0).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const [x,y]=wedge[0]||[Math.abs(h),Math.abs(k)];
  return [x,y,Math.abs(l)];
}

function canonicalReflection(bravais,h,k,l){
  if(bravais==='hP') return canonicalHcp(h,k,l);
  return [Math.abs(h),Math.abs(k),Math.abs(l)].sort((a,b)=>b-a);
}

export function simulatePowderPattern(materialId,options={}){
  const material=MATERIALS[materialId];
  if(!material) throw new RangeError(`Unknown reference material: ${materialId}`);
  const wavelength=options.wavelength??CU_KA1_ANGSTROM;
  const twoThetaMin=options.twoThetaMin??10;
  const twoThetaMax=options.twoThetaMax??100;
  const maxIndex=options.maxIndex??8;
  if(!(wavelength>0)||!Number.isFinite(wavelength)) throw new RangeError('Wavelength must be positive and finite.');
  if(!Number.isFinite(twoThetaMin)||!Number.isFinite(twoThetaMax)||twoThetaMin<0||twoThetaMax>180||twoThetaMin>=twoThetaMax){
    throw new RangeError('The 2θ range must satisfy 0 ≤ min < max ≤ 180 degrees.');
  }
  if(!Number.isInteger(maxIndex)||maxIndex<1||maxIndex>12) throw new RangeError('maxIndex must be an integer from 1 to 12.');
  const groups=new Map();
  for(let h=-maxIndex;h<=maxIndex;h++){
    for(let k=-maxIndex;k<=maxIndex;k++){
      for(let l=-maxIndex;l<=maxIndex;l++){
        if(h===0&&k===0&&l===0) continue;
        let d,twoTheta,f2;
        try{
          d=interplanarSpacing(material,h,k,l);
          twoTheta=braggTwoTheta(d,wavelength);
          if(twoTheta===null||twoTheta<twoThetaMin-1e-8||twoTheta>twoThetaMax+1e-8) continue;
          f2=structureFactorSquared(material,h,k,l);
        }catch(error){throw error;}
        if(f2<1e-8) continue;
        const key=Math.round(d*1e7);
        const group=groups.get(key)||{d,twoTheta,intensity:0,multiplicity:0,representatives:[]};
        group.intensity+=f2;
        group.multiplicity++;
        group.representatives.push(canonicalReflection(material.bravais,h,k,l));
        groups.set(key,group);
      }
    }
  }
  const peaks=[...groups.values()].map(group=>{
    group.representatives.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
    const [h,k,l]=group.representatives[0];
    return {h,k,l,d:group.d,twoTheta:group.twoTheta,multiplicity:group.multiplicity,intensity:group.intensity};
  }).sort((a,b)=>a.twoTheta-b.twoTheta);
  const maximum=Math.max(0,...peaks.map(peak=>peak.intensity));
  peaks.forEach(peak=>{peak.relativeIntensity=maximum?100*peak.intensity/maximum:0;});
  return {
    materialId, material, wavelength, twoThetaMin, twoThetaMax,
    peaks, intensityModel:'multiplicity × |F(hkl)|²',
    wavelengthLabel:'Cu Kα₁'
  };
}

export function powderProfileAt(twoTheta,peaks,fwhm=0.16){
  if(!(fwhm>0)||!Number.isFinite(fwhm)) throw new RangeError('Peak FWHM must be positive and finite.');
  const coefficient=-4*Math.log(2)/(fwhm*fwhm);
  return peaks.reduce((sum,peak)=>sum+peak.relativeIntensity*Math.exp(coefficient*(twoTheta-peak.twoTheta)**2),0);
}
