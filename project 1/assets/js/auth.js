// --- Elements (only if they exist on page) ---
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const logoutBtn = document.getElementById("logoutBtn");
const emailField = document.getElementById("email");
const passwordField = document.getElementById("password");

// --- Login ---
if (loginBtn && emailField && passwordField) {
  loginBtn.addEventListener("click", async () => {
    try {
      const email = emailField.value;
      const password = passwordField.value;

      const userCred = await auth.signInWithEmailAndPassword(email, password);
      const doc = await db.collection("users").doc(userCred.user.uid).get();
      const role = doc.exists ? doc.data().role : "member";

      if (role === "admin") {
        window.location.href = "admin.html";
      } else {
        window.location.href = "index.html";
      }
    } catch (error) {
      alert("❌ Login failed: " + error.message);
    }
  });
}

// --- Sign Up ---
if (signupBtn && emailField && passwordField) {
  signupBtn.addEventListener("click", async () => {
    try {
      const email = emailField.value;
      const password = passwordField.value;

      const userCred = await auth.createUserWithEmailAndPassword(email, password);
      await db.collection("users").doc(userCred.user.uid).set({
        email: userCred.user.email,
        role: "member",
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      alert("🎉 Account created! Please log in.");
    } catch (error) {
      alert("❌ Sign Up failed: " + error.message);
    }
  });
}

// --- Logout ---
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await auth.signOut();
      alert("👋 Logged out");
      window.location.href = "login.html";
    } catch (error) {
      alert("❌ Logout failed: " + error.message);
    }
  });
}
