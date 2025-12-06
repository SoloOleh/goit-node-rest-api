import bcrypt from "bcrypt";
import gravatar from "gravatar";
import path from "node:path";
import fs from "node:fs/promises";

import { nanoid } from "nanoid";

import User from "../db/models/User.js";
import HttpError from "../helpers/HttpError.js";
import { createToken } from "../helpers/jwt.js";
import sendEmail from "../helpers/sendEmail.js";

const { PUBLIC_URL } = process.env;

const avatarsDir = path.resolve("public", "avatars");

export const findUser = (where) => User.findOne({ where });

export const registerUser = async ({ email, password }) => {
  const existingUser = await findUser({ email });

  if (existingUser) {
    throw HttpError(409, "Email in use");
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const avatarURL = gravatar.url(email, { s: "250", d: "retro" }, true);

  const verificationToken = nanoid();

  // console.log("Verification token for", email, ":", verificationToken);

  const newUser = await User.create({
    email,
    password: hashPassword,
    subscription: "starter",
    avatarURL,
    verificationToken,
    verify: false,
  });

  const verifyEmail = {
    to: email,
    subject: "Verify email",
    html: `
      <p>Thank you for registering!</p>
      <p>Please confirm your email by clicking the link below:</p>
      <a target="_blank" href="${PUBLIC_URL}/api/auth/verify/${verificationToken}">
        Verify email
      </a>
    `,
  };

  await sendEmail(verifyEmail);

  return newUser;
};

export const verifyUser = async (verificationToken) => {
  const user = await findUser({ verificationToken });

  if (!user) {
    throw HttpError(404, "User not found");
  }

  user.verify = true;
  user.verificationToken = null;

  await user.save();

  return true;
};

export const resendVerifyUser = async (email) => {
  const user = await findUser({ email });

  if (!user) {
    throw HttpError(404, "User not found");
  }

  if (user.verify) {
    throw HttpError(400, "Verification has already been passed");
  }

  if (!user.verificationToken) {
    user.verificationToken = nanoid();
    await user.save();
  }

  const verifyEmail = {
    to: email,
    subject: "Verify email",
    html: `
      <p>Please confirm your email by clicking the link below:</p>
      <a target="_blank" href="${PUBLIC_URL}/api/auth/verify/${user.verificationToken}">
        Verify email
      </a>
    `,
  };

  await sendEmail(verifyEmail);

  return true;
};

export const loginUser = async ({ email, password }) => {
  const user = await findUser({ email });

  if (!user) {
    throw HttpError(401, "Email or password is wrong");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw HttpError(401, "Email or password is wrong");
  }

  if (!user.verify) {
    throw HttpError(401, "Email is not verified");
  }

  const token = createToken({ id: user.id });

  await user.update({ token });

  return {
    token,
    user,
  };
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

export const updateAvatar = async (user, file) => {
  if (!file) {
    throw HttpError(400, "Avatar file is required");
  }

  const newPath = path.join(avatarsDir, file.filename);
  await fs.rename(file.path, newPath);

  const avatarURL = path.join("public", "avatars", file.filename);

  if (user.avatarURL) {
    try {
      const oldPath = path.resolve(user.avatarURL);
      if (oldPath.startsWith(avatarsDir)) {
        await fs.unlink(oldPath);
      }
    } catch {
      // ignore file removal errors
    }
  }

  await user.update({ avatarURL });

  return avatarURL;
};
