import { useState } from 'react';
import './AddGroupForm.css';

function AddGroupForm({ onAddGroup }) {

  const [ groupName, setGroupName ] = useState('');

  function onSubmit(e) {
    e.preventDefault(); 
    setGroupName('');
    onAddGroup(groupName);
  }

  function onTyping(e) {
    setGroupName(e.target.value);
  }

  return (
    <form className="add-form" action="#/add" onSubmit={onSubmit}>
      <label className="add-form-label">Group name: 
        <input className="add-group" value={groupName} onChange={onTyping}/>
      </label>
      <button type="submit" className="add-button">Create</button>
    </form>
  );
}

export default AddGroupForm;
