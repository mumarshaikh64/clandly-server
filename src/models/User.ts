import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
    email: string;
    password?: string;
    googleId?: string;
    name?: string;
    status?: string;
    imageUrl?: string;
    uId?: string;
}

const userSchema: Schema<IUser> = new mongoose.Schema<IUser>({
    email: { type: String, unique: true, required: true },
    password: { type: String },
    googleId: { type: String },
    name: { type: String },
    status: { type: Boolean, default: true },
    imageUrl: { type: String },
    uId: { type: String },
});

export default mongoose.model<IUser>('User', userSchema);
