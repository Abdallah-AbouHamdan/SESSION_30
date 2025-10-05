import express from "express";
import mongoose from "mongoose";
import Author from "../models/Author.js";
import Book from "../models/Book.js";

const router = express.Router();
router.get("/books", async (req, res) => {
  try {
    const books = await Book.find({})
      .populate("authorId", "name country birthYear")
      .lean();

    const result = books.map((b) => ({
      ...b,
      author: b.authorId,
      authorId: undefined,
    }));
    res.json({ count: result.length, date: result });
  } catch (err) {
    console.error("Get /books error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/author/:authorId", async(req, res) => {
  const { authorId } = req.params;
  console.log("AuthorId received:", authorId);

  if (!mongoose.Types.ObjectId.isValid(authorId)) {
    console.log("Invalid objectId Format");
    return res.status(400).json({ error: "Invalid authorId format" });
  }

  try {
    const author = await Author.findById(authorId).lean();
    console.log("Author Found: ", author);
    if (!author) {
      return res.status(404).json({ error: "Author not found " });
    }

    const books = await Book.find({ authorId }).lean();
    console.log("Books Found: ", books);

    res.json({
      author,
      books,
      bookCount: books.length,
    });
  } catch (err) {
    console.error("GET /author/authorId error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/debug", async(req, res) => {
  const authors = await Author.find().lean();
  res.json({ authors });
})
export default router;
