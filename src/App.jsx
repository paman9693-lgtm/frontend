import { useState, useEffect } from "react";
import axios from "axios";
const App = () => {
  const [mydata, setMydata] = useState([]);
  const laodData = async () => {
    const response = await axios.get("http://127.0.0.1:8000/");
    // console.log(response.data);
    setMydata(response.data)
  }
  useEffect(() => {
    laodData()
  }, [])
  const ans = mydata.map((index) => {
    return (
      <>
        <tr>
          <td>{index.name}</td>
          <td>{index.city}</td>
          <td>{index.email}</td>
          <td>{index.mobno}</td>
          <td>{index.contact}</td>
        </tr>
      </>
    )
  })
  return (
    <>
      <h1>Welcome To My App</h1>
      <hr size="4" color="red" />
      <table align="center" width="900" bgcolor="pink">
        <tr bgcolor="orange">
          <th>Name</th>
          <th>City</th>
          <th>Email</th>
          <th>Mob No</th>
          <th>Contact</th>
        </tr>
        {ans}
      </table>
    </>
  )
}
export default App;