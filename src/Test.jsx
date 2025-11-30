import React, { useState } from "react";
function Test() {
  const userList = [{ name: "akhil" }];
  const [data, setData] = useState(userList);
  const [addName, setAddName] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editName, setEditName] = useState("");
  const handleDelete = (i) => {
    const newData = data.filter((_, index) => i !== index);
    setData(newData);
  };
  const handleSubmitName = () => {
    const newEntry = { name: addName };
    setData([...data, newEntry]);
  };

  const handleEdit = (i) => {
    setEditIndex(i);
    setEditName(data[i].name);
  };

  const handleSave = (i) => {
    const updatedData = [...data];
    updatedData[i].name = editName;
    setData(updatedData);
    setEditIndex(null);
    setEditName("");
  };

  return (
    <div>
      <center>
        <input type="text" onChange={(e) => setAddName(e.target.value)} />
        <button onClick={handleSubmitName}>submit</button>
        {addName}
        <table border="1px">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>status</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((item, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{item.name}</td>
                {/* <td>{item.city}</td> */}
                <td>
                  {editIndex === i ? (
                    <button onClick={() => handleSave(i)}>save</button>
                  ) : (
                    <button onClick={() => handleEdit(i)}>edit</button>
                  )}
                  <button onClick={() => handleDelete(i)}>delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </center>
    </div>
  );
}
export default Test;

//////
// import React from "react";

// function Test() {
//   return (
//     <div>
//       <center>
//         <h4>User List</h4>
//         <table border="1px">
//           <thead>
//             <tr>
//               <th>S.No</th>
//               <th>name</th>
//               <th>email</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td>1</td>
//               <td>akhil</td>
//               <td>akhil12@gmail.com</td>
//               <td>
//                 <button>delete</button>
//                 <button>edit</button>
//               </td>
//             </tr>
//           </tbody>
//         </table>
//       </center>
//     </div>
//   );
// }

// export default Test;
