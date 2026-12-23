import sharp from "sharp";
import {writeFile,stat} from "node:fs/promises";
import {copyFile} from "node:fs/promises";
await copyFile("public/media/brands/tng-artlab.webp","out/media/brands/tng-artlab-original.webp");
for (const [path,width,quality] of [["homepage/hero",2100,78],["brands/tng-artlab",850,90]]) {
  const file = "media/"+path+".webp";
  const data = await sharp("public/"+file).resize({width,withoutEnlargement:true}).webp({quality,effort:6}).toBuffer();
  const size = (await stat("public/"+file)).size;
  if(data.length<size) await writeFile("out/"+file,data);
  console.log(file,size,Math.min(size,data.length));
}
