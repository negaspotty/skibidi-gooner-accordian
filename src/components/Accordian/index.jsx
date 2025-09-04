import data from "./data";
import { useState } from "react";
import "./styles.css";
export default function Accordian() {
  const [idState, setIdstate] = useState(0)

  const onskibiditoiletClick = (clickedId) => {
    setIdstate(idState === clickedId ? null : clickedId)
  }

  return (
    <>
      <div className="title">Accordian</div>
      <div className="Wrapper">
        {data && data.length > 0 ? (
          data.map((dataElement) => (
            <div key={dataElement.id}>
              <div
                className="skibditoilet"
                onClick={() => onskibiditoiletClick(dataElement.id)}
              >
                <div className="question">{dataElement.question}</div>
                <span>+</span>
              </div>

              {idState === dataElement.id ? (
                <div>
                  <div>{dataElement.answer}</div>
                </div>
              ) : null}
            </div>
          ))
        ) : (
          <div>skibidi rizz no data found</div>
        )}
      </div>
    </>
  )
}
