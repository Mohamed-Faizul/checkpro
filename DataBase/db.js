const mongoose = require("mongoose");

mongoose.connect("mongodb://Mohamed_Faizul_:Periyakulam9965@ac-etlz8ft-shard-00-00.nzatd93.mongodb.net:27017,ac-etlz8ft-shard-00-01.nzatd93.mongodb.net:27017,ac-etlz8ft-shard-00-02.nzatd93.mongodb.net:27017/?ssl=true&replicaSet=atlas-jz4u32-shard-0&authSource=admin&appName=Cluster0")
.then(() => {
    console.log("DB is Connected");
})
.catch((error)=>{
    console.log("error is found",error);
    
})