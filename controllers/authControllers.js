import {
  registerUser,
  verifyUser,
  resendVerifyUser,
  loginUser,
  refreshUser,
  logoutUser,
  updateAvatar,
} from "../services/authServices.js";

export const registerController = async (req, res) => {
  const newUser = await registerUser(req.body);

  res.status(201).json({
    user: {
      email: newUser.email,
      subscription: newUser.subscription,
    },
  });
};

export const verifyController = async (req, res) => {
  const { verificationToken } = req.params;

  await verifyUser(verificationToken);

  res.json({
    message: "Verification successful",
  });
};

export const resendVerifyController = async (req, res) => {
  const { email } = req.body;

  await resendVerifyUser(email);

  res.json({
    message: "Verification email sent",
  });
};

export const loginController = async (req, res) => {
  const result = await loginUser(req.body);

  res.json({
    token: result.token,
    user: {
      email: result.user.email,
      subscription: result.user.subscription,
    },
  });
};

export const getCurrentController = async (req, res) => {
  const result = await refreshUser(req.user);

  res.json(result);
};

export const logoutController = async (req, res) => {
  await logoutUser(req.user);

  res.status(204).send();
};

export const updateAvatarController = async (req, res) => {
  const avatarURL = await updateAvatar(req.user, req.file);

  res.json({ avatarURL });
};
