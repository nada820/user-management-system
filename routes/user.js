const express = require("express");
const router = express.Router();
const User = require("../models/user");



Router.get("/", async(req, res) => {
    try{
        const users = await User.findAll({order: [["id", "ASC"]]});
        res.status(200).json(users);
    } catch(err) {
        res.status(500).json({message: "server error", error: err.message});
    }
});


Router.get("/:id", async(req, res) => {
    try{
        const users = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({message : "user not found"});
        res.json(user);
    } catch(err) {
        res.status(500).json({message: "server error", error: err.message});
    }
});


Router.put("/:id", async(req, res) => {
    try{
        const users = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({message : "user not found"});
        await user.update(req.body);
        res.json(user);
    } catch(err) {
        res.status(500).json({message: "server error", error: err.message});
    }
});


Router.deldte("/:id", async(req, res) => {
    try{
        const users = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({message : "user not found"});
        await user.destroy();
        res.json({message: "user deleted"})
    } catch(err) {
        res.status(500).json({message: "server error", error: err.message});
    }
});

module.exports = router;
