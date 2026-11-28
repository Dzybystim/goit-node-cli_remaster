const fs = require('fs').promises;
const { nanoid } = require('nanoid');

const path = require('path')

const contactsPath = path.join(__dirname, 'db', 'contacts.json');

async function listContacts() {
  return JSON.parse(await fs.readFile(contactsPath, 'utf-8'));
}

async function getContactById(contactId) {
  const contacts = await listContacts();
  return contacts.find(contact => contact.id === contactId) || null;
}

async function removeContact(contactId) {
    const contacts = await listContacts();
    const contactIndex = contacts.find(contact => contact.id === contactId);
    if (!contactIndex) {
        return null;
    }
    const [removedContact] = contacts.splice(contacts.indexOf(contactIndex), 1);
    await fs.writeFile(contactsPath, JSON.stringify(contacts, null, 2));
    return removedContact;
}

async function addContact(name, email, phone) {
    const contacts = await listContacts();
    const newContact = { id: nanoid(), name, email, phone };
    contacts.push(newContact);
    await fs.writeFile(contactsPath, JSON.stringify(contacts, null, 2));
    return newContact;
}

module.exports = {
  listContacts,
  getContactById,
  removeContact,
  addContact
};


// # Отримуємо і виводимо весь список контактів у вигляді таблиці (console.table)
// node index.js -a list

// # Отримуємо контакт по id і виводимо у консоль об'єкт контакту або null, якщо контакту з таким id не існує.
// node index.js -a get -i 05olLMgyVQdWRwgKfg5J6

// # Додаємо контакт та виводимо в консоль об'єкт новоствореного контакту
// node index.js -a add -n Mango -e mango@gmail.com -p 322-22-22

// # Видаляємо контакт та виводимо в консоль об'єкт видаленого контакту або null, якщо контакту з таким id не існує.
// node index.js -a remove -i qdggE76Jtbfd9eWJHrssH