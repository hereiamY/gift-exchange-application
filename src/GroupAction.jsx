import './GroupAction.css';

function GroupAction({
  group,
  username,
  onSignUpGroup,
  onLeaveGroup,
  onFinalizeGroup,
}) {
  const SHOW = { 
    SIGNUP: 'signup',
    LEAVE: 'leave',
    FINALIZE: 'finalize',
    ASSIGNED: 'assigned',
    EMPTY: 'empty',
  };

  let show;
  if (group.finalized && group.members.includes(username)) {
    show = SHOW.ASSIGNED;
  } else if (group.finalized) {
    show = SHOW.EMPTY;
  } else if (group.owner === username) {
    show = SHOW.FINALIZE;
  } else if (group.members.includes(username)) {
    show = SHOW.LEAVE;
  } else {
    show = SHOW.SIGNUP;
  }

  return (
    <div className="content">
      {show === SHOW.ASSIGNED && (
        <div className="assigned-user">
          Your assignee is <span className="assignee">{group.assignments[username]}</span>.
        </div>
      )}
      {show === SHOW.EMPTY && (
        <div className="group-status">
          The group is finalized.
        </div>
      )}
      {show === SHOW.FINALIZE && (
        <button
          data-group={group.name}
          className="action-button"
          onClick={(e) => {
            const groupName = e.target.dataset.group;
            onFinalizeGroup(groupName);
          }}
        >
          Finalize Group
        </button>
      )}
      {show === SHOW.LEAVE && (
        <button
          data-group={group.name}
          className="action-button"
          onClick={(e) => {
            const groupName = e.target.dataset.group;
            onLeaveGroup(groupName);
          }}
        >
          Leave Group
        </button>
      )}
      {show === SHOW.SIGNUP && (
        <button
          data-group={group.name}
          className="action-button"
          onClick={(e) => {
            const groupName = e.target.dataset.group;
            onSignUpGroup(groupName);
          }}
        >
          Join Group
        </button>
      )}
    </div>
  );
}

export default GroupAction;