const bcrypt = require('bcryptjs');

// Ön tanımlı admin şifresi: "admin123"
const hashedPassword = bcrypt.hashSync('admin123', 10);

// In-memory kullanıcı listesi
const users = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@simularge.com',
    password: hashedPassword,
    role: 'Admin',
  },
];

// Her yeni kullanıcıya otomatik ID atamak için sayaç
let nextId = 2;

const getNextId = () => nextId++;

module.exports = { users, getNextId };
