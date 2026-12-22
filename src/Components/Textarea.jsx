import React from "react";

export default function Textarea({
  value,
  onChange,
  placeholder = "Write your message...",
  name = "message"
}) {
  return (
    <textarea
      className="message-input"
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows="5"
    />
  );
}
