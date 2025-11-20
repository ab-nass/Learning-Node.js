const fs = require('fs');

fs.writeFile('file2.txt', "This is a data", () => {
    console.log("Written to the file")
    
});

console.log("Finished reading file");

 