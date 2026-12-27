const fs=require("node:fs"),i=process.env.MAKEFUN_INPUT_DIR,o=process.env.MAKEFUN_OUTPUT_DIR,f=fs.readdirSync(i)[0];
let t=fs.readFileSync(i+"/"+f,"utf8");
fs.writeFileSync(o+"/"+f.replace(/in$/,"out"),t?t.replace(/\n$/,"").split("\n").map(x=>[...x].reverse().join("")).join("\n")+"\n":"");
