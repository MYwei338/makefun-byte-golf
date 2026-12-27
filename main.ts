const fs=require("fs"),e=process.env,i=e.MAKEFUN_INPUT_DIR,o=e.MAKEFUN_OUTPUT_DIR,f=fs.readdirSync(i)[0];
let t=fs.readFileSync(i+"/"+f,"utf8");
fs.writeFileSync(o+"/"+f.slice(0,-2)+"out",t?t.replace(/\n$/,"").split("\n").map(x=>[...x].reverse().join("")).join("\n")+"\n":"");
