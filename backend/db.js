const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = mongoose.ObjectId;

const userSchema = new Schema({
    userId: ObjectId,
    emailId: ObjectId,
    firstName: String,
    lastName: String,
    password: ObjectId,
});

const TodoSchema = new Schema({
    userId: ObjectId,
    todoTitle: String,
    status: String,
});

module.exports = {
    userSchema,
    TodoSchema
};