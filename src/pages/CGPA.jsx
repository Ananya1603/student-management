import { useState } from "react";

function CGPA() {
  const [marks, setMarks] = useState("");
  const [cgpa, setCgpa] = useState("");

  const calculate = () => {
    let arr = marks.split(",").map(Number);
    let avg = arr.reduce((a, b) => a + b, 0) / arr.length;
    setCgpa((avg / 10).toFixed(2));
  };

  return (
    <div>
      <h2>CGPA Calculator</h2>
      <input
        placeholder="Enter marks (comma separated)"
        onChange={(e) => setMarks(e.target.value)}
      />
      <br />
      <button onClick={calculate}>Calculate</button>
      <h3>CGPA: {cgpa}</h3>
    </div>
  );
}

export default CGPA;