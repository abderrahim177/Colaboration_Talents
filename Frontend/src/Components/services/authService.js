import api, { authHeaders } from "../Api/axios";

export const me = async () => {
  const response = await api.get("/me", { headers: authHeaders() });

  return response.data.user;
};
