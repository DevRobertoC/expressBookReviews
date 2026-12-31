const express = require("express");
const axios = require("axios");
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

public_users.post("/register", (req, res) => {
  const { username, password } = req.body;
  if (username && password) {
    if (!isValid(username)) {
      users.push({ username: username, password: password });
      return res.status(200).json({ message: "Usuario registrado exitosamente" });
    } else {
      return res.status(400).json({ message: "El usuario ya existe" });
    }
  }
  return res
    .status(400)
    .json({ message: "Nombre de usuario y contraseña son requeridos" });
});

// Get the book list available in the shop
public_users.get("/", function (req, res) {
  return res.status(200).send(JSON.stringify(books, null, 4));
});

// Get the book list using Axios and async/await
public_users.get("/async", async function (req, res) {
  try {
    const response = await axios.get("http://localhost:5000/");
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({
      message: "Error al obtener los libros",
      error: error.message,
    });
  }
});

// Get book details based on ISBN
public_users.get("/isbn/:isbn", function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: "Libro no encontrado" });
  }

  return res.status(200).send(JSON.stringify(book, null, 2));
});

// Get book details based on ISBN using Axios and async/await
public_users.get("/async/isbn/:isbn", async function (req, res) {
  try {
    const isbn = req.params.isbn;

    const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);

    const bookData =
      typeof response.data === "string" ? JSON.parse(response.data) : response.data;

    return res.status(200).json(bookData);
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json(error.response.data);
    }

    return res.status(500).json({
      message: "Error al consultar el libro",
      error: error.message,
    });
  }
});

// Get book details based on author
public_users.get("/author/:author", function (req, res) {
  const author = req.params.author;
  const bookKeys = Object.keys(books);
  const filteredBooks = bookKeys
    .filter((key) => books[key].author === author)
    .map((key) => books[key]);
  return res.status(200).send(JSON.stringify(filteredBooks, null, 2));
});

// Get book details based on author using Axios and async/await
public_users.get("/async/author/:author", async function (req, res) {
  try {
    const author = req.params.author;

    const response = await axios.get(
      `http://localhost:5000/author/${encodeURIComponent(author)}`,
    );

    const booksData =
      typeof response.data === "string" ? JSON.parse(response.data) : response.data;

    return res.status(200).json(booksData);
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json(error.response.data);
    }

    return res.status(500).json({
      message: "Error al consultar los libros por autor",
      error: error.message,
    });
  }
});

// Get all books based on title
public_users.get("/title/:title", function (req, res) {
  const title = req.params.title;
  const bookKeys = Object.keys(books);
  const filteredBooks = bookKeys
    .filter((key) => books[key].title === title)
    .map((key) => books[key]);
  return res.status(200).send(JSON.stringify(filteredBooks, null, 2));
});

// Get book details based on title using Axios and async/await
public_users.get("/async/title/:title", async function (req, res) {
  try {
    const title = req.params.title;

    const response = await axios.get(
      `http://localhost:5000/title/${encodeURIComponent(title)}`,
    );

    const booksData =
      typeof response.data === "string" ? JSON.parse(response.data) : response.data;

    return res.status(200).json(booksData);
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json(error.response.data);
    }

    return res.status(500).json({
      message: "Error al consultar los libros por título",
      error: error.message,
    });
  }
});

//  Get book review
public_users.get("/review/:isbn", function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) {
    return res.status(200).send(JSON.stringify(book.reviews, null, 2));
  }
  return res.status(404).json({ message: "Libro no encontrado" });
});

module.exports.general = public_users;
