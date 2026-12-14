require('dotenv').config(); // 로컬에서는 .env 파일에서 환경변수 읽기
const express = require('express');
const path = require('path');
const connectDB = require('./db');
const diaryRoutes = require('./routes/diaries');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // 로컬 실행용 정적 파일

// 모든 API 요청 전에 DB 연결 보장
app.use('/api', async (req, res, next) => {
  try { await connectDB(); next(); } catch (err) { next(err); }
});

app.use('/api/diaries', diaryRoutes);

// 에러 처리
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.name === 'CastError' || err.name === 'ValidationError' ? 400 : 500;
  res.status(status).json({ message: err.message || '서버 오류' });
});

module.exports = app;
