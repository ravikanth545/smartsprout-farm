import type { Crop } from "@/lib/agri/data";
/** Unframed crop-stage field illustration, not a photograph or sensor measurement. */
export function FarmView({ crop, week, heightCm, symptoms }: { crop: Crop; week: number; heightCm: number; symptoms: boolean }) {
 const growing = Math.max(0.12, Math.min(1,heightCm/crop.maxHeightCm));
 const mature = week/crop.weeks > 0.75;
 return <svg viewBox="0 0 800 370" className="block aspect-[80/37] w-full" role="img" aria-label={`${crop.name.en}, week ${week}, estimated height ${heightCm} cm`}>
 <rect width="800" height="370" className="fill-sky"/><circle cx="680" cy="60" r="25" className="fill-accent"/><path d="M0 180 Q100 130 220 180 Q350 125 510 177 Q650 135 800 175V240H0Z" className="fill-secondary"/><path d="M0 215H800V370H0Z" className="fill-soil-light"/>
 {[0,1,2,3,4].map(row=><g key={row}>{Array.from({length:13},(_,i)=>{const x=50+i*58+(row%2?20:0);const y=235+row*28;const h=12+growing*(35+row*8);return <g key={i}><path d={`M${x-18} ${y+4}h36`} className="stroke-soil" strokeWidth="3" opacity="0.25"/><path d={`M${x} ${y}v-${h}`} className="stroke-primary" strokeWidth="2.5"/><path d={`M${x} ${y-h*0.45}q-20 -25 -22 -14q4 20 22 14M${x} ${y-h*0.7}q20 -25 22 -14q-4 20 -22 14`} className={symptoms?"fill-warning":"fill-success"}/>{mature&&<path d={`M${x} ${y-h}q14 -13 5 -18q-12 9 -5 18`} className="fill-accent"/>}{symptoms&&<circle cx={x-12} cy={y-h*0.5-5} r="2.5" className="fill-soil"/>}</g>})}</g>)}
 <path d="M0 365L150 213M800 365L665 213" className="stroke-soil" strokeWidth="7"/>
 </svg>;
}
