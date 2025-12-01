import Contact from "../db/models/Contact.js";
import path from "node:path";
import * as fs from "node:fs/promises";

export const listContacts = ({ owner }) => {
  return Contact.findAll({ where: { owner } });
};

export const getContactById = (where) => Contact.findOne({ where });

export const addContact = async (payload, file) => {
  let avatar = null;
  if (file) {
    const newPath = path.join(avatarsDir, file.filename);
    await fs.rename(file.path, newPath);
    avatar = path.join("public", "avatars", file.filename);
  }
  return Movie.create({ ...payload, avatar });
};

export const updateContactById = async (where, payload) => {
  const contact = await getContactById(where);
  if (!contact) return null;
  await contact.update(payload);
  return contact;
};

export const removeContact = async (where) => {
  const contact = await getContactById(where);
  if (!contact) return null;
  await contact.destroy();
  return contact;
};

export const updateStatusContact = async (where, { favorite }) => {
  const contact = await getContactById(where);
  if (!contact) return null;

  contact.favorite = favorite;
  await contact.save();

  return contact;
};
