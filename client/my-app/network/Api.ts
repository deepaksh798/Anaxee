import { getRequest, postRequest } from "./ApiRequest";
import { ENDPOINTS } from "./EndPoints";

//  AUTH API's -------
export const loginApi = (payload: any) => {
  return postRequest(ENDPOINTS.LOGIN, payload);
};

export const signupApi = (payload: any) => {
  return postRequest(ENDPOINTS.SIGNUP, payload);
};

export const meApi = () => {
  return getRequest(ENDPOINTS.ME);
};

export const getRecords = (params?: any) => {
  return getRequest(ENDPOINTS.GET_RECORDS, params);
};

export const getRecordById = (id: string) => {
  return getRequest(`${ENDPOINTS.GET_RECORDS}/${id}`);
};
