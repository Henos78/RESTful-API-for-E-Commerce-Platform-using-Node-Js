const Joi = require('joi');

const createProductSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().min(10).required(),
  price: Joi.number().greater(0).required(),
  stock: Joi.number().integer().min(0).required(),
  category: Joi.string().allow('', null) // category required in your spec — change to .required() if mandatory
});

const updateProductSchema = Joi.object({
  name: Joi.string().min(3).max(100),
  description: Joi.string().min(10),
  price: Joi.number().greater(0),
  stock: Joi.number().integer().min(0),
  category: Joi.string().required('', null)
}).min(1); // require at least one field

module.exports = { createProductSchema, updateProductSchema };
