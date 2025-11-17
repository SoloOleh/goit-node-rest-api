import Contact from "../db/models/Contact.js";

export const listContacts = () => Contact.findAll();

export const getContactById = (id) => Contact.findByPk(id);

export const addContact = (payload) => Contact.create(payload);

export const updateContactById = async (id, payload) => {
  const contact = await getContactById(id);
  if (!contact) return null;
  await contact.update(payload);
  return contact;
};

export const removeContact = async (id) => {
  const contact = await getContactById(id);
  if (!contact) return null;
  await contact.destroy();
  return contact;
};

export const updateStatusContact = async (id, { favorite }) => {
  const contact = await getContactById(id);
  if (!contact) return null;

  contact.favorite = favorite;
  await contact.save();

  return contact;
};
