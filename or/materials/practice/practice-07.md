**Транспортна задача (ТЗ)** - задача лінійного програмування про найдешевший план перевезення однорідного вантажу від постачальників до споживачів. Завдяки особливій структурі її розв'язують не симплекс-таблицями, а простою арифметикою в одній таблиці.
**Постачальник (пункт відправлення)** $P_{i}$ - пункт, у якому зосереджено $a_{i}$ одиниць вантажу (склад, завод, ферма, кар'єр).
**Споживач (пункт призначення)** $Q_{j}$ - пункт, якому потрібно $b_{j}$ одиниць вантажу (магазин, будмайданчик, завод-переробник).
**Тариф** $c_{ij}$ - вартість перевезення одиниці вантажу від $P_{i}$ до $Q_{j}$.
**План перевезень** $X = (x_{ij})_{m \times n}$ - набір обсягів перевезень: $x_{ij}$ - скільки одиниць везуть маршрутом $P_{i} \to Q_{j}$.
**Транспортна таблиця** - таблиця, у якій рядки відповідають постачальникам, стовпці - споживачам, а в кожній клітинці зібрано всі дані про один маршрут.
**Закрита (збалансована) ТЗ** - задача, у якій сумарні запаси дорівнюють сумарним потребам: $\sum a_{i} = \sum b_{j}$. Інакше задачу називають **відкритою (незбалансованою)**.
**Цикл** - замкнена ламана, вершини якої лежать у клітинках таблиці, а ланки по черзі йдуть уздовж рядка та уздовж стовпця.
**Опорний план** - допустимий план, заповнені клітинки якого не утворюють жодного циклу. **Невироджений** опорний план має рівно $m+n-1$ додатних перевезень, **вироджений** - менше.
**Заповнена (базисна) клітинка** - клітинка, що входить до опорного плану (зазвичай з додатним обсягом; у виродженому плані - і з нулем). Решта клітинок - **вільні (порожні)**.
**Потенціали** $u_{i}$, $\nu_{j}$ - числа, приписані рядкам і стовпцям таблиці так, що для кожної заповненої клітинки виконується $\nu_{j} - u_{i} = c_{ij}$.
**Оцінка (потенціал) клітинки** $p_{ij} = \nu_{j} - u_{i} - c_{ij}$ - на скільки зменшаться витрати, якщо перевезти одиницю вантажу маршрутом $P_{i} \to Q_{j}$ (з відповідним перерозподілом по циклу).
**Фіктивний постачальник (споживач)** - додатковий рядок (стовпець), який вводять, щоб збалансувати відкриту задачу.
**Пропускна спроможність** $d_{ij}$ - найбільший обсяг, який можна перевезти маршрутом $P_{i} \to Q_{j}$.

Умовні позначення:

- $m$ - кількість постачальників (рядків) 
- $n$ - кількість споживачів (стовпців)
- $f(X) = \sum\limits_{i}\sum\limits_{j} c_{ij}x_{ij}$ - сумарна вартість перевезень (критерій);
- $X^{0}$ - початковий план, $X^{k}$ - план після $k$-ї ітерації, $X^{*}$ - оптимальний план
- $a_{i}'$, $b_{j}'$ - залишки запасів і потреб під час побудови плану
- $(P_{i}, Q_{j})$ - клітинка на перетині рядка $P_{i}$ і стовпця $Q_{j}$; у записах циклів - коротко $(i,j)$, наприклад $(3,1)^{+}$ замість $(P_{3}, Q_{1})^{+}$
- $\theta$ - обсяг вантажу, який переміщують по циклу
- $P_{i}^{\text{ф}}$, $Q_{j}^{\text{ф}}$ - фіктивні пункти

Кожна клітинка транспортної таблиці має однакову будову:

$$\large
\begin{array}{|c|}
\hline
\begin{array}{lcr} p_{ij} & \qquad & c_{ij} \\[6pt] d_{ij} & x_{ij} & \end{array} \\
\hline
\end{array}
$$

- зверху праворуч - тариф $c_{ij}$, тобто ціна перевезення
- зверху ліворуч - оцінка (потенціал клітинки) $p_{ij}$; для заповнених клітинок завжди $p_{ij} = 0$
- знизу посередині (**жирним**) - обсяг перевезення $x_{ij}$ за планом
- знизу ліворуч - пропускна спроможність $d_{ij}$ (лише в задачах з обмеженими пропускними спроможностями)
- праворуч від таблиці - стовпці $a_{i}$ та $u_{i}$, знизу - рядки $b_{j}$ та $\nu_{j}$; на перетині $a_{i}$ та $b_{j}$ - сумарний обсяг
- $+$ / $-$ біля обсягу - вершини циклу: куди додаємо $\theta$ і звідки забираємо
- $x^{*}$ - насичена клітинка, у якій $x_{ij} = d_{ij}$
- ${\color{red}{\text{Червоним}}}$ виділяємо те, на що треба звернути увагу (клітинку, що входить у план, знаки циклу, клітинку, що визначає $\theta$), ${\color{green}{\text{зеленим}}}$ - оптимальний план

---

### Що таке транспортна задача?

Є кілька складів із товаром і кілька магазинів, яким цей товар потрібен. Кожен маршрут «склад $\to$ магазин» має свою ціну перевезення одиниці товару. Як розвезти товар, щоб кожен магазин отримав замовлене, кожен склад віддав усе, що має, а сумарні витрати на перевезення були найменшими?

Це і є транспортна задача. Вона виникає не лише в логістиці:

- **розподіл продукції** - заводи $\to$ ринки збуту, електростанції $\to$ споживачі енергії;
- **розподіл замовлень** - між цехами з різною собівартістю (замість «перевезення» - «виготовлення»);
- **планування в часі** - виробництво в місяці $i$ для попиту місяця $j$
- **призначення** - працівників на роботи (окремий випадок ТЗ)

Ми вже формалізували одну таку задачу - Приклад 5 Практичного заняття 1 (кафе та гуртожитки). За своєю суттю це звичайна ЗЛП, і її можна розв'язати симплекс-методом. Виникає проблема обчислюваної спроможності: для $m$ постачальників і $n$ споживачів у ній $m \cdot n$ змінних: задача $10 \times 20$ дає $200$ змінних - симплекс-таблиці стають величезними. Натомість кожна змінна входить лише у **два** обмеження і завжди з коефіцієнтом $1$. Ця структура дає змогу замінити симплекс-таблицю однією транспортною таблицею, а всі обчислення звести до додавання й віднімання.

---

### Постановка задачі

#### Математична модель

Нехай $m$ постачальників мають запаси $a_{1}, \dots, a_{m}$, $n$ споживачів потребують $b_{1}, \dots, b_{n}$, а тарифи дорівнюють $c_{ij}$. Керовані змінні - обсяги перевезень $x_{ij}$. Закрита транспортна задача:

$$\Large
\begin{aligned}
&f(X) = \sum_{i=1}^{m}\sum_{j=1}^{n} c_{ij}x_{ij} \to \min \\
&\begin{cases}
\displaystyle\sum_{j=1}^{n} x_{ij} = a_{i}, \quad i = \overline{1,m} & (1) \\[6px]
\displaystyle\sum_{i=1}^{m} x_{ij} = b_{j}, \quad j = \overline{1,n} & (2) \\[6px]
x_{ij} \geq 0 & (3)
\end{cases} \\[6px]
&\sum_{i=1}^{m} a_{i} = \sum_{j=1}^{n} b_{j} \qquad\qquad\qquad\ \ (4)
\end{aligned}
$$

(1) з кожного постачальника вивозимо весь вантаж
(2) кожен споживач отримує рівно стільки, скільки потребує
(3) обсяги перевезень невід'ємні
(4) умова балансу: задача закрита

Умову балансу $\sum a_{i} = \sum b_{j}$ треба перевіряти **першою**: якщо вона порушена, задачу спочатку зводять до закритої (розділ «Незбалансовані задачі»).

#### Транспортна таблиця

Усі дані задачі записують в одну таблицю: рядки - постачальники, стовпці - споживачі, праворуч - запаси, знизу - потреби:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & \cdots & Q_{n} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize c_{11}} & & \phantom{\scriptsize c_{11}}\llap{{\scriptsize c_{11}}} \\ \phantom{\scriptsize c_{11}} & x_{11} & \phantom{\scriptsize c_{11}} \end{array} & \cdots & \begin{array}{lcr}\phantom{\scriptsize c_{11}} & & \phantom{\scriptsize c_{11}}\llap{{\scriptsize c_{1n}}} \\ \phantom{\scriptsize c_{11}} & x_{1n} & \phantom{\scriptsize c_{11}} \end{array} & a_{1} \\ \hline
\vdots & \vdots & \ddots & \vdots & \vdots \\ \hline
P_{m} & \begin{array}{lcr}\phantom{\scriptsize c_{11}} & & \phantom{\scriptsize c_{11}}\llap{{\scriptsize c_{m1}}} \\ \phantom{\scriptsize c_{11}} & x_{m1} & \phantom{\scriptsize c_{11}} \end{array} & \cdots & \begin{array}{lcr}\phantom{\scriptsize c_{11}} & & \phantom{\scriptsize c_{11}}\llap{{\scriptsize c_{mn}}} \\ \phantom{\scriptsize c_{11}} & x_{mn} & \phantom{\scriptsize c_{11}} \end{array} & a_{m} \\ \hline
b_{j} & b_{1} & \cdots & b_{n} & \sum a_{i} = \sum b_{j} \\ \hline
\end{array}
$$

Сума обсягів у кожному рядку має дорівнювати $a_{i}$, у кожному стовпці - $b_{j}$. Під час розв'язання до таблиці дописують стовпець $u_{i}$, рядок $\nu_{j}$ та оцінки $p_{ij}$.

#### Властивості транспортної задачі, що варто знати (без доведень)

1. **Існування.** Закрита ТЗ **завжди** має оптимальний план: допустима множина завжди непорожня і обмежена ($0 \leq x_{ij} \leq \min\{a_{i}; b_{j}\}$).
2. **Скільки клітинок заповнено.** Із $m+n$ рівнянь незалежних лише $m+n-1$ (сума всіх рядкових рівнянь збігається із сумою всіх стовпцевих). Тому базис містить $m+n-1$ змінних, і невироджений опорний план має **рівно $m+n-1$** заповнених клітинок.
3. **Цілочисельність.** Якщо всі $a_{i}$ та $b_{j}$ цілі, то всі методи цього заняття дають цілі плани, а серед оптимальних планів є цілий. Дробів у транспортній задачі не виникає.

#### Приклад 1. Формалізація

Мережа пекарень має три цехи $P_{1}, P_{2}, P_{3}$, які щоранку випікають відповідно $50$, $70$ і $60$ ящиків хліба. Хліб треба доставити в чотири супермаркети $Q_{1}, Q_{2}, Q_{3}, Q_{4}$, які замовили $40$, $20$, $80$ і $40$ ящиків. Вартість доставки одного ящика (грн):

|           | $Q_{1}$ | $Q_{2}$ | $Q_{3}$ | $Q_{4}$ |
| :-------: | :-----: | :-----: | :-----: | :-----: |
| $P_{1}$ |   $9$   |   $3$   |   $6$   |   $7$   |
| $P_{2}$ |   $6$   |   $5$   |   $4$   |   $3$   |
| $P_{3}$ |   $6$   |   $8$   |   $5$   |   $1$   |

Скласти математичну модель і транспортну таблицю.

**Розв'язання.**

*Крок 1. Баланс.* Запаси: $50+70+60 = 180$; потреби: $40+20+80+40 = 180$. Вони рівні, отже задача **закрита** (збалансована): додаткових перетворень не потрібно.

*Крок 2. Змінні.* $x_{ij}$ - кількість ящиків, які везуть із цеху $P_{i}$ у супермаркет $Q_{j}$, $i = \overline{1,3}$, $j = \overline{1,4}$ - усього $12$ змінних.

*Крок 3. Модель.*

$$\Large
\begin{aligned}
&f(X) = 9x_{11}+3x_{12}+6x_{13}+7x_{14} \\
&\qquad\ \ +\,6x_{21}+5x_{22}+4x_{23}+3x_{24} \\
&\qquad\ \ +\,6x_{31}+8x_{32}+5x_{33}+x_{34} \to \min \\
&\begin{cases}
x_{11}+x_{12}+x_{13}+x_{14} = 50 \\
x_{21}+x_{22}+x_{23}+x_{24} = 70 \\
x_{31}+x_{32}+x_{33}+x_{34} = 60 \\
x_{11}+x_{21}+x_{31} = 40 \\
x_{12}+x_{22}+x_{32} = 20 \\
x_{13}+x_{23}+x_{33} = 80 \\
x_{14}+x_{24}+x_{34} = 40 \\
x_{ij} \geq 0
\end{cases}
\end{aligned}
$$

*Крок 4. Транспортна таблиця.*

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 \\ \hline
\end{array}
$$

Опорний план цієї задачі має містити $m+n-1 = 3+4-1 = 6$ заповнених клітинок.

**Відповідь.** Модель і таблицю побудовано. Ця задача буде **наскрізною**: на ній ми порівняємо всі методи побудови початкового плану й доведемо її до оптимуму методом потенціалів.

---

### Методи побудови початкового опорного плану

#### Загальна схема

Усі методи цього розділу працюють за однією схемою «заповнити - викреслити». Відрізняються вони лише тим, **яку** клітинку заповнюють наступною.

1. Обрати клітинку $(i, j)$ серед невикреслених рядків і стовпців - за правилом конкретного методу.
2. Записати в неї **максимально можливий** обсяг: $x_{ij} = \min\{a_{i}'; b_{j}'\}$.
3. Зменшити залишки: $a_{i}' := a_{i}' - x_{ij}$, $b_{j}' := b_{j}' - x_{ij}$.
4. Викреслити рядок, якщо $a_{i}' = 0$, або стовпець, якщо $b_{j}' = 0$.
5. Повторювати, доки весь вантаж не розподілено.

**Опорність.** План є опорним тоді й лише тоді, коли його заповнені клітинки не утворюють циклу.

Кожен крок викреслює рівно одну лінію (останній - дві), а ліній $m+n$. Тому заповнених клітинок виходить рівно $m+n-1$, і вони не утворюють циклу - це **опорний план**.

**Обережно.** Якщо на проміжному кроці рядок і стовпець вичерпались **одночасно** ($a_{i}' = b_{j}' = 0$), викреслюємо лише **одну** лінію. Друга залишається з нульовим залишком, і наступна клітинка в ній отримає $x = 0$. Такий план вироджений - про нього окремий розділ нижче.

#### Метод північно-західного кута

**Правило вибору:** завжди заповнюємо **ліву верхню** («північно-західну») клітинку таблиці, що залишилась після викреслень. Після заповнення рухаємось **вниз**, якщо вичерпано рядок, або **праворуч**, якщо вичерпано стовпець.

Метод зовсім не дивиться на тарифи - тому він найпростіший, але план, як правило, дорогий.

#### Приклад 2. Метод північно-західного кута

Побудувати початковий план задачі з Прикладу 1 методом північно-західного кута.

**Розв'язання.**

Стартуємо з таблиці Прикладу 1 і заповнюємо по одній клітинці. Після кожного кроку праворуч і знизу записуємо залишки $a_{i}'$ і $b_{j}'$; викреслені рядки і стовпці - сірі, щойно заповнена клітинка - червона.

*Крок 1.* Північно-західна клітинка $(P_{1}, Q_{1})$: $x_{11} = \min\{50; 40\} = 40$. Вичерпано стовпець $Q_{1}$ - викреслюємо його і рухаємося праворуч.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 9}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{40}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 10 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j}' & {\color{gray}{0}} & 20 & 80 & 40 & 140 \\ \hline
\end{array}
$$

*Крок 2.* Північно-західна клітинка $(P_{1}, Q_{2})$: $x_{12} = \min\{10; 20\} = 10$. Вичерпано рядок $P_{1}$ - викреслюємо його і рухаємося вниз.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 9}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j}' & {\color{gray}{0}} & 10 & 80 & 40 & 130 \\ \hline
\end{array}
$$

*Крок 3.* Північно-західна клітинка $(P_{2}, Q_{2})$: $x_{22} = \min\{70; 10\} = 10$. Вичерпано стовпець $Q_{2}$ - викреслюємо його і рухаємося праворуч.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 9}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j}' & {\color{gray}{0}} & {\color{gray}{0}} & 80 & 40 & 120 \\ \hline
\end{array}
$$

*Крок 4.* Північно-західна клітинка $(P_{2}, Q_{3})$: $x_{23} = \min\{60; 80\} = 60$. Вичерпано рядок $P_{2}$ - викреслюємо його і рухаємося вниз.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 9}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{60}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j}' & {\color{gray}{0}} & {\color{gray}{0}} & 20 & 40 & 60 \\ \hline
\end{array}
$$

*Крок 5.* Північно-західна клітинка $(P_{3}, Q_{3})$: $x_{33} = \min\{60; 20\} = 20$. Вичерпано стовпець $Q_{3}$ - викреслюємо його і рухаємося праворуч.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 9}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \mathbf{60} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
b_{j}' & {\color{gray}{0}} & {\color{gray}{0}} & {\color{gray}{0}} & 40 & 40 \\ \hline
\end{array}
$$

*Крок 6.* Остання клітинка $(P_{3}, Q_{4})$: $x_{34} = \min\{40; 40\} = 40$. Вичерпано і рядок $P_{3}$, і стовпець $Q_{4}$ - весь вантаж розподілено:

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{60} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{40}}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 \\ \hline
\end{array}
$$

Заповнено $6 = m+n-1$ клітинок - план невироджений. Вартість:

$$\large
f(X^{0}) = 9 \cdot 40 + 3 \cdot 10 + 5 \cdot 10 + 4 \cdot 60 + 5 \cdot 20 + 1 \cdot 40 = 820
$$

**Підсумок кроків:**

| Крок | Клітинка | $x_{ij} = \min\{a_{i}'; b_{j}'\}$ | Залишки після кроку | Викреслюємо |
| :-: | :-: | :-: | :-: | :-: |
| 1 | $(P_{1}, Q_{1})$ | $\min\{50; 40\} = 40$ | $a_{1}' = 10$, $b_{1}' = 0$ | $Q_{1}$ |
| 2 | $(P_{1}, Q_{2})$ | $\min\{10; 20\} = 10$ | $a_{1}' = 0$, $b_{2}' = 10$ | $P_{1}$ |
| 3 | $(P_{2}, Q_{2})$ | $\min\{70; 10\} = 10$ | $a_{2}' = 60$, $b_{2}' = 0$ | $Q_{2}$ |
| 4 | $(P_{2}, Q_{3})$ | $\min\{60; 80\} = 60$ | $a_{2}' = 0$, $b_{3}' = 20$ | $P_{2}$ |
| 5 | $(P_{3}, Q_{3})$ | $\min\{60; 20\} = 20$ | $a_{3}' = 40$, $b_{3}' = 0$ | $Q_{3}$ |
| 6 | $(P_{3}, Q_{4})$ | $\min\{40; 40\} = 40$ | $a_{3}' = 0$, $b_{4}' = 0$ | $P_{3}$ і $Q_{4}$ (останній крок) |

**Відповідь.** $f(X^{0}) = 820$ грн.

#### Метод мінімального елемента

**Правило вибору:** заповнюємо клітинку з **найменшим тарифом** серед невикреслених. Якщо таких клітинок кілька - будь-яку (зручно ту, у яку можна записати більший обсяг).

**Типова помилка.** Шукати мінімум по всій таблиці, забувши про вже викреслені рядки та стовпці. Тариф викресленої клітинки більше не розглядається, навіть якщо він найменший.

#### Приклад 3. Метод мінімального елемента

Побудувати початковий план задачі з Прикладу 1 методом мінімального елемента.

**Розв'язання.**

*Крок 1.* Найменший тариф серед невикреслених - $c_{34} = 1$, клітинка $(P_{3}, Q_{4})$: $x_{34} = \min\{60; 40\} = 40$, викреслюємо стовпець $Q_{4}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{40}}} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j}' & 40 & 20 & 80 & {\color{gray}{0}} & 140 \\ \hline
\end{array}
$$

*Крок 2.* Найменший тариф серед невикреслених - $c_{12} = 3$, клітинка $(P_{1}, Q_{2})$: $x_{12} = \min\{50; 20\} = 20$, викреслюємо стовпець $Q_{2}$. Тариф $c_{24} = 3$ теж найменший, але стовпець $Q_{4}$ уже викреслено.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & 80 & {\color{gray}{0}} & 120 \\ \hline
\end{array}
$$

*Крок 3.* Найменший тариф серед невикреслених - $c_{23} = 4$, клітинка $(P_{2}, Q_{3})$: $x_{23} = \min\{70; 80\} = 70$, викреслюємо рядок $P_{2}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{70}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & 10 & {\color{gray}{0}} & 50 \\ \hline
\end{array}
$$

*Крок 4.* Найменший тариф серед невикреслених - $c_{33} = 5$, клітинка $(P_{3}, Q_{3})$: $x_{33} = \min\{20; 10\} = 10$, викреслюємо стовпець $Q_{3}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \mathbf{70} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 10 \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & {\color{gray}{0}} & {\color{gray}{0}} & 40 \\ \hline
\end{array}
$$

*Крок 5.* Найменший тариф серед невикреслених - $c_{31} = 6$, клітинка $(P_{3}, Q_{1})$: $x_{31} = \min\{10; 40\} = 10$, викреслюємо рядок $P_{3}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \mathbf{70} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
b_{j}' & 30 & {\color{gray}{0}} & {\color{gray}{0}} & {\color{gray}{0}} & 30 \\ \hline
\end{array}
$$

*Крок 6.* Остання клітинка $(P_{1}, Q_{1})$, $c_{11} = 9$: $x_{11} = \min\{30; 30\} = 30$. Вичерпано і рядок $P_{1}$, і стовпець $Q_{1}$ - весь вантаж розподілено:

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{30}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{70} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 \\ \hline
\end{array}
$$

$$\large
f(X^{0}) = 1 \cdot 40 + 3 \cdot 20 + 4 \cdot 70 + 5 \cdot 10 + 6 \cdot 10 + 9 \cdot 30 = 760
$$

**Підсумок кроків:**

| Крок | Найменший тариф серед невикреслених | Клітинка | $x_{ij}$ | Викреслюємо |
| :-: | :-: | :-: | :-: | :-: |
| 1 | $c_{34} = 1$ | $(P_{3}, Q_{4})$ | $\min\{60; 40\} = 40$ | $Q_{4}$ |
| 2 | $c_{12} = 3$ | $(P_{1}, Q_{2})$ | $\min\{50; 20\} = 20$ | $Q_{2}$ |
| 3 | $c_{23} = 4$ | $(P_{2}, Q_{3})$ | $\min\{70; 80\} = 70$ | $P_{2}$ |
| 4 | $c_{33} = 5$ | $(P_{3}, Q_{3})$ | $\min\{20; 10\} = 10$ | $Q_{3}$ |
| 5 | $c_{31} = 6$ | $(P_{3}, Q_{1})$ | $\min\{10; 40\} = 10$ | $P_{3}$ |
| 6 | $c_{11} = 9$ | $(P_{1}, Q_{1})$ | $\min\{30; 30\} = 30$ | $P_{1}$ і $Q_{1}$ |

**Відповідь.** $f(X^{0}) = 760$ грн - на $60$ грн дешевше, ніж за методом північно-західного кута.

**Варіанти методу.** Щоб не шукати мінімум по всій таблиці, іноді використовують спрощені версії:

- **мінімальний елемент по рядках** - йдемо по рядках зверху вниз і в поточному рядку заповнюємо найдешевшу невикреслену клітинку, доки рядок не вичерпається;
- **мінімальний елемент по стовпцях** - те саме по стовпцях зліва направо.

Вони простіші, але часто гірші: для нашої задачі метод по рядках дає $f = 820$ - не краще за північно-західний кут.

#### Метод подвійної переваги

**Правило вибору:**

1. У кожному **рядку** позначаємо $\mathrm{V}$ клітинку з найменшим тарифом. Потім те саме робимо в кожному **стовпці**. Якщо мінімум досягається в кількох клітинках - позначаємо всі.
2. Клітинки з двома позначками ($\mathrm{VV}$) - найдешевші і в рядку, і в стовпці - заповнюємо **першими** (у порядку зростання тарифу).
3. Далі заповнюємо клітинки з однією позначкою ($\mathrm{V}$), теж у порядку зростання тарифу.
4. Решту вантажу розподіляємо методом мінімального елемента.

Позначки ставимо **один раз** на початку; якщо позначена клітинка вже у викресленому рядку чи стовпці, її пропускаємо.

#### Приклад 4. Метод подвійної переваги

Побудувати початковий план задачі з Прикладу 1 методом подвійної переваги.

**Розв'язання.**

*Крок 1. Позначки.* Мінімуми рядків: $c_{12} = 3$, $c_{24} = 3$, $c_{34} = 1$. Мінімуми стовпців: $c_{21} = c_{31} = 6$ (дві клітинки), $c_{12} = 3$, $c_{23} = 4$, $c_{34} = 1$. Позначки (знизу посередині клітинки):

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathrm{VV}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathrm{VV}}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 \\ \hline
\end{array}
$$

*Крок 2. Заповнення.*

Ідемо по позначених клітинках: спершу $\mathrm{VV}$, потім $\mathrm{V}$, у порядку зростання тарифу. Позначки, які ще не використано, залишаємо в порожніх клітинках.

*Заповнення 1.* Клітинка $(P_{3}, Q_{4})$ з позначкою $\mathrm{VV}$, $c = 1$: $x_{34} = \min\{60; 40\} = 40$, викреслюємо стовпець $Q_{4}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathrm{VV} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & {\color{gray}{\mathrm{V}}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{40}}} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j}' & 40 & 20 & 80 & {\color{gray}{0}} & 140 \\ \hline
\end{array}
$$

*Заповнення 2.* Клітинка $(P_{1}, Q_{2})$ з позначкою $\mathrm{VV}$, $c = 3$: $x_{12} = \min\{50; 20\} = 20$, викреслюємо стовпець $Q_{2}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & {\color{gray}{\mathrm{V}}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & 80 & {\color{gray}{0}} & 120 \\ \hline
\end{array}
$$

*Заповнення 3.* Наступна позначена клітинка $(P_{2}, Q_{4})$ ($\mathrm{V}$, $c = 3$) лежить у викресленому стовпці $Q_{4}$ - пропускаємо. Клітинка $(P_{2}, Q_{3})$ з позначкою $\mathrm{V}$, $c = 4$: $x_{23} = \min\{70; 80\} = 70$, викреслюємо рядок $P_{2}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & {\color{gray}{\mathrm{V}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{70}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & {\color{gray}{\mathrm{V}}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathrm{V} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & 10 & {\color{gray}{0}} & 50 \\ \hline
\end{array}
$$

*Заповнення 4.* Наступна позначена клітинка $(P_{2}, Q_{1})$ ($\mathrm{V}$, $c = 6$) лежить у викресленому рядку $P_{2}$ - пропускаємо. Клітинка $(P_{3}, Q_{1})$ з позначкою $\mathrm{V}$, $c = 6$: $x_{31} = \min\{20; 40\} = 20$, викреслюємо рядок $P_{3}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & {\color{gray}{\mathrm{V}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \mathbf{70} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & {\color{gray}{\mathrm{V}}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
b_{j}' & 20 & {\color{gray}{0}} & 10 & {\color{gray}{0}} & 30 \\ \hline
\end{array}
$$

*Заповнення 5.* Позначки вичерпано, далі - мінімальний елемент. Найменший тариф серед невикреслених - $c = 6$, клітинка $(P_{1}, Q_{3})$: $x_{13} = \min\{30; 10\} = 10$, викреслюємо стовпець $Q_{3}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & {\color{gray}{\mathrm{V}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \mathbf{70} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & {\color{gray}{\mathrm{V}}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
b_{j}' & 20 & {\color{gray}{0}} & {\color{gray}{0}} & {\color{gray}{0}} & 20 \\ \hline
\end{array}
$$

*Заповнення 6.* Остання клітинка $(P_{1}, Q_{1})$, $c = 9$: $x_{11} = \min\{20; 20\} = 20$. Вичерпано і рядок $P_{1}$, і стовпець $Q_{1}$ - весь вантаж розподілено:

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{70} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 \\ \hline
\end{array}
$$

$$\large
f(X^{0}) = 9 \cdot 20 + 3 \cdot 20 + 6 \cdot 10 + 4 \cdot 70 + 6 \cdot 20 + 1 \cdot 40 = 740
$$

**Підсумок заповнення:**

| № | Клітинка | Позначка | $x_{ij}$ | Викреслюємо |
| :-: | :-: | :-: | :-: | :-: |
| 1 | $(P_{3}, Q_{4})$, $c = 1$ | ${\color{red}{\mathrm{VV}}}$ | $\min\{60; 40\} = 40$ | $Q_{4}$ |
| 2 | $(P_{1}, Q_{2})$, $c = 3$ | ${\color{red}{\mathrm{VV}}}$ | $\min\{50; 20\} = 20$ | $Q_{2}$ |
| - | $(P_{2}, Q_{4})$, $c = 3$ | $\mathrm{V}$ | пропускаємо: $Q_{4}$ викреслено | - |
| 3 | $(P_{2}, Q_{3})$, $c = 4$ | $\mathrm{V}$ | $\min\{70; 80\} = 70$ | $P_{2}$ |
| - | $(P_{2}, Q_{1})$, $c = 6$ | $\mathrm{V}$ | пропускаємо: $P_{2}$ викреслено | - |
| 4 | $(P_{3}, Q_{1})$, $c = 6$ | $\mathrm{V}$ | $\min\{20; 40\} = 20$ | $P_{3}$ |
| 5 | $(P_{1}, Q_{3})$, $c = 6$ | мін. елемент | $\min\{30; 10\} = 10$ | $Q_{3}$ |
| 6 | $(P_{1}, Q_{1})$, $c = 9$ | мін. елемент | $\min\{20; 20\} = 20$ | $P_{1}$ і $Q_{1}$ |

**Відповідь.** $f(X^{0}) = 740$ грн.

#### Метод апроксимації Фогеля

**Ідея.** Метод мінімального елемента «жадібний»: він бере найдешевшу клітинку, не зважаючи на те, що буде далі. Фогель натомість питає: **де помилка коштуватиме найдорожче?**

**Штраф** рядка (стовпця) - різниця між **двома найменшими** тарифами в ньому серед невикреслених клітинок. Це втрата на одиницю вантажу, якщо найдешевшою клітинкою цієї лінії скористатися не вдасться і доведеться везти другим за ціною маршрутом.

В загальному цей метод є найефективнішим, адже найчастіше дає вже оптимальні відповіді або близькі до оптимальних.

**Алгоритм.**

1. Для кожного невикресленого рядка і стовпця обчислити штраф.
2. Обрати лінію з **найбільшим** штрафом (якщо таких кілька - ту, що містить найменший тариф).
3. У цій лінії заповнити клітинку з **найменшим** тарифом: $x_{ij} = \min\{a_{i}'; b_{j}'\}$; викреслити вичерпану лінію.
4. **Перерахувати** штрафи (викреслені клітинки вже не враховуються!) і повторити.
5. Коли залишився один рядок або один стовпець, вибору вже немає - заповнюємо решту клітинок без штрафів.

#### Приклад 5. Метод апроксимації Фогеля

Побудувати початковий план задачі з Прикладу 1 методом Фогеля.

**Розв'язання.**

Штрафи записуємо в додатковий стовпець і рядок таблиці: це штрафи, за якими обирали клітинку на цьому кроці (найбільший - червоним, прочерк - лінію викреслено раніше).

*Крок 1.* 
Рядок $P_{1}$: два найменші тарифи $3$ і $6$, штраф $6-3 = 3$. 
Рядок $P_{2}$: $3$ і $4$, штраф $1$. 
Рядок $P_{3}$: $1$ і $5$, штраф $4$. 
Стовпець: $Q_{1}$: $6$ і $6$, штраф $0$; 
Стовпець $Q_{2}$: $3$ і $5$, штраф $2$; 
Стовпець $Q_{3}$: $4$ і $5$, штраф $1$; 
Стовпець $Q_{4}$: $1$ і $3$, штраф $2$. 
Найбільший штраф - $4$ (рядок $P_{3}$); найдешевша клітинка в ньому - $(P_{3}, Q_{4})$, $c = 1$: $x_{34} = \min\{60; 40\} = 40$, викреслюємо стовпець $Q_{4}$.

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' & \text{штраф} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 & 3 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 & 1 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{40}}} & \phantom{\scriptsize 00} \end{array} & 20 & {\color{red}{4}} \\ \hline
b_{j}' & 40 & 20 & 80 & {\color{gray}{0}} & 140 &  \\ \hline
\text{штраф} & 0 & 2 & 1 & 2 &  &  \\ \hline
\end{array}
$$

*Крок 2.* Найбільший штраф - $3$ (рядок $P_{1}$); найдешевша клітинка в ньому - $(P_{1}, Q_{2})$, $c = 3$: $x_{12} = \min\{50; 20\} = 20$, викреслюємо стовпець $Q_{2}$.

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' & \text{штраф} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 & {\color{red}{3}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 & 1 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 20 & 1 \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & 80 & {\color{gray}{0}} & 120 &  \\ \hline
\text{штраф} & 0 & 2 & 1 & - &  &  \\ \hline
\end{array}
$$

*Крок 3.* Найбільший штраф - $3$ (рядок $P_{1}$); найдешевша клітинка в ньому - $(P_{1}, Q_{3})$, $c = 6$: $x_{13} = \min\{30; 80\} = 30$, викреслюємо рядок $P_{1}$.

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' & \text{штраф} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 9}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{30}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} & {\color{red}{3}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 & 2 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 20 & 1 \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & 50 & {\color{gray}{0}} & 90 &  \\ \hline
\text{штраф} & 0 & - & 1 & - &  &  \\ \hline
\end{array}
$$

*Крок 4.* Найбільший штраф - $2$ (рядок $P_{2}$); найдешевша клітинка в ньому - $(P_{2}, Q_{3})$, $c = 4$: $x_{23} = \min\{70; 50\} = 50$, викреслюємо стовпець $Q_{3}$.

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i}' & \text{штраф} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 9}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \mathbf{30} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} & - \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{50}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 20 & {\color{red}{2}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 20 & 1 \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & {\color{gray}{0}} & {\color{gray}{0}} & 40 &  \\ \hline
\text{штраф} & 0 & - & 1 & - &  &  \\ \hline
\end{array}
$$

*Крок 5.* Залишився один стовпець $Q_{1}$, вибору вже немає: $x_{21} = 20$, $x_{31} = 20$ - весь вантаж розподілено:

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathbf{30} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{50} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 \\ \hline
\end{array}
$$

Зверніть увагу, як змінюються штрафи. Після кроку 1 рядок $P_{3}$ втратив тариф $1$, і його штраф упав з $4$ до $6-5 = 1$. Після кроку 2 у рядку $P_{2}$ залишились тарифи $6$ і $4$, тому штраф зріс з $1$ до $2$.

$$\large
f(X^{0}) = 3 \cdot 20 + 6 \cdot 30 + 6 \cdot 20 + 4 \cdot 50 + 6 \cdot 20 + 1 \cdot 40 = 720
$$

**Підсумок кроків** (прочерк - лінію вже викреслено):

| Крок | Штрафи рядків $P_{1};\ P_{2};\ P_{3}$ | Штрафи стовпців $Q_{1};\ Q_{2};\ Q_{3};\ Q_{4}$ | Обираємо | $x_{ij}$ | Викреслюємо |
| :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | $3;\ 1;\ {\color{red}{4}}$ | $0;\ 2;\ 1;\ 2$ | $(P_{3}, Q_{4})$, $c = 1$ | $\min\{60; 40\} = 40$ | $Q_{4}$ |
| 2 | ${\color{red}{3}};\ 1;\ 1$ | $0;\ 2;\ 1;\ -$ | $(P_{1}, Q_{2})$, $c = 3$ | $\min\{50; 20\} = 20$ | $Q_{2}$ |
| 3 | ${\color{red}{3}};\ 2;\ 1$ | $0;\ -;\ 1;\ -$ | $(P_{1}, Q_{3})$, $c = 6$ | $\min\{30; 80\} = 30$ | $P_{1}$ |
| 4 | $-;\ {\color{red}{2}};\ 1$ | $0;\ -;\ 1;\ -$ | $(P_{2}, Q_{3})$, $c = 4$ | $\min\{70; 50\} = 50$ | $Q_{3}$ |
| 5 | залишився один стовпець $Q_{1}$ | | $(P_{2}, Q_{1})$, $(P_{3}, Q_{1})$ | $20$ і $20$ | усе |

**Відповідь.** $f(X^{0}) = 720$ грн. Як покаже метод потенціалів, цей план **уже оптимальний**.

#### Порівняння методів

|           Метод            |          Що враховує           |        Трудомісткість         | $f(X^{0})$ у Прикладах 2-5 |
| :------------------------: | :----------------------------: | :---------------------------: | :------------------------: |
| Північно-західний кут  |    лише положення клітинки     |          найменша           |           $820$            |
|   Мінімальний елемент    |     тарифи (жадібний вибір)     |            мала             |           $760$            |
|     Подвійна перевага      |  мінімуми і в рядку, і в стовпці  |            мала             |           $740$            |
|      Апроксимація Фогеля       |   «ціну помилки» (штрафи)    |  найбільша (перерахунок штрафів)  |   $720$ (оптимум)    |

Будь-який із цих планів - лише **стартовий**. Чим він кращий, тим, як правило, менше ітерацій методу потенціалів знадобиться далі. Вручну зазвичай беруть метод мінімального елемента або Фогеля.

**Важливо.** Жоден із методів не гарантує оптимальності. Навіть план Фогеля, що в нашому прикладі виявився оптимальним, у загальному випадку треба перевіряти методом потенціалів.

---

### Незбалансовані задачі

Якщо $\sum a_{i} \neq \sum b_{j}$, задачу роблять закритою, додаючи **один фіктивний пункт**, який забирає надлишок або покриває нестачу. Після цього розв'язуємо як звичайну закриту задачу.

|              Ситуація               |                   Що додаємо                    |                     Обсяг                      |                       Тарифи                        |   Зміст $x_{ij}$ у фіктивному пункті    |
| :---------------------------------: | :---------------------------------------------: | :--------------------------------------------: | :-------------------------------------------------: | :-------------------------------------: |
| $\sum a_{i} > \sum b_{j}$ (надлишок) | фіктивного **споживача** $Q_{n+1}^{\text{ф}}$ (стовпець) | $b_{n+1} = \sum a_{i} - \sum b_{j}$ | $0$ (або вартість зберігання на складі $P_{i}$) |   вантаж, що **залишиться** у $P_{i}$   |
| $\sum a_{i} < \sum b_{j}$ (дефіцит) | фіктивного **постачальника** $P_{m+1}^{\text{ф}}$ (рядок) | $a_{m+1} = \sum b_{j} - \sum a_{i}$ | $0$ (або штраф за недопоставку споживачу $Q_{j}$) | вантаж, який $Q_{j}$ **не отримає** |

**Практична порада.** У методі мінімального елемента фіктивні клітинки з нульовими тарифами заповнюємо **в останню чергу**. Інакше жадібний метод першим ділом «скине» вантаж у фіктивний пункт, і план вийде значно гіршим. У методі Фогеля фіктивні тарифи беруть участь у штрафах як звичайні числа.

#### Приклад 6. Надлишок запасів

Три елеватори $P_{1}, P_{2}, P_{3}$ зберігають $40$, $40$ і $60$ т зерна. Три млини $Q_{1}, Q_{2}, Q_{3}$ замовили $70$, $20$ і $30$ т. Тарифи (сотні грн за тонну): $P_{1}$: $2,\ 5,\ 4$; $P_{2}$: $6,\ 1,\ 4$; $P_{3}$: $9,\ 2,\ 8$. Звести задачу до закритої та побудувати початковий план методом мінімального елементу.

**Розв'язання.**

*Крок 1. Баланс.* $\sum a_{i} = 140 > \sum b_{j} = 120$ - надлишок $20$ т. Додаємо фіктивний млин $Q_{4}^{\text{ф}}$ з потребою $b_{4} = 20$ і нульовими тарифами:

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4}^{\text{ф}} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j} & 70 & 20 & 30 & 20 & 140 \\ \hline
\end{array}
$$

*Крок 2. Метод мінімального елемента (фіктивний стовпець - в останню чергу).*

*Заповнення 1.* Найменший тариф серед невикреслених - $c_{22} = 1$, клітинка $(P_{2}, Q_{2})$: $x_{22} = \min\{40; 20\} = 20$, викреслюємо стовпець $Q_{2}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4}^{\text{ф}} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j}' & 70 & {\color{gray}{0}} & 30 & 20 & 120 \\ \hline
\end{array}
$$

*Заповнення 2.* Найменший тариф серед невикреслених - $c_{11} = 2$, клітинка $(P_{1}, Q_{1})$: $x_{11} = \min\{40; 70\} = 40$, викреслюємо рядок $P_{1}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4}^{\text{ф}} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{40}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 0}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j}' & 30 & {\color{gray}{0}} & 30 & 20 & 80 \\ \hline
\end{array}
$$

*Заповнення 3.* Найменший тариф серед невикреслених - $c_{23} = 4$, клітинка $(P_{2}, Q_{3})$: $x_{23} = \min\{20; 30\} = 20$, викреслюємо рядок $P_{2}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4}^{\text{ф}} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 0}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 0}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j}' & 30 & {\color{gray}{0}} & 10 & 20 & 60 \\ \hline
\end{array}
$$

*Заповнення 4.* Найменший тариф серед невикреслених - $c_{33} = 8$, клітинка $(P_{3}, Q_{3})$: $x_{33} = \min\{60; 10\} = 10$, викреслюємо стовпець $Q_{3}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4}^{\text{ф}} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 0}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 0}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
b_{j}' & 30 & {\color{gray}{0}} & {\color{gray}{0}} & 20 & 50 \\ \hline
\end{array}
$$

*Заповнення 5.* Найменший тариф серед невикреслених - $c_{31} = 9$, клітинка $(P_{3}, Q_{1})$: $x_{31} = \min\{50; 30\} = 30$, викреслюємо стовпець $Q_{1}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4}^{\text{ф}} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 0}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 0}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 9}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{30}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j}' & {\color{gray}{0}} & {\color{gray}{0}} & {\color{gray}{0}} & 20 & 20 \\ \hline
\end{array}
$$

*Заповнення 6.* Остання клітинка $(P_{3}, Q_{4}^{\text{ф}})$, $c_{34} = 0$: $x_{34} = \min\{20; 20\} = 20$. Вичерпано і рядок $P_{3}$, і стовпець $Q_{4}^{\text{ф}}$ - весь вантаж розподілено:

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4}^{\text{ф}} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \mathbf{30} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j} & 70 & 20 & 30 & 20 & 140 \\ \hline
\end{array}
$$

$$\large
f(X^{0}) = 2 \cdot 40 + 1 \cdot 20 + 4 \cdot 20 + 9 \cdot 30 + 8 \cdot 10 + 0 \cdot 20 = 530
$$

**Підсумок заповнення:**

| № | Клітинка | $x_{ij}$ | Викреслюємо |
| :-: | :-: | :-: | :-: |
| 1 | $(P_{2}, Q_{2})$, $c = 1$ | $\min\{40; 20\} = 20$ | $Q_{2}$ |
| 2 | $(P_{1}, Q_{1})$, $c = 2$ | $\min\{40; 70\} = 40$ | $P_{1}$ |
| 3 | $(P_{2}, Q_{3})$, $c = 4$ | $\min\{20; 30\} = 20$ | $P_{2}$ |
| 4 | $(P_{3}, Q_{3})$, $c = 8$ | $\min\{60; 10\} = 10$ | $Q_{3}$ |
| 5 | $(P_{3}, Q_{1})$, $c = 9$ | $\min\{50; 30\} = 30$ | $Q_{1}$ |
| 6 | $(P_{3}, Q_{4}^{\text{ф}})$, $c = 0$ | $\min\{20; 20\} = 20$ | $P_{3}$ і $Q_{4}^{\text{ф}}$ |

Для порівняння: якби першою заповнили фіктивну клітинку з нульовим тарифом, наприклад $(P_{1}, Q_{4}^{\text{ф}})$, вийшло б $f(X^{0}) = 670$.


**Відповідь.** $f(X^0) = 670$ сотень грн. Надлишкові $20$ т зерна ($x_{34} = 20$ у фіктивному стовпці) залишаться на елеваторі $P_{3}$: у нього найвищі тарифи до млинів $Q_{1}$ і $Q_{3}$, тож залишити зерно саме там найвигідніше.

#### Приклад 7. Дефіцит із штрафами

Дві шахти $P_{1}, P_{2}$ видобувають по $40$ тис. т вугілля, а три ТЕС $Q_{1}, Q_{2}, Q_{3}$ потребують $30$, $40$ і $30$ тис. т. Тарифи (тис. грн за тис. т): $P_{1}$: $7,\ 5,\ 2$; $P_{2}$: $9,\ 5,\ 6$. 
За кожну недопоставлену тисячу тонн шахти сплачують ТЕС штраф $9$, $4$ і $6$ тис. грн відповідно. Звести задачу до закритої.

**Розв'язання.**

$\sum a_{i} = 80 < \sum b_{j} = 100$ - дефіцит $20$ тис. т. Додаємо фіктивну шахту $P_{3}^{\text{ф}}$ із запасом $a_{3} = 20$. Її «тарифи» - це штрафи: недопоставка споживачу $Q_{j}$ коштує стільки, скільки за неї доведеться заплатити:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{3}^{\text{ф}} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j} & 30 & 40 & 30 & 100 \\ \hline
\end{array}
$$

Можемо утворити початковий план методом апроксимації Фогеля:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & {\color{green}{\mathbf{30}}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{3}^{\text{ф}} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j} & 30 & 40 & 30 & 100 \\ \hline
\end{array}
$$

**Відповідь.** $f(X^0) = 490$ тис. грн: перевезення $7 \cdot 10 + 2 \cdot 30 + 9 \cdot 20 + 5 \cdot 20 = 410$ і штраф $4 \cdot 20 = 80$. Недопоставку ($20$ тис. т) отримає $Q_{2}$ - у нього найменший штраф. 
Якби штрафів не було (нульові тарифи у фіктивному рядку), недопоставку отримав би $Q_{1}$, до якого везти найдорожче, - тож штрафи змінюють відповідь.

---

### Метод потенціалів

#### Цикл
Правила побудови циклу для вільної клітинки:
1. Починаємо у вільній клітинці.
2. Рухаємось, чергуючи напрямки: уздовж рядка, потім уздовж стовпця, потім знову уздовж рядка тощо (можна почати й зі стовпця).
3. Крім початкової клітинки, повертати (ставити вершину) можна **лише** в заповнених клітинках. Через будь-які інші клітинки - і порожні, і заповнені - ланка може просто проходити, не повертаючи.
4. Повертаємось у початкову клітинку. Кількість вершин завжди парна: $4, 6, 8, \dots$
5. Вершини позначаємо по черзі знаками $+$ і $-$, починаючи з $+$ у вільній клітинці.

**Цикл для вільної клітинки.** Якщо заповнено $m+n-1$ клітинок (план невироджений або доповнений нулями), для кожної вільної клітинки існує **рівно один** цикл, що проходить через неї та заповнені клітинки.

Кожен рядок і кожен стовпець, у якому є вершини циклу, містить рівно одну «плюсову» і одну «мінусову» вершину. Тому, якщо додати $\theta$ у клітинки з $+$ і відняти $\theta$ у клітинках з $-$, суми в рядках і стовпцях **не зміняться**, а якщо $\theta$ не перевищує найменшого обсягу в клітинках з $-$, план залишиться допустимим. На цьому побудовано весь метод потенціалів.

#### Як знайти цикл: метод викреслювання

Для вільної клітинки цикл єдиний, але у великій таблиці його не завжди видно одразу. Надійний прийом:

1. Позначити вільну клітинку, для якої шукаємо цикл, разом з усіма заповненими клітинками.
2. Викреслити кожен рядок, у якому лише **одна** позначена клітинка, і кожен стовпець, у якому лише **одна** позначена клітинка (рахуючи лише клітинки, які ще не викреслено).
3. Повторювати п.2, доки є що викреслювати.
4. Позначені клітинки, що залишились, - це і є вершини циклу. З'єднуємо їх, рухаючись по черзі вздовж рядка та стовпця.

#### Ідея

Нехай у плані є вільна клітинка $(i, j)$. Якщо почати возити вантаж цим маршрутом, решту плану доведеться перебалансувати по її циклу. Зміна вартості на одиницю вантажу дорівнює сумі тарифів «плюсових» клітинок циклу мінус сума тарифів «мінусових». Можна обійти цикл для кожної вільної клітинки (так робить розподільний метод, розглянутий нижче), але простіше **один раз** обчислити потенціали - тоді оцінка будь-якої клітинки рахується однією дією:

$$\Large
p_{ij} = \nu_{j} - u_{i} - c_{ij}
$$

$p_{ij}$ - це **економія** на кожній одиниці вантажу, переміщеній по циклу клітинки $(i,j)$. Якщо $p_{ij} > 0$, переміщувати вантаж по цьому циклу вигідно.

#### Критерій оптимальності

**Теорема (без доведення).** Опорний план $X$ оптимальний тоді й лише тоді, коли існують числа $u_{i}$, $\nu_{j}$ такі, що

$$\Large
\begin{cases}
\nu_{j} - u_{i} = c_{ij}, & \text{для заповнених клітинок } (p_{ij} = 0) \\[4px]
\nu_{j} - u_{i} \leq c_{ij}, & \text{для вільних клітинок } (p_{ij} \leq 0)
\end{cases}
$$

Інакше кажучи: **план оптимальний, коли всі оцінки $p_{ij} \leq 0$.**

#### Як рахувати потенціали

Для $m+n-1$ заповнених клітинок маємо $m+n-1$ рівнянь $\nu_{j} - u_{i} = c_{ij}$ із $m+n$ невідомими. Одне невідоме можна задати довільно - домовимось, що **$u_{1} = 0$**. Решту знаходимо «хвилею»:

$$\Large
\begin{aligned}
&\nu_{j} = u_{i} + c_{ij} && \text{(знаємо } u_{i}\text{ - рухаємось по рядку)} \\
&u_{i} = \nu_{j} - c_{ij} && \text{(знаємо } \nu_{j}\text{ - рухаємось по стовпцю)}
\end{aligned}
$$

Рядок 1 дає $\nu_{j}$ у стовпцях усіх його заповнених клітинок; кожне нове $\nu_{j}$ дає $u_{i}$ у рядках заповнених клітинок свого стовпця, і так далі, доки не знайдемо всі потенціали. Від'ємні потенціали - це нормально.

**Перевірка потенціалів.** Для будь-якого опорного плану виконується тотожність

$$\Large
f(X) = \sum_{j=1}^{n} b_{j}\nu_{j} - \sum_{i=1}^{m} a_{i}u_{i}
$$

Обчисліть праву частину й порівняйте з вартістю плану: розбіжність означає арифметичну помилку в потенціалах або у вартості плану.

#### Як перемістити вантаж

1. Ставимо $+$ у клітинку, що входить у план, далі по циклу чергуємо $-$, $+$, $-$, ...
2. $\theta = \min x_{ij}$ серед клітинок зі знаком $-$. Більше забрати не можна - якийсь обсяг став би від'ємним.
3. Додаємо $\theta$ у клітинки з $+$, віднімаємо $\theta$ у клітинках з $-$.
4. «Мінусова» клітинка, що стала нулем, **виходить** із плану. Якщо нулями стали кілька - виводимо лише **одну**, а в інших залишаємо заповнений нуль (план вироджений).
5. Нова вартість: $f(X^{k+1}) = f(X^{k}) - \theta \cdot p_{i_{0}j_{0}}$, де $(i_{0}, j_{0})$ - клітинка, що увійшла в план.

#### Алгоритм методу потенціалів

0. Перевірити баланс, за потреби додати фіктивний пункт. Побудувати початковий опорний план. Перевірити, що заповнених клітинок рівно $m+n-1$ (якщо менше - див. розділ «Вироджені плани. Збурення»).
1. **Потенціали:** $u_{1} = 0$, далі $\nu_{j} = u_{i} + c_{ij}$ та $u_{i} = \nu_{j} - c_{ij}$ по заповнених клітинках. Перевірка: $\sum b_{j}\nu_{j} - \sum a_{i}u_{i} = f(X)$.
2. **Оцінки** вільних клітинок: $p_{ij} = \nu_{j} - u_{i} - c_{ij}$.
3. **Перевірка оптимальності.** Якщо всі $p_{ij} \leq 0$ - план оптимальний, стоп.
4. **Клітинка, що входить у план:** вільна клітинка з **найбільшою** оцінкою $p_{i_{0}j_{0}} > 0$.
5. **Цикл** для неї, знаки, $\theta = \min\limits_{\text{«}-\text{»}} x_{ij}$.
6. **Зсув** $\theta$ по циклу; одна «мінусова» клітинка з нулем виходить із плану.
7. $f(X^{k+1}) = f(X^{k}) - \theta \cdot p_{i_{0}j_{0}}$. Перейти до п.1.

#### Шпаргалка: що бачимо - що робимо

|  №  |                          Що бачимо                          |                               Висновок                                |                                        Що робити                                        |
| :-: | :---------------------------------------------------------: | :-------------------------------------------------------------------: | :-------------------------------------------------------------------------------------: |
|  1  |                     усі $p_{ij} \leq 0$                     |                           план оптимальний                            |                                стоп, виписати відповідь                                 |
|  2  |  усі $p_{ij} \leq 0$, але є вільна клітинка з $p_{ij} = 0$  |                    оптимум, можливо, **неєдиний**                     | крок по цій клітинці: при $\theta > 0$ отримаємо інший оптимальний план з тим самим $f$ |
|  3  |                      існує $p_{ij} > 0$                     |               план можна покращити (якщо $\theta > 0$)                |                              цикл, $\theta$, зсув вантажу                               |
|  4  |            заповнених клітинок менше за $m+n-1$             |                            план вироджений                            |                        збурення $\varepsilon$ або нуль-поставка                         |
|  5  |    $\theta$ досягається в кількох «мінусових» клітинках     |                      новий план буде виродженим                       |                   виводимо лише одну клітинку, в інших залишаємо $0$                    |
|  6  |                        $\theta = 0$                         | вироджений крок: план не змінився, змінився набір заповнених клітинок |                                       продовжуємо                                       |
|  7  | $f$ зросла або $\sum b_{j}\nu_{j} - \sum a_{i}u_{i} \neq f$ |                          арифметична помилка                          |                             перерахувати потенціали та цикл                             |

#### Приклад 8. Повний прогін методу потенціалів

Розв'язати задачу з Прикладу 1 методом потенціалів, стартуючи з плану північно-західного кута (Приклад 2).

**Розв'язання.**

*Ітерація 1.* План $X^{0}$, $f(X^{0}) = 820$.

Спершу знайдемо потенціали по заповнених клітинках. У кожній таблиці червоним виділено нові потенціали і тарифи клітинок, з яких їх отримано.

*Крок 1.* Задаємо $u_{1} = 0$.

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 & {\color{red}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{60} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 &  \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 60 &  \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 &  \\ \hline
\nu_{j} &  &  &  &  &  &  \\ \hline
\end{array}
$$

*Крок 2.* Рядок $P_{1}$ (відомий $u_{1}$), заповнені клітинки $(P_{1}, Q_{1})$ і $(P_{1}, Q_{2})$: $\nu_{1} = u_{1} + c_{11} = 0 + 9 = 9$, $\nu_{2} = u_{1} + c_{12} = 0 + 3 = 3$.

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{red}{{\scriptsize 9}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{red}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{60} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 &  \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 60 &  \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 &  \\ \hline
\nu_{j} & {\color{red}{9}} & {\color{red}{3}} &  &  &  &  \\ \hline
\end{array}
$$

*Крок 3.* Стовпець $Q_{2}$ (відомий $\nu_{2}$), заповнена клітинка $(P_{2}, Q_{2})$: $u_{2} = \nu_{2} - c_{22} = 3 - 5 = -2$. Стовпець $Q_{1}$ нічого нового не дає: його єдина заповнена клітинка лежить у рядку $P_{1}$, де потенціал уже відомий.

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{red}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{60} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 & {\color{red}{-2}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 60 &  \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 &  \\ \hline
\nu_{j} & 9 & 3 &  &  &  &  \\ \hline
\end{array}
$$

*Крок 4.* Рядок $P_{2}$ (відомий $u_{2}$), заповнена клітинка $(P_{2}, Q_{3})$: $\nu_{3} = u_{2} + c_{23} = -2 + 4 = 2$.

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{red}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \mathbf{60} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 & -2 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 60 &  \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 &  \\ \hline
\nu_{j} & 9 & 3 & {\color{red}{2}} &  &  &  \\ \hline
\end{array}
$$

*Крок 5.* Стовпець $Q_{3}$ (відомий $\nu_{3}$), заповнена клітинка $(P_{3}, Q_{3})$: $u_{3} = \nu_{3} - c_{33} = 2 - 5 = -3$.

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{60} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 & -2 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{red}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 60 & {\color{red}{-3}} \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 &  \\ \hline
\nu_{j} & 9 & 3 & 2 &  &  &  \\ \hline
\end{array}
$$

*Крок 6.* Рядок $P_{3}$ (відомий $u_{3}$), заповнена клітинка $(P_{3}, Q_{4})$: $\nu_{4} = u_{3} + c_{34} = -3 + 1 = -2$. Усі потенціали знайдено.

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{60} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 & -2 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{red}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 60 & -3 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 &  \\ \hline
\nu_{j} & 9 & 3 & 2 & {\color{red}{-2}} &  &  \\ \hline
\end{array}
$$

Уся ітерація в одній таблиці (оцінки вільних клітинок і цикл розраховано нижче):

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -4} & \mathbf{40}\,{\color{red}{-}} & \phantom{\scriptsize -4} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -4} & \mathbf{10}\,{\color{red}{+}} & \phantom{\scriptsize -4} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -4}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -4} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -4} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -9}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize -4} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -4} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 5}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -4} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -4} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -4} & {\color{red}{\mathbf{10}}}\,{\color{red}{-}} & \phantom{\scriptsize -4} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -4} & \mathbf{60}\,{\color{red}{+}} & \phantom{\scriptsize -4} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -3}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -4} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -4} \end{array} & 70 & -2 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize 6}}}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -4} & {\color{red}{+}} & \phantom{\scriptsize -4} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize -4} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -4} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -4} & \mathbf{20}\,{\color{red}{-}} & \phantom{\scriptsize -4} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -4} & & \phantom{\scriptsize -4}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -4} & \mathbf{40} & \phantom{\scriptsize -4} \end{array} & 60 & -3 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 &  \\ \hline
\nu_{j} & 9 & 3 & 2 & -2 &  &  \\ \hline
\end{array}
$$

Зліва зверху кожної клітинки - потенціали $p_{ij} = \nu_{j} - u_{i} - c_{ij}$

**Оцінки вільних клітинок:**

$$\large
\begin{aligned}
&p_{13} = \nu_{3} - u_{1} - c_{13} = 2 - 0 - 6 = -4 && p_{14} = -2 - 0 - 7 = -9 \\
&p_{21} = 9 - (-2) - 6 = {\color{red}{5}} && p_{24} = -2 - (-2) - 3 = -3 \\
&p_{31} = 9 - (-3) - 6 = {\color{red}{6}} && p_{32} = 3 - (-3) - 8 = -2
\end{aligned}
$$

Є додатні оцінки - план не оптимальний. Найбільша $p_{31} = 6$: у план входить клітинка $(P_{3}, Q_{1})$.

**Цикл (метод викреслювання).** Позначені клітинки: $(P_{3}, Q_{1})$ і шість заповнених. У стовпці $Q_{4}$ лише одна позначена клітинка $(P_{3}, Q_{4})$ - викреслюємо $Q_{4}$. Після цього в кожному рядку і стовпці залишилося по дві позначені клітинки - більше викреслювати нічого. Отже, цикл має $6$ вершин:

$$\large
\begin{aligned}
&(3,1)^{+} \to (3,3)^{-} \to (2,3)^{+} \to (2,2)^{-} \to (1,2)^{+} \to (1,1)^{-} \\
&\theta = \min\{x_{33};\ x_{22};\ x_{11}\} = \min\{20;\ {\color{red}{10}};\ 40\} = 10
\end{aligned}
$$


З плану виходить $(P_{2}, Q_{2})$. Після зсуву:

$$\large
f(X^{1}) = f(X^{0}) - \theta \cdot p_{31} = 820 - 10 \cdot 6 = 760
$$

*Ітерація 2.*

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -3} & \mathbf{30}\,{\color{red}{-}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -3} & \mathbf{20} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize 2}}}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -3} & {\color{red}{+}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -3}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize -3} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -3} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -3} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -6}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -3} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -3} & \mathbf{70} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -3}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -3} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -3} \end{array} & 70 & 4 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -3} & \mathbf{10}\,{\color{red}{+}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -8}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize -3} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -3} & {\color{red}{\mathbf{10}}}\,{\color{red}{-}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -3} & \mathbf{40} & \phantom{\scriptsize -3} \end{array} & 60 & 3 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 &  \\ \hline
\nu_{j} & 9 & 3 & 8 & 4 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{1} = 0 + 9 = 9 && \nu_{2} = 0 + 3 = 3 \\
&u_{3} = 9 - 6 = 3 && \nu_{3} = 3 + 5 = 8 && \nu_{4} = 3 + 1 = 4 \\
&u_{2} = 8 - 4 = 4
\end{aligned}
$$

Перевірка: $(360 + 60 + 640 + 160) - (0 + 280 + 180) = 1220 - 460 = 760$.

Оцінки: $p_{13} = 8 - 0 - 6 = {\color{red}{2}}$, решта від'ємні ($p_{14} = -3$, $p_{21} = -1$, $p_{22} = -6$, $p_{24} = -3$, $p_{32} = -8$). Єдина додатна оцінка - $p_{13}$, у план входить $(P_{1}, Q_{3})$. Цикл з $4$ вершин:

$$\Large
\begin{gathered}
(1,3)^{+} \to (1,1)^{-} \to (3,1)^{+} \to (3,3)^{-} \\
\theta = \min\{x_{11};\ x_{33}\} = \min\{30;\ {\color{red}{10}}\} = 10
\end{gathered}
$$

Виходить $(P_{3}, Q_{3})$; $f(X^{2}) = 760 - 10 \cdot 2 = 740$.

*Ітерація 3.*

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -3} & {\color{red}{\mathbf{20}}}\,{\color{red}{-}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -3} & \mathbf{20} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -3} & \mathbf{10}\,{\color{red}{+}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -3}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize -3} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -3} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize 1}}}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -3} & {\color{red}{+}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -4}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -3} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -3} & \mathbf{70}\,{\color{red}{-}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -3} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -3} \end{array} & 70 & 2 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -3} & \mathbf{20} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -8}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize -3} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -3} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -3} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -3} & & \phantom{\scriptsize -3}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -3} & \mathbf{40} & \phantom{\scriptsize -3} \end{array} & 60 & 3 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 &  \\ \hline
\nu_{j} & 9 & 3 & 6 & 4 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{1} = 0 + 9 = 9 && \nu_{2} = 0 + 3 = 3 \\
&\nu_{3} = 0 + 6 = 6 && u_{3} = 9 - 6 = 3 && u_{2} = 6 - 4 = 2 \\
&\nu_{4} = 3 + 1 = 4
\end{aligned}
$$

Перевірка: $(360 + 60 + 480 + 160) - (0 + 140 + 180) = 1060 - 320 = 740$.

Оцінки: $p_{21} = 9 - 2 - 6 = {\color{red}{1}}$, решта від'ємні ($p_{14} = -3$, $p_{22} = -4$, $p_{24} = -1$, $p_{32} = -8$, $p_{33} = -2$). Входить $(P_{2}, Q_{1})$:

$$\Large
\begin{gathered}
(2,1)^{+} \to (2,3)^{-} \to (1,3)^{+} \to (1,1)^{-} \\
\theta = \min\{x_{23};\ x_{11}\} = \min\{70;\ {\color{red}{20}}\} = 20
\end{gathered}
$$

Виходить $(P_{1}, Q_{1})$; $f(X^{3}) = 740 - 20 \cdot 1 = 720$.

*Перевірка оптимальності плану $X^{3}$.*

$$\normalsize
\begin{array}{|c|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{30}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -4}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -4}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{50}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & 70 & 2 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -7}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{40}}} & \phantom{\scriptsize -1} \end{array} & 60 & 2 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 &  \\ \hline
\nu_{j} & 8 & 3 & 6 & 3 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{2} = 0 + 3 = 3 && \nu_{3} = 0 + 6 = 6 \\
&u_{2} = 6 - 4 = 2 && \nu_{1} = 2 + 6 = 8 && u_{3} = 8 - 6 = 2 \\
&\nu_{4} = 2 + 1 = 3
\end{aligned}
$$

Перевірка: $(320 + 60 + 480 + 120) - (0 + 140 + 120) = 980 - 260 = 720$.

Оцінки всіх вільних клітинок від'ємні: $p_{11} = -1$, $p_{14} = -4$, $p_{22} = -4$, $p_{24} = -2$, $p_{32} = -7$, $p_{33} = -1$. План **оптимальний**, і оскільки нульових оцінок серед вільних клітинок немає, - **єдиний**.


**Головне спостереження.** Порівняйте плани ітерацій з Прикладами 3-5: план $X^{1}$ збігається з планом методу мінімального елемента ($760$), $X^{2}$ - з планом подвійної переваги ($740$), $X^{3}$ - з планом Фогеля ($720$). Кращий початковий план просто «економить» ітерації: стартуючи з плану Фогеля, ми б одразу отримали оптимум.

**Відповідь.**

$$\Large
X^{*} = \begin{pmatrix} 0 & 20 & 30 & 0 \\ 20 & 0 & 50 & 0 \\ 20 & 0 & 0 & 40 \end{pmatrix}, \qquad f^{*} = 720 \text{ грн}
$$

Цех $P_{1}$ везе $20$ ящиків у $Q_{2}$ і $30$ у $Q_{3}$; цех $P_{2}$ - $20$ у $Q_{1}$ і $50$ у $Q_{3}$; цех $P_{3}$ - $20$ у $Q_{1}$ і $40$ у $Q_{4}$.

#### Зв'язок із симплекс-методом

Метод потенціалів - це той самий симплекс-метод, лише записаний мовою транспортної таблиці:

|                    Симплекс-метод                    |                    Метод потенціалів                     |
| :--------------------------------------------------: | :------------------------------------------------------: |
| базис (стільки змінних, скільки незалежних обмежень) |               $m+n-1$ заповнених клітинок                |
|                     опорний план                     |       опорний план (заповнені клітинки без циклів)       |
|            симплекс-різниці $\Delta_{j}$             |   оцінки $p_{ij}$ (оптимум - коли всі $p_{ij} \leq 0$)   |
|      розв'язувальний стовпець (входить у базис)      |        клітинка з найбільшою оцінкою $p_{ij} > 0$        |
|             $\theta$ - мінімум відношень             | $\theta$ - найменший обсяг у «мінусових» клітинках циклу |
|                 крок Жордана-Гаусса                  |              зсув вантажу $\theta$ по циклу              |
|                    двоїсті оцінки                    |              потенціали $u_{i}$, $\nu_{j}$               |

---

### Економічний зміст методу потенціалів

#### Потенціали - це двоїсті змінні

Побудуємо двоїсту задачу до транспортної (Практичне заняття 5). Кожному рівнянню відповідає вільна за знаком двоїста змінна; для зручності позначимо її для рядкового рівняння через $-u_{i}$, для стовпцевого - через $\nu_{j}$:

$$\Large
\begin{aligned}
&g(u, \nu) = \sum_{j=1}^{n} b_{j}\nu_{j} - \sum_{i=1}^{m} a_{i}u_{i} \to \max \\
&\nu_{j} - u_{i} \leq c_{ij}, \qquad i = \overline{1,m}, \ j = \overline{1,n} \\
&u_{i}, \nu_{j} \in \mathbb{R}
\end{aligned}
$$

Тепер усе, що ми робили, отримує пояснення:

|       Метод потенціалів        |             Двоїстість (Практичні заняття 5-6)              |
| :----------------------------: | :------------------------------------------: |
| $\nu_{j} - u_{i} = c_{ij}$ у заповнених клітинках | доповнююча нежорсткість: $x_{ij} > 0 \Rightarrow$ обмеження активне |
|    критерій $p_{ij} \leq 0$    |  потенціали - **допустимий** план двоїстої задачі (спряжений базис)  |
| перевірка $\sum b_{j}\nu_{j} - \sum a_{i}u_{i} = f$ | на кожній ітерації $g(u, \nu) = f(X)$; в оптимумі - сильна двоїстість $g^{*} = f^{*}$ |
|        $u_{1} = 0$         | одне рівняння зайве (ранг $m+n-1$), тому двоїстий розв'язок визначений з точністю до сталої |

#### Потенціали як ціни

Уявімо посередника, який купує вантаж у пункті $P_{i}$ за ціною $u_{i}$, везе його і продає в пункті $Q_{j}$ за ціною $\nu_{j}$.

- На маршрутах, якими реально возять, $\nu_{j} = u_{i} + c_{ij}$: ціна в пункті призначення дорівнює ціні відправлення плюс доставка.
- В оптимальному плані на решті маршрутів $\nu_{j} \leq u_{i} + c_{ij}$: заробити на перепродажі неможливо.
- Якщо ж $p_{ij} = \nu_{j} - u_{i} - c_{ij} > 0$, посередник купив би в $P_{i}$, привіз маршрутом $(i, j)$ і заробив $p_{ij}$ на кожній одиниці. Така «можливість для арбітражу» означає, що критерій оптимальності не виконано.

Значення мають лише **різниці** потенціалів: $u_{1} = 0$ - це просто точка відліку цін.

#### Приклад 9. Гранична вартість доставки

Для оптимального плану Прикладу 8 ($u = (0;\ 2;\ 2)$, $\nu = (8;\ 3;\ 6;\ 3)$) з'ясувати: на скільки зростуть витрати, якщо цех $P_{i}$ випече на один ящик більше і супермаркет $Q_{j}$ замовить на один ящик більше?

**Розв'язання.**

Із тотожності $f^{*} = \sum b_{j}\nu_{j} - \sum a_{i}u_{i}$: збільшення $a_{i}$ і $b_{j}$ на одиницю змінює $f^{*}$ на $\Delta f^{*} = \nu_{j} - u_{i}$ (поки набір заповнених клітинок оптимального плану не змінюється). Порівняємо цю **граничну вартість** із тарифом прямого маршруту:

| $\nu_{j} - u_{i}$ (тариф $c_{ij}$) | $Q_{1}$ | $Q_{2}$ | $Q_{3}$ | $Q_{4}$ |
| :-: | :-: | :-: | :-: | :-: |
| $P_{1}$ | $8$ $(9)$ | $3$ $(3)$ | $6$ $(6)$ | ${\color{red}{3}}$ $(7)$ |
| $P_{2}$ | $6$ $(6)$ | $1$ $(5)$ | $4$ $(4)$ | $1$ $(3)$ |
| $P_{3}$ | $6$ $(6)$ | $1$ $(8)$ | $4$ $(5)$ | $1$ $(1)$ |

На заповнених маршрутах гранична вартість дорівнює тарифу, на вільних - менша за нього (різниця і є $-p_{ij}$).

Наприклад, додатковий ящик із $P_{1}$ для $Q_{4}$ коштує лише $3$ грн, а не $7$: його вигідніше доставити «ланцюжком» по заповнених клітинках:

$$\large
\begin{gathered}
\underbrace{P_{1} \to Q_{3}}_{+6} \quad \underbrace{P_{2} \to Q_{3}}_{-4} \quad \underbrace{P_{2} \to Q_{1}}_{+6} \quad \underbrace{P_{3} \to Q_{1}}_{-6} \quad \underbrace{P_{3} \to Q_{4}}_{+1} \\[4px]
6 - 4 + 6 - 6 + 1 = 3
\end{gathered}
$$

($P_{1}$ везе додатковий ящик у $Q_{3}$; тепер $P_{2}$ везе в $Q_{3}$ на ящик менше і відправляє його в $Q_{1}$; а $P_{3}$ везе в $Q_{1}$ на ящик менше і відправляє його в $Q_{4}$.)

**Відповідь.** Зростання витрат дорівнює $\nu_{j} - u_{i}$; найдешевше обслуговувати додаткові замовлення з $P_{2}$ для $Q_{2}$ чи $Q_{4}$ і з $P_{3}$ для $Q_{2}$ чи $Q_{4}$ - по $1$ грн за ящик.

---

### Вироджені плани. Збурення

#### Коли виникає виродженість

Опорний план **вироджений**, якщо додатних перевезень у ньому менше за $m+n-1$. Це трапляється у двох ситуаціях:

1. **Під час побудови початкового плану** - на проміжному кроці рядок і стовпець вичерпуються **одночасно** ($a_{i}' = b_{j}'$). Це можливо лише тоді, коли сума **частини** запасів дорівнює сумі **частини** потреб (наприклад, $a_{1} = b_{1}$ або $a_{1}+a_{2} = b_{1}+b_{2}$) - таку рівність варто помітити ще в умові.
2. **Під час ітерації** - $\theta$ досягається одразу в кількох «мінусових» клітинках, і після зсуву нулями стають кілька клітинок.

**Чому це проблема.** Потенціали шукаємо «хвилею» по заповнених клітинках. Якщо їх менше за $m+n-1$, хвиля не доходить до всіх рядків і стовпців: частину потенціалів визначити неможливо, а отже, і частину оцінок.

Є два способи усунути виродженість: **збурити дані** або **ввести нуль-поставку**.

#### Спосіб 1. Збурення даних ($\varepsilon$-задача)

Замінюємо запаси та останню потребу:

$$\Large
\forall i = \overline{1,m} : \ \ a_{i} \to a_{i} + \varepsilon; \quad b_{n} \to b_{n} + m\varepsilon
$$

де $\varepsilon \to +0$ - «нескінченно мале» додатнє число. Баланс зберігається: обидві суми зросли на $m\varepsilon$. Після збурення жодна **часткова** сума запасів уже не збігається з частковою сумою потреб (коефіцієнти при $\varepsilon$ різні), тому рядок і стовпець вичерпуються одночасно лише на останньому кроці: **усі** плани - і початковий, і на кожній ітерації - невироджені.

Правила роботи з $\varepsilon$:

- порівнюємо спершу за звичайною частиною, і лише за рівності - за коефіцієнтом при $\varepsilon$: $10 - \varepsilon < 10 < 10 + \varepsilon < 11 - 500\varepsilon < 11$;
- потенціали та оцінки обчислюються лише з тарифів заповнених клітинок, тому $\varepsilon$ у них **не потрапляє** - він є тільки в обсягах перевезень і вартості;
- у відповіді покладаємо $\varepsilon: = 0$.

У таблицях зі збуренням знак циклу пишемо в **правому нижньому куті** клітинки, щоб не сплутати його зі знаком у виразі на зразок $10 - \varepsilon$.

#### Приклад 10. Збурення даних

Три ферми $P_{1}, P_{2}, P_{3}$ мають $40$, $40$ і $20$ т молока, три молокозаводи $Q_{1}, Q_{2}, Q_{3}$ потребують $50$, $30$ і $20$ т. Тарифи (сотні грн за тонну):

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j} & 50 & 30 & 20 & 100 \\ \hline
\end{array}
$$

Розв'язати задачу методом потенціалів, побудувавши початковий план методом північно-західного кута.

**Розв'язання.**

*Крок 1. Звичайний метод північно-західного кута дає вироджений план.* $x_{11} = 40$ (вичерпано $P_{1}$), $x_{21} = 10$ (вичерпано $Q_{1}$), далі $x_{22} = \min\{30; 30\} = 30$ - вичерпано **одночасно** $P_{2}$ і $Q_{2}$. Залишається $x_{33} = 20$:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{30} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j} & 50 & 30 & 20 & 100 \\ \hline
\end{array}
$$

Заповнено лише $4 < m+n-1 = 5$ клітинок. З $u_{1} = 0$ отримуємо $\nu_{1} = 2$, $u_{2} = -7$, $\nu_{2} = -6$ - і хвиля зупиняється: для $u_{3}$ та $\nu_{3}$ маємо одне рівняння $\nu_{3} - u_{3} = 6$ із двома невідомими.

*Крок 2. Збурення.* $m = 3$, тому маємо нові потреби та запаси:
$$\Large
\begin{aligned}
& \forall i = \overline{1,m} : \ \ a_{i} \to a_{i} + \varepsilon; \quad b_{n} \to b_{n} + m\varepsilon  \\[5px]
& a = (40+\varepsilon;\ 40+\varepsilon;\ 20+\varepsilon) \\
& b = (50;\ 30;\ 20+3\varepsilon)
\end{aligned}
$$


Північно-західний кут для збурених даних:

| Крок | Клітинка | $x_{ij} = \min\{a_{i}'; b_{j}'\}$ | Викреслюємо |
| :-: | :-: | :-: | :-: |
| 1 | $(P_{1}, Q_{1})$ | $\min\{40+\varepsilon;\ 50\} = 40+\varepsilon$ | $P_{1}$ |
| 2 | $(P_{2}, Q_{1})$ | $\min\{40+\varepsilon;\ 10-\varepsilon\} = 10-\varepsilon$ | $Q_{1}$ |
| 3 | $(P_{2}, Q_{2})$ | $\min\{30+2\varepsilon;\ 30\} = 30$ | $Q_{2}$ |
| 4 | $(P_{2}, Q_{3})$ | $\min\{2\varepsilon;\ 20+3\varepsilon\} = 2\varepsilon$ | $P_{2}$ |
| 5 | $(P_{3}, Q_{3})$ | $\min\{20+\varepsilon;\ 20+\varepsilon\} = 20+\varepsilon$ | $P_{3}$ і $Q_{3}$ |

На кроці 3 рядок $P_{2}$ уже **не** вичерпується разом із $Q_{2}$: у ньому залишається $2\varepsilon$. Ця «майже нульова» поставка в клітинці $(P_{2}, Q_{3})$ і тримає план невиродженим: заповнено $5$ клітинок.

$$\large
\begin{aligned}
f(X^{0}) &= 2(40+\varepsilon) + 9(10-\varepsilon) + 1 \cdot 30 \\
&\quad + 4 \cdot 2\varepsilon + 6(20+\varepsilon) = 320 + 7\varepsilon
\end{aligned}
$$

*Ітерація 1.*

$$\normalsize
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize -15} & \mathbf{40+\varepsilon} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -15}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -15} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -9}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -15} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -15} \end{array} & 40+\varepsilon & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -15} & {\color{red}{\mathbf{10-\varepsilon}}} & \phantom{\scriptsize -15}\llap{{\color{red}{-}}} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -15} & \mathbf{30} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -15} & \mathbf{2\varepsilon} & \phantom{\scriptsize -15}\llap{{\color{red}{+}}} \end{array} & 40+\varepsilon & -7 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize 3}}}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize -15} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -15}\llap{{\color{red}{+}}} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -15} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -15} & \mathbf{20+\varepsilon} & \phantom{\scriptsize -15}\llap{{\color{red}{-}}} \end{array} & 20+\varepsilon & -9 \\ \hline
b_{j} & 50 & 30 & 20+3\varepsilon &  &  \\ \hline
\nu_{j} & 2 & -6 & -3 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{1} = 0 + 2 = 2 && u_{2} = 2 - 9 = -7 \\
&\nu_{2} = -7 + 1 = -6 && \nu_{3} = -7 + 4 = -3 && u_{3} = -3 - 6 = -9
\end{aligned}
$$

Оцінки: $p_{12} = -15$, $p_{13} = -9$, $p_{31} = 2 + 9 - 8 = {\color{red}{3}}$, $p_{32} = -2$. Входить $(P_{3}, Q_{1})$:

$$\Large
\begin{gathered}
(3,1)^{+} \to (3,3)^{-} \to (2,3)^{+} \to (2,1)^{-} \\
\theta = \min\{x_{33};\ x_{21}\} = \min\{20+\varepsilon;\ {\color{red}{10-\varepsilon}}\} = 10-\varepsilon
\end{gathered}
$$

Виходить $(P_{2}, Q_{1})$. Нові обсяги: $x_{31} = 10-\varepsilon$, $x_{33} = (20+\varepsilon) - (10-\varepsilon) = 10+2\varepsilon$, $x_{23} = 2\varepsilon + (10-\varepsilon) = 10+\varepsilon$;

$$\large
f(X^{1}) = 320 + 7\varepsilon - 3(10-\varepsilon) = 290 + 10\varepsilon
$$

*Перевірка оптимальності.*

$$\normalsize
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize -12} & {\color{green}{\mathbf{40+\varepsilon}}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -12}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -12} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -6}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -12} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -12} \end{array} & 40+\varepsilon & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize -3}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -12} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -12} & {\color{green}{\mathbf{30}}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -12} & {\color{green}{\mathbf{10+\varepsilon}}} & \phantom{\scriptsize -12} \end{array} & 40+\varepsilon & -4 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize -12} & {\color{green}{\mathbf{10-\varepsilon}}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -12} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -12} & {\color{green}{\mathbf{10+2\varepsilon}}} & \phantom{\scriptsize -12} \end{array} & 20+\varepsilon & -6 \\ \hline
b_{j} & 50 & 30 & 20+3\varepsilon &  &  \\ \hline
\nu_{j} & 2 & -3 & 0 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{1} = 0 + 2 = 2 && u_{3} = 2 - 8 = -6 \\
&\nu_{3} = -6 + 6 = 0 && u_{2} = 0 - 4 = -4 && \nu_{2} = -4 + 1 = -3
\end{aligned}
$$

Оцінки: $p_{12} = -12$, $p_{13} = -6$, $p_{21} = -3$, $p_{32} = -2$ - усі від'ємні, план оптимальний.

*Крок 3. Покладаємо $\varepsilon = 0$:* $x_{11} = 40$, $x_{22} = 30$, $x_{23} = 10$, $x_{31} = 10$, $x_{33} = 10$.

**Відповідь.** $f^{*} = 2 \cdot 40 + 1 \cdot 30 + 4 \cdot 10 + 8 \cdot 10 + 6 \cdot 10 = 290$ сотень грн.

#### Спосіб 2. Нуль-поставка

Простіший на практиці прийом - не збурювати всі дані, а лише **дописати нуль**:

- якщо на проміжному кроці рядок і стовпець вичерпались одночасно, викреслюємо **одну** лінію, а другу залишаємо з нульовим залишком: $0$ записуємо в ту її клітинку, яку метод обрав би наступною (у північно-західному куті - сусідню праворуч або знизу). Головне - клітинка з нулем не повинна утворювати циклу з заповненими клітинками;
- якщо на ітерації $\theta$ досягається в кількох «мінусових» клітинках, із плану виводимо лише **одну**, а в інших залишаємо $0$.

Клітинка з нулем вважається **заповненою**: вона бере участь у потенціалах і в циклах, як і будь-яка інша.

**Обережно.** Нульова клітинка може опинитися в циклі зі знаком $-$. Тоді $\theta = 0$ - **вироджений крок**: план і вартість не змінюються, змінюється лише набір заповнених клітинок (нуль «переїжджає»). Це нормально, продовжуємо - так само, як із кроком нульової довжини в симплекс-методі.

#### Приклад 11. Нуль-поставка

Розв'язати задачу Прикладу 10, усунувши виродженість нуль-поставкою.

**Розв'язання.**

*Крок 1. Початковий план.* Після кроку $x_{22} = 30$ (вичерпано одночасно $P_{2}$ і $Q_{2}$) викреслюємо рядок $P_{2}$, а стовпець $Q_{2}$ залишаємо з нульовим залишком. Наступна північно-західна клітинка $(P_{3}, Q_{2})$ отримує $x_{32} = 0$, далі $x_{33} = 20$. Заповнено $5$ клітинок, одна з них - нульова.

*Ітерація 1.*

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize -15} & \mathbf{40} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -15}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -15} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -11}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -15} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -15} \end{array} & 40 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -15} & \mathbf{10}\,{\color{red}{-}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -15} & \mathbf{30}\,{\color{red}{+}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -15} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -15} \end{array} & 40 & -7 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize 5}}}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize -15} & {\color{red}{+}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -15} & {\color{red}{\mathbf{0}}}\,{\color{red}{-}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -15} & \mathbf{20} & \phantom{\scriptsize -15} \end{array} & 20 & -11 \\ \hline
b_{j} & 50 & 30 & 20 & 100 &  \\ \hline
\nu_{j} & 2 & -6 & -5 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{1} = 0 + 2 = 2 && u_{2} = 2 - 9 = -7 \\
&\nu_{2} = -7 + 1 = -6 && u_{3} = -6 - 5 = -11 && \nu_{3} = -11 + 6 = -5
\end{aligned}
$$

Оцінки: $p_{12} = -15$, $p_{13} = -11$, $p_{23} = -2$, $p_{31} = 2 + 11 - 8 = {\color{red}{5}}$. Входить $(P_{3}, Q_{1})$:

$$\Large
\begin{gathered}
(3,1)^{+} \to (3,2)^{-} \to (2,2)^{+} \to (2,1)^{-} \\
\theta = \min\{x_{32};\ x_{21}\} = \min\{{\color{red}{0}};\ 10\} = 0
\end{gathered}
$$

**Вироджений крок:** виходить нульова клітинка $(P_{3}, Q_{2})$, а $(P_{3}, Q_{1})$ стає заповненою з обсягом $0$. План і вартість ($f = 320$) не змінились.

*Ітерація 2.*

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize -15} & \mathbf{40} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -15}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -15} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -6}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -15} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -15} \end{array} & 40 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -15} & {\color{red}{\mathbf{10}}}\,{\color{red}{-}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -15} & \mathbf{30} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize 3}}}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -15} & {\color{red}{+}} & \phantom{\scriptsize -15} \end{array} & 40 & -7 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize -15} & \mathbf{0}\,{\color{red}{+}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -5}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -15} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -15} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -15} & & \phantom{\scriptsize -15}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -15} & \mathbf{20}\,{\color{red}{-}} & \phantom{\scriptsize -15} \end{array} & 20 & -6 \\ \hline
b_{j} & 50 & 30 & 20 & 100 &  \\ \hline
\nu_{j} & 2 & -6 & 0 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{1} = 0 + 2 = 2 && u_{2} = 2 - 9 = -7 \\
&u_{3} = 2 - 8 = -6 && \nu_{2} = -7 + 1 = -6 && \nu_{3} = -6 + 6 = 0
\end{aligned}
$$

Оцінки: $p_{12} = -15$, $p_{13} = -6$, $p_{23} = 0 + 7 - 4 = {\color{red}{3}}$, $p_{32} = -5$. Входить $(P_{2}, Q_{3})$:

$$\Large
\begin{gathered}
(2,3)^{+} \to (2,1)^{-} \to (3,1)^{+} \to (3,3)^{-} \\
\theta = \min\{x_{21};\ x_{33}\} = \min\{{\color{red}{10}};\ 20\} = 10
\end{gathered}
$$

Виходить $(P_{2}, Q_{1})$; $f = 320 - 10 \cdot 3 = 290$.

*Перевірка оптимальності.*

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize -12} & {\color{green}{\mathbf{40}}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -12}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -12} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -6}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -12} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -12} \end{array} & 40 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize -3}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -12} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -12} & {\color{green}{\mathbf{30}}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -12} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize -12} \end{array} & 40 & -4 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize -12} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -12} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -12} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -12} & & \phantom{\scriptsize -12}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -12} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize -12} \end{array} & 20 & -6 \\ \hline
b_{j} & 50 & 30 & 20 & 100 &  \\ \hline
\nu_{j} & 2 & -3 & 0 &  &  \\ \hline
\end{array}
$$

Потенціали $u = (0;\ -4;\ -6)$, $\nu = (2;\ -3;\ 0)$; оцінки $p_{12} = -12$, $p_{13} = -6$, $p_{21} = -3$, $p_{32} = -2$ - план оптимальний.

**Відповідь.** $f^{*} = 290$ сотень грн - той самий план, що й у Прикладі 10.

**Порівняння способів.**

|                         |           Збурення $\varepsilon$           |               Нуль-поставка               |
| :---------------------: | :----------------------------------------: | :---------------------------------------: |
|       Що робимо        | змінюємо всі запаси та останню потребу | дописуємо $0$ в одну клітинку |
|       Обчислення       |    з $\varepsilon$ (трохи довші записи)     |              звичайні числа               |
| Вироджені кроки ($\theta = 0$) |                 неможливі                  |                  можливі                  |
|    Ітерацій у прикладі    |                    $1$                     |                    $2$                    |

Вибір клітинки для нуля впливає на кількість ітерацій, але не на оптимальне значення $f^{*}$ (якщо ж оптимальних планів кілька, від вибору може залежати, який із них ми отримаємо). Якби в Прикладі 11 ми викреслили стовпець $Q_{2}$ замість рядка $P_{2}$ і поставили нуль у $(P_{2}, Q_{3})$, заповнені клітинки збіглися б із планом Прикладу 10, і оптимум знайшовся б за одну ітерацію.

---

### Розподільний метод (метод переходу по каменях, Stepping-Stone)

#### Ідея

Уявіть транспортну таблицю як ставок, а заповнені клітинки - як камені, по яких можна переходити. Щоб оцінити вільну клітинку, з неї треба вийти й повернутися назад, **стаючи лише на камені** й повертаючи тільки на них, - це і є її цикл. Звідси друга назва методу - **метод переходу по каменях** (англ. stepping-stone). Розподільний метод рахує оцінку кожної вільної клітинки **безпосередньо за її циклом**, без потенціалів:

$$\Large
p_{ij} = \sum_{\text{«}-\text{»}} c_{kl} - \sum_{\text{«}+\text{»}} c_{kl}
$$

(сума тарифів «мінусових» вершин циклу мінус сума тарифів «плюсових», включно з самою клітинкою $(i,j)$). Зміст той самий, що й у методі потенціалів: якщо перемістити по циклу одну одиницю вантажу, витрати зміняться на $-p_{ij}$. Тобто $p_{ij}$ - це економія на одиниці вантажу.

У розподільному методі виродженість видно одразу: для деяких вільних клітинок цикл побудувати не вдається. Пропускати такі клітинки не можна, бо їхні оцінки невідомі, і план може виявитися неоптимальним. Виродженість усувають так само, як у методі потенціалів.

#### Алгоритм

1. Побудувати початковий опорний план ($m+n-1$ заповнених клітинок - «каменів»).
2. Для **кожної** вільної клітинки побудувати цикл, розставити знаки ($+$ у самій клітинці) і обчислити $p_{ij} = \sum_{-} c - \sum_{+} c$.
3. Якщо всі $p_{ij} \leq 0$ - план оптимальний.
4. Інакше у план входить клітинка з найбільшою $p_{ij} > 0$; $\theta$ і зсув - точно як у методі потенціалів.
5. Повернутися до п.2.

#### Порівняння з методом потенціалів

|                         |                             Метод потенціалів                             |                   Розподільний метод                    |
| :---------------------: | :-----------------------------------------------------------------------: | :-----------------------------------------------------: |
|   Як отримуємо оцінки   | $m+n-1$ рівнянь для потенціалів, далі $p_{ij} = \nu_{j} - u_{i} - c_{ij}$ | окремий цикл для кожної з $(m-1)(n-1)$ вільних клітинок |
|      Обсяг роботи       |                     малий навіть для великих таблиць                      |            швидко зростає з розміром таблиці            |
| Перехід до нового плану |                           цикл, $\theta$, зсув                            |                  цикл, $\theta$, зсув                   |

Обидва методи дають **однакові** оцінки, а отже, однаковий хід розв'язання й однаковий оптимум. Для таблиці $3 \times 4$ це $2 \cdot 3 = 6$ циклів, а для $10 \times 20$ - уже $9 \cdot 19 = 171$ цикл на кожній ітерації. Тому на практиці розподільний метод використовують для невеликих задач і щоб **зрозуміти** зміст оцінок, а для розрахунків - метод потенціалів.

#### Приклад 12. Оцінки через цикли

Для початкового плану Прикладу 2 (північно-західний кут, $f = 820$) обчислити оцінки всіх вільних клітинок розподільним методом і порівняти з оцінками методу потенціалів (Приклад 8, ітерація 1).

**Розв'язання.**

Для кожної вільної клітинки будуємо цикл по заповнених клітинках і рахуємо $p_{ij} = \sum_{-} c - \sum_{+} c$:

| Цикл вільної клітинки (перша вершина - сама клітинка) | $p_{ij} = \sum_{-} c - \sum_{+} c$ |
| :-: | :-: |
| $\mathbf{(1,3)^{+}}\ (1,2)^{-}\ (2,2)^{+}\ (2,3)^{-}$ | $(3 + 4) - (6 + 5) = -4$ |
| $\mathbf{(1,4)^{+}}\ (1,2)^{-}\ (2,2)^{+}\ (2,3)^{-}\ (3,3)^{+}\ (3,4)^{-}$ | $(3 + 4 + 1) - (7 + 5 + 5) = -9$ |
| $\mathbf{(2,1)^{+}}\ (2,2)^{-}\ (1,2)^{+}\ (1,1)^{-}$ | $(5 + 9) - (6 + 3) = {\color{red}{5}}$ |
| $\mathbf{(2,4)^{+}}\ (2,3)^{-}\ (3,3)^{+}\ (3,4)^{-}$ | $(4 + 1) - (3 + 5) = -3$ |
| $\mathbf{(3,1)^{+}}\ (3,3)^{-}\ (2,3)^{+}\ (2,2)^{-}\ (1,2)^{+}\ (1,1)^{-}$ | $(5 + 5 + 9) - (6 + 4 + 3) = {\color{red}{6}}$ |
| $\mathbf{(3,2)^{+}}\ (3,3)^{-}\ (2,3)^{+}\ (2,2)^{-}$ | $(5 + 5) - (8 + 4) = -2$ |

Цикл із шести вершин має, наприклад, клітинка $(P_{3}, Q_{1})$ (вона ж має найбільшу оцінку):

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & Q_{4} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \mathbf{40}\,{\color{red}{-}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{10}\,{\color{red}{+}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{10}\,{\color{red}{-}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \mathbf{60}\,{\color{red}{+}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 70 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & {\color{red}{+}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \mathbf{20}\,{\color{red}{-}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
b_{j} & 40 & 20 & 80 & 40 & 180 \\ \hline
\end{array}
$$

Розшифруємо його. Перевеземо **один** ящик маршрутом $P_{3} \to Q_{1}$ ($+6$ грн). Тоді $P_{3}$ має відвезти на ящик менше в $Q_{3}$ ($-5$), $Q_{3}$ отримає натомість ящик від $P_{2}$ ($+4$), $P_{2}$ відвезе на ящик менше в $Q_{2}$ ($-5$), $Q_{2}$ отримає ящик від $P_{1}$ ($+3$), а $P_{1}$ відвезе на ящик менше в $Q_{1}$ ($-9$):

$$\Large
\Delta f = 6 - 5 + 4 - 5 + 3 - 9 = -6 \qquad \Longrightarrow \qquad p_{31} = 6
$$

**Відповідь.** Усі шість оцінок збігаються з оцінками методу потенціалів у Прикладі 8: $p_{13} = -4$, $p_{14} = -9$, $p_{21} = 5$, $p_{24} = -3$, $p_{31} = 6$, $p_{32} = -2$. Два методи дають ті самі числа - різниться лише спосіб їх обчислення.

#### Приклад 13. Повний прогін розподільним методом

Три кар'єри $P_{1}, P_{2}, P_{3}$ добувають $30$, $40$ і $10$ т щебеню на день, три будмайданчики $Q_{1}, Q_{2}, Q_{3}$ потребують $40$, $20$ і $20$ т. Тарифи (сотні грн за тонну):

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 10 \\ \hline
b_{j} & 40 & 20 & 20 & 80 \\ \hline
\end{array}
$$

Розв'язати задачу розподільним методом, побудувавши початковий план методом північно-західного кута.

**Розв'язання.**

*Початковий план.* $x_{11} = \min\{30; 40\} = 30$, $x_{21} = 10$, $x_{22} = 20$, $x_{23} = 10$, $x_{33} = 10$; заповнено $5 = m+n-1$ клітинок,

$$\large
f(X^{0}) = 2 \cdot 30 + 4 \cdot 10 + 5 \cdot 20 + 9 \cdot 10 + 7 \cdot 10 = 360
$$

*Ітерація 1.* Оцінки вільних клітинок:

| Цикл вільної клітинки (перша вершина - сама клітинка) | $p_{ij} = \sum_{-} c - \sum_{+} c$ |
| :-: | :-: |
| $\mathbf{(1,2)^{+}}\ (1,1)^{-}\ (2,1)^{+}\ (2,2)^{-}$ | $(2 + 5) - (4 + 4) = -1$ |
| $\mathbf{(1,3)^{+}}\ (1,1)^{-}\ (2,1)^{+}\ (2,3)^{-}$ | $(2 + 9) - (3 + 4) = {\color{red}{4}}$ |
| $\mathbf{(3,1)^{+}}\ (3,3)^{-}\ (2,3)^{+}\ (2,1)^{-}$ | $(7 + 4) - (4 + 9) = -2$ |
| $\mathbf{(3,2)^{+}}\ (3,3)^{-}\ (2,3)^{+}\ (2,2)^{-}$ | $(7 + 5) - (1 + 9) = 2$ |

Найбільша оцінка $p_{13} = 4$; по її циклу $\theta = \min\{x_{11};\ x_{23}\} = \min\{30;\ {\color{red}{10}}\} = 10$, виходить $(P_{2}, Q_{3})$:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize -1} & \mathbf{30}\,{\color{red}{-}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize 4}}}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -1} & {\color{red}{+}} & \phantom{\scriptsize -1} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -1} & \mathbf{10}\,{\color{red}{+}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -1} & \mathbf{20} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -1} & {\color{red}{\mathbf{10}}}\,{\color{red}{-}} & \phantom{\scriptsize -1} \end{array} & 40 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 2}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize -1} & \mathbf{10} & \phantom{\scriptsize -1} \end{array} & 10 \\ \hline
b_{j} & 40 & 20 & 20 & 80 \\ \hline
\end{array}
$$

$$\large
f(X^{1}) = 360 - 10 \cdot 4 = 320
$$

*Ітерація 2.*

| Цикл вільної клітинки (перша вершина - сама клітинка) | $p_{ij} = \sum_{-} c - \sum_{+} c$ |
| :-: | :-: |
| $\mathbf{(1,2)^{+}}\ (1,1)^{-}\ (2,1)^{+}\ (2,2)^{-}$ | $(2 + 5) - (4 + 4) = -1$ |
| $\mathbf{(2,3)^{+}}\ (2,1)^{-}\ (1,1)^{+}\ (1,3)^{-}$ | $(4 + 3) - (9 + 2) = -4$ |
| $\mathbf{(3,1)^{+}}\ (3,3)^{-}\ (1,3)^{+}\ (1,1)^{-}$ | $(7 + 2) - (4 + 3) = 2$ |
| $\mathbf{(3,2)^{+}}\ (3,3)^{-}\ (1,3)^{+}\ (1,1)^{-}\ (2,1)^{+}\ (2,2)^{-}$ | $(7 + 2 + 5) - (1 + 3 + 4) = {\color{red}{6}}$ |

Зверніть увагу: цикл клітинки $(P_{3}, Q_{2})$ змінився порівняно з ітерацією 1 - камінь $(P_{2}, Q_{3})$ зник, і тепер шлях пролягає через усі три рядки. Входить $(P_{3}, Q_{2})$; $\theta = \min\{x_{33};\ x_{11};\ x_{22}\} = \min\{{\color{red}{10}};\ 20;\ 20\} = 10$, виходить $(P_{3}, Q_{3})$:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize -1} & \mathbf{20}\,{\color{red}{-}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -1} & \mathbf{10}\,{\color{red}{+}} & \phantom{\scriptsize -1} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -1} & \mathbf{20}\,{\color{red}{+}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -1} & \mathbf{20}\,{\color{red}{-}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -4}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & 40 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize 2}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize 6}}}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -1} & {\color{red}{+}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize -1} & {\color{red}{\mathbf{10}}}\,{\color{red}{-}} & \phantom{\scriptsize -1} \end{array} & 10 \\ \hline
b_{j} & 40 & 20 & 20 & 80 \\ \hline
\end{array}
$$

$$\large
f(X^{2}) = 320 - 10 \cdot 6 = 260
$$

*Перевірка оптимальності.*

| Цикл вільної клітинки (перша вершина - сама клітинка) | $p_{ij} = \sum_{-} c - \sum_{+} c$ |
| :-: | :-: |
| $\mathbf{(1,2)^{+}}\ (1,1)^{-}\ (2,1)^{+}\ (2,2)^{-}$ | $(2 + 5) - (4 + 4) = -1$ |
| $\mathbf{(2,3)^{+}}\ (2,1)^{-}\ (1,1)^{+}\ (1,3)^{-}$ | $(4 + 3) - (9 + 2) = -4$ |
| $\mathbf{(3,1)^{+}}\ (3,2)^{-}\ (2,2)^{+}\ (2,1)^{-}$ | $(1 + 4) - (4 + 5) = -4$ |
| $\mathbf{(3,3)^{+}}\ (3,2)^{-}\ (2,2)^{+}\ (2,1)^{-}\ (1,1)^{+}\ (1,3)^{-}$ | $(1 + 4 + 3) - (7 + 5 + 2) = -6$ |

Усі оцінки від'ємні - план оптимальний:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize -1} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{30}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -4}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & 40 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize -4}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -1} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -6}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & 10 \\ \hline
b_{j} & 40 & 20 & 20 & 80 \\ \hline
\end{array}
$$

**Відповідь.** $P_{1}$ везе $10$ т у $Q_{1}$ і $20$ т у $Q_{3}$; $P_{2}$ - $30$ т у $Q_{1}$ і $10$ т у $Q_{2}$; $P_{3}$ - $10$ т у $Q_{2}$;

$$\Large
f^{*} = 2 \cdot 10 + 3 \cdot 20 + 4 \cdot 30 + 5 \cdot 10 + 1 \cdot 10 = 260 \text{ сотень грн}
$$

---

### Транспортна задача з обмеженими пропускними спроможностями. Метод потенціалів

#### Постановка

Часто маршрут не може пропустити скільки завгодно вантажу: обмежена кількість вантажівок, вагонів, пропускна спроможність трубопроводу чи мосту. Тоді до моделі додаються обмеження зверху:

$$\Large
0 \leq x_{ij} \leq d_{ij}, \qquad i = \overline{1,m}, \ j = \overline{1,n}
$$

Пропускну спроможність $d_{ij}$ пишемо в лівому нижньому куті клітинки. Необхідна (але не достатня) умова існування плану:

$$\Large
\sum_{j=1}^{n} d_{ij} \geq a_{i}, \qquad \sum_{i=1}^{m} d_{ij} \geq b_{j}
$$

#### Три типи клітинок

Тепер змінна може «впертися» не лише в нуль, а й у верхню межу. Тому клітинки бувають трьох типів:

|        Тип клітинки        |           Обсяг           | Позначення |  Умова оптимальності  |
| :------------------------: | :-----------------------: | :--------: | :-------------------: |
|   заповнена (базисна)    | $0 < x_{ij} < d_{ij}$ |   $x_{ij}$   |    $p_{ij} = 0$     |
|          порожня           |     $x_{ij} = 0$      |     -      |  $p_{ij} \leq 0$   |
| **насичена** |   $x_{ij} = d_{ij}$   | $x_{ij}^{*}$ |  $p_{ij} \geq 0$   |

Чому для насиченої клітинки умова протилежна? Її обсяг уже не можна збільшити - можна лише **зменшити**. Зменшення на одиницю (з перерозподілом по циклу) змінює витрати на $+p_{ij}$. Якщо $p_{ij} < 0$, зменшення **вигідне** - це порушення умови оптимальності.

Потенціали рахуємо, як і раніше, лише по **заповнених** клітинках ($m+n-1$ штук). Насичені клітинки в рівняння для потенціалів не входять - для методу вони «вільні», хоча вантаж у них є.

#### Що змінюється в алгоритмі

1. **Початковий план** - метод мінімального елемента з урахуванням меж: $x_{ij} = \min\{a_{i}';\ b_{j}';\ d_{ij}\}$. Якщо мінімум дає саме $d_{ij}$ (тобто $d_{ij}$ менше за обидва залишки), клітинка **насичується** ($x_{ij}^{*}$), і **нічого не викреслюємо** - рядок і стовпець ще мають залишки, переходимо до наступної найдешевшої клітинки. Заповненими (базисними) вважаються клітинки, після яких викреслювали рядок або стовпець.
2. **Перевірка оптимальності** - за таблицею вище: порушенням є порожня клітинка з $p_{ij} > 0$ або насичена з $p_{ij} < 0$.
3. **Клітинка, що входить:** та, де порушення найбільше за модулем $|p_{ij}|$. Порожня клітинка отримує знак $+$ (обсяг збільшуємо), насичена - знак $-$ (обсяг зменшуємо); далі знаки по циклу чергуються як завжди.
4. **Крок $\theta$** обмежують обидві межі:

$$\Large
\theta = \min\Big\{ \min_{\text{«}-\text{»}} x_{ij};\ \ \min_{\text{«}+\text{»}} \big(d_{ij} - x_{ij}\big) \Big\}
$$

5. **Що виходить із плану:** якщо $\theta$ визначила «мінусова» клітинка - вона стає **порожньою**; якщо «плюсова» - вона стає **насиченою** ($x^{*}$). Якщо межі досягла сама клітинка, що входила (з $0$ до $d_{ij}$ чи навпаки), набір заповнених клітинок не змінюється.
6. $f(X^{k+1}) = f(X^{k}) - \theta \cdot |p_{i_{0}j_{0}}|$.

**Обережно.** Перевірка потенціалів отримує поправку на насичені клітинки:

$$\Large
f(X) = \sum_{j} b_{j}\nu_{j} - \sum_{i} a_{i}u_{i} - \sum_{x_{ij}^{*}} p_{ij}\,d_{ij}
$$

**Якщо початковий план не будується.** Буває, що жадібний метод «застрягає»: залишки є, але всі доступні клітинки вже насичені. Тоді діємо як у М-методі (Практичне заняття 4): додаємо фіктивного споживача $Q_{n+1}^{\text{ф}}$ і фіктивного постачальника $P_{m+1}^{\text{ф}}$ з необмеженими пропускними спроможностями, тарифами $M$ для клітинок «реальний - фіктивний» і $0$ для клітинки $(P_{m+1}^{\text{ф}}, Q_{n+1}^{\text{ф}})$; їхні обсяги дорівнюють нерозподіленому залишку. Залишок записуємо у фіктивні клітинки, а метод потенціалів сам його витіснить. Якщо в оптимумі якась $M$-клітинка має $x > 0$ - вихідна задача **несумісна**.

#### Приклад 14. Обмежені пропускні спроможності

Три цементні заводи $P_{1}, P_{2}, P_{3}$ відвантажують $50$, $50$ і $20$ т на добу, три будмайданчики $Q_{1}, Q_{2}, Q_{3}$ потребують $50$, $40$ і $30$ т. Через ремонт доріг кожним маршрутом можна перевезти не більше $d_{ij}$ т на добу. Тарифи (сотні грн за тонну, правий верхній кут) та пропускні спроможності (лівий нижній кут):

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 40} & & \phantom{\scriptsize 40}\llap{{\scriptsize 2}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 40} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 40} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 40} & & \phantom{\scriptsize 40}\llap{{\scriptsize 4}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 40} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 40} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 40} & & \phantom{\scriptsize 40}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 30}}\phantom{\scriptsize 40} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 40} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 40} & & \phantom{\scriptsize 40}\llap{{\scriptsize 3}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 40} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 40} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 40} & & \phantom{\scriptsize 40}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 40} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 40} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 40} & & \phantom{\scriptsize 40}\llap{{\scriptsize 9}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 40} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 40} \end{array} & 50 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 40} & & \phantom{\scriptsize 40}\llap{{\scriptsize 6}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 40} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 40} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 40} & & \phantom{\scriptsize 40}\llap{{\scriptsize 1}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 40} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 40} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 40} & & \phantom{\scriptsize 40}\llap{{\scriptsize 6}} \\ \rlap{{\scriptsize 10}}\phantom{\scriptsize 40} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 40} \end{array} & 20 \\ \hline
b_{j} & 50 & 40 & 30 & 120 \\ \hline
\end{array}
$$

Знайти оптимальний план перевезень.

**Розв'язання.**

*Крок 0. Перевірка.* Баланс: $50+50+20 = 120 = 50+40+30$. Пропускні спроможності рядків: $110 \geq 50$, $120 \geq 50$, $90 \geq 20$; стовпців: $120 \geq 50$, $120 \geq 40$, $80 \geq 30$ - необхідна умова виконана.

*Крок 1. Початковий план (мінімальний елемент з урахуванням $d_{ij}$).*

Пропускна спроможність $d_{ij}$ - у лівому нижньому куті клітинки, насичена клітинка позначена зірочкою.

*Заповнення 1.* Найменший тариф серед невикреслених (і ненасичених) - $c_{32} = 1$, клітинка $(P_{3}, Q_{2})$: $x_{32} = \min\{20;\ 40;\ 40\} = 20$, викреслюємо рядок $P_{3}$.

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 30}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \rlap{{\color{gray}{{\scriptsize 10}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
b_{j}' & 50 & 20 & 30 & 100 \\ \hline
\end{array}
$$

*Заповнення 2.* Найменший тариф серед невикреслених (і ненасичених) - $c_{11} = 2$, клітинка $(P_{1}, Q_{1})$: $x_{11} = \min\{50;\ 50;\ 40\} = 40$, мінімум дала пропускна спроможність, тому клітинка **насичена** ($40^{*}$) і нічого не викреслюємо.

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & {\color{red}{\mathbf{40^{*}}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 30}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 10 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \rlap{{\color{gray}{{\scriptsize 10}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
b_{j}' & 10 & 20 & 30 & 60 \\ \hline
\end{array}
$$

*Заповнення 3.* Найменший тариф серед невикреслених (і ненасичених) - $c_{21} = 3$, клітинка $(P_{2}, Q_{1})$: $x_{21} = \min\{50;\ 10;\ 40\} = 10$, викреслюємо стовпець $Q_{1}$.

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \mathbf{40^{*}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 30}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 10 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \rlap{{\color{gray}{{\scriptsize 10}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
b_{j}' & {\color{gray}{0}} & 20 & 30 & 50 \\ \hline
\end{array}
$$

*Заповнення 4.* Найменший тариф серед невикреслених (і ненасичених) - $c_{12} = 4$, клітинка $(P_{1}, Q_{2})$: $x_{12} = \min\{10;\ 20;\ 40\} = 10$, викреслюємо рядок $P_{1}$.

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \mathbf{40^{*}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \rlap{{\color{gray}{{\scriptsize 30}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 40 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \rlap{{\color{gray}{{\scriptsize 10}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
b_{j}' & {\color{gray}{0}} & 10 & 30 & 40 \\ \hline
\end{array}
$$

*Заповнення 5.* Найменший тариф серед невикреслених (і ненасичених) - $c_{22} = 7$, клітинка $(P_{2}, Q_{2})$: $x_{22} = \min\{40;\ 10;\ 40\} = 10$, викреслюємо стовпець $Q_{2}$.

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \mathbf{40^{*}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \rlap{{\color{gray}{{\scriptsize 30}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \rlap{{\color{gray}{{\scriptsize 40}}}}\phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \rlap{{\color{gray}{{\scriptsize 10}}}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} \\ \hline
b_{j}' & {\color{gray}{0}} & {\color{gray}{0}} & 30 & 30 \\ \hline
\end{array}
$$

*Заповнення 6.* Остання клітинка $(P_{2}, Q_{3})$, $c_{23} = 9$: $x_{23} = \min\{30;\ 30;\ 40\} = 30$. Вичерпано і рядок $P_{2}$, і стовпець $Q_{3}$ - весь вантаж розподілено:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \mathbf{40^{*}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 30}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 9}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & {\color{red}{\mathbf{30}}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \rlap{{\scriptsize 10}}\phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 20 \\ \hline
b_{j} & 50 & 40 & 30 & 120 \\ \hline
\end{array}
$$

Заповнені клітинки: $(P_{3}, Q_{2})$, $(P_{2}, Q_{1})$, $(P_{1}, Q_{2})$, $(P_{2}, Q_{2})$, $(P_{2}, Q_{3})$ - рівно $m+n-1 = 5$; насичена - $(P_{1}, Q_{1})$.

$$\large
f(X^{0}) = 2 \cdot 40 + 4 \cdot 10 + 3 \cdot 10 + 7 \cdot 10 + 9 \cdot 30 + 1 \cdot 20 = 510
$$

**Підсумок заповнення:**

| № | Клітинка | $x_{ij} = \min\{a_{i}';\ b_{j}';\ d_{ij}\}$ | Результат |
| :-: | :-: | :-: | :-: |
| 1 | $(P_{3}, Q_{2})$, $c = 1$ | $\min\{20;\ 40;\ 40\} = 20$ | вичерпано $P_{3}$ |
| 2 | $(P_{1}, Q_{1})$, $c = 2$ | $\min\{50;\ 50;\ {\color{red}{40}}\} = 40$ | **насичена** $40^{*}$, нічого не викреслюємо |
| 3 | $(P_{2}, Q_{1})$, $c = 3$ | $\min\{50;\ 10;\ 40\} = 10$ | вичерпано $Q_{1}$ |
| 4 | $(P_{1}, Q_{2})$, $c = 4$ | $\min\{10;\ 20;\ 40\} = 10$ | вичерпано $P_{1}$ |
| 5 | $(P_{2}, Q_{2})$, $c = 7$ | $\min\{40;\ 10;\ 40\} = 10$ | вичерпано $Q_{2}$ |
| 6 | $(P_{2}, Q_{3})$, $c = 9$ | $\min\{30;\ 30;\ 40\} = 30$ | вичерпано $P_{2}$ і $Q_{3}$ |

*Ітерація 1.*

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize -2}}}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 2}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \mathbf{40^{*}}\,{\color{red}{-}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 4}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \mathbf{10}\,{\color{red}{+}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 30}}\phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 3}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \mathbf{10}\,{\color{red}{+}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & {\color{red}{\mathbf{10}}}\,{\color{red}{-}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 9}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \mathbf{30} & \phantom{\scriptsize -2} \end{array} & 50 & -3 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize -9}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 6}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 1}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \mathbf{20} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -3}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 6}} \\ \rlap{{\scriptsize 10}}\phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & 20 & 3 \\ \hline
b_{j} & 50 & 40 & 30 & 120 &  \\ \hline
\nu_{j} & 0 & 4 & 6 &  &  \\ \hline
\end{array}
$$

Потенціали (лише по заповнених клітинках):

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{2} = 0 + 4 = 4 && u_{2} = 4 - 7 = -3 \\
&u_{3} = 4 - 1 = 3 && \nu_{1} = -3 + 3 = 0 && \nu_{3} = -3 + 9 = 6
\end{aligned}
$$

Оцінки:

$$\Large
\begin{aligned}
&p_{11}^{*} = 0 - 0 - 2 = {\color{red}{-2}} && p_{13} = 6 - 0 - 7 = -1 \\
&p_{31} = 0 - 3 - 6 = -9 && p_{33} = 6 - 3 - 6 = -3
\end{aligned}
$$

Порожні клітинки мають $p_{ij} \leq 0$ - для них усе гаразд. А насичена клітинка $(P_{1}, Q_{1})$ має $p_{11}^{*} = -2 < 0$ - це **порушення**.

Обсяг насиченої клітинки $(P_{1}, Q_{1})$ вигідно **зменшити**, тому вона входить у цикл зі знаком $-$:

$$\Large
(1,1)^{-} \to (1,2)^{+} \to (2,2)^{-} \to (2,1)^{+}
$$

$$\Large
\theta = \min\Big\{\underbrace{40;\ {\color{red}{10}}}_{x \text{ у «}-\text{»}};\ \ \underbrace{40 - 10;\ 40 - 10}_{d - x \text{ у «}+\text{»}}\Big\} = 10
$$

$\theta$ визначила «мінусова» клітинка $(P_{2}, Q_{2})$ - вона стає порожньою і виходить. Клітинка $(P_{1}, Q_{1})$ тепер має $x_{11} = 30 < 40$ - вона стала **заповненою**. $f(X^{1}) = 510 - 10 \cdot 2 = 490$.

*Ітерація 2.*

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 2}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \mathbf{30}\,{\color{red}{-}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 4}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \mathbf{20} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize 1}}}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 30}}\phantom{\scriptsize -2} & {\color{red}{+}} & \phantom{\scriptsize -2} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 3}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & {\color{red}{\mathbf{20}}}\,{\color{red}{+}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 9}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \mathbf{30}\,{\color{red}{-}} & \phantom{\scriptsize -2} \end{array} & 50 & -1 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize -7}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 6}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 1}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -2} & \mathbf{20} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 6}} \\ \rlap{{\scriptsize 10}}\phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & 20 & 3 \\ \hline
b_{j} & 50 & 40 & 30 & 120 &  \\ \hline
\nu_{j} & 2 & 4 & 8 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{1} = 0 + 2 = 2 && \nu_{2} = 0 + 4 = 4 \\
&u_{2} = 2 - 3 = -1 && u_{3} = 4 - 1 = 3 && \nu_{3} = -1 + 9 = 8
\end{aligned}
$$

Оцінки: $p_{13} = 8 - 0 - 7 = {\color{red}{1}} > 0$ - порожня клітинка, порушення; $p_{22} = -2$, $p_{31} = -7$, $p_{33} = -1$. Входить $(P_{1}, Q_{3})$ зі знаком $+$:

$$\Large
(1,3)^{+} \to (1,1)^{-} \to (2,1)^{+} \to (2,3)^{-}
$$

$$\Large
\theta = \min\Big\{\underbrace{30;\ 30}_{x \text{ у «}-\text{»}};\ \ \underbrace{30 - 0;\ {\color{red}{40 - 20}}}_{d - x \text{ у «}+\text{»}}\Big\} = 20
$$

Цього разу $\theta$ визначила **«плюсова»** клітинка $(P_{2}, Q_{1})$: вона заповнюється до межі ($x_{21} = 40 = d_{21}$), стає **насиченою** $40^{*}$ і виходить із числа заповнених. $f(X^{2}) = 490 - 20 \cdot 1 = 470$.

*Перевірка оптимальності.*

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 2}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -1} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 4}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -1} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 30}}\phantom{\scriptsize -1} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize -1} \end{array} & 50 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 1}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 3}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -1} & {\color{green}{\mathbf{40^{*}}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 7}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 9}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -1} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize -1} \end{array} & 50 & -2 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize -7}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 6}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 1}} \\ \rlap{{\scriptsize 40}}\phantom{\scriptsize -1} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize -1} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -1} & & \phantom{\scriptsize -1}\llap{{\scriptsize 6}} \\ \rlap{{\scriptsize 10}}\phantom{\scriptsize -1} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -1} \end{array} & 20 & 3 \\ \hline
b_{j} & 50 & 40 & 30 & 120 &  \\ \hline
\nu_{j} & 2 & 4 & 7 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{1} = 0 + 2 = 2 && \nu_{2} = 0 + 4 = 4 \\
&\nu_{3} = 0 + 7 = 7 && u_{3} = 4 - 1 = 3 && u_{2} = 7 - 9 = -2
\end{aligned}
$$

Оцінки: насичена $p_{21}^{*} = 2 + 2 - 3 = 1 \geq 0$; порожні $p_{22} = -1$, $p_{31} = -7$, $p_{33} = -2$ - усі $\leq 0$. Порушень немає - план **оптимальний**.

Перевірка (з поправкою на насичену клітинку):

$$\large
\sum b_{j}\nu_{j} - \sum a_{i}u_{i} - p_{21}d_{21} = 470 - (-40) - 1 \cdot 40 = 470 = f(X^{2}) \quad \checkmark
$$

**Відповідь.** $P_{1}$ везе $10$, $20$ і $20$ т у $Q_{1}, Q_{2}, Q_{3}$; $P_{2}$ - $40$ т у $Q_{1}$ (маршрут завантажено повністю) і $10$ т у $Q_{3}$; $P_{3}$ - $20$ т у $Q_{2}$; $f^{*} = 470$ сотень грн.

**Економічний висновок.** Без обмежень пропускної спроможності оптимум дорівнював би $460$ - обмеження коштують $10$ сотень грн на добу. Оцінка насиченої клітинки $p_{21}^{*} = 1$ показує, що розширення маршруту $P_{2} \to Q_{1}$ на одну тонну зекономило б $1$ сотню грн: за розширення цього маршруту варто платити, якщо воно коштує менше за $1$ сотню грн на тонну.

---

### Особливі умови: заборонені та обов'язкові маршрути

На практиці на окремі маршрути накладають додаткові умови. Усі вони зводяться до звичайної ТЗ:

|                Умова                 |                           Як врахувати                            |
| :----------------------------------: | :---------------------------------------------------------------: |
| маршрут $P_{i} \to Q_{j}$ заборонено ($x_{ij} = 0$) |         тариф $c_{ij} = M$ - «дуже велике» число          |
| привезти **щонайменше** $k$ ($x_{ij} \geq k$) | заздалегідь записати $k$: $a_{i} := a_{i} - k$, $b_{j} := b_{j} - k$; у відповіді $x_{ij} = k + x_{ij}'$ |
|      привезти **рівно** $k$ ($x_{ij} = k$)       |          те саме, а потім заборонити маршрут: $c_{ij} = M$           |
|   привезти **не більше** $k$ ($x_{ij} \leq k$)   |   задача з пропускною спроможністю $d_{ij} = k$ (попередній розділ)   |

**Як поводиться $M$.** У методах мінімального елемента і Фогеля $M$ - найбільший тариф, тому $M$-клітинку заповнюють в останню чергу. Поки жодна $M$-клітинка не заповнена, оцінка кожної з них має вигляд $p_{ij} = (\text{число}) - M < 0$, тобто вона не входить у план. Якщо ж $M$-клітинка опинилась серед заповнених (наприклад, у плані північно-західного кута), $M$ з'являється в потенціалах та оцінках; такі вирази порівнюємо, як у М-методі: спершу за коефіцієнтом при $M$, потім за вільним членом. Якщо в оптимальному плані $M$-клітинка має $x_{ij} > 0$, задача без цього маршруту **несумісна**.

#### Приклад 15. Заборонений і обов'язковий маршрути

Три склади $P_{1}, P_{2}, P_{3}$ ($30$, $60$, $50$ т) постачають три магазини $Q_{1}, Q_{2}, Q_{3}$ ($50$, $40$, $50$ т). Тарифи (сотні грн за тонну):

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
b_{j} & 50 & 40 & 50 & 140 \\ \hline
\end{array}
$$

Додаткові умови: маршрут $P_{1} \to Q_{3}$ закрито (ремонт мосту); за договором склад $P_{3}$ має привезти в $Q_{1}$ щонайменше $20$ т. Знайти оптимальний план.

**Розв'язання.**

*Крок 1. Обов'язкова поставка.* Записуємо $20$ т у $(P_{3}, Q_{1})$ заздалегідь: $a_{3} := 50 - 20 = 30$, $b_{1} := 50 - 20 = 30$; ця поставка коштує $6 \cdot 20 = 120$.

*Крок 2. Заборона.* $c_{13} := M$. Отримуємо задачу:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize M}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
b_{j} & 30 & 40 & 50 & 120 \\ \hline
\end{array}
$$

*Крок 3. Метод Фогеля.*

*Заповнення 1.* Штраф стовпця $Q_{3}$ дорівнює $8 - 2 = 6$: тариф $M$ не входить у два найменші. Найбільший штраф - $6$ (стовпець $Q_{3}$); найдешевша клітинка в ньому - $(P_{2}, Q_{3})$, $c = 2$: $x_{23} = \min\{60; 50\} = 50$, викреслюємо стовпець $Q_{3}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' & \text{штраф} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize M}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 & 3 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{50}}} & \phantom{\scriptsize 00} \end{array} & 10 & 0 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 & 4 \\ \hline
b_{j}' & 30 & 40 & {\color{gray}{0}} & 70 &  \\ \hline
\text{штраф} & 2 & 1 & {\color{red}{6}} &  &  \\ \hline
\end{array}
$$

*Заповнення 2.* Найбільший штраф - $5$ (рядок $P_{2}$); найдешевша клітинка в ньому - $(P_{2}, Q_{1})$, $c = 2$: $x_{21} = \min\{10; 30\} = 10$, викреслюємо рядок $P_{2}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' & \text{штраф} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize M}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 & 3 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \mathbf{50} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} & {\color{red}{5}} \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 & 4 \\ \hline
b_{j}' & 20 & 40 & {\color{gray}{0}} & 60 &  \\ \hline
\text{штраф} & 2 & 1 & - &  &  \\ \hline
\end{array}
$$

*Заповнення 3.* Найбільший штраф - $4$ (рядок $P_{3}$); найдешевша клітинка в ньому - $(P_{3}, Q_{2})$, $c = 2$: $x_{32} = \min\{30; 40\} = 30$, викреслюємо рядок $P_{3}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' & \text{штраф} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize M}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 & 3 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & \mathbf{50} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} & - \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 2}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{30}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 8}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} & {\color{red}{4}} \\ \hline
b_{j}' & 20 & 10 & {\color{gray}{0}} & 30 &  \\ \hline
\text{штраф} & 2 & 1 & - &  &  \\ \hline
\end{array}
$$

*Заповнення 4.* Залишився один рядок $P_{1}$, вибору вже немає: $x_{11} = 20$, $x_{12} = 10$ - весь вантаж розподілено:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize M}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \mathbf{50} & \phantom{\scriptsize 00} \end{array} & 60 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \mathbf{30} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
b_{j} & 30 & 40 & 50 & 120 \\ \hline
\end{array}
$$

**Підсумок заповнення:**

| № | Штрафи рядків $P_{1};\ P_{2};\ P_{3}$ | Штрафи стовпців $Q_{1};\ Q_{2};\ Q_{3}$ | Обираємо | $x_{ij}$ | Викреслюємо |
| :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | $3;\ 0;\ 4$ | $2;\ 1;\ {\color{red}{6}}$ | $(P_{2}, Q_{3})$, $c = 2$ | $\min\{60; 50\} = 50$ | $Q_{3}$ |
| 2 | $3;\ {\color{red}{5}};\ 4$ | $2;\ 1;\ -$ | $(P_{2}, Q_{1})$, $c = 2$ | $\min\{10; 30\} = 10$ | $P_{2}$ |
| 3 | $3;\ -;\ {\color{red}{4}}$ | $2;\ 1;\ -$ | $(P_{3}, Q_{2})$, $c = 2$ | $\min\{30; 40\} = 30$ | $P_{3}$ |
| 4 | залишився один рядок $P_{1}$ | | $(P_{1}, Q_{1})$, $(P_{1}, Q_{2})$ | $20$ і $10$ | усе |

*Крок 4. Перевірка потенціалами.*

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize 4-M} & & \phantom{\scriptsize 4-M}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 4-M} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize 4-M} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize 4-M} & & \phantom{\scriptsize 4-M}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 4-M} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize 4-M} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 4-M}}\phantom{\scriptsize 4-M} & & \phantom{\scriptsize 4-M}\llap{{\scriptsize M}} \\ \phantom{\scriptsize 4-M} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 4-M} \end{array} & 30 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize 4-M} & & \phantom{\scriptsize 4-M}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 4-M} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize 4-M} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -8}}\phantom{\scriptsize 4-M} & & \phantom{\scriptsize 4-M}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 4-M} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 4-M} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize 4-M} & & \phantom{\scriptsize 4-M}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 4-M} & {\color{green}{\mathbf{50}}} & \phantom{\scriptsize 4-M} \end{array} & 60 & 2 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize 4-M} & & \phantom{\scriptsize 4-M}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 4-M} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 4-M} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize 4-M} & & \phantom{\scriptsize 4-M}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 4-M} & {\color{green}{\mathbf{30}}} & \phantom{\scriptsize 4-M} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -3}}\phantom{\scriptsize 4-M} & & \phantom{\scriptsize 4-M}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 4-M} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 4-M} \end{array} & 30 & -1 \\ \hline
b_{j} & 30 & 40 & 50 & 120 &  \\ \hline
\nu_{j} & 4 & 1 & 4 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{1} = 0 + 4 = 4 && \nu_{2} = 0 + 1 = 1 \\
&u_{2} = 4 - 2 = 2 && u_{3} = 1 - 2 = -1 && \nu_{3} = 2 + 2 = 4
\end{aligned}
$$

Оцінки: $p_{13} = 4 - 0 - M = 4 - M < 0$, $p_{22} = -8$, $p_{31} = -1$, $p_{33} = -3$ - план оптимальний. Вартість без обов'язкової поставки: $4 \cdot 20 + 1 \cdot 10 + 2 \cdot 10 + 2 \cdot 50 + 2 \cdot 30 = 270$.

*Крок 5. Повертаємось до вихідної задачі:* $x_{31} = 20 + 0 = 20$.

**Відповідь.**

$$\Large
X^{*} = \begin{pmatrix} 20 & 10 & 0 \\ 10 & 0 & 50 \\ 20 & 30 & 0 \end{pmatrix}, \qquad f^{*} = 270 + 120 = 390 \text{ сотень грн}
$$

Без додаткових умов оптимум дорівнює $350$ (тоді возили б $30$ т маршрутом $P_{1} \to Q_{3}$ і лише $10$ т з $P_{3}$ у $Q_{1}$). Отже, закритий міст і договір разом коштують $40$ сотень грн.

---

### Транспортна задача на максимум

Якщо в таблиці не тарифи, а **прибуток** $r_{ij}$ з одиниці вантажу (виручка мінус витрати), шукаємо

$$\Large
F(X) = \sum_{i=1}^{m}\sum_{j=1}^{n} r_{ij}x_{ij} \to \max
$$

**Спосіб 1 (рекомендований): звести до мінімуму.** Беремо $R = \max r_{ij}$ і переходимо до «тарифів недоотриманого прибутку» $c_{ij} = R - r_{ij} \geq 0$. Оскільки в будь-якому плані $\sum x_{ij} = \sum a_{i}$, то

$$\Large
\begin{gathered}
f(X) = \sum_{i}\sum_{j} (R - r_{ij})x_{ij} = R\sum_{i} a_{i} - F(X) \\[4px]
\Longrightarrow \qquad F^{*} = R\sum_{i} a_{i} - f^{*}
\end{gathered}
$$

Мінімізуючи $f$, ми максимізуємо $F$, а всі методи заняття працюють без змін.

**Спосіб 2: обернути правила.** Можна працювати з прибутками напряму, змінивши «напрям» усіх правил:

|                   |           Задача на $\min$           |          Задача на $\max$          |
| :---------------: | :----------------------------------: | :--------------------------------: |
|  Північно-західний кут  |              без змін               |              без змін              |
| Мінімальний елемент | найменший тариф | **найбільший** прибуток |
|   Штраф Фогеля    |   різниця двох найменших тарифів    |  різниця двох **найбільших** прибутків  |
| Критерій оптимальності |           усі $p_{ij} \leq 0$           |          усі $p_{ij} \geq 0$          |
| Входить клітинка  |       з найбільшою $p_{ij} > 0$       |      з найменшою $p_{ij} < 0$      |

Потенціали та оцінки рахуються так само, лише з прибутками замість тарифів: $\nu_{j} - u_{i} = r_{ij}$ у заповнених клітинках, $p_{ij} = \nu_{j} - u_{i} - r_{ij}$.

#### Приклад 16. Максимізація прибутку

Фабрика морозива має три цехи $P_{1}, P_{2}, P_{3}$ ($30$, $50$, $30$ ящиків) і три точки продажу $Q_{1}, Q_{2}, Q_{3}$ ($40$, $20$, $50$ ящиків). Прибуток з ящика $r_{ij}$ (сотні грн) з урахуванням виробництва та доставки:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 10}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & 50 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 11}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 12}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & 30 \\ \hline
b_{j} & 40 & 20 & 50 & 110 \\ \hline
\end{array}
$$

Знайти план з найбільшим прибутком.

**Розв'язання.**

*Крок 1. Зведення до мінімуму.* $R = \max r_{ij} = 12$, $c_{ij} = 12 - r_{ij}$:

$$\Large
C = 12 - \begin{pmatrix} 8 & 7 & 5 \\ 10 & 6 & 9 \\ 8 & 11 & 12 \end{pmatrix} = \begin{pmatrix} 4 & 5 & 7 \\ 2 & 6 & 3 \\ 4 & 1 & 0 \end{pmatrix}
$$

*Крок 2. Метод Фогеля для $C$.*

*Заповнення 1.* Найбільший штраф - $4$ (стовпець $Q_{2}$); найдешевша клітинка в ньому - $(P_{3}, Q_{2})$, $c = 1$: $x_{32} = \min\{30; 20\} = 20$, викреслюємо стовпець $Q_{2}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' & \text{штраф} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 & 1 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 & 1 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{20}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 10 & 1 \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & 50 & 90 &  \\ \hline
\text{штраф} & 2 & {\color{red}{4}} & 3 &  &  \\ \hline
\end{array}
$$

*Заповнення 2.* Найбільший штраф - $4$ (рядок $P_{3}$); найдешевша клітинка в ньому - $(P_{3}, Q_{3})$, $c = 0$: $x_{33} = \min\{10; 50\} = 10$, викреслюємо рядок $P_{3}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' & \text{штраф} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 & 3 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 50 & 1 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 0}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} & {\color{red}{4}} \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & 40 & 80 &  \\ \hline
\text{штраф} & 2 & - & 3 &  &  \\ \hline
\end{array}
$$

*Заповнення 3.* Найбільший штраф - $4$ (стовпець $Q_{3}$); найдешевша клітинка в ньому - $(P_{2}, Q_{3})$, $c = 3$: $x_{23} = \min\{50; 40\} = 40$, викреслюємо стовпець $Q_{3}$.

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i}' & \text{штраф} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 5}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 7}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 & 3 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 6}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 3}}}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{40}}} & \phantom{\scriptsize 00} \end{array} & 10 & 1 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 4}}}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 1}}}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\color{gray}{{\scriptsize 0}}}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & {\color{gray}{0}} & - \\ \hline
b_{j}' & 40 & {\color{gray}{0}} & {\color{gray}{0}} & 40 &  \\ \hline
\text{штраф} & 2 & - & {\color{red}{4}} &  &  \\ \hline
\end{array}
$$

*Заповнення 4.* Залишився один стовпець $Q_{1}$, вибору вже немає: $x_{11} = 30$, $x_{21} = 10$ - весь вантаж розподілено:

$$\large
\begin{array}{|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} \\ \hline
P_{1} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{30}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
P_{2} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize 00} & {\color{red}{\mathbf{10}}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize 00} & \mathbf{40} & \phantom{\scriptsize 00} \end{array} & 50 \\ \hline
P_{3} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize 00} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize 00} & \mathbf{20} & \phantom{\scriptsize 00} \end{array} & \begin{array}{lcr}\phantom{\scriptsize 00} & & \phantom{\scriptsize 00}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize 00} & \mathbf{10} & \phantom{\scriptsize 00} \end{array} & 30 \\ \hline
b_{j} & 40 & 20 & 50 & 110 \\ \hline
\end{array}
$$

$f(X^{0}) = 4 \cdot 30 + 2 \cdot 10 + 3 \cdot 40 + 1 \cdot 20 + 0 \cdot 10 = 280$.

**Підсумок заповнення:**

| № | Штрафи рядків $P_{1};\ P_{2};\ P_{3}$ | Штрафи стовпців $Q_{1};\ Q_{2};\ Q_{3}$ | Обираємо | $x_{ij}$ | Викреслюємо |
| :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | $1;\ 1;\ 1$ | $2;\ {\color{red}{4}};\ 3$ | $(P_{3}, Q_{2})$, $c = 1$ | $\min\{30; 20\} = 20$ | $Q_{2}$ |
| 2 | $3;\ 1;\ {\color{red}{4}}$ | $2;\ -;\ 3$ | $(P_{3}, Q_{3})$, $c = 0$ | $\min\{10; 50\} = 10$ | $P_{3}$ |
| 3 | $3;\ 1;\ -$ | $2;\ -;\ {\color{red}{4}}$ | $(P_{2}, Q_{3})$, $c = 3$ | $\min\{50; 40\} = 40$ | $Q_{3}$ |
| 4 | залишився один стовпець $Q_{1}$ | | $(P_{1}, Q_{1})$, $(P_{2}, Q_{1})$ | $30$ і $10$ | усе |

*Крок 3. Ітерація 1.*

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -2} & \mathbf{30}\,{\color{red}{-}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\color{red}{{\scriptsize 1}}}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -2} & {\color{red}{+}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & 30 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize -2} & \mathbf{10}\,{\color{red}{+}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -2} & \mathbf{40}\,{\color{red}{-}} & \phantom{\scriptsize -2} \end{array} & 50 & 2 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize -5}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -2} & {\color{red}{\mathbf{20}}}\,{\color{red}{-}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize -2} & \mathbf{10}\,{\color{red}{+}} & \phantom{\scriptsize -2} \end{array} & 30 & 5 \\ \hline
b_{j} & 40 & 20 & 50 & 110 &  \\ \hline
\nu_{j} & 4 & 6 & 5 &  &  \\ \hline
\end{array}
$$

$$\large
\begin{aligned}
&u_{1} = 0 && \nu_{1} = 0 + 4 = 4 && u_{2} = 4 - 2 = 2 \\
&\nu_{3} = 2 + 3 = 5 && u_{3} = 5 - 0 = 5 && \nu_{2} = 5 + 1 = 6
\end{aligned}
$$

Оцінки: $p_{12} = 6 - 0 - 5 = {\color{red}{1}}$, $p_{13} = -2$, $p_{22} = -2$, $p_{31} = -5$. Входить $(P_{1}, Q_{2})$, цикл із $6$ вершин:

$$\large
\begin{gathered}
(1,2)^{+} \to (1,1)^{-} \to (2,1)^{+} \to (2,3)^{-} \to (3,3)^{+} \to (3,2)^{-} \\
\theta = \min\{x_{11};\ x_{23};\ x_{32}\} = \min\{30;\ 40;\ {\color{red}{20}}\} = 20
\end{gathered}
$$

Виходить $(P_{3}, Q_{2})$; $f(X^{1}) = 280 - 20 \cdot 1 = 260$.

*Крок 4. Перевірка оптимальності.*

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -2} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize -2} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -2}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & 30 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 2}} \\ \phantom{\scriptsize -2} & {\color{green}{\mathbf{30}}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -3}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 3}} \\ \phantom{\scriptsize -2} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize -2} \end{array} & 50 & 2 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize -5}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 4}} \\ \phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize -1}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 1}} \\ \phantom{\scriptsize -2} & \vphantom{\mathbf{0}} & \phantom{\scriptsize -2} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize -2} & & \phantom{\scriptsize -2}\llap{{\scriptsize 0}} \\ \phantom{\scriptsize -2} & {\color{green}{\mathbf{30}}} & \phantom{\scriptsize -2} \end{array} & 30 & 5 \\ \hline
b_{j} & 40 & 20 & 50 & 110 &  \\ \hline
\nu_{j} & 4 & 5 & 5 &  &  \\ \hline
\end{array}
$$

Потенціали $u = (0;\ 2;\ 5)$, $\nu = (4;\ 5;\ 5)$; оцінки $p_{13} = -2$, $p_{22} = -3$, $p_{31} = -5$, $p_{32} = -1$ - план оптимальний, $f^{*} = 260$.

*Крок 5. Повертаємось до прибутку:*

$$\Large
F^{*} = R\sum a_{i} - f^{*} = 12 \cdot 110 - 260 = 1060
$$

Пряма перевірка:

$$\large
F(X^{*}) = 8 \cdot 10 + 7 \cdot 20 + 10 \cdot 30 + 9 \cdot 20 + 12 \cdot 30 = 1060
$$

*Крок 6. Перевірка способом 2.* Обчислимо потенціали за прибутками ($\nu_{j} - u_{i} = r_{ij}$ у тих самих заповнених клітинках):

$$\large
\begin{array}{|c|c|c|c|c|c|}
\hline
 & Q_{1} & Q_{2} & Q_{3} & a_{i} & u_{i} \\ \hline
P_{1} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 10} & {\color{green}{\mathbf{10}}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 7}} \\ \phantom{\scriptsize 10} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 2}}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 5}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & 30 & 0 \\ \hline
P_{2} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 10}} \\ \phantom{\scriptsize 10} & {\color{green}{\mathbf{30}}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 3}}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 6}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 9}} \\ \phantom{\scriptsize 10} & {\color{green}{\mathbf{20}}} & \phantom{\scriptsize 10} \end{array} & 50 & -2 \\ \hline
P_{3} & \begin{array}{lcr}\rlap{{\scriptsize 5}}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 8}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 1}}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 11}} \\ \phantom{\scriptsize 10} & \vphantom{\mathbf{0}} & \phantom{\scriptsize 10} \end{array} & \begin{array}{lcr}\rlap{{\scriptsize 0}}\phantom{\scriptsize 10} & & \phantom{\scriptsize 10}\llap{{\scriptsize 12}} \\ \phantom{\scriptsize 10} & {\color{green}{\mathbf{30}}} & \phantom{\scriptsize 10} \end{array} & 30 & -5 \\ \hline
b_{j} & 40 & 20 & 50 & 110 &  \\ \hline
\nu_{j} & 8 & 7 & 7 &  &  \\ \hline
\end{array}
$$

Усі оцінки $p_{ij} \geq 0$ - за правилом задачі на максимум план оптимальний. (Порівняйте: оцінки тут протилежні за знаком до оцінок у таблиці кроку 4.)

**Відповідь.** $P_{1}$: $10$ ящиків у $Q_{1}$, $20$ у $Q_{2}$; $P_{2}$: $30$ у $Q_{1}$, $20$ у $Q_{3}$; $P_{3}$: $30$ у $Q_{3}$. Найбільший прибуток $F^{*} = 1060$ сотень грн.

---


### Загальний алгоритм розв'язання ТЗ (шпаргалка)

1. **Баланс.** Порівняти $\sum a_{i}$ та $\sum b_{j}$; за потреби додати фіктивного споживача (надлишок) або постачальника (дефіцит).
2. **Особливі умови.** Заборонені маршрути - $c_{ij} = M$; обов'язкові поставки - записати заздалегідь і зменшити $a_{i}$, $b_{j}$; обмеження зверху - $d_{ij}$.
3. **Максимум** - перейти до $c_{ij} = R - r_{ij}$.
4. **Початковий план** - Фогель (зазвичай найкращий), мінімальний елемент або північно-західний кут (якщо задано в умові).
5. **Кількість заповнених клітинок** - має бути $m+n-1$; якщо менше - збурення $\varepsilon$ або нуль-поставка.
6. **Метод потенціалів:** $u_{1} = 0$ $\to$ потенціали $\to$ перевірка $\sum b_{j}\nu_{j} - \sum a_{i}u_{i} = f$ $\to$ оцінки $p_{ij}$ $\to$ якщо всі $p_{ij} \leq 0$, стоп $\to$ інакше цикл, $\theta$, зсув, $f := f - \theta p_{i_{0}j_{0}}$.
7. **Відповідь** - повернутися до вихідної задачі: відкинути фіктивні пункти (і пояснити їхній зміст), додати обов'язкові поставки, перерахувати прибуток для задачі на максимум.

|               Типова помилка                |                   Як уникнути                   |
| :-----------------------------------------: | :---------------------------------------------: |
|    забули перевірити баланс    |          пункт 1 алгоритму - завжди першим          |
| у вироджений план не дописали нуль, і частину потенціалів не вдається знайти | після побудови плану та після кожної ітерації перевіряти, що заповнених клітинок $m+n-1$ |
|   цикл повертає не в заповненій клітинці    |  вершини циклу - лише заповнені клітинки (метод викреслювання)  |
|  переплутали знаки: $\theta$ взяли з «плюсових» клітинок  |  $\theta$ - мінімум серед «мінусових» (у задачі з $d_{ij}$ - ще й $d_{ij} - x_{ij}$ у «плюсових»)  |
|        вартість після ітерації зросла         |   перевірити потенціали тотожністю $\sum b_{j}\nu_{j} - \sum a_{i}u_{i} = f$    |
| у відповіді задачі на максимум наведено $f^{*}$ замість $F^{*}$ | повернутися до прибутку: $F^{*} = R\sum a_{i} - f^{*}$ |

---

## Домашнє завдання (на +2 додаткових бали)

Задачі підвищеного рівня складності:

1. **Аналіз чутливості тарифів.** Для оптимального плану Прикладу 8:
   (а) у яких межах може змінюватися тариф $c_{14}$ (маршрут $P_{1} \to Q_{4}$ не використовується), щоб знайдений план залишався оптимальним?
   (б) те саме для тарифу $c_{13}$ - маршруту, який **використовується**. Зверніть увагу: зміна тарифу заповненої клітинки змінює потенціали.
   (в) Цех $P_{1}$ може випекти ще $30$ ящиків, а супермаркет $Q_{4}$ готовий їх купити. Оцініть за потенціалами, на скільки зростуть витрати на доставку, а потім розв'яжіть нову задачу. Чому відповіді не збігаються і до якого обсягу додаткового замовлення оцінка за потенціалами точна?

2. **Транспортна задача за критерієм часу.** Вантаж швидкопсувний, тому важлива не вартість, а **час**: доставку завершено тоді, коли прибуває остання партія. Час перевезення $t_{ij}$ (год), запаси та потреби:

$$\large
T = \begin{pmatrix} 4 & 7 & 3 \\ 6 & 2 & 8 \\ 5 & 9 & 1 \end{pmatrix}, \qquad a = (30;\ 40;\ 30), \qquad b = (50;\ 20;\ 30)
$$

   Потрібно знайти план, у якому **найдовший** з використаних маршрутів ($\max\limits_{x_{ij} > 0} t_{ij}$) є якнайкоротшим. Запропонуйте метод розв'язання, який використовує заборонені маршрути ($c_{ij} = M$) і перевірку існування допустимого плану, та застосуйте його. Чи єдиний отриманий план? Як серед усіх «найшвидших» планів вибрати найдешевший, якщо додатково задано тарифи?
