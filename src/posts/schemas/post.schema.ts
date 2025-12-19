import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PostDocument = Post & Document;

@Schema({
  versionKey: false,
  toJSON: {
    virtuals: true,
    transform: function (doc, ret) {
      ret.id = ret._id;
      delete ret._id;
      return ret;
    },
  },
  toObject: {
    virtuals: true,
  },
})
export class Post {
  @Prop({ required: true, minlength: 5 })
  title: string;

  @Prop({ required: true, minlength: 10 })
  description: string;

  @Prop({ type: Date, default: Date.now })
  created_at: Date;

  @Prop({ type: Boolean, default: true })
  status: boolean;
}

export const PostSchema = SchemaFactory.createForClass(Post);

// Hook qui charge le status à true avant l'insertion
PostSchema.pre('save', function (next) {
  if (this.isNew && this.status === undefined) {
    this.status = true;
  }
  next();
});
