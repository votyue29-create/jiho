# 📔 일기장 (Diary App)

Express + MongoDB(Mongoose) + Vercel 로 만든 일기장 CRUD 웹앱

## 기술 스택
- Framework: Express
- DB: MongoDB Atlas (Mongoose)
- Deploy: Vercel
- Frontend: HTML + Vanilla JS (fetch API)

## 프로젝트 구조
```
diary/
├── api/index.js        # Vercel 서버리스 진입점 (app.js를 export)
├── app.js              # Express 앱 설정, 미들웨어, 라우터 연결
├── server.js           # 로컬 실행용 (app.listen)
├── db.js               # MongoDB 연결 (환경변수 MONGODB_URI 사용, 연결 캐시)
├── models/Diary.js     # 일기 스키마 (title, content, date, timestamps)
├── routes/diaries.js   # CRUD REST API
├── public/             # 프론트엔드 (index.html, main.js)
├── vercel.json         # /api/* 요청을 Express 함수로 연결
├── .env.example        # 환경변수 예시 (실제 값 없음)
└── .gitignore          # .env, node_modules 제외
```

## API
| 기능 | Method | URL |
|---|---|---|
| 리스트 | GET | /api/diaries |
| 상세 | GET | /api/diaries/:id |
| 쓰기 | POST | /api/diaries |
| 수정 | PUT | /api/diaries/:id |
| 삭제 | DELETE | /api/diaries/:id |

## 보안
DB 주소는 소스코드에 넣지 않고 환경변수 `MONGODB_URI`로만 받습니다.
로컬은 `.env`(gitignore 처리), 배포는 Vercel 환경변수에 설정합니다.

## 로컬 실행
```
npm install
cp .env.example .env   # .env 안에 실제 MONGODB_URI 입력
npm start              # http://localhost:3000
```
