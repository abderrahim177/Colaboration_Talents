
import axios from "axios";

export const me = async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get('http://127.0.0.1:8000/api/me', {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
        },
    });
    console.log(response.data.user);
    
    return response.data.user;
};
