import bcrypt from "bcryptjs";

const hashedPassword = bcrypt.hashSync("lina123", 10);

export const users = [
  { id: 1, username: "lina", password: hashedPassword }
];
