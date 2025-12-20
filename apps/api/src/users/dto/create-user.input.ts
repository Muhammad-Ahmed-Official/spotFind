import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateUserInput {
  @Field()
  uid: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  email?: string;
}
