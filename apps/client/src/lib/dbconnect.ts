import mongoose from "mongoose";
let aleadyConnected = false;

export async function dbConnect(){
    if(aleadyConnected){
        return;
    }
    aleadyConnected = true;
    await mongoose.connect('mongodb+srv://Samrth_2001:sam7@cluster0.5fnxvrq.mongodb.net/Next-app-db?retryWrites=true&w=majority');
}
