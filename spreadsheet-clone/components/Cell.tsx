"use client";

import { useState } from "react";

type Props = {
  id: string;
  value: string;
  update: (id: string, value: string) => void;
};

export default function Cell({ id, value, update }: Props) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(value);

  function save() {
    update(id, val);
    setEditing(false);
  }

  return (
    <td>
      {editing ? (
        <input
          autoFocus
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onBlur={save}
        />
      ) : (
        <div
          onClick={() => setEditing(true)}
          style={{ minWidth: 80, height: 25 }}
        >
          {value}
        </div>
      )}
    </td>
  );
}