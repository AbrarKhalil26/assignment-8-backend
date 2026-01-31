import logModel from "../../models/logs.model.js";

export const insertLogs = async(req, res) => {
  try {
    const logs = new logModel(req.body);
    res.status(201).json({ logs })
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating logs", error: error.message });
  }
}