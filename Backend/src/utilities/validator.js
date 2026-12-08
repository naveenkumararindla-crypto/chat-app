import validator from "validator"

const validate=(data)=>{


    const mandatoryfields=["Name","Email","Password"];

    const isallowed=mandatoryfields.every((k) => Object.keys(data).includes(k));

    if(!isallowed){
        throw new Error("enter the all the details");
    }
     
    if(!validator.isEmail(data.Email)){
        throw new Error("Invalid Emailid");
    }

}
export default validate;