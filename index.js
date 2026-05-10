const express = require('express')
const app = express()
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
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

    app.get('/users/:id', async(req, res)=>{

      const id = req.params.id;
      const query = {
        _id:new ObjectId(id)
      }
      const user = await userCollection.findOne(query)
      console.log(id)
      res.send(user)
    })

    app.post('/users',async(req,res)=>{
      const newUser = req.body;
      console.log(newUser)
      const result = await userCollection.insertOne(newUser)
      res.send(result)
    })

    app.patch('/users/:id',async(req,res)=>{
      const id = req.params.id
      const filter = {
      _id:new ObjectId(id)
      }

      const modifiedUser = req.body;

      const updateDocument = {
        $set:{
          name:modifiedUser.name,
          email:modifiedUser.email,
          role:modifiedUser.role
        
        }
      }
      const result = await userCollection.updateOne(filter, updateDocument)
      res.send(result)
    })

    app.delete('/users/:id', async(req, res)=>{
      const id = req.params.id

      const query = {
        _id : new ObjectId(id)
      }
      const result =  await userCollection.deleteOne(query)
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