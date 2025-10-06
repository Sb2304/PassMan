const express = require('express');
const dotenv = require('dotenv');
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');

dotenv.config();

const url = process.env.MONGO_URI;
const client = new MongoClient(url);
const dbName = 'passman';
const app = express();
const port = 3000;

const startServer = async () => {
  try {
    await client.connect();
    console.log("Connected successfully to MongoDB");
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    app.use(express.json());
    app.use(cors());

    // --- API Routes ---

    // GET all passwords
    app.get('/api/passwords', async (req, res) => {
      try {
        const findResult = await collection.find({}).toArray();
        res.json(findResult);
      } catch (error) {
        console.error("Failed to fetch passwords:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    // POST a new password
    app.post('/api/passwords', async (req, res) => {
      try {
        const passwordData = req.body;
        if (!passwordData.site || !passwordData.username || !passwordData.password) {
            return res.status(400).json({ error: "Site, username, and password are required." });
        }
        const result = await collection.insertOne(passwordData);
        res.status(201).json({ success: true, insertedId: result.insertedId });
      } catch (error) {
        console.error("Failed to save password:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    // PUT (Update) an existing password
    app.put('/api/passwords/:id', async (req, res) => {
      try {
        const { id } = req.params;
        const { site, username, password } = req.body;
        const result = await collection.updateOne(
          { _id: new ObjectId(id) },
          { $set: { site, username, password } }
        );
        res.json({ success: true, modifiedCount: result.modifiedCount });
      } catch (error) {
        console.error("Failed to update password:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    // DELETE a password
    app.delete('/api/passwords/:id', async (req, res) => {
      try {
        const { id } = req.params;
        const result = await collection.deleteOne({ _id: new ObjectId(id) });
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: "Password not found." });
        }
        res.json({ success: true, deletedCount: result.deletedCount });
      } catch (error) {
        console.error("Failed to delete password:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    app.listen(port, '0.0.0.0', () => {
      console.log(`Server listening on port ${port}`);
    });

  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  }
};

startServer();

