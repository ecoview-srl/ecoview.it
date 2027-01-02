// Griglia europea di riferimento EEA a 10 km, ETRS89-LAEA (EPSG:3035).
const a=6378137,e2=0.006694380022901,e=Math.sqrt(e2),R=Math.PI/180,F0=52*R,L0=10*R;
const q=s=>(1-e2)*(s/(1-e2*s*s)-Math.log((1-e*s)/(1+e*s))/(2*e));
const qp=q(1),Rq=a*Math.sqrt(qp/2),b0=Math.asin(q(Math.sin(F0))/qp);
const D=a*Math.cos(F0)/Math.sqrt(1-e2*Math.sin(F0)**2)/(Rq*Math.cos(b0));
export function laea(lat,lon){
  const b=Math.asin(q(Math.sin(lat*R))/qp),d=lon*R-L0;
  const B=Rq*Math.sqrt(2/(1+Math.sin(b0)*Math.sin(b)+Math.cos(b0)*Math.cos(b)*Math.cos(d)));
  return[4321000+B*D*Math.cos(b)*Math.sin(d),3210000+B/D*(Math.cos(b0)*Math.sin(b)-Math.sin(b0)*Math.cos(b)*Math.cos(d))];
}
export const cella=(lat,lon)=>{const[x,y]=laea(lat,lon);return`10kmE${Math.floor(x/1e4)}N${Math.floor(y/1e4)}`};
