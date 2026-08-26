const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://gurpreet:aajaClusterBanaLe@quillcluster.penwsbu.mongodb.net/skillswapcircle?retryWrites=true&w=majority&appName=QuillCluster"
  )
  .then(() => {
    console.log("✅ Connected");
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌", err);
    process.exit(1);
  });