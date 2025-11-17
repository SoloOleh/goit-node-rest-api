import * as contactsService from "../services/contactsServices.js";
import HttpError from "../helpers/HttpError.js";

export const getAllContacts = async (req, res) => {
  const result = await contactsService.listContacts();
  res.json(result);
};

export const getOneContact = async (req, res) => {
  const { id } = req.params;
  const contact = await contactsService.getContactById(id);
  if (!contact) {
    throw HttpError(404, "Not found");
  }
  res.json(contact);
};

export const deleteContact = async (req, res) => {
  const { id } = req.params;
  const removed = await contactsService.removeContact(id);
  if (!removed) {
    throw HttpError(404, "Not found");
  }
  res.json(removed);
};

export const createContact = async (req, res) => {
  const newContact = await contactsService.addContact(req.body);
  res.status(201).json(newContact);
};

export const updateContact = async (req, res) => {
  const { id } = req.params;
  const updated = await contactsService.updateContactById(id, req.body);
  if (!updated) {
    throw HttpError(404, "Not found");
  }
  res.json(updated);
};

export const updateFavorite = async (req, res) => {
  const { id } = req.params;
  const { favorite } = req.body;

  const updatedContact = await contactsService.updateStatusContact(id, {
    favorite,
  });

  if (!updatedContact) {
    throw HttpError(404, "Not found");
  }

  res.json(updatedContact);
};
