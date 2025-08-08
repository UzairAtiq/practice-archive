
import { useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';


function DropDownTwo({selItemTwo,setSelItemTwo}) {
  const handleSelect = (eventKey) => {
    setSelItemTwo(eventKey);
  }
  return (
    <Dropdown onSelect = {handleSelect}>
      <Dropdown.Toggle variant="success" id="dropdown-basic" >
        {selItemTwo || "DropDown"}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1" eventKey="PKR">PKR</Dropdown.Item>
        <Dropdown.Item href="#/action-2" eventKey="USD">USD</Dropdown.Item>
        <Dropdown.Item href="#/action-3" eventKey="EUR">EUR</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default DropDownTwo;