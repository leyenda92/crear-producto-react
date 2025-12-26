export const mapApiErrors = error => {
  if (!error.response) {
    return { global: "Error de red. Intenta nuevamente." };
  }

  return {
    name: "Nombre inválido desde el servidor",
    email: "Email ya registrado"
  };
};
