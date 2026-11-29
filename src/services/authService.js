
import api from './api'


async function signIn(formData) {
  const response = await api.post("/auth/sign-in", formData);

  localStorage.setItem("token", response.data.token);

  return response.data.admin;
}



async function getCurrentUser(){

    const response = await api.get(
        "/auth/me"
    );


    return response.data;

}



function logout(){

    localStorage.removeItem("token");

}

export {
  signIn,
  getCurrentUser,
  logout
};

