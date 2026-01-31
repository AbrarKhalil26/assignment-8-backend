import mongoose from "mongoose";

export const createBooksCollection = async (req, res) => {
  try {
    const db = mongoose.connection.db;
    await db.createCollection("books", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: {
              bsonType: "string",
              description: "Title must be a non-empty string",
              minLength: 1,
            },
          },
        },
      },
      validationLevel: "strict",
    });
    res
      .status(201)
      .json({ ok: 1, message: "Books collection created successfully." });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating collection", error: error.message });
  }
};

export const createAuthorsCollection = async (req, res) => {
  try {
    const db = mongoose.connection.db;
    await db
      .collection("authors")
      .insertOne({ name: "Author1", nationality: "British" });
    res
      .status(201)
      .json({ ok: 1, message: "Author collection created successfully." });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating collection", error: error.message });
  }
};

export const createLogsCollection = async (req, res) => {
  try {
    const db = mongoose.connection.db;
    await db.createCollection("logs", { capped: true, size: 1048576 });
    res
      .status(201)
      .json({ ok: 1, message: "Logs collection created successfully." });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating collection", error: error.message });
  }
};

export const createIndexBooks = async (req, res) => {
  try {
    const db = mongoose.connection.db;
    await db.collection("books").createIndex({ title: 1 });
    res
      .status(201)
      .json({ ok: 1, message: "Index created successfully." });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating collection", error: error.message });
  }
};
