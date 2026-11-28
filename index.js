const { program } = require("commander");
const { 
  listContacts, 
  getContactById, 
  removeContact, 
  addContact } = require("./contacts");
program
  .option("-a, --action <type>", "choose action")
  .option("-i, --id <type>", "user id")
  .option("-n, --name <type>", "user name")
  .option("-e, --email <type>", "user email")
  .option("-p, --phone <type>", "user phone");

program.parse();

const options = program.opts();

async function invokeAction({ action, id, name, email, phone }) {
  switch (action) {
    case "list":
      listContacts()
      .then(contacts => console.table(contacts))
      .catch(err => console.error(err));
      break;

    case "get":
      getContactById(id)
      .then(contact => console.log(contact))
      .catch(err => console.error(err));
      break;

    case "add":
      addContact(name, email, phone)
      .then(contact => console.log(contact))
      .catch(err => console.error(err));
      break;

    case "remove":
      removeContact(id)
      .then(contact => console.log(contact))
      .catch(err => console.error(err));
      break;

    default:
      console.warn("\x1B[31m Unknown action type!");
  }
}

invokeAction(options);
