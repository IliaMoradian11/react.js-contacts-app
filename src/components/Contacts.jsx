import { useState } from "react";
import styles from "./Contacts.module.css";
import regexList from "../Constants/regexList";
import Alert from "./Alert";
import { v7 } from "uuid";
import forms from "../Constants/forms";

function Contacts({ contacts, setContacts }) {
  const [formDatas, setFormDatas] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [alert, setAlert] = useState(false);

  function changeHandler(event) {
    const name = event.target.name;
    const value = event.target.value;
    setFormDatas((formDatas) => ({ ...formDatas, [name]: value }));
  }

  function submitHandler(event) {
    event.preventDefault();
    if (
      regexList[0].test(formDatas.name) &&
      regexList[0].test(formDatas.lastName) &&
      regexList[1].test(formDatas.email) &&
      regexList[2].test(formDatas.phone)
    ) {
      setAlert(false);
      setContacts(() => [
        ...contacts,
        {
          name: `${formDatas.name} ${formDatas.lastName}`,
          email: formDatas.email,
          phone: formDatas.phone,
          id: v7(),
        },
      ]);
      setFormDatas({
        name: "",
        lastName: "",
        email: "",
        phone: "",
      });
    } else {
      setAlert("Please enter valid data!");
    }
  }

  return (
    <div className={styles.contacts}>
      <form>
        {forms.map((form) => (
          <input
            key={form.name}
            type={form.type}
            className={styles.input}
            placeholder={form.placeholder}
            onChange={changeHandler}
            value={formDatas[form.name]}
            name={form.name}
          />
        ))}
        <button type="submit" onClick={submitHandler}>
          Add Contact
        </button>
      </form>
      <Alert alert={alert} setAlert={setAlert} />
    </div>
  );
}

export default Contacts;
