import React, { useState, useRef, useMemo, useEffect } from "react";


export default function SmartInput() {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);


  const heavyCalculation = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 100000000; i++) {
      result += text.length;
    }
    return result;
  }, [text]);


  useEffect(() => {
    if (text !== "") {
      console.log("متن عوض شد", text);
    }
  }, [text]);


  const handleChange = (value:any) => {
    setText(value.target.value);
  };



  const handleFocusClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };


  return (
    <div className="p-4 max-w-md mx-auto space-y-4">
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={handleChange}
        className={`w-full p-2 border rounded ${text.length > 10 ? "bg-yellow-200" : "bg-white"}`}
        placeholder="متن..." />


      <button
        onClick={handleFocusClick}
        className="px-4 py-2 bg-blue-500 text-white rounded">
        focus
      </button>


      <div className="space-y-2">
        <p>متن وارد شده: {text}</p>
        <p>تعداد کاراکتر های متن:{text.length}</p>
        <p>نتیجه محاسبه سنگین: {heavyCalculation}</p>
      </div>
    </div>
  );
}