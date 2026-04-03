import express from 'express'
import cookieParser from 'cookie-parser';

import sessions from './sessions.js';
import groupManager from './groupManager.js';

import { DISALLOWED_ACCOUNT } from './constants.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cookieParser());
app.use(express.static('./dist'));
app.use(express.json());

// Check for existing session (used on page load)
app.get('/api/v1/session', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if(!sid || !username) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }
  res.json({ username });
});

// Create a new session (login)
app.post('/api/v1/session', (req, res) => {
  const { username } = req.body;

  if(username?.trim() === '') {
    res.status(400).json({ error: 'required-username' });
    return;
  }

  if(!groupManager.isValidUsername(username)) {
    res.status(400).json({ error: 'invalid-username' });
    return;
  }

  if(DISALLOWED_ACCOUNT.includes(username)) {
    res.status(403).json({ error: 'auth-insufficient' });
    return;
  }

  const sid = sessions.addSession(username);

  res.cookie('sid', sid);

  res.json({ username });
});

app.delete('/api/v1/session', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if(sid) {
    res.clearCookie('sid');
  }

  if(username) {
    sessions.deleteSession(sid);
  }

  res.json({ wasLoggedIn: !!username });
});

// Group
app.get('/api/v1/groups', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if(!sid || !username) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const groups = groupManager.getGroups(username);

  res.json({ groups });
});

app.post('/api/v1/groups', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if(!sid || !username) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const { groupName } = req.body;

  if(groupName?.trim() === '') {
    res.status(400).json({ error: 'required-group-name' });
    return;
  }

  if(!groupManager.isValidGroupName(groupName)) {
    res.status(400).json({ error: 'invalid-group-name' });
    return;
  }

  groupManager.addGroup(username, groupName);

  res.json({ username });
});

app.post('/api/v1/groups/:groupName/members', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if (!sid || !username) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const { groupName } = req.params;

  if (!groupManager.signUpGroup(username, groupName)) {
    res.status(400).json({ error: 'invalid-signup' });
    return;
  }

  res.json({ groupName });
});

app.delete('/api/v1/groups/:groupName/members', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if (!sid || !username) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const { groupName } = req.params;

  if (!groupManager.leaveGroup(username, groupName)) {
    res.status(400).json({ error: 'invalid-leave' });
    return;
  }

  res.json({ groupName });
});

app.post('/api/v1/groups/:groupName/finalize', (req, res) => {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';
  if (!sid || !username) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const { groupName } = req.params;

  if (!groupManager.finalizeGroup(username, groupName)) {
    res.status(400).json({ error: 'invalid-finalize' });
    return;
  }

  res.json({ groupName });
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));

