import mongoose from "mongoose";

const checkConnectionDB = async () => {
  await mongoose
    .connect("mongodb://127.0.0.1:27017/books_store", {
      serverSelectionTimeoutMS: 5000,
    })
    .then(() => {
      console.log("DataBase connected successfully");
    })
    .catch((err) => {
      console.log("DB Connected Failed", err);
    });
};

export default checkConnectionDB;
