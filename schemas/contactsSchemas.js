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
  favorite: Joi.boolean().default(false),
});

export const updateContactSchema = Joi.object({
  name: Joi.string().messages({
    "string.base": "name must be string",
  }),
  email: Joi.string().email().messages({
    "string.email": "email must be valid",
  }),
  phone: Joi.string(),
  favorite: Joi.boolean(),
}).min(1);

export const updateFavoriteSchema = Joi.object({
  favorite: Joi.boolean().required().messages({
    "any.required": "missing field favorite",
    "boolean.base": "favorite must be boolean",
  }),
});
