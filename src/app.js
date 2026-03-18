const readline = require('readline');
const UserManager = require('./userManager');

const manager = UserManager();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('Система управління користувачами');

const menu = () => {
  console.log('\n1 - Створити користувача');
  console.log('2 - Показати всіх');
  console.log('3 - Знайти по ID');
  console.log('4 - Видалити');
  console.log('5 - Фільтр по ролі');
  console.log('0 - Вийти');

  rl.question('Вибір: ', (choice) => {
    switch (choice) {
      case '1':
        rl.question('Імʼя: ', (name) => {
          rl.question('Email: ', (email) => {
            rl.question('Роль (user/admin): ', (role) => {
              try {
                const user = manager.createUser({ name, email, role });
                console.log('Створено:', user.getInfo());
              } catch (e) {
                console.log('Помилка:', e.message);
              }
              menu();
            });
          });
        });
        break;

      case '2':
        console.log(manager.getAllUsers());
        menu();
        break;

      case '3':
        rl.question('ID: ', (id) => {
          console.log(manager.getUser(Number(id)));
          menu();
        });
        break;

      case '4':
        rl.question('ID: ', (id) => {
          console.log('Видалено:', manager.deleteUser(Number(id)));
          menu();
        });
        break;

      case '5':
        rl.question('Роль: ', (role) => {
          console.log(manager.getUsersByRole(role));
          menu();
        });
        break;

      case '0':
        rl.close();
        break;

      default:
        menu();
    }
  });
};

menu();