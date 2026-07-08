import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { ButtonDemo } from "./components/ui/buttonShad";
import { CalendarDemo } from "./components/calendarShad";
import { CheckboxDemo } from "./components/newCheckBox";

const App = () => {
  return (
    <div>
      <div className="flex ">
        <div className="w-1/2 flex items-center justify-center">
          <ButtonDemo />
        </div>
        <div className="w-1/2 flex items-center justify-center">
          <CalendarDemo />
        </div>
      </div>
      <div>
        <CheckboxDemo/>
      </div>
    </div>
  );
};

export default App;
