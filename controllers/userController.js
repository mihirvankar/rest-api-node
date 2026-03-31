let users = [
  { id: 1, name: "Mihir" },
  { id: 2, name: "Rahul" },
];

// GET all users
const getUsers = (req, res) => {
  res.json(users);
};

// GET single user
const getUserById = (req, res) => {
  const user = users.find((u) => u.id == req.params.id);

  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
};

// CREATE user
const createUser = (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
  };

  users.push(newUser);
  res.status(201).json(newUser);
};

// UPDATE user
const updateUser = (req, res) => {
  const user = users.find((u) => u.id == req.params.id);

  if (!user) return res.status(404).json({ message: "User not found" });

  user.name = req.body.name;
  res.json(user);
};

// DELETE user
const deleteUser = (req, res) => {
  const index = users.findIndex((u) => u.id == req.params.id);

  if (index === -1) return res.status(404).json({ message: "User not found" });

  users.splice(index, 1);
  res.json({ message: "User deleted" });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
