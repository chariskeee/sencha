const UserListing = require ('./userlisting');
const bcrypt = require ('bcrypt');

const password = 'MyPassword00!';
const saltRounds = 8;

bcrypt.hash (password, saltRounds).then (hashed => {
  const now = new Date ();
  UserListing.find ({})
    .then (users => {
      if (!users || users.length === 0) {
        console.log ('No users found.');
        return;
      }

      users.forEach (user => {
        // Update isDisable
        if (user.isDisable === undefined || user.isDisable === '') {
          user.isDisable = false;
        }

        // Update password
        user.password = hashed;

        // Update createdAt
        if (user.createdAt === undefined) {
          user.createdAt = now;
        }

        user
          .save ()
          .then (() => {
            console.log (`Updated user ID: ${user._id}`);
          })
          .catch (err => {
            console.log (`Failed to update user ID: ${user._id}`);
            console.log (err);
          });
      });
    })
    .catch (err => {
      console.log ('Failed to update!');
      console.log (err);
    });
});
