const isValidEmail = (email) => {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const createUser = ({ id, name, email, role = 'user', createdAt = new Date() }) => {
  if (!name || !email) throw new Error('Імʼя та email обовʼязкові');
  if (!isValidEmail(email)) throw new Error('Некоректний email');

  return {
    id,
    name,
    email,
    role,
    createdAt,

    getInfo() {
      return `${this.name} (${this.email}) - ${this.role}`;
    },

    updateProfile(data) {
      const { name, email, role } = data;

      if (email && !isValidEmail(email)) {
        throw new Error('Некоректний email');
      }

      return createUser({
        id: this.id,
        name: name ?? this.name,
        email: email ?? this.email,
        role: role ?? this.role,
        createdAt: this.createdAt
      });
    },

    isAdmin() {
      return this.role === 'admin';
    }
  };
};

module.exports = createUser;