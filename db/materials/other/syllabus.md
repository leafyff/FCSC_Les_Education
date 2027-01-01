---
title: Силабус 2027. Основи Проєктування Баз Даних та Баз Знань
---
### 1. Базові відомості
Всього:
- 14 лекцій
- 14 практичних занять, на яких задається 5 лабораторних робіт та проєкт
	- З них 3 резервні (№11, 12 та 13): на них переносяться теми, пропущені через повітряні тривоги
- 1 колоквіум - єдина перевірка теорії на практичних заняттях
- 100 балів за семестрове оцінювання: 70 балів за практичні заняття та 30 балів за контрольні роботи лектора

#### 1.1 Оцінювання та терміни

| Робота                                         |  Бали   | Видається на занятті | Здається до заняття |
| ---------------------------------------------- | :-----: | :------------------: | :-----------------: |
| Лабораторна робота №1                          |    5    |          №3          |         №5          |
| Лабораторна робота №2                          |   10    |          №7          |         №10         |
| Лабораторна робота №3                          |    5    |          №8          |         №12         |
| Лабораторна робота №4                          |    5    |          №9          |         №14         |
| Лабораторна робота №5                          |    5    |         №10          |         №14         |
| Колоквіум                                      |   20    |          -           |         №13         |
| Проєкт                                         |   20    |          №8          |         №14         |
| **Всього за практичні заняття**                | **70**  |                      |                     |
| Контрольні роботи лектора ($15 \cdot 2$)       |   30    |          -           |          -          |
| **Всього**                                     | **100** |                      |                     |
| Робота на парі (необов'язкова, додаткові бали) |  до 10  |          -           |          -          |

- За активну роботу на заняттях ставиться до 10 додаткових балів за семестр
- Додаткові бали збільшують загальну суму, але вона не може перевищувати 100: $\min(100, \text{практичні} + \text{контрольні} + \text{робота на парі})$

#### 1.2 Опис структури лабораторної роботи
- До кожної лабораторної роботи додається файл з описом завдання, розподілом балів, необхідною теорією та посиланнями на додаткові джерела
- Лабораторна робота складається лише з практичної частини. Вона оформлюється у звіт та здається у Google Classroom. Теорія до неї перевіряється на колоквіумі
- Лабораторні роботи №1-3 виконуються на одній базі даних: кожен студент отримує власний варіант сирих даних. Для лабораторної роботи №4 видається окремий набір документів
- Кожна частина роботи оцінюється окремо. За частково виконану частину ставиться частина балів
- Останній термін здачі всіх робіт - заняття №14
- При перевірці викладач може попросити пояснити будь-який фрагмент роботи (незрозумілі моменти, ухвалені рішення тощо). Фрагмент, який студент не може пояснити, не оцінюється
- **Використання ШІ**: дозволено, щоб розібратися в темі або знайти помилку, але не для створення готових розв'язків, коду та тексту звіту. **Будь-яке використання ШІ має бути задекларовано.**

#### 1.3 Колоквіум
- Проводиться один раз для кожного студента. Студент сам обирає зручне для нього заняття для здачі.
- Охоплює теми всіх занять, окрім реляційної алгебри.
- Складається з 10 запитань. 
- Користуватися ШІ на колоквіумі не можна
- Приклади запитань і відповідей:
	- =="Що таке атрибут сутності?"== - **Атрибут** (Attribute) - це властивість, яка описує деяку характеристику сутності
	- =="Що таке ERD?"== - **ERD** (Entity-Relationship Diagram) - діаграма, яка показує сутності, їхні атрибути та зв'язки між ними. Створюється перед впровадженням бази даних, щоб узгодити її структуру
	- =="Чим друга нормальна форма відрізняється від третьої?"== - 2НФ вимагає, щоб неключові атрибути залежали від усього складеного ключа, а не від його частини. 3НФ додатково забороняє транзитивні залежності, тобто залежність неключового атрибута від іншого неключового
	- =="Яка відмінність між WHERE та HAVING?"== - WHERE відбирає рядки до групування, HAVING відбирає групи після нього, тому в HAVING можна використовувати агрегатні функції


---
<div style="page-break-after: always;"></div>

### 2. Програма курсу (Практичні заняття)
Повний матеріал усіх тем є у файлах практичних занять. Пункти "на самоопрацювання" на занятті не розглядаються, студент опрацьовує їх за файлом

#### 2.1 Практичне заняття №1: Вступ та основні поняття
- Коротко про курс: система оцінювання, лабораторні роботи, колоквіум, проєкт, терміни здачі, правила використання ШІ
- Визначення основ: База Даних, База Знань, Система Керування Базами Даних, предметна область, сутність, атрибут, типи баз даних
- Моделі даних: ієрархічна, мережева, реляційна
- Реляційна модель: відношення, кортеж (запис), поле, домен, схема, тіло, значення, контейнер. Ключі: суперключ, потенційний, первинний, вторинний, складений, зовнішній
- Різниця між СКБД (PostgreSQL) та клієнтом, через який з нею працюють (pgAdmin 4, DBeaver)
- Демонстрація: встановлення PostgreSQL, підключення клієнта, схеми бази даних (`public`), імпорт .csv файлу, приклад бази знань


#### 2.2 Практичне заняття №2: Моделювання даних
- Типи даних у PostgreSQL та їх вибір: INTEGER, BIGINT, NUMERIC, DOUBLE PRECISION, CHAR, VARCHAR, TEXT, DATE, TIME, TIMESTAMP, TIMESTAMPTZ, BOOLEAN, UUID
- Діаграми моделей: **ERD** (Entity-Relationship Diagram), **EERD** (Enhanced Entity-Relationship Diagram), **UML** (Unified Modeling Language, діаграма класів), **RSD** (Relational Schema Diagram)
- Логічна та фізична ERD. Можливості EERD: спеціалізація та узагальнення, підкласи та надкласи
- Клас та екземпляр класу в UML, їх відповідність типу сутності та сутності
- Нотації: Чена та Crow's Foot. Оглядово: Barker's Notation, Bachman Notation
- Типи сутностей, атрибутів та зв'язків: сильна, слабка (з частковим ключем) та асоціативна сутність; однозначний, багатозначний та похідний атрибут; 1-1, 1-N, N-M, сильний та слабкий зв'язок, обов'язкова та необов'язкова участь
- Перехід від ERD до таблиць: зовнішні ключі, проміжна таблиця для зв'язку N-M

#### 2.3 Практичне заняття №3: Реляційна алгебра
- Основні операції: вибірка $\sigma$, проєкція $\pi$, перейменування $\rho$, об'єднання $\cup$, різниця $-$, декартів добуток $\times$
- Похідні операції: перетин $\cap$, з'єднання $\bowtie$, ділення $\div$
- Розширені операції: зовнішні з'єднання, групування та агрегація $\gamma$
- Дерево запиту та рівносильні перетворення виразів
- Відповідність операцій командам SQL. Чим відношення (множина) відрізняється від таблиці SQL з дублікатами
- Різниця між реляційною алгеброю та реляційним численням
- Розв'язання задач: запис запиту виразом реляційної алгебри та його перевірка у RelaX
- Основні теореми БД
- Представлення лабораторної роботи №1

#### 2.4 Практичне заняття №4: Основи SQL
- SQL як декларативна мова, діалекти SQL. Групи команд: DDL, DML, DCL, TCL
- Створення та зміна структури: CREATE TABLE, ALTER TABLE, DROP TABLE, автонумерація (GENERATED ALWAYS AS IDENTITY)
- Обмеження цілісності: PRIMARY KEY, FOREIGN KEY (ON DELETE, ON UPDATE), UNIQUE, NOT NULL, CHECK, DEFAULT
- Зміна даних: INSERT INTO, UPDATE SET, DELETE FROM, TRUNCATE
- Вибірка: SELECT, AS, DISTINCT, WHERE, AND, OR, NOT, IN, BETWEEN, LIKE, ILIKE, CASE WHEN, ORDER BY, LIMIT, OFFSET
- Агрегація: COUNT, SUM, AVG, MIN, MAX, CORR, GROUP BY, HAVING
- NULL: IS NULL, COALESCE, NULLIF, вплив NULL на умови та агрегатні функції

#### 2.5 Практичне заняття №5: SQL для кількох таблиць
- З'єднання: INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN, CROSS JOIN, SELF JOIN
- Операції над множинами: UNION, UNION ALL, INTERSECT, EXCEPT
- Вкладені запити: IN, ANY, ALL, EXISTS, NOT EXISTS
- Перетворення типів (CAST), округлення (ROUND), робота з рядками та датами
- Швидкість запитів: індекси, перегляд плану запиту (EXPLAIN ANALYZE)
- **На самоопрацювання**: просунутий SQL - WITH (CTEs), віконні функції (OVER, PARTITION BY, ROW_NUMBER(), RANK(), DENSE_RANK(), LAG(), LEAD()).

#### 2.6 Практичне заняття №6: Нормалізація
- Надлишковість даних, аномалії вставлення, оновлення та видалення
- Функціональні, часткові, транзитивні та багатозначні залежності, пошук потенційних ключів
- Нормальні форми: 0НФ, 1НФ, 2НФ, 3НФ, 3.5НФ (БКНФ), 4НФ. Оглядово: 5НФ, 6НФ
- Декомпозиція без втрат та збереження залежностей


#### 2.7 Практичне заняття №7: Шари даних та хмарні сервіси
- Medallion Architecture: bronze layer (сирі дані), silver layer (очищені та нормалізовані дані), gold layer (дані для аналітики)
- Очищення даних: дублікати, пропуски, пошкоджені записи, єдині формати та одиниці вимірювання
- Побудова gold layer: VIEW, MATERIALIZED VIEW, зіркова схема, Data Mart, маскування персональних даних
- Різниця між структурованими, напівструктурованими та неструктурованими даними: схема, формати файлів, де зберігаються
- Сховища даних: Data Warehouse, Data Lake, Data Lakehouse
- Хмарні сервіси (IaaS, PaaS, FaaS, DaaS), різниця між Data Engineering, Data Extraction, Data Mining, Data Processing, Data Science
- **Конвеєр даних** (Data Pipeline) - це послідовність автоматичних кроків, які забирають дані з джерел, перетворюють їх та записують у сховище. Наприклад: завантажити сирі дані, очистити їх, оновити дата-март
- Оркестрація конвеєрів даних: Apache Airflow (DAG як опис конвеєра, задачі та залежності між ними, запуск за розкладом). Знадобиться для проєкту
- Представлення лабораторної роботи №2

#### 2.8 Практичне заняття №8: Транзакції, адміністрування та ORM
- Транзакції: BEGIN, COMMIT, ROLLBACK, властивості ACID
- `psql`: підключення (сервер, порт, база даних, користувач), основні команди, виконання SQL з файлів
- Ролі та права доступу: CREATE ROLE, GRANT, REVOKE
- Підключення до БД з Python (psycopg 3): з'єднання, курсори, параметризовані запити та захист від SQL-ін'єкцій
- **ORM** (Object-Relational Mapping) на прикладі SQLAlchemy: моделі, зв'язки, сесії, запити
- Представлення лабораторної роботи №3
- Представлення проєкту
- **На самоопрацювання**:
	- Для лабораторної роботи №3: резервне копіювання (`pg_dump`, `pg_dumpall`, `pg_restore`), логування, зберігання паролів поза кодом
	- Для проєкту: повторення Docker (образ, контейнер, том, `docker compose`)
	- Транзакції: SAVEPOINT, autocommit, рівні ізоляції, блокування
	- Адміністрування: членство в ролях, VACUUM, ANALYZE, autovacuum, моніторинг сесій та блокувань (`pg_stat_activity`, `pg_locks`, `pg_cancel_backend()`, `pg_terminate_backend()`)

#### 2.9 Практичне заняття №9: Нереляційні бази даних
- Види NoSQL баз даних, робота з напівструктурованими та неструктурованими даними
- MongoDB: документ, колекція, JSON, BSON. YAML для конфігурацій
- Проєктування документів: вкладення або посилання
- CRUD-операції, aggregation pipeline, індекси
- Представлення лабораторної роботи №4

#### 2.10 Практичне заняття №10: Бази знань
- Чим база знань відрізняється від бази даних
- Особиста база знань: упорядкування нотаток у Obsidian або Evernote
- RDF-трійки, графи знань, онтології (RDFS, OWL), логічне виведення
- SPARQL на прикладі Wikidata
- Представлення лабораторної роботи №5

#### 2.11 Практичне заняття №11: Резервне
- Теми занять, пропущених через повітряні тривоги
- Якщо пропусків немає: запитання щодо лабораторних робіт та проєкту, колоквіум для охочих

#### 2.12 Практичне заняття №12: Резервне
- Теми занять, пропущених через повітряні тривоги
- Колоквіум для тих, хто ще його не склав.
- Захист проєктів

#### 2.13 Практичне заняття №13: Резервне
- Теми занять, пропущених через повітряні тривоги
- Колоквіум для тих, хто ще його не склав.
- Захист проєктів

#### 2.14 Практичне заняття №14: Захист проєктів
- Колоквіум для тих, хто ще його не склав.
- Захист проєктів
- Підбиття підсумків семестру


---
<div style="page-break-after: always;"></div>

### 3. Описи лабораторних робіт та проєкту

#### 3.1 Лабораторна робота №1 - Основи первинної обробки БД
- Встановлення PostgreSQL та клієнта для роботи з нею: pgAdmin 4 або DBeaver
- Завантаження виданої бази даних. Дані в ній сирі: ненормалізовані, з дублікатами, пропусками та різними форматами
- Вибір типу даних для кожного стовпця з поясненням (окрема задача)
	- Якщо потрібний тип не підходить через пошкоджені значення, стовпець завантажується як TEXT, а у звіті вказується тип, який він матиме після очищення
- Демонстрація статистики бази даних із застосунку: розмір таблиць, кількість рядків, частка порожніх значень (у pgAdmin для цього є вкладка Statistics)
- Створення EERD для предметної області власної БД
	- Мають бути продемонстровані всі типи зв'язку: 1-1, 1-N, N-M, сильний зв'язок, слабкий зв'язок
- Створення RSD на основі EERD: таблиці, стовпці з типами даних, первинні та зовнішні ключі. Схему можна побудувати у pgAdmin або DBeaver
- Запис 3 запитів до таблиць з RSD виразами реляційної алгебри. Разом вони мають містити вибірку, проєкцію та з'єднання
	- Наприклад, "Назви книг, виданих після 2020 року": $\pi_{title}(\sigma_{year > 2020}(Book))$
- **Розподіл балів**:
	- 1 бал - EERD
	- 1 бал - RSD
	- 1 бал - доцільно обрані типи даних
	- 1 бал - статистика бази даних із застосунку
	- 1 бал - запити реляційною алгеброю

#### 3.2 Лабораторна робота №2 - SQL та нормалізація
- Робота продовжується з базою даних з лабораторної роботи №1. Її сирі дані є bronze layer
- **Очищення**: видалення дублікатів та пошкоджених записів, обробка пропусків, приведення даних до одного формату. Для кожного кроку вказується, скільки рядків змінено або видалено
- **Silver layer**: нормалізація всіх таблиць до 4НФ, додавання первинних та зовнішніх ключів, порівняння нової схеми з RSD з лабораторної роботи №1
- **Gold layer**: створення дата-мартів
- **Нормальні форми**: визначити, в якій нормальній формі перебуває кожна таблиця silver layer та gold layer, і обґрунтувати це через ключі та залежності
- **Запитання по БД**: для кожної бази даних задано ряд запитань та задач (обробити дані, обчислити метрики, змінити структуру). Відповіді даються за допомогою SQL-запитів до отриманих шарів
	- Наприклад, для бази даних з інформацією про працівників компанії:
		- "Покажи 5 працівників, які отримують найвищу зарплату"
		- "Виведи працівників, їхні посади та зарплати, а також середню зарплату для кожної посади"
		- "Покажи працівників, які отримують більше, ніж у середньому в їхньому відділі"
- **Розподіл балів**:
	- 1 бал - очищення сирої БД
	- 3 бали - нормалізація всіх таблиць, утворення silver layer
	- 1 бал - утворення gold layer
	- 2 бали - визначення та обґрунтування нормальних форм silver layer та gold layer
	- 3 бали - відповіді на запитання по БД

#### 3.3 Лабораторна робота №3 - Адміністрування та ORM
- Базу даних з лабораторної роботи №2 необхідно обробити двома способами, не використовуючи pgAdmin та DBeaver
- **Консоль**:
	- Підключення через `psql` (`psql -U postgres -d mydb -h localhost -p 5432`), виконання SQL-запитів, введених вручну та з файлів
	- Створення ролі з обмеженими правами, скасування змін у транзакції, резервне копіювання
	- Консольна програма мовою Python, яка відображає та змінює базу даних і має набір стандартних запитів (Наприклад, `SELECT * FROM t`)
- **ORM**: опис таблиць та зв'язків класами, додавання, зміна та видалення даних, запити зі з'єднаннями та агрегацією
- Відповіді на задані запитання обома способами. Порівняння власного SQL з тим, який створив ORM
- З'єднання з базою даних має бути захищеним: параметризовані запити, пароль не зберігається в коді та звіті, всі дії логуються
- **Розподіл балів**:
	- 2 бали - адміністрування БД з консолі
	- 3 бали - обробка БД через ORM

#### 3.4 Лабораторна робота №4 - Обробка NoSQL в MongoDB
- Видається окремий набір сирих документів у форматі JSON
- **Очищення**: видалення дублікатів та пошкоджених записів, приведення документів до єдиної структури, типів та форматів. Необхідно обґрунтувати, які дані вкладені в документ, а які винесені в окрему колекцію
- **Обробка**: CRUD-операції, створення індексів
- **Аналітика**: відповіді на задані запитання за допомогою aggregation pipeline, подібно до лабораторної роботи №2
- **Розподіл балів**:
	- 3 бали - очищення та обробка JSON-файлів
	- 2 бали - аналітика за наданими файлами

#### 3.5 Лабораторна робота №5 - Бази знань
- Робота виконується у браузері з відкритою базою знань [Wikidata](https://www.wikidata.org), встановлювати нічого не потрібно
- **Граф знань**: обрати 5 об'єктів з предметної області власної БД, які є у Wikidata (наприклад, міста, компанії, книги), та записати про них 10 фактів у вигляді RDF-трійок з Q- та P-кодами. За трійками намалювати граф
	- Наприклад, "Київ - країна - Україна": `wd:Q1899 wdt:P17 wd:Q212`
- **SPARQL**: написати у [Wikidata Query Service](https://query.wikidata.org) 3 запити, які знаходять про ці об'єкти дані, відсутні у власній БД (наприклад, населення міста або засновника компанії)
- **Логічне виведення**: виконати один запит лише для прямого класу (`wdt:P31`) та з урахуванням підкласів (`wdt:P31/wdt:P279*`), порівняти кількість результатів і пояснити різницю
	- Клас має бути вузьким (наприклад, міста, банки чи університети України): для широкого класу, як-от усі компанії, запит може не встигнути виконатися
- **Розподіл балів**:
	- 2 бали - граф знань
	- 2 бали - SPARQL-запити
	- 1 бал - логічне виведення

#### 3.6 Проєкт
- Студент виконує умовне замовлення: розробляє цілий застосунок зі своїм функціоналом, всередині якого працює база даних або база знань
- Викладач надає повне технічне завдання з розподілом балів, студент його реалізує
	- Наприклад, сайт для бібліотеки, на якому користувачі додають авторів, книги тощо
- Застосунок має запускатися через Docker
- Здаються код, схема бази даних та інструкція із запуску. На захисті студент демонструє роботу застосунку та пояснює свої рішення
- Проєкт здається в 2 етапи:
	- Спочатку студент завантажує проєкт у GitHub та надає викладачу посилання на нього
	- Викладач оцінює якість виконання задачі до 15 балів
	- Після цього на парі студент має презентувати свій проєкт та пояснити його роботу, що було зроблено та як він розуміє його роботу. Виступ оцінюється в 5 балів.
- За ініціативність та надбудови викладач може дати додаткові бали (наприклад, за роботу з надвеликим масивом даних, використання окремих спеціалізованих баз даних, як DuckDB,  або ж реалізація невказаного функціоналу, який би органічно вписувався в застосунок)


---
<div style="page-break-after: always;"></div>

### 4. Корисні посилання для використання у навчальних цілях:

- **Моделювання та теорія**:
	- [ER Diagram Symbols and Notations](https://www.edrawsoft.com/er-diagram-symbols.html)
	- [Основи реляційної алгебри](https://elib.lntu.edu.ua/sites/default/files/elib_upload/%D0%95%D0%9D%D0%9F_%D0%A1%D0%B0%D0%B2%D0%B0%D1%80%D0%B8%D0%BD_%D0%9B%D0%B5%D0%BF%D0%BA%D0%B8%D0%B9/teoretic/lec7.html)
	- [RelaX - калькулятор реляційної алгебри](https://dbis-uibk.github.io/relax/)
	- [Нормалізація даних](https://web.archive.org/web/20081219151705/http://www.datamodel.org/NormalizationRules.html)
	- [Medallion Architecture](https://www.databricks.com/blog/what-is-medallion-architecture)
	- [MRCET DB Course](https://mrcet.com/downloads/digital_notes/ECE/III%20Year/DATABASE%20MANAGEMENT%20SYSTEMS.pdf)
- **SQL та PostgreSQL**:
	- [SQL Guide](https://www.w3schools.com/sql/)
	- [Документація PostgreSQL](https://www.postgresql.org/docs/current/)
	- [Типи даних у PostgreSQL](https://www.postgresql.org/docs/current/datatype.html)
	- [psql](https://www.postgresql.org/docs/current/app-psql.html)
- **Просунутий SQL (на самоопрацювання)**:
	- [WITH Queries (CTEs)](https://www.postgresql.org/docs/current/queries-with.html)
	- [Window Functions: пояснення](https://www.postgresql.org/docs/current/tutorial-window.html)
	- [Window Functions: перелік функцій](https://www.postgresql.org/docs/current/functions-window.html)
- **Python, ORM, Docker**:
	- [Документація psycopg 3](https://www.psycopg.org/psycopg3/docs/)
	- [SQLAlchemy ORM Quick Start](https://docs.sqlalchemy.org/en/20/orm/quickstart.html)
	- [Docker Compose Quickstart](https://docs.docker.com/compose/gettingstarted/)
- **NoSQL та бази знань**:
	- [Документація MongoDB](https://www.mongodb.com/docs/manual/)
	- [Проєктування документів у MongoDB](https://www.mongodb.com/docs/manual/data-modeling/)
	- [RDF Primer](https://www.w3.org/TR/rdf11-primer/)
	- [SPARQL Tutorial (Wikidata)](https://www.wikidata.org/wiki/Wikidata:SPARQL_tutorial)

---
<div style="page-break-after: always;"></div>


### 5. References
Програму було складено за:
- Програми інших визнаних курсів:
	- [SoftServe](https://career.softserveinc.com/en-us/technology/course/database-fundamentals)
	- [Malla Reddy College of Engineering & Technology](https://mrcet.com/downloads/digital_notes/ECE/III%20Year/DATABASE%20MANAGEMENT%20SYSTEMS.pdf)
	- [Oracle Academy](https://academy.oracle.com/pages/coursedescription/Oracle%20Academy%20Database%20Foundations%20Course%20Description.pdf)




#### Додатки:
###### 5.1 Програма SoftServe:
- Relational Database Basic
- Keys. Relations. SQL Data Types
- Accessing Data: simple SELECT statement
- Creating simple reports
- SELECT Statement: Working with Multiple Tables
- Advanced Data Selection: Aggregate Functions
- SQL Subqueries
- Database Design. Building a Simple Database Structure
- Database Objects’ Management
- Manipulating Database Data. Specifying Values
- Views: Creating, Usage and Deleting
- DB Administration. Transactions
- Creating the Stored Procedures
- NoSQL, MongoDB

###### 5.2 Програма Malla Reddy College of Engineering & Technology:

- **MODULE I:**
		Data base System Applications, Purpose of Database Systems, View of Data – Data Abstraction – Instances and Schemas – data Models – the ER Model – Relational Model – Other Models – Database Languages – DDL – DML – database Access for applications Programs – data base Users and Administrator – Transaction Management – data base Architecture – Storage Manager – the Query Processor Data base design and ER diagrams – ER Model - Entities, Attributes and Entity sets – Relationships and Relationship sets – ER Design Issues – Concept Design – Conceptual Design for University Enterprise. Introduction to the Relational Model – Structure – Database Schema, Keys – Schema Diagrams
- **MODULE II:**
		Relational Query Languages, Relational Operations.Relational Algebra – Selection and projection set operations – renaming – Joins – Division –Examples of Algebra overviews – Relational calculus – Tuple relational Calculus – Domain relational calculus. Overview of the SQL Query Language – Basic Structure of SQL Queries, Set Operations, Aggregate Functions – GROUPBY – HAVING, Nested Sub queries, Views, Triggers.
- **MODULE III:**
		Normalization – Introduction, Non loss decomposition and functional dependencies, First, Second, and third normal forms – dependency preservation, Boyee/Codd normal form. Higher Normal Forms - Introduction, Multi-valued dependencies and Fourth normal form, Join dependencies and Fifth normal form
- **MODULE IV:**
		Transaction Concept- Transaction State- Implementation of Atomicity and Durability – Concurrent – Executions – Serializability- Recoverability – Implementation of Isolation – Testing for serializability- Lock –Based Protocols – Timestamp Based Protocols- Validation- Based Protocols – Multiple Granularity. Recovery and Atomicity – Log – Based Recovery – Recovery with Concurrent Transactions – Buffer Management – Failure with loss of nonvolatile storage-Advance Recovery systems- Remote Backup systems.
- **MODULE V:**
		File organization:– File organization – various kinds of indexes. Query Processing – Measures of query cost - Selection operation – Projection operation, - Join operation – set operation and aggregate operation – Relational Query Optimization – Transacting SQL queries – Estimating the cost – Equivalence Rules

###### 5.3 Програма Oracle Academy:

- **Introduction**
	• Introduction to the Course
	• Introduction to Databases
	• Types of Database Models
	• Business Requirements
- **Databases and Data Modeling**
	• Relational Databases
	• Conceptual and Physical Data Models
	• Entities and Attributes
	• Unique Identifiers
	• Relationships
	• Entity Relationship Modeling (ERDs)
- **Refining the Data Model**
	• More with Relationships
	• Tracking Data Changes
	• Normalization and Business Rules
	• Data Modeling Terminology and Mapping
- **Oracle SQL Developer Data Modeler**
	• Oracle SQL Developer Data Modeler
	• Convert a Logical Model to a Relational Model
- **Mapping to the Physical Model**
	• Mapping Entities and Attributes
	• Mapping Primary and Foreign Keys
- **Introduction to SQL**
	• Introduction to Oracle Application Express
	• Structured Query Language (SQL)
	• Data Definition Language (DDL)
	• Data Manipulation Language (DML)
	• Transaction Control Language (TCL)
	• Retrieving Data Using SELECT
	• Restricting Data Using WHERE
	• Sorting Data Using ORDER BY
	• Joining Tables Using JOIN
