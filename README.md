# Final Project - Secret Santa
## Overview
The Secret Santa Application is a tool for organizing gift exchanges. It allows users to log in, create groups and other users can join or leave the group. The group onwer can finalize the group and then each participant is randomly assigned another participant as their Secret Santa recipient. Assignments ensure that no one is assigned to themselves, and assignments are kept secret from other members. 
## Features
* User Authentication:
    - Login: Login functionality ensures that only authorized users can interact with the group and assign gifts.
    - Logout: Allows users to securely log out and clear their session.
* Group Management
    - Create Groups: A users can create a new Secret Santa group for gift exchanges.
    - Join Groups: Other users can sign up to participate in existing groups.
    - Leave Groups: Users can leave groups they are no longer interested in.
    - Finalize Groups: Group onwer can lock groups to finalize participant lists. Once finalized, each user will be told who they are secretly assigned at random from the group (but not themselves!)
## Installation and setup
* Run the project with following commands:
 - run `npm install`
 - run `npm run build`
 - run `npm start`

 ## How to use
 * 1.Login an account
    To get started, enter your username on the login page. If you're not logged in, you'll be prompted to log in first. 
 * 2.Create or Join a Group
  - Once logged in, you can create your own group by providing a group name.
  - You can also sign up for existing groups and see which groups are available. (Groups says "Group is finalized" are unavailable.)
 * 3.Manage Group Members
  - If you're the owner of a group, you can finalize the group.
  - As a member, you can leave a group at any time.
 * 4.Finalize the Group
    The owner can click "Finalize," which will randomly assign each member a Secret Santa recipient. Nobody will be assigned to themselves. Each member will see whom they are assigned to for gifting respectively.
 * 5.Log out
    You can log out at any time by clicking the log out button.

 ## Lisensing
 * Images:
    - The logo image is source from [Unsplash](https://unsplash.com);
    - The link are https://unsplash.com/photos/red-and-white-snowman-ornament-wlD5wZB30fw.