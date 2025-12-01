import * as contactsService from "../services/contactsServices.js";
import HttpError from "../helpers/HttpError.js";

export const getAllContacts = async (req, res) => {
  const { id: owner } = req.user;

  const result = await contactsService.listContacts({
    owner,
  });

  res.json(result);
};

export const getOneContact = async (req, res) => {
  const { id } = req.params;
  const { id: owner } = req.user;

  const contact = await contactsService.getContactById({ id, owner });
  if (!contact) {
    throw HttpError(404, "Not found");
  }

  res.json(contact);
};

export const deleteContact = async (req, res) => {
  const { id } = req.params;
  const { id: owner } = req.user;

  const removed = await contactsService.removeContact({ id, owner });
  if (!removed) {
    throw HttpError(404, "Not found");
  }

  res.json(removed);
};

export const createContact = async (req, res) => {
  const { id: owner } = req.user;
  const newContact = await contactsService.addContact(
    { ...req.body, owner },
    req.file
  );
  res.status(201).json(newContact);
};

export const updateContact = async (req, res) => {
  const { id } = req.params;
  const { id: owner } = req.user;

  const updated = await contactsService.updateContactById(
    { id, owner },
    req.body
  );

  if (!updated) {
    throw HttpError(404, "Not found");
  }

  res.json(updated);
};

export const updateFavorite = async (req, res) => {
  const { id } = req.params;
  const { id: owner } = req.user;
  const { favorite } = req.body;

  const updatedContact = await contactsService.updateStatusContact(
    { id, owner },
    { favorite }
  );

  if (!updatedContact) {
    throw HttpError(404, "Not found");
  }

  res.json(updatedContact);
};
