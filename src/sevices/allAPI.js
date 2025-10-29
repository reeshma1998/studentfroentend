import SERVER_URL from "./severalUrl";
import commonAPI from "./commonAPI";

export const addAPI=async(reqbody)=>{
    return await commonAPI("POST",`${SERVER_URL}/add`,reqbody)
}
export const getAPI=async(searchKey)=>{
    return await commonAPI("get",`${SERVER_URL}/get?search=${searchKey}`,"")
}

export const deleteAPI=async(id)=>{
    return await commonAPI("delete",`${SERVER_URL}/delete/${id}`,"")
}
export const updateAPI=async(id,reqbody)=>{
    return await commonAPI("put",`${SERVER_URL}/put/${id}`,reqbody)
}