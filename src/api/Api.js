import axios from "axios";
import Withdrawal from "../components/Withraw";

const API = axios.create({
  baseURL: "http://192.168.1.1:4669/api",
  headers: { "Content-Type": "appli/api/admin/superadmin/logincation/json" },
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) localStorage
     return Promise.reject(err);
  }
);

export default API;





// Deposit method
export const getusers = () => API.get("/admin/deposits/pending");



// Admin approves a deposit
export const addmoney = (requestId, amount, utr) =>
  API.post(`/admin/deposits/${requestId}/approve`, { amount, utr });

// Admin rejects a deposit
export const rejectDeposit = (requestId, reason) =>
  API.post(`/admin/deposits/${requestId}/reject`, { reason });




export const gethisttory = () => {
  return API.get("/admin/daily-report");
};


export const getquery = () => API.get("/admin/contact-messages");





// Withdrawal method

export const withrawrequest = ()=>  API.get("/admin/withdrawals/pending")



export const withrawapprove = (id, enteredAmount) => {
  return API.post(`/admin/withdrawals/${id}/approve`, { amount: enteredAmount });
};

export const withrawreject = (id) => {
  return API.post(`/admin/withdrawals/${id}/approve`);
};




// winner review

export const getwinner=()=> API.get("")


export const winnerapprove=()=>{
  return API.post("")
}

export const winnerreject=()=>{
  return APIpost("");
}




// Support APIs
export const getTicket = (ticketId) =>
  API.get(`/admin/support/tickets/${ticketId}`);

export const respondToTicket = (ticketId, message) =>
  API.post(`/admin/support/tickets/${ticketId}/respond`, { response: message });
