const groups = {};

function isValidUsername(username) {
  let isValid = true;
  isValid = isValid && username.trim();
  isValid = isValid && username.match(/^[A-Za-z0-9_]+$/);
  return isValid;
}

function isValidGroupName(groupName) {
  let isValid = true;
  isValid = isValid && groupName.match(/^[A-Za-z]*$/);
  isValid = isValid && !groups[groupName];
  return isValid;
}

function getGroups() {
  return groups;
}

function addGroup(username, groupName) {
  groups[groupName] = {
    name: groupName,
    owner: username,
    members: [username],
    finalized: false,
  };
}

function signUpGroup(username, groupName) {
  if (!groups[groupName] || groups[groupName].members.includes(username) || groups[groupName].finalized) {
    return false;
  }

  groups[groupName].members.push(username);
  return true;
}

function leaveGroup(username, groupName) {
  const group = groups[groupName];
  if (!group || !group.members.includes(username) || groups[groupName].finalized) {
    return false;
  }

  const index = group.members.indexOf(username);
  if (index !== -1) {
    group.members.splice(index, 1);
  }

  return true;
}

function finalizeGroup(username, groupName) {
  const group = groups[groupName];
  if (!group || group.owner !== username || group.finalized) {
    return false;
  }

  const members = [...group.members];
  if (members.length < 2) {
    return false;
  }

  for (let i = 0; i < members.length; i++) {
    const j = Math.floor(Math.random() * (i + 1));
    [members[i], members[j]] = [members[j], members[i]];
  }

  const assignments = {};
  for (let i = 0; i < members.length; i++) {
    const giver = members[i];
    const recipient = members[(i + 1) % members.length];
    assignments[giver] = recipient;
  }

  group.assignments = assignments;
  group.finalized = true;
  return true;
}

export default {
  isValidUsername,
  isValidGroupName,
  getGroups,
  addGroup,
  signUpGroup,
  leaveGroup,
  finalizeGroup,
};
