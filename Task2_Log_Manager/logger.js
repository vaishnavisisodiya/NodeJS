const fs= require("fs");
const str= process.argv[2];
fs.appendFileSync("log.txt",str);








