const fs = require("node:fs");

fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) {
    console.error("Error creating file:", err);
    return;
  }
  console.log("welcome.txt created successfully");
});