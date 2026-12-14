const express = require('express');
const swaggerUI = require('swagger-ui-express');
const fs = require('fs');
const path = require('path');
const YAML = require('yaml');
const userRouter = require('./resources/users/user.router');

const app = express();
const swaggerDocument = YAML.parse(
  fs.readFileSync(path.join(__dirname, '../doc/api.yaml'), 'utf8')
);

app.use(express.json());

app.use('/doc', swaggerUI.serve, swaggerUI.setup(swaggerDocument));

app.use('/', (req, res, next) => {
  if (req.originalUrl === '/') {
    res.send('Service is running!');
    return;
  }
  next();
});

app.use('/users', userRouter);

module.exports = app;
