const MyName = (props) => {
  return (
    <>
      <h2>Name: {props.myName}</h2>
      <h2>Age: {props.age}</h2>
      <h2>College: {props.college}</h2>
    </>
  );
};

export default MyName;