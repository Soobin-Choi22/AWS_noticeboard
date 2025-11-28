CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

CREATE TABLE projects (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,          -- 프로젝트 제목
    description TEXT,                     -- 프로젝트 설명
    tech_stack VARCHAR(200),              -- 사용 기술 (예: Node.js, MySQL)
    github_link VARCHAR(255),             -- 깃허브 주소
    created_at DATE,                      -- 프로젝트 진행 기간
    img_url VARCHAR(255)                  -- 이미지 경로 (선택사항)
);

-- 예시 데이터 (테스트용)
INSERT INTO projects (title, description, tech_stack, created_at) 
VALUES ('게시판 만들기', 'Node.js와 MySQL을 이용한 게시판 과제입니다.', 'Node.js, Express, MySQL', '2025-11-28');