const express = require("express");
const mongoose = require("mongoose");
const User = require("../Modal/user");

const router = express.Router();

router.post("/create", (req, res) => {
  const body = req.body;

  const user = new User(body);
  user
    .save()
    .then((user) => {
      res.status(201).json({ message: "user Storaged", user });
    })
    .catch((Err) => {
      console.log(Err);
    });
});

router.get("/getalluser", (req, res) => {
  User.find()
    .then((users) => {
      res.status(200).json(users);
    })
    .catch((err) => {
      console.log(err);
    });
});

router.get("/getuserbyid/:id", (req, res) => {
  const id = req.params.id;
  console.log(id)
  User.findById({ _id: id })
    .then((user) => {
      res.status(200).json(user);
    })
    .catch((Err) => {
      console.log(Err);
    });
});

module.exports = router;
