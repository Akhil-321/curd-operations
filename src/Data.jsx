// import React, { useState } from "react";
// import { UserList } from "./UserList";

// function Data() {
//   const [data, setData] = useState(UserList);

//   const handleClick = (i) => {
//     const newData = data.filter((_, index) => index !== i);
//     setData(newData);
//   };

//   return (
//     <div>
//       {data.map((item, i) => (
//         <div key={i}>
//           <table border="1px">
//             <thead>
//               <tr>
//                 <th>S.No</th>
//                 <th>Nameeee</th>
//                 <th>Age</th>
//                 <th>status</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>{i + 1}</td>
//                 <td>{item.name}</td>
//                 <td>{item.age}</td>
//                 <td>
//                   <button onClick={() => handleClick(i)}>Delete</button>
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Data;
