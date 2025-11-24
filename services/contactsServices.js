import Contact from "../db/models/Contact.js";

export const listContacts = ({ owner }) => {
  return Contact.findAll({ where: { owner } });
};

export const getContactById = (where) => Contact.findOne({ where });

export const addContact = (payload) => Contact.create(payload);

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