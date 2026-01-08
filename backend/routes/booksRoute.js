import express from "express";
import { Book } from "../models/bookModel.js";
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    if (!req.body.title || !req.body.author || !req.body.publishYear) {
      return res.status(400).send("All fields are required");
    }
    const newBook = {
      title: req.body.title,
      author: req.body.author,
      publishYear: req.body.publishYear,
    };
    const book = await Book.create(newBook);
    return res.status(201).json({
      status: "success",
      message: "Book created successfully",
      data: book,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).send("Server Error");
  }
});
router.get("/", async (req, res) => {
  try {
    const books = await Book.find({});
    return res.status(200).json({
      status: "success",
      results: books.length,
      data: books,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const _id = req.params.id;

    const books = await Book.find({ _id });
    return res.status(200).json({
      status: "success",
      results: books.length,
      data: books,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const _id = req.params.id;
    const updatedData = req.body;

    const book = await Book.findByIdAndUpdate(_id, updatedData, { new: true });
    if (!book) {
      return res.status(404).send("Book not found");
    }
    return res.status(200).json({
      status: "success",
      message: "Book updated successfully",
      data: book,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).send("Server Error");
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const _id = req.params.id;
    const book = await Book.findByIdAndDelete(_id);
    if (!book) {
      return res.status(404).send("Book not found");
    }
    return res.status(200).json({
      status: "success",
      message: "Book deleted successfully",
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).send("Server Error");
  }
});

export default router;
