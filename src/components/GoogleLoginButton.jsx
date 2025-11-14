import React, { useEffect } from "react";

const GoogleLoginButton = () => {

  const handleCallback = async (response) => {
    // token que envía Google
    const credential = response.credential;

    const res = await fetch("http://localhost:5000/api/auth/google-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential }),
    });

    const data = await res.json();
    console.log(data);

    if (data.token) {
      localStorage.setItem("token", data.token);
      alert("¡Inicio de sesión correcto!");
    }
  };

  useEffect(() => {
    /* global google */
    google.accounts.id.initialize({
      client_id: "TU_CLIENT_ID_AQUÍ",
      callback: handleCallback,
    });

    google.accounts.id.renderButton(
      document.getElementById("googleBtn"),
      {
        theme: "outline",
        size: "large",
        width: "280",
      }
    );
  }, []);

  return <div id="googleBtn"></div>;
};

export default GoogleLoginButton;
