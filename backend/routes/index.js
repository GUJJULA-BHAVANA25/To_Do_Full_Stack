const express = require('express');
const { userSchema } = require('../db');
const app = express();


app.use(userSchema);
