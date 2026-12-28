#28/12/2027 post api
import { useState } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState({});

  const handleInput = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setInput((values) => ({ ...values, [name]: value }));
    console.log(input);
  };

  const handleSubmit = async () => {
    const api = "http://localhost:3000/students";
    await axios.post(api, input);
    alert("Data successfully save!!!");
  };

  return (
    <div>
      <h1>application form</h1>

      <h1>
        Enter Rollno : <input type="text" name="rollno" onChange={handleInput} />
      </h1>
      <h1>
        Enter Name : <input type="text" name="name" onChange={handleInput} />
      </h1>
      <h1>
        Enter City : <input type="text" name="city" onChange={handleInput} />
      </h1>
      <h1>
        Enter Fees : <input type="text" name="fees" onChange={handleInput} />
      </h1>
      <button onClick={handleSubmit}>Save</button>
    </div>
  );
}

export default App;





