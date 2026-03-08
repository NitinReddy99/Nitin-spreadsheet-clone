"use client";

import Cell from "./Cell";
import { useState, useEffect } from "react";

import { db } from "../lib/firebase";
import { doc, setDoc, onSnapshot } from "firebase/firestore";

import { evaluateFormula } from "../lib/formulaParser";

export default function Spreadsheet() {

  const rows = 20;
  const cols = 10;

  const [cells, setCells] = useState<{[key:string]:string}>({});
useEffect(() => {
  const unsub = onSnapshot(doc(db, "sheets", "sheet1"), (docSnap) => {
    if (docSnap.exists()) {
      setCells(docSnap.data().cells || {});
    }
  });

  return () => unsub();
}, []);
  function updateCell(id:string,value:string){
  const newCells = {
    ...cells,
    [id]: value
  };

  setCells(newCells);

  setDoc(doc(db, "sheets", "sheet1"), {
    cells: newCells
  });
}

  function getColumnName(index:number){
    return String.fromCharCode(65 + index);
  }

  return (
    <div style={{overflowX:"auto"}}>
      <table border={1} cellPadding={5}>
        <thead>
          <tr>
            <th></th>
            {Array.from({length:cols}).map((_,i)=>(
              <th key={i}>{getColumnName(i)}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {Array.from({length:rows}).map((_,r)=>(
            <tr key={r}>
              <td>{r+1}</td>

              {Array.from({length:cols}).map((_,c)=>{
                const id = `${getColumnName(c)}${r+1}`;
let value = cells[id] || "";

if (value.startsWith("=")) {
  value = evaluateFormula(value, cells);
}
                return (
                  <Cell
                    key={id}
                    id={id}
                    value={value}
                    update={updateCell}
                  />
                );
              })}

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}