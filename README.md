Практична робота 5: Об'єкти (Варіант 1)

Опис проекту
Реалізовано систему управління користувачами (User Management System).

Система дозволяє:
- створювати користувачів
- редагувати їх
- видаляти
- отримувати список користувачів
- фільтрувати за роллю

Властивості:
- id
- name
- email
- role
- createdAt

Методи:
- getInfo() — інформація про користувача
- updateProfile(data) — оновлення профілю (immutable)
- isAdmin() — перевірка ролі

Особливості:
- валідація email
- використання this



# UserManager

Методи:
- createUser(data)
- getUser(id)
- updateUser(id, data)
- deleteUser(id)
- getAllUsers()
- getUsersByRole(role)

Особливості:
- приватне сховище (closure)
- автоінкремент ID
- immutable операції



Технічні особливості

- ES6+ синтаксис (arrow functions, spread)
- деструктуризація параметрів
- closures для зберігання даних
- Object operations (map, filter, spread)
- валідація даних

Можна:
- створювати користувачів
- переглядати список
- шукати по ID
- видаляти
- фільтрувати за роллю