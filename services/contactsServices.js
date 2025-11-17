// import * as fs from "node:fs/promises";
// import * as path from "node:path";
// import { nanoid } from "nanoid";
import Contact from "../db/models/Contact.js";

// const contactsPath = path.resolve("db", "contacts.json");

// export const updateContacts = (contacts) =>
//   fs.writeFile(contactsPath, JSON.stringify(contacts, null, 2));

// export async function listContacts() {
//   const data = await fs.readFile(contactsPath, "utf-8");
//   return JSON.parse(data);
// }
export const listContacts = () => Contact.findAll();

// export async function getContactById(id) {
//   const contacts = await listContacts();
//   const result = contacts.find((contact) => contact.id === id);
//   return result || null;
// }
export const getContactById = (id) => Contact.findByPk(id);

// export async function addContact(payload) {
//   const contacts = await listContacts();
//   const newContact = { id: nanoid(), ...payload };
//   contacts.push(newContact);
//   await updateContacts(contacts);
//   return newContact;
// }
export const addContact = (payload) => Contact.create(payload);

// export async function updateContactById(id, payload) {
//   const contacts = await listContacts();
//   const index = contacts.findIndex((contact) => contact.id === id);
//   if (index === -1) {
//     return null;
//   }
//   contacts[index] = { ...contacts[index], ...payload };
//   await updateContacts(contacts);
//   return contacts[index];
// }
export const updateContactById = async (id, payload) => {
  const contact = await getContactById(id);
  if (!contact) return null;
  await contact.update(payload);
  return contact;
};

// export async function removeContact(id) {
//   const contacts = await listContacts();
//   const index = contacts.findIndex((contact) => contact.id === id);
//   if (index === -1) {
//     return null;
//   }
//   const [result] = contacts.splice(index, 1);
//   await updateContacts(contacts);
//   return result;
// }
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

