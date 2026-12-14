// 로컬 개발용 서버 (Vercel에서는 api/index.js 사용)
const app = require('./app');
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
