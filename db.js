const mongoose = require('mongoose');

// 서버리스(Vercel) 환경에서 요청마다 새로 연결하지 않도록 연결을 캐시
let cached = global._mongoose || (global._mongoose = { conn: null, promise: null });

async function connectDB() {
  if (cached.conn) return cached.conn;
  const uri = process.env.MONGODB_URI; // DB 주소는 환경변수에서만 읽음 (소스코드에 없음)
  if (!uri) throw new Error('MONGODB_URI 환경변수가 설정되지 않았습니다.');
  if (!cached.promise) cached.promise = mongoose.connect(uri).then((m) => m);
  cached.conn = await cached.promise;
  return cached.conn;
}

module.exports = connectDB;
