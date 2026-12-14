const mongoose = require('mongoose');

const diarySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    content: { type: String, required: true },
    date: { type: Date, default: Date.now }
  },
  { timestamps: true } // createdAt, updatedAt 자동 생성
);

module.exports = mongoose.models.Diary || mongoose.model('Diary', diarySchema);
