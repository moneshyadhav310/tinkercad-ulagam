// TinkerCad Ulagam — Authentication JS

const Auth = {
  login(email, password) {
    return firebase.auth().signInWithEmailAndPassword(email, password);
  },
  register(name, email, password) {
    return firebase.auth().createUserWithEmailAndPassword(email, password)
      .then(cred => cred.user.updateProfile({ displayName: name }));
  },
  logout() { return firebase.auth().signOut(); },
  onStateChange(cb) { firebase.auth().onAuthStateChanged(cb); },
  currentUser() { return firebase.auth().currentUser; }
};

document.getElementById('login-form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const email = e.target.email.value.trim();
  const pass  = e.target.password.value;
  try {
    await Auth.login(email, pass);
    window.location.href = '/student/dashboard.html';
  } catch (err) { alert(err.message); }
});

document.getElementById('register-form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const { name, email, password } = Object.fromEntries(new FormData(e.target));
  try {
    await Auth.register(name, email, password);
    window.location.href = '/student/dashboard.html';
  } catch (err) { alert(err.message); }
});
