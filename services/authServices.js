import bcrypt from "bcrypt";
import gravatar from "gravatar";
import path from "node:path";
import fs from "node:fs/promises";

import User from "../db/models/User.js";
import HttpError from "../helpers/HttpError.js";
import { createToken } from "../helpers/jwt.js";

const avatarsDir = path.resolve("public", "avatars");

export const findUser = (where) => User.findOne({ where });

export const registerUser = async (payload) => {
  const hashPassword = await bcrypt.hash(payload.password, 10);

  const avatarURL = gravatar.url(payload.email, { s: "250", d: "retro" }, true);

  const newUser = await User.create({
    ...payload,
    password: hashPassword,
    avatarURL,
  });

  return newUser;
};

export const loginUser = async ({ email, password }) => {
  const user = await findUser({ email });
  if (!user) {
    throw HttpError(401, "Email or password is wrong");
  }

  const passwordCompare = await bcrypt.compare(password, user.password);
  if (!passwordCompare) {
    throw HttpError(401, "Email or password is wrong");
  }

  const payload = {
    id: user.id,
  };

  const token = createToken(payload);

  await user.update({ token });

  return {
    token,
    user: {
      email: user.email,
      subscription: user.subscription,
    },
  };
};

export const updateAvatar = async (user, file) => {
  const { path: tempPath, filename } = file;

  const extension = path.extname(filename);
  const avatarFileName = `${user.id}${extension}`;
  const destinationPath = path.join(avatarsDir, avatarFileName);

  await fs.rename(tempPath, destinationPath);

  const avatarURL = `/avatars/${avatarFileName}`;

  await user.update({ avatarURL });

  return avatarURL;
};

export const refreshUser = async (user) => {
  return {
    email: user.email,
    subscription: user.subscription,
  };
};

export const logoutUser = async (user) => {
  await user.update({ token: null });

  return true;
};
