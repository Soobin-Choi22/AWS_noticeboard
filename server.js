const express = require('express');
const mysql = require('mysql2');
const app = express();

// 1. DB 연결 (비밀번호 꼭 확인!)
const db = mysql.createConnection({
    host: 'localhost', // AWS 배포시에는 RDS 엔드포인트나 localhost 사용
    user: 'root',
    password: '1234',  // 본인 비번 변경 필수
    database: 'portfolio_db'
});

db.connect((err) => {
    if (err) {
        console.error('DB 연결 실패:', err);
        return;
    }
    console.log('MySQL Connected...');
});

app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.static('public')); // CSS, 이미지 등 정적 파일
app.use(express.urlencoded({ extended: true }));

// 2. 메인 화면 (자기소개 + 프로젝트 목록)
app.get('/', (req, res) => {
    db.query('SELECT * FROM projects ORDER BY id DESC', (err, results) => {
        if (err) throw err;
        res.render('index', { projects: results });
    });
});

// 3. 프로젝트 추가 페이지 (관리자용)
app.get('/add', (req, res) => {
    res.render('add');
});

// 4. 프로젝트 DB 저장
app.post('/add', (req, res) => {
    const { title, description, tech_stack, github_link } = req.body;
    db.query('INSERT INTO projects (title, description, tech_stack, github_link, created_at) VALUES (?, ?, ?, ?, NOW())', 
    [title, description, tech_stack, github_link], (err) => {
        if (err) throw err;
        res.redirect('/');
    });
});

app.listen(80, () => { // AWS에서는 보통 80번 포트 사용 (또는 3000)
    console.log('Server started on port 80');
});