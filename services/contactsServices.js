import Contact from "../db/models/Contact.js";
import path from "node:path";
import * as fs from "node:fs/promises";

const avatarsDir = path.resolve("public", "avatars");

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

  const contact = await Contact.create({
    ...payload,
    avatar,
  });

  return contact;
};

export const updateContact = async (where, payload, file) => {
  const contact = await getContactById(where);
  if (!contact) return null;

  let avatar = contact.avatar;

  if (file) {
    const newPath = path.join(avatarsDir, file.filename);
    await fs.rename(file.path, newPath);
    avatar = path.join("public", "avatars", file.filename);

    if (contact.avatar) {
      try {
        const oldPath = path.resolve(contact.avatar);
        if (oldPath.startsWith(avatarsDir)) {
          await fs.unlink(oldPath);
        }
      } catch {
        // ignore file removal errors
      }
    }
  }

  const { name, email, phone, favorite } = payload;

  if (name !== undefined) contact.name = name;
  if (email !== undefined) contact.email = email;
  if (phone !== undefined) contact.phone = phone;
  if (favorite !== undefined) contact.favorite = favorite;
  contact.avatar = avatar;

  await contact.save();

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
