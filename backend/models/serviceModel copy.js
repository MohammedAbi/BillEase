import db from "../config/database.js";

// Hent alle tjenester
export const getAllServices = (callback) => {
  db.query("SELECT * FROM services ORDER BY name", callback);
};

// Hent tjeneste by ID
export const getServiceById = (id, callback) => {
  db.query("SELECT * FROM services WHERE id = ?", [id], callback);
};

// Opprett ny tjeneste
export const createService = (serviceData, callback) => {
  const { name, description, price, category, estimated_duration_days } =
    serviceData;
  db.query(
    "INSERT INTO services (name, description, price, category, estimated_duration_days) VALUES (?, ?, ?, ?, ?)",
    [name, description, price, category, estimated_duration_days],
    callback,
  );
};

// Oppdater tjeneste
export const updateService = (id, serviceData, callback) => {
  const { name, description, price, category, estimated_duration_days } =
    serviceData;
  db.query(
    "UPDATE services SET name=?, description=?, price=?, category=?, estimated_duration_days=? WHERE id=?",
    [name, description, price, category, estimated_duration_days, id],
    callback,
  );
};

// Slett tjeneste
export const deleteService = (id, callback) => {
  db.query("DELETE FROM services WHERE id=?", [id], callback);
};

// Hent tjenester by kategori
export const getServicesByCategory = (category, callback) => {
  db.query(
    "SELECT * FROM services WHERE category = ? ORDER BY name",
    [category],
    callback,
  );
};
