import mongoose from "mongoose";
const BookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    year: { type: Number },
    pages: { type: Number },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: true,
    },
  },
  { timestamps: true }
);

BookSchema.index({ authorId: 1 });
export default mongoose.model("Book", BookSchema);
