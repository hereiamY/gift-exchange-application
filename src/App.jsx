import { useState, useEffect } from 'react';
import './App.css';
import {
  LOGIN_STATUS,
  CLIENT,
  SERVER,
} from './constants.js';
import {
  fetchSession,
  fetchLogin,
  fetchLogout,
  fetchGroups,
  fetchAddGroup,
  fetchSignUpGroup,
  fetchLeaveGroup,
  fetchFinalizeGroup
} from './services';

import LoginForm from './LoginForm';
import Groups from './Groups';
import Loading from './Loading';
import Controls from './Controls';
import Status from './Status';
import AddGroupForm from './AddGroupForm';
import LogoPic from './assets/logopic.jpg';

function App() {
  const [ error, setError ] = useState('');
  const [ username, setUsername] = useState('');
  const [ loginStatus, setLoginStatus ] = useState(LOGIN_STATUS.PENDING);
  const [ areGroupsPending, setAreGroupsPending ] = useState(false);
  const [ groups, setGroups ] = useState({});

  function onLogin( username ) {
    setAreGroupsPending(true);
    fetchLogin(username)
    .then( username =>{
      setUsername(username.username);
      return fetchGroups();
    })
    .then( fetchedGroups => {
      setError('');
      setGroups( fetchedGroups.groups );
      setAreGroupsPending(false);
      setLoginStatus(LOGIN_STATUS.IS_LOGGED_IN);
    })
    .catch( err => {
      setError(err?.error || 'ERROR');
    });
  }

  function onLogout() {
    setError('');
    setUsername('');
    setLoginStatus(LOGIN_STATUS.NOT_LOGGED_IN);
    setGroups({});
    fetchLogout() 
    .catch( err => {
      setError(err?.error || 'ERROR'); 
    });
  }

  function onAddGroup(groupName) {
    fetchAddGroup(groupName)
    .then( groupName => {
      setError('');
      return fetchGroups();
    })
    .then( fetchedGroups => {
      setGroups( fetchedGroups.groups );
    })
    .catch( err => {
      setError(err?.error || 'ERROR'); 
    });
  }

  function onSignUpGroup(groupName) {
    fetchSignUpGroup(groupName)
    .then( groupName => {
      setError('');
      return fetchGroups();
    })
    .then( fetchedGroups => {
      setGroups( fetchedGroups.groups );
    })
    .catch( err => {
      setError(err?.error || 'ERROR'); 
    });
  }

  function onLeaveGroup(groupName) {
    fetchLeaveGroup(groupName)
    .then( groupName => {
      setError('');
      return fetchGroups();
    })
    .then( fetchedGroups => {
      setGroups( fetchedGroups.groups );
    })
    .catch( err => {
      setError(err?.error || 'ERROR'); 
    });
  }

  function onFinalizeGroup(groupName) {
    fetchFinalizeGroup(groupName)
    .then( groupName => {
      setError('');
      return fetchGroups();
    })
    .then( fetchedGroups => {
      setGroups( fetchedGroups.groups );
    })
    .catch( err => {
      setError(err?.error || 'ERROR'); 
    });
  }

  function checkForSession() {
    fetchSession()
    .then( session => {
      setUsername(session.username);
      setLoginStatus(LOGIN_STATUS.IS_LOGGED_IN);
      return fetchGroups();
    })
    .catch( err => {
      if( err?.error === SERVER.AUTH_MISSING ) {
        return Promise.reject({ error: CLIENT.NO_SESSION }) 
      }
      return Promise.reject(err); 
    })
    .then( fetchedGroups => {
      setGroups( fetchedGroups.groups );
    })
    .catch( err => {
      if( err?.error === CLIENT.NO_SESSION ) { 
        setLoginStatus(LOGIN_STATUS.NOT_LOGGED_IN);
        return;
      }
      setError(err?.error || 'ERROR'); 
    });

  }

  useEffect(
    () => {
      checkForSession();
    },
    [] 
  );

  return (
    <div className="app">
      <header>
        <img className="header-logo" src={LogoPic} alt="A santa decoration on Christmas tree." ></img>
        <h1 className="header-title">Secret Santa</h1>
      </header>
      <main className="main">
        { loginStatus === LOGIN_STATUS.PENDING && <Loading className="login-waiting">Loading user...</Loading> }
        { loginStatus === LOGIN_STATUS.NOT_LOGGED_IN && <LoginForm onLogin={onLogin}/> }
        { loginStatus === LOGIN_STATUS.IS_LOGGED_IN && (
          <div className="content">
            <div className="control-container">
              <p className="user-greeting">{`Hello, ${username}!`}</p>
              <Controls onLogout={onLogout}/>
            </div>
            <AddGroupForm onAddGroup={onAddGroup}/>
            <Groups
              areGroupsPending={areGroupsPending}
              groups={groups}
              username={username}
              onSignUpGroup={onSignUpGroup}
              onLeaveGroup={onLeaveGroup}
              onFinalizeGroup={onFinalizeGroup}
            />
          </div>
        )}
        { error && <Status error={error}/> }
      
      </main>
    </div>
  );
}

export default App;
