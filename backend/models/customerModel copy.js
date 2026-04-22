import db from "../config/database.js";

// Hent alle kunder
export const getAllCustomers = (callback) => {
  db.query("SELECT * FROM customers ORDER BY name", callback);
};

// Hent kunde by ID
export const getCustomerById = (id, callback) => {
  db.query("SELECT * FROM customers WHERE id = ?", [id], callback);
};

// Opprett ny kunde
export const createCustomer = (customerData, callback) => {
  const { name, email, phone, address, city, postal_code, country } =
    customerData;
  db.query(
    "INSERT INTO customers (name, email, phone, address, city, postal_code, country) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [name, email, phone, address, city, postal_code, country],
    callback,
  );
};

// Oppdater kunde
export const updateCustomer = (id, customerData, callback) => {
  const { name, email, phone, address, city, postal_code, country } =
    customerData;
  db.query(
    "UPDATE customers SET name=?, email=?, phone=?, address=?, city=?, postal_code=?, country=? WHERE id=?",
    [name, email, phone, address, city, postal_code, country, id],
    callback,
  );
};

// Slett kunde
export const deleteCustomer = (id, callback) => {
  db.query("DELETE FROM customers WHERE id=?", [id], callback);
};

// Søk etter kunder
export const searchCustomers = (searchTerm, callback) => {
  db.query(
    "SELECT * FROM customers WHERE name LIKE ? OR email LIKE ? OR phone LIKE ?",
    [`%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`],
    callback,
  );
};
