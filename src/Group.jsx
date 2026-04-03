import GroupAction from './GroupAction';
import './Group.css';

function Group({
  group,
  username,
  onSignUpGroup,
  onLeaveGroup,
  onFinalizeGroup,
}) {
  return (
    <div>
      <div className="group-header">
        <div className="group-name">Group name: {group.name}</div>
        <div className="group-owner">Owner: {group.owner}</div>
        <GroupAction
            group={group}
            username={username}
            onSignUpGroup={onSignUpGroup}
            onLeaveGroup={onLeaveGroup}
            onFinalizeGroup={onFinalizeGroup}
        />
      </div>
      <div className="group-members">
        Members: {group.members.join(', ')}
      </div>
    </div>
  );
}

export default Group;