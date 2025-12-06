import * as contactsService from "../services/contactsServices.js";
import HttpError from "../helpers/HttpError.js";

export const getAllContacts = async (req, res) => {
  const { id: owner } = req.user;

  const result = await contactsService.listContacts({ owner });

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

  const contact = await contactsService.removeContact({ id, owner });

  if (!contact) {
    throw HttpError(404, "Not found");
  }

  res.json(contact);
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

  const updatedContact = await contactsService.updateContact(
    { id, owner },
    req.body,
    req.file
  );

  if (!updatedContact) {
    throw HttpError(404, "Not found");
  }

  res.json(updatedContact);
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
