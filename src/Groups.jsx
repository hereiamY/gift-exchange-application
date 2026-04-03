import Loading from './Loading';
import Group from './Group';
import './Groups.css';

function Groups({
  areGroupsPending,
  groups,
  username,
  onSignUpGroup,
  onLeaveGroup,
  onFinalizeGroup,
}) {
  const SHOW = { 
    PENDING: 'pending',
    EMPTY: 'empty',
    GROUPS: 'groups',
  };

  let show;
  if (areGroupsPending) {
    show = SHOW.PENDING;
  } else if (!Object.keys(groups).length) {
    show = SHOW.EMPTY;
  } else {
    show = SHOW.GROUPS;
  }

  return (
    <div className="content">
      { show === SHOW.PENDING && <Loading className="groups-waiting">Loading Groups...</Loading> }
      { show === SHOW.EMPTY && (
        <div className="empty-reminder">No Groups yet, create one!</div>
      )}
      { show === SHOW.GROUPS && (
        <ul className="groups">
          { Object.keys(groups).map(groupName => {
            const group = groups[groupName];
            return (
              <li className="group">
                <Group
                  group={group}
                  username={username}
                  onSignUpGroup={onSignUpGroup}
                  onLeaveGroup={onLeaveGroup}
                  onFinalizeGroup={onFinalizeGroup}
                />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Groups;