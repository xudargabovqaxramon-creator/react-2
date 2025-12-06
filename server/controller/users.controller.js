const { v4 } = require("uuid");
const { write_file, read_file } = require("../fs/file-manager");

const get_all_user = async (req, res) => {
  try {
    const readedfile = read_file("users.json");
    res.status(200).json(readedfile);
  } catch (error) {
    console.log(error.message);
  }
};

const get_one_user = async (req, res) => {
  try {
  } catch (error) {
    console.log(error.message);
  }
};

const add_user = async (req, res) => {
  try {
    const { username, email, age } = req.body;
    const readedfile = read_file("users.json");

    readedfile.push({
      id: v4(),
      username,
      email,
      age,
    });
    write_file("users.json", readedfile);

    res.status(201).json({
      message: "Added new user",
    });
  } catch (error) {
    console.log(error.message);
  }
};

const update_user = async (req, res) => {
  try {
    const { username, email, age } = req.body;
    const { id } = req.params;
    const readedfile = read_file("users.json");

    const foundedUser = readedfile.find((item) => item.id === id);
    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    readedfile.forEach((item) => {
      if (item.id === id) {
        item.username = username ? username : item.username;
        item.email = email ? email : item.email;
        item.age = age ? age : item.age;
      }
    });

    write_file("users.json", readedfile);

    res.status(201).json({
      message: "updated  user",
    });
  } catch (error) {
    console.log(error.message);
  }
};

const delete_user = async (req, res) => {
  try {
    
    const { id } = req.params;
    const readedfile = read_file("users.json");

    const foundedUser = readedfile.find((item) => item.id === id);
    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    readedfile.forEach((item, index) => {
      if (item.id === id) {
       readedfile.splice(index,1)
      }
    });

    write_file("users.json", readedfile);

    res.status(201).json({
      message: "deleted  user",
    });
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = {
  get_all_user,
  get_one_user,
  add_user,
  delete_user,
  update_user,
};
