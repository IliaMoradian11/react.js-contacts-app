import { useState } from "react";
import styles from "./Contacts.module.css";
import regexList from "../Constants/regexList";

function Contacts({ contacts, setContacts }) {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  function nameChangeHandler(event) {
    setName(event.target.value);
  }
  function lastNameChangeHandler(event) {
    setLastName(event.target.value);
  }
  function emailChangeHandler(event) {
    setEmail(event.target.value);
  }
  function phoneNumberChangeHandler(event) {
    setPhoneNumber(event.target.value);
  }

  function submitHandler(event) {
    event.preventDefault();
    if (
      regexList[0].test(name) &&
      regexList[0].test(lastName) &&
      regexList[1].test(email) &&
      regexList[2].test(phoneNumber)
    ) {
      setContacts(() => [
        ...contacts,
        { name: `${name} ${lastName}`, email, phoneNumber },
      ]);
    } else {
      console.log("X invalid!");
    }
  }

  return (
    <div className={styles.contacts}>
      <form>
        <input
          type="text"
          id=""
          className={styles.input}
          placeholder="Name"
          onChange={nameChangeHandler}
          value={name}
        />
        <input
          type="text"
          id=""
          className={styles.input}
          placeholder="Last Name"
          onChange={lastNameChangeHandler}
          value={lastName}
        />
        <input
          type="email"
          id=""
          className={styles.input}
          placeholder="Email"
          onChange={emailChangeHandler}
          value={email}
        />
        <input
          type="tel"
          id=""
          className={styles.input}
          placeholder="Phone"
          onChange={phoneNumberChangeHandler}
          value={phoneNumber}
        />
        <button type="submit" onClick={submitHandler}>
          Add Contact
        </button>
      </form>
    </div>
  );
}

export default Contacts;
