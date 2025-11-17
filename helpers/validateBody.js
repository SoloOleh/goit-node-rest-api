import HttpError from "./HttpError.js";

const validateBody = (schema) => (req, _res, next) => {
  if (
    (req.method === "PUT" || req.method === "PATCH") &&
    req.body &&
    typeof req.body === "object" &&
    !Array.isArray(req.body) &&
    Object.keys(req.body).length === 0
  ) {
    throw HttpError(400, "Body must have at least one field");
  }

  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    throw HttpError(400, error.message);
  }
  req.body = value;
  next();
};

export default validateBody;
