import axios from "axios";

const commonAPI=async (httpmethod,url,reqbody)=>{
    // console.log(httpmethod,url,reqbody,reqheader);
    
    const reqconfig={
        method:httpmethod,
        url,
        data:reqbody,
       
    }
    console.log("reqconfig",reqconfig);
    
    return await axios(reqconfig).then(res=>{
                console.log("fds",res);

        return res
        
    }).catch(err =>{
        return err
        // console.log(err);
        
    })
}
export default commonAPI