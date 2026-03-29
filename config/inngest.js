// src/inngest/client.ts
import { Inngest } from "inngest";
import connectDB from "./db";
import User from "@/model/user";

export const inngest = new Inngest({ id: "quickcart-next" });

// Inngest fxn to save user data toa database
export const syncUserCreation = inngest.createFunction(
    {
        name: "sync-user-from-clerk",
    },
    {
        event: "clerk/user.created",
    },
    async ({ event, db }) => {
        const { id,first_name,last_name,email_addresses,image_url } = event.data;
        const userData ={
            _id:id,
            email:email_addresses[0].email_address,
            name:first_name + " " + last_name,
            imageUrl:image_url,
        }
        await connectDB();
        await User.create(userData);
    }
)

// Inngest fxn to update user data in database

export const syncUserUpdate = inngest.createFunction({
    id:"update-user-from-clerk"
},
{
    event:"clerk/user.updated"
},
async({event})=>{
const { id,first_name,last_name,email_addresses,image_url } = event.data;
        const userData ={
            _id:id,
            email:email_addresses[0].email_address,
            name:first_name + " " + last_name,
            imageUrl:image_url,
        }
        await connectDB();
        await User.findByIdAndUpdate(id,userData);
}
)

// Inngest fxn to delete user data from database

export const syncUserDeletion = inngest.createFunction({
    id:"delete-user-with-clerk"
},
{
    event:"clerk/user.deleted"
},
   async({event})=>{
        const { id } = event.data;
        await connectDB();
        await User.findByIdAndDelete(id);
   }
)