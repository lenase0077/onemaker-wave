import {writeFileSync} from "node:fs";
import {encodeRGB} from "../src/png.ts";

// Same five bars as the OneMaker Lab header, on a fixed dark tile.
export function icons(dir:string){
  const bars=[[5,14,5,8],[14,7,5,23],[23,2,5,32],[32,9,5,18],[41,13,5,10]];
  const save=(file:string,data:string|Buffer)=>writeFileSync(dir+"/"+file,data);
  save("favicon.svg",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><rect width="50" height="50" rx="9" fill="#101215"/><g fill="#befb67">'+bars.map(([x,y,w,h])=>`<rect x="${x}" y="${y+7}" width="${w}" height="${h}"/>`).join("")+"</g></svg>");
  for(const [name,n] of [["favicon-32.png",32],["apple-touch-icon.png",180],["icon-192.png",192],["icon-512.png",512]] as const){
    const rgb=new Uint8Array(3*n*n);
    for(let i=0;i<n*n;i++){
      const x=(i%n+.5)*50/n,y=(Math.floor(i/n)+.5)*50/n-7;
      rgb.set(bars.some(([l,t,w,h])=>x>=l&&x<l+w&&y>=t&&y<t+h)?[190,251,103]:[16,18,21],3*i);
    }
    const png=encodeRGB(n,n,rgb);
    save(name,png);
    if(n===32){
      const header=Buffer.from([0,0,1,0,1,0,32,32,0,0,1,0,32,0,0,0,0,0,22,0,0,0]);
      header.writeUInt32LE(png.length,14);
      save("favicon.ico",Buffer.concat([header,png]));
    }
  }
  save("site.webmanifest",JSON.stringify({name:"OneMaker Lab · SFX",short_name:"OneMaker",start_url:"./",display:"standalone",theme_color:"#101215",background_color:"#101215",icons:[192,512].map(n=>({src:"icon-"+n+".png",sizes:n+"x"+n,type:"image/png"}))}));
}
