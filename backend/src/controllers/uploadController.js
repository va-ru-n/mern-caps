import { asyncHandler } from "../utils/asyncHandler.js";

export const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400).json({ message: "No file uploaded." });
    return;
  }

  res.status(201).json({
    fileUrl: `/uploads/${req.file.filename}`,
    fileName: req.file.filename
  });
});
