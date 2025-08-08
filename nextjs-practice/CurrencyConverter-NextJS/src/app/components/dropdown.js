
import { useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';


function DropDownThis({selItem,setSelItem}) {
  const handleSelect = (eventKey) => {
    setSelItem(eventKey);
  }
  return (
    <Dropdown onSelect = {handleSelect}>
      <Dropdown.Toggle variant="success" id="dropdown-basic" >
        {selItem || "Currency"}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-2" eventKey="USD">USD</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default DropDownThis;