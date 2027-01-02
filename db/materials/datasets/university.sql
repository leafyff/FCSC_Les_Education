-- Навчальна база "Університет" для практичних занять. Усі люди, дати та бали вигадані.
-- Створіть базу university, підключіться до неї та виконайте весь файл.
-- Файл можна виконати ще раз: він видаляє ці сім таблиць і створює їх знову з початковими даними.

DROP TABLE IF EXISTS submissions, enrollments, labs, student_cards, students, disciplines, teachers;

CREATE TABLE teachers (
    teacher_id INTEGER PRIMARY KEY,
    last_name  VARCHAR(50) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    birth_year SMALLINT
);
CREATE TABLE disciplines (
    discipline_id INTEGER PRIMARY KEY,
    title         VARCHAR(100) NOT NULL,
    credits       SMALLINT,
    teacher_id    INTEGER REFERENCES teachers
);
CREATE TABLE students (
    student_id INTEGER PRIMARY KEY,
    last_name  VARCHAR(50) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    birth_year SMALLINT
);
CREATE TABLE student_cards (
    card_no    VARCHAR(10) PRIMARY KEY,
    student_id INTEGER NOT NULL UNIQUE REFERENCES students,
    issued_on  DATE
);
CREATE TABLE labs (
    discipline_id INTEGER REFERENCES disciplines,
    lab_no        SMALLINT,
    max_score     SMALLINT,
    PRIMARY KEY (discipline_id, lab_no)
);
CREATE TABLE enrollments (
    student_id    INTEGER REFERENCES students,
    discipline_id INTEGER REFERENCES disciplines,
    PRIMARY KEY (student_id, discipline_id)
);
CREATE TABLE submissions (
    submission_id INTEGER PRIMARY KEY,
    student_id    INTEGER NOT NULL REFERENCES students,
    discipline_id INTEGER NOT NULL,
    lab_no        SMALLINT NOT NULL,
    submitted_at  TIMESTAMPTZ,
    graded_at     TIMESTAMPTZ,
    score         SMALLINT,
    FOREIGN KEY (discipline_id, lab_no) REFERENCES labs
);

INSERT INTO teachers VALUES
    (1, 'Яструб', 'Марко', 1984), (2, 'Вербова', 'Олена', 1975), (3, 'Барвінок', 'Тарас', 1990);
INSERT INTO disciplines VALUES
    (1, 'Бази даних', 5, 1), (2, 'Лінійна алгебра', 4, 2), (3, 'Дискретна математика', 4, 2),
    (4, 'Диференціальні рівняння', 5, 3), (5, 'Комп''ютерні мережі', 3, 1);
INSERT INTO students VALUES
    (1, 'Ткач', 'Дарина', 2007), (2, 'Гнатюк', 'Остап', 2006), (3, 'Ткач', 'Дарина', 2007),
    (4, 'Журба', 'Назар', 2008), (5, 'Мороз', 'Софія', 2007);
INSERT INTO student_cards VALUES
    ('0000417', 1, '2025-09-01'), ('0000093', 2, '2024-09-02'), ('0000512', 3, '2025-09-01'),
    ('0000388', 4, '2025-09-01'), ('0000265', 5, '2025-09-01');
INSERT INTO labs VALUES
    (1, 1, 5), (1, 2, 10), (3, 1, 10), (5, 1, 10);
INSERT INTO enrollments VALUES
    (1, 1), (1, 5), (2, 5), (3, 1), (4, 2), (5, 3);
INSERT INTO submissions VALUES
    (1, 1, 1, 1, '2026-10-05 10:20', '2026-10-07 16:05', 5),
    (2, 2, 5, 1, '2026-10-12 12:45', NULL, NULL),
    (3, 1, 1, 2, NULL, '2026-10-20 11:30', 0);
