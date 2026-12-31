# Графічний метод розв'язання задач оптимізації

**Тема.** Графічний метод; зведення задачі до двох змінних; дискретні та нелінійні задачі. **Вартість.** 5 балів. 
**Опорні матеріали.** Практичні заняття 2-3

**Мета роботи.** Навчитися будувати допустиму множину на площині, знаходити оптимум переміщенням лінії рівня та перебором вершин, розпізнавати всі чотири можливі випадки розв'язності ЗЛП, зводити задачу з $n > 2$ змінними до двовимірної методом Жордана-Гаусса, а також застосовувати графічний метод до дискретних і нелінійних задач.

---

### Що необхідно зробити для кожної задачі

1. **Перевірити розмірність.** Якщо $n = 2$ — одразу переходити до кроку 3. Якщо $n > 2$ — виконати крок 2.
2. **Звести задачу до двох змінних.** Записати розширену матрицю $(A  |  \vec b)$ системи рівнянь, методом Жордана-Гаусса викреслити залежні рівняння, обчислити $\text{rank}(A)$ та $\text{rank}(A \, | \, \vec b)$ і переконатися, що $n - \text{rank}(A) = 2$. Виразити базисні змінні через вільні, підставити їх у критерій та в усі нерівності, а умови на знак базисних змінних перетворити на нерівності відносно вільних. Отримана задача від двох змінних — робоча.
3. **Побудувати $D_{f}$.** Для кожного обмеження провести граничну пряму, визначити потрібну півплощину, виділити перетин. Обмеження **пронумерувати** і на рисунку підписати номери прямих.
4. **Побудувати лінії рівня.** Відкласти вектор $\vec{c} = \nabla f$ з початку координат, провести перпендикулярну до нього лінію рівня та вказати стрілкою напрям її руху
5. **Знайти оптимум.** Записати систему активних обмежень в останній точці дотику, розв'язати її, обчислити $f^{*}$.
6. **Записати відповідь:** точку (або множину) оптимуму та значення $f^{*}$.

### Оформлення та здача

Кожен студент виконує **5 задач** відповідно до свого варіанту (див. розділ «Таблиця розподілу задач за варіантами» нижче). Номер варіанту = номер студента у списку групи. Кожна задача коштує 1 бал.

Звіт:
1. На першій сторінці вказати ПІБ виконавця, групу та варіант.
2. Задачі подавати **у порядку 1-5**.
3. Усередині задачі — підрозділи за кроками з розділу «Що необхідно зробити для кожної задачі».
4. Кожна задача супроводжується **рисунком**. Рисунок можете виконувати від руки або у графічному калькуляторі. Варто попрактикуватися робити це самому, а коли зрозумієте, що все зрозуміло - для простоти використовувати вже програмне забезпечення: [GeoGebra](https://www.geogebra.org/graphing), [Desmos](https://www.desmos.com/calculator?lang=uk), [WolframAlpha](https://www.wolframalpha.com/)
5. Назва файлу: `Лабораторна_3_Прізвище_Варіант.pdf` (приймаються лише pdf!)

---

## Таблиця розподілу задач за варіантами

Номер варіанту відповідає номеру студента у списку групи.

|Варіант|Задача 1|Задача 2|Задача 3|Задача 4|Задача 5|
|:-:|:-:|:-:|:-:|:-:|:-:|
|**1**|1|11|25|31|46|
|**2**|2|18|28|40|49|
|**3**|3|15|21|39|42|
|**4**|4|12|24|38|45|
|**5**|5|19|27|37|48|
|**6**|6|16|30|36|41|
|**7**|7|13|23|35|44|
|**8**|8|20|26|34|47|
|**9**|9|17|29|33|50|
|**10**|10|14|22|32|43|
|**11**|1|14|30|35|43|
|**12**|2|11|23|34|46|
|**13**|3|18|26|33|49|
|**14**|4|15|29|32|42|
|**15**|5|12|22|31|45|
|**16**|6|19|25|40|48|
|**17**|7|16|28|39|41|
|**18**|8|13|21|38|44|
|**19**|9|20|24|37|47|
|**20**|10|17|27|36|50|
|**21**|1|17|25|39|50|
|**22**|2|14|28|38|43|
|**23**|3|11|21|37|46|
|**24**|4|18|24|36|49|
|**25**|5|15|27|35|42|
|**26**|6|12|30|34|45|
|**27**|7|19|23|33|48|
|**28**|8|16|26|32|41|
|**29**|9|13|29|31|44|
|**30**|10|20|22|40|47|

---

## Задачі

### Задачі 1-10. Базові задачі

- Розв'язати графічним методом
- Розв'язати методом перебору вершин

$$\Large
\begin{aligned}
1. \qquad &f(x_{1}, x_{2}) = 3x_{1} + 4x_{2} \to \max \\
&\begin{cases}
2x_{1} + x_{2} \leq 12 \\
x_{1} + 2x_{2} \leq 12 \\
x_{1} + x_{2} \geq 2 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
2. \qquad &f(x_{1}, x_{2}) = 4x_{1} + 5x_{2} \to \max \\
&\begin{cases}
2x_{1} + x_{2} \leq 16 \\
x_{1} + 3x_{2} \leq 18 \\
x_{1} \geq 3 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
3. \qquad &f(x_{1}, x_{2}) = 4x_{1} + 3x_{2} \to \min \\
&\begin{cases}
x_{1} + x_{2} \geq 8 \\
x_{1} + 3x_{2} \geq 12 \\
x_{2} \leq 10 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
4. \qquad &f(x_{1}, x_{2}) = 2x_{1} + 5x_{2} \to \max \\
&\begin{cases}
x_{1} + x_{2} \leq 10 \\
x_{1} + 3x_{2} \leq 18 \\
x_{2} \geq 1 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
5. \qquad &f(x_{1}, x_{2}) = 5x_{1} + 4x_{2} \to \min \\
&\begin{cases}
2x_{1} + x_{2} \geq 10 \\
x_{1} + 2x_{2} \geq 8 \\
x_{1} + x_{2} \leq 12 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
6. \qquad &f(x_{1}, x_{2}) = 5x_{1} + 4x_{2} \to \max \\
&\begin{cases}
3x_{1} + 2x_{2} \leq 24 \\
x_{1} + x_{2} \leq 10 \\
x_{1} + x_{2} \geq 3 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
7. \qquad &f(x_{1}, x_{2}) = 3x_{1} + 5x_{2} \to \min \\
&\begin{cases}
x_{1} + x_{2} \geq 7 \\
2x_{1} + x_{2} \geq 10 \\
x_{2} \geq 1 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
8. \qquad &f(x_{1}, x_{2}) = 7x_{1} + 3x_{2} \to \max \\
&\begin{cases}
x_{1} + x_{2} \leq 12 \\
4x_{1} + x_{2} \leq 24 \\
x_{1} \geq 1 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
9. \qquad &f(x_{1}, x_{2}) = 2x_{1} + 6x_{2} \to \min \\
&\begin{cases}
x_{1} + 2x_{2} \geq 10 \\
3x_{1} + x_{2} \geq 15 \\
x_{1} \leq 12 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
10. \qquad &f(x_{1}, x_{2}) = 5x_{1} + 6x_{2} \to \max \\
&\begin{cases}
2x_{1} + 3x_{2} \leq 24 \\
x_{1} + x_{2} \leq 10 \\
x_{2} \geq 2 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


---

### Задачі 11-20. ЗЛП із розширеною системою обмежень

- Розв'язати графічним методом
- Записати множину розв'язків $O$ у явному вигляді:
$$\Large 
\begin{aligned}
& O = \text{Arg} \min_{\vec{x} \in D_{f}} f(\vec{x}) = \text{Arg} \ f(\vec x^*) \\
& O = \text{Arg} \max_{\vec{x} \in D_{f}} f(\vec{x})= \text{Arg} \ f(\vec x^*) \\
\end{aligned}
$$

$$\Large
\begin{aligned}
11. \qquad &f(x_{1}, x_{2}) = 3x_{1} + 2x_{2} \to \max \\
&\begin{cases}
2x_{1} + x_{2} \leq 10 \\
x_{1} + 3x_{2} \leq 15 \\
x_{1} \leq 4 \\
x_{1} + x_{2} \geq 2 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
12. \qquad &f(x_{1}, x_{2}) = 2x_{1} + 3x_{2} \to \max \\
&\begin{cases}
2x_{1} + 3x_{2} \leq 24 \\
x_{1} + x_{2} \leq 10 \\
x_{2} \leq 6 \\
x_{1} \leq 9 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
13. \qquad &f(x_{1}, x_{2}) = 4x_{1} + 6x_{2} \to \min \\
&\begin{cases}
x_{1} + x_{2} \geq 10 \\
2x_{1} + x_{2} \geq 14 \\
x_{1} + 3x_{2} \geq 18 \\
x_{1} \leq 12 \\
x_{2} \leq 12 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
14. \qquad &f(x_{1}, x_{2}) = 3x_{1} + 2x_{2} \to \max \\
&\begin{cases}
-x_{1} + x_{2} \leq 4 \\
x_{1} - 2x_{2} \leq 6 \\
2x_{1} - 3x_{2} \leq 18 \\
x_{1} + x_{2} \geq 3 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
15. \qquad &f(x_{1}, x_{2}) = 4x_{1} + 3x_{2} \to \max \\
&\begin{cases}
2x_{1} + x_{2} \leq 21 \\
x_{1} + x_{2} \leq 14 \\
x_{2} \leq 9 \\
x_{1} \geq 2 \\
x_{2} \geq 1
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
16. \qquad &f(x_{1}, x_{2}) = x_{1} + 4x_{2} \to \min \\
&\begin{cases}
x_{1} + x_{2} \leq 6 \\
2x_{1} + 3x_{2} \geq 24 \\
x_{1} \leq 4 \\
x_{2} \leq 5 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
17. \qquad &f(x_{1}, x_{2}) = 3x_{1} + 2x_{2} \to \min \\
&\begin{cases}
x_{1} + x_{2} \geq 8 \\
x_{1} + 3x_{2} \geq 12 \\
2x_{1} + x_{2} \geq 10 \\
x_{1} \leq 15 \\
x_{2} \leq 15 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
18. \qquad &f(x_{1}, x_{2}) = 4x_{1} + 6x_{2} \to \min \\
&\begin{cases}
2x_{1} + 3x_{2} \geq 24 \\
x_{1} + x_{2} \geq 10 \\
x_{1} \leq 12 \\
x_{2} \leq 12 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
19. \qquad &f(x_{1}, x_{2}) = 8x_{1} + 5x_{2} \to \max \\
&\begin{cases}
4x_{1} + 3x_{2} \leq 48 \\
x_{1} + x_{2} \leq 14 \\
2x_{1} + x_{2} \leq 22 \\
x_{1} \leq 10 \\
x_{2} \leq 12 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
20. \qquad &f(x_{1}, x_{2}) = 2x_{1} + 3x_{2} \to \max \\
&\begin{cases}
x_{1} - 2x_{2} \leq 6 \\
-2x_{1} + x_{2} \leq 6 \\
x_{1} + x_{2} \geq 6 \\
x_{2} \geq 1 \\
x_{1} \geq 0
\end{cases}
\end{aligned}
$$


---

### Задачі 21-30. Зведення до двох змінних

- Скоротити кількість змінних. Якщо це неможливо - вказати причину.
- Розв'язати графічним методом (2D або 3D)
- Записати множину розв'язків $O$ у явному вигляді

$$\Large
\begin{aligned}
21. \qquad &f(\vec{x}) = x_{1} + 2x_{2} + x_{3} + 3x_{4} \to \max \\
&\begin{cases}
x_{1} + x_{2} + x_{3} + x_{4} = 8 \\
x_{1} + 2x_{2} + 3x_{3} + x_{4} = 14 \\
2x_{1} + 3x_{2} + 4x_{3} + 2x_{4} = 25 \\
x_{1} + x_{3} \leq 9 \\
x_{1}, x_{2}, x_{3} \geq 0, \ \ x_{4} \in \mathbb{R}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
22. \qquad &f(\vec{x}) = 3x_{1} + 2x_{2} + x_{3} \to \max \\
&\begin{cases}
x_{1} + x_{2} + x_{3} = 12 \\
x_{1} + 2x_{2} \leq 14 \\
x_{2} + x_{3} \geq 4 \\
x_{1}, x_{2} \geq 0, \ \ x_{3} \in \mathbb{R}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
23. \qquad &f(\vec{x}) = x_{1} + 2x_{2} + x_{3} \to \max \\
&\begin{cases}
x_{1} + x_{2} - x_{3} = 4 \\
x_{1} - x_{2} \leq 6 \\
2x_{1} + x_{3} \geq 2 \\
x_{1}, x_{2} \geq 0, \ \ x_{3} \in \mathbb{R}
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
24. \qquad &f(\vec{x}) = x_{1} + 4x_{2} + 2x_{3} \to \min \\
&\begin{cases}
x_{1} + x_{2} + x_{3} = 10 \\
2x_{1} + x_{2} \geq 8 \\
x_{1} + x_{3} \leq 8 \\
x_{1}, x_{3} \geq 0, \ \ x_{2} \in \mathbb{R}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
25. \qquad &f(\vec{x}) = x_{1} + 3x_{2} + 2x_{3} \to \max \\
&\begin{cases}
x_{1} + x_{2} + x_{3} = 12 \\
x_{2} - x_{1} \leq 4 \\
x_{2} \leq 7 \\
x_{1}, x_{2}, x_{3} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
26. \qquad &f(\vec{x}) = 3x_{1} + x_{2} + 2x_{3} \to \max \\
&\begin{cases}
x_{1} + x_{2} + x_{3} = 6 \\
x_{1} + 2x_{3} \leq 10 \\
x_{1} - x_{2} \geq 2 \\
x_{1}, x_{3} \geq 0, \ \ x_{2} \in \mathbb{R}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
27. \qquad &f(\vec{x}) = x_{1} + 2x_{2} + x_{3} + x_{4} \to \max \\
&\begin{cases}
x_{1} + x_{2} + x_{3} + x_{4} = 12 \\
x_{1} + 2x_{2} + x_{3} + 3x_{4} = 20 \\
2x_{1} + x_{3} \leq 5 \\
x_{3} + x_{4} \leq 2 \\
x_{1}, x_{2}, x_{3}, x_{4} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
28. \qquad &f(\vec{x}) = 3x_{1} + x_{2} + 2x_{3} + x_{4} \to \max \\
&\begin{cases}
x_{1} + x_{2} + x_{3} + x_{4} = 20 \\
x_{1} + 2x_{2} + 3x_{3} + 4x_{4} = 50 \\
x_{2} + x_{4} \geq 4 \\
x_{1}, x_{2}, x_{3}, x_{4} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
29. \qquad &f(\vec{x}) = x_{1} + 2x_{2} + x_{3} \to \max \\
&\begin{cases}
x_{1} + x_{2} + x_{3} + x_{4} = 16 \\
x_{1} + x_{2} + 2x_{3} + 3x_{4} = 24 \\
x_{1} + x_{4} \leq 6 \\
x_{1}, x_{2}, x_{3}, x_{4} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
30. \qquad &f(\vec{x}) = x_{1} + 2x_{2} + 2x_{3} + x_{4} \to \min \\
&\begin{cases}
x_{1} + x_{2} + x_{3} + x_{4} = 14 \\
2x_{1} + x_{2} + 3x_{3} + x_{4} = 20 \\
3x_{1} + 2x_{2} + 4x_{3} + 2x_{4} = 34 \\
x_{1} \leq 20 \\
x_{1}, x_{2}, x_{4} \geq 0, \ \ x_{3} \in \mathbb{R}
\end{cases}
\end{aligned}
$$

---

### Задачі 31-40. Дискретні задачі

- Сформулювати допоміжну (релаксовану) задачу без умови цілочисельності
- Розв'язати допоміжну задачу графічним методом
- Розв'язати основну задачу графічним методом та порівняти результати 


$$\Large
\begin{aligned}
31. \qquad &f(x_{1}, x_{2}) = 7x_{1} + 5x_{2} \to \max \\
&\begin{cases}
3x_{1} + 2x_{2} \leq 13 \\
x_{1} + 3x_{2} \leq 14 \\
x_{1}, x_{2} \geq 0, \ \ x_{1}, x_{2} \in \mathbb{Z}
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
32. \qquad &f(x_{1}, x_{2}) = 4x_{1} + 3x_{2} \to \max \\
&\begin{cases}
2x_{1} + 3x_{2} \leq 17 \\
5x_{1} + 2x_{2} \leq 21 \\
x_{1}, x_{2} \geq 0, \ \ x_{1}, x_{2} \in \mathbb{Z}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
33. \qquad &f(x_{1}, x_{2}) = 3x_{1} + 5x_{2} \to \max \\
&\begin{cases}
2x_{1} + 5x_{2} \leq 23 \\
4x_{1} + x_{2} \leq 17 \\
x_{1}, x_{2} \geq 0, \ \ x_{1} \in \mathbb{Z}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
34. \qquad &f(x_{1}, x_{2}) = 4x_{1} + 3x_{2} \to \min \\
&\begin{cases}
3x_{1} + 2x_{2} \geq 17 \\
x_{1} + 4x_{2} \geq 13 \\
x_{1}, x_{2} \geq 0, \ \ x_{1}, x_{2} \in \mathbb{Z}
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
35. \qquad &f(x_{1}, x_{2}) = 5x_{1} + 6x_{2} \to \max \\
&\begin{cases}
4x_{1} + 3x_{2} \leq 22 \\
x_{1} + 2x_{2} \leq 11 \\
x_{1}, x_{2} \geq 0, \ \ x_{2} \in \mathbb{Z}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
36. \qquad &f(x_{1}, x_{2}) = 6x_{1} + 7x_{2} \to \max \\
&\begin{cases}
5x_{1} + 4x_{2} \leq 27 \\
2x_{1} + 5x_{2} \leq 23 \\
x_{1}, x_{2} \geq 0, \ \ x_{1}, x_{2} \in \mathbb{Z}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
37. \qquad &f(x_{1}, x_{2}) = 5x_{1} + 7x_{2} \to \min \\
&\begin{cases}
2x_{1} + 3x_{2} \geq 19 \\
4x_{1} + x_{2} \geq 17 \\
x_{1}, x_{2} \geq 0, \ \ x_{1}, x_{2} \in \mathbb{Z}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
38. \qquad &f(x_{1}, x_{2}) = 8x_{1} + 3x_{2} \to \max \\
&\begin{cases}
3x_{1} + x_{2} \leq 14 \\
x_{1} + 2x_{2} \leq 13 \\
2x_{1} + 3x_{2} \leq 20 \\
x_{1}, x_{2} \geq 0, \ \ x_{1}, x_{2} \in \mathbb{Z}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
39. \qquad &f(x_{1}, x_{2}) = 2x_{1} + 9x_{2} \to \max \\
&\begin{cases}
3x_{1} + 4x_{2} \leq 19 \\
x_{1} + 6x_{2} \leq 21 \\
x_{1}, x_{2} \geq 0, \ \ x_{1} \in \mathbb{Z}
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
40. \qquad &f(x_{1}, x_{2}) = 9x_{1} + 4x_{2} \to \max \\
&\begin{cases}
7x_{1} + 3x_{2} \leq 31 \\
x_{1} + x_{2} \leq 8 \\
x_{1}, x_{2} \geq 0, \ \ x_{1}, x_{2} \in \mathbb{Z}
\end{cases}
\end{aligned}
$$

---

### Задачі 41-50. Нелінійні задачі

- Розв'язати задачу графічним методом для $\min$
- Розв'язати задачу графічним методом для $\max$



$$\Large
\begin{aligned}
41. \qquad &f(x_{1}, x_{2}) = (x_{1}-2)^2 + (x_{2}-2)^2 \to \text{extr} \\
&\begin{cases}
x_{1} + x_{2} \geq 6 \\
x_{1} \leq 5 \\
x_{2} \leq 5 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
42. \qquad &f(x_{1}, x_{2}) = (x_{1}-9)^2 + (x_{2}-4)^2 \to \text{extr} \\
&\begin{cases}
x_{1} + x_{2} \leq 9 \\
x_{1} \leq 5 \\
x_{2} \geq 1 \\
x_{1} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
43. \qquad &f(x_{1}, x_{2}) = (x_{1}-1)^2 + (x_{2}-1)^2 \to \text{extr} \\
&\begin{cases}
x_{1} + x_{2} \geq 8 \\
x_{1} \leq 7 \\
x_{2} \leq 6 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
44. \qquad &f(x_{1}, x_{2}) = (x_{1}-4)^2 + (x_{2}-5)^2 \to \text{extr} \\
&\begin{cases}
x_{1} + x_{2} \leq 5 \\
x_{1} \geq 1 \\
x_{2} \geq 1
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
45. \qquad &f(x_{1}, x_{2}) = x_{1}x_{2} \to \text{extr} \\
&\begin{cases}
x_{1} + 2x_{2} \leq 12 \\
x_{1} \leq 8 \\
x_{2} \leq 5 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

$$\Large
\begin{aligned}
46. \qquad &f(x_{1}, x_{2}) = (x_{1}-3)^2 + (x_{2}-5)^2 \to \text{extr} \\
&\begin{cases}
2x_{1} + x_{2} \geq 8 \\
x_{1} + x_{2} \leq 9 \\
x_{1} \leq 6 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
47. \qquad &f(x_{1}, x_{2}) = x_{1}^2 + 2x_{2}^2 \to \text{extr} \\
&\begin{cases}
x_{1} + x_{2} \geq 6 \\
x_{1} \leq 8 \\
x_{2} \leq 8 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
48. \qquad &f(x_{1}, x_{2}) = (x_{1}-5)^2 + (x_{2}-3)^2 \to \text{extr} \\
&\begin{cases}
x_{1} + x_{2} \leq 4 \\
x_{1} + 3x_{2} \geq 3 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
49. \qquad &f(x_{1}, x_{2}) = (x_{1}-3)^2 + (x_{2}-8)^2 \to \text{extr} \\
&\begin{cases}
x_{1} + x_{2} \leq 9 \\
1 \leq x_{1} \leq 4 \\
x_{2} \geq 1
\end{cases}
\end{aligned}
$$


$$\Large
\begin{aligned}
50. \qquad &f(x_{1}, x_{2}) = x_{1}^2 + x_{2}^2 - 4x_{1} - 6x_{2} \to \text{extr} \\
&\begin{cases}
x_{1} + x_{2} \geq 7 \\
x_{1} \leq 6 \\
x_{2} \leq 6 \\
x_{1}, x_{2} \geq 0
\end{cases}
\end{aligned}
$$

