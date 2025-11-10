import Joi from "joi";

export const createContactSchema = Joi.object({
  name: Joi.string().required().messages({
    "any.required": "name must be exist",
    "string.base": "name must be string",
  }),
  email: Joi.string().email().required().messages({
    "any.required": "email must be exist",
    "string.email": "email must be valid",
  }),
  phone: Joi.string().required().messages({
    "any.required": "phone must be exist",
  }),
});

export const updateContactSchema = Joi.object({
  name: Joi.string().messages({
    "string.base": "name must be string",
  }),
  email: Joi.string().email().messages({
    "string.email": "email must be valid",
  }),
  phone: Joi.string(),
}).min(1);
