const express = require('express');
const Diary = require('../models/Diary');
const router = express.Router();

// Read: 일기 리스트 (최신순)
router.get('/', async (req, res) => {
  const diaries = await Diary.find().sort({ date: -1, createdAt: -1 });
  res.json(diaries);
});

// Read: 일기 하나
router.get('/:id', async (req, res) => {
  const diary = await Diary.findById(req.params.id);
  if (!diary) return res.status(404).json({ message: '일기를 찾을 수 없습니다.' });
  res.json(diary);
});

// Create: 일기 쓰기
router.post('/', async (req, res) => {
  const { title, content, date } = req.body;
  if (!title || !content) return res.status(400).json({ message: '제목과 내용을 입력하세요.' });
  const diary = await Diary.create({ title, content, date: date || Date.now() });
  res.status(201).json(diary);
});

// Update: 일기 수정
router.put('/:id', async (req, res) => {
  const { title, content, date } = req.body;
  const diary = await Diary.findByIdAndUpdate(
    req.params.id,
    { title, content, date },
    { new: true, runValidators: true }
  );
  if (!diary) return res.status(404).json({ message: '일기를 찾을 수 없습니다.' });
  res.json(diary);
});

// Delete: 일기 삭제
router.delete('/:id', async (req, res) => {
  const diary = await Diary.findByIdAndDelete(req.params.id);
  if (!diary) return res.status(404).json({ message: '일기를 찾을 수 없습니다.' });
  res.json({ message: '삭제되었습니다.' });
});

module.exports = router;
