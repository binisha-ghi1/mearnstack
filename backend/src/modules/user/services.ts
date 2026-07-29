import User, { IUser } from "./schema";
export const createUserService = async (name: string, email: string, password: string) => {
    if (!name || !email || !password) {
        throw new Error("Name, email, and password are required");
    }
    const extingUser = await User.findOne({ email });
    if (extingUser) {
        throw new Error("User already exists");
    }

    const user =await User.create({ name, email, password });
    return{
        stausCode: 201,
        success:true,
        data:{
            user:user
        },
    };


}

export const updateUserservice = async(params:Partial<IUser>)=>{
    const user = await User.findOneAndUpdate(params,{returnDocument:'after'});
    return {
        user
    }
}