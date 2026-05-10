const express = require('express')
const app = express()
const cors = require('cors')
const { MongoClient, ServerApiVersion } = require('mongodb');
const port = process.env.PORT||5000
app.use(cors())
app.use(express.json())


const uri =`mongodb://simpleCrudUser2:l4fee5eHK44dr0AF@ac-l1otbgb-shard-00-00.bron4kg.mongodb.net:27017,ac-l1otbgb-shard-00-01.bron4kg.mongodb.net:27017,ac-l1otbgb-shard-00-02.bron4kg.mongodb.net:27017/?ssl=true&replicaSet=atlas-npqpq7-shard-0&authSource=admin&appName=Cluster0
`


const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
const run =async ()=>{
    try {
    
    await client.connect();
    const db = client.db('simpleCrud');
    const userCollection = db.collection('users')

    app.get('/users',async(req,res)=>{
        const cursor= userCollection.find();
        const result = await cursor.toArray();
        res.send(result)
    })
    
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    
  }
}
run().catch(console.dir);

app.get ('/',(req, res)=>{
    res.send('simple curd server is serving')
})

app.listen(port, ()=>{
    console.log(`simple crude running on port ${port}`)
})