const createUser = require('../src/user');

const UserManager = () => {
  let users = [];
  let currentId = 1;

  return {
    createUser(data) {
      const user = createUser({
        id: currentId++,
        ...data
      });

      users = [...users, user];
      return user;
    },

    getUser(id) {
      return users.find(u => u.id === id) || null;
    },

    updateUser(id, data) {
      let updatedUser = null;

      users = users.map(user => {
        if (user.id === id) {
          updatedUser = user.updateProfile(data);
          return updatedUser;
        }
        return user;
      });

      return updatedUser;
    },

    deleteUser(id) {
      const exists = users.some(u => u.id === id);
      users = users.filter(u => u.id !== id);
      return exists;
    },

    getAllUsers() {
      return [...users];
    },

    getUsersByRole(role) {
      return users.filter(u => u.role === role);
    }
  };
};

module.exports = UserManager;