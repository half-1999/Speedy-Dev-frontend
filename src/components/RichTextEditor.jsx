// import React, { useState } from "react";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

// const RichTextEditor = ({ input, setInput }) => {
//   const handleChange = (content) => {
//     setInput({ ...input, description: content });
//   };

//   return (
//     <ReactQuill
//       theme="snow"
//       value={input.description}
//       onChange={handleChange}
//     />
//   );
// };
// export default RichTextEditor;

import { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const RichTextEditor = ({ input, setInput }) => {
  // Handle both string input and object input safely
  const initialValue =
    typeof input === "string"
      ? input
      : input?.description
      ? input.description
      : "";

  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [input]);

  const handleChange = (val) => {
    setValue(val);
    setInput(val); // store as string only
  };

  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={handleChange}
      placeholder="Write here..."
    />
  );
};

export default RichTextEditor;
